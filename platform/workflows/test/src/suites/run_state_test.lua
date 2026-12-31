-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local uuid = require("uuid")
local uuid_v4 = uuid.v4
local json = require("json")
local funcs = require("funcs")
local security = require("security")
local time = require("time")
local workflow = require("workflow")
local version_publish = require("version_publish")
local runs = require("runs")
local types = require("types")
local client = require("client")
local consts = require("consts")
local data_reader = require("data_reader")
local node_reader = require("node_reader")
local commit_repo = require("commit_repo")
local engine_scaffold = require("engine_scaffold")
local run_state = require("run_state")
local run_state_card = require("run_state_card")

type Map = { [string]: any }

local sc = engine_scaffold.new({
    test = test, uuid = uuid, json = json, funcs = funcs, security = security, time = time,
    workflow = workflow, version_publish = version_publish, runs = runs, types = types,
    client = client, consts = consts, data_reader = data_reader, node_reader = node_reader,
    commit_repo = commit_repo,
})
local call_as, fixture, fn, e = sc.call_as, sc.fixture, sc.fn, sc.e
local apply_and_publish, launch_as, wait_terminal = sc.apply_and_publish, sc.launch_as, sc.wait_terminal

local function component_workflow(owner: string, title: string): string
    local created, err = call_as(owner, { op = "workflow_component_create", title = title })
    test.is_nil(err)
    test.is_true((created :: Map).success, tostring((created :: Map).error))
    return tostring((created :: Map).workflow_id)
end

local function state_as(actor: string, args: Map): Map
    local result, err = call_as(actor, args)
    test.is_nil(err)
    return result :: Map
end

local function find_step(steps: { Map }, title: string): Map?
    for _, step in ipairs(steps) do if step.title == title then return step end end
    return nil
end

local function node(id: string, status: string, created_at: string, extra: Map?): Map
    local out: Map = {
        node_id = id, type = "userspace.dataflow.node.func:node", status = status,
        created_at = created_at, updated_at = "2026-12-20T10:00:05Z",
        metadata = { title = id, presentation = { hidden = false, order = 0 } },
    }
    for k, v in pairs(extra or {}) do out[k] = v end
    return out
end

local function define_tests()
    test.describe("Run state", function()
        test.it("orders steps, nests iterations under their step and leaves template nodes out", function()
            local state = run_state.fold({
                flow = { dataflow_id = "df-1", status = "running", created_at = "2026-12-20T10:00:00Z", metadata = {} },
                nodes = {
                    node("second", "running", "2026-12-20T10:00:02Z", { metadata = { title = "Second", presentation = { order = 2 } } }),
                    node("first", "completed", "2026-12-20T10:00:01Z", { metadata = { title = "First", presentation = { order = 1 } } }),
                    node("body", "template", "2026-12-20T10:00:01Z", { parent_node_id = "second" }),
                    node("item-0", "completed", "2026-12-20T10:00:03Z", { parent_node_id = "second", metadata = { title = "Item", iteration = 1 } }),
                },
            })
            test.eq(state.status, "running")
            test.eq(#state.steps, 2)
            test.eq(state.steps[1].title, "First")
            test.eq(state.steps[1].duration_ms, 4000)
            test.eq(state.steps[2].title, "Second")
            test.is_nil(state.steps[2].finished_at)
            test.eq(#state.steps[2].steps, 1)
            test.eq(state.steps[2].steps[1].iteration, 1)
            test.contains(run_state.text(state), "Item (item 1): completed")
            test.eq(state.counts.total, 2)
            test.eq(state.counts.done, 1)
            test.eq(state.counts.running, 1)
        end)

        test.it("states a failed step's own reason for the run", function()
            local state = run_state.fold({
                flow = { dataflow_id = "df-2", status = "failed", created_at = "2026-12-20T10:00:00Z", updated_at = "2026-12-20T10:00:09Z", metadata = { title = "Research" } },
                nodes = {
                    node("fetch", "failed", "2026-12-20T10:00:01Z", { metadata = { title = "Fetch", error = { code = "X", message = "The site refused the request" } } }),
                },
            })
            test.eq(state.title, "Research")
            test.eq(state.reason, "The site refused the request")
            test.eq(state.steps[1].reason, "The site refused the request")
            test.eq(state.steps[1].code, "X")
            test.eq(state.code, "X")
            test.eq(state.duration_ms, 9000)
            local text = run_state.text(state)
            test.contains(text, "Run \"Research\": failed in 9.0s, 0 of 1 steps done.")
            test.contains(text, "Failed because: The site refused the request")
            test.contains(text, "1. Fetch: failed in 4.0s - The site refused the request")
        end)

        test.it("times a step from its last input and starts no pending step", function()
            local created = "2026-12-20T10:00:00Z"
            local state = run_state.fold({
                flow = { dataflow_id = "df-6", status = "running", created_at = created, metadata = {} },
                nodes = {
                    node("a", "completed", created, { updated_at = "2026-12-20T10:00:02Z", metadata = { title = "Collect", presentation = { order = 1 } } }),
                    node("b", "running", created, { updated_at = "2026-12-20T10:00:03Z", metadata = { title = "Join", presentation = { order = 2 } } }),
                    node("c", "pending", created, { metadata = { title = "Send", presentation = { order = 3 } } }),
                },
                inputs = {
                    { node_id = "a", created_at = created },
                    { node_id = "b", created_at = "2026-12-20T10:00:02Z" },
                    { node_id = "b", created_at = "2026-12-20T10:00:03Z" },
                },
            })
            test.eq(state.steps[1].duration_ms, 2000)
            test.eq(state.steps[2].started_at, "2026-12-20T10:00:03Z")
            test.is_nil(state.steps[2].duration_ms)
            test.is_nil(state.steps[3].started_at)
        end)

        test.it("ends the step a cancelled run was at together with the run", function()
            local created = "2026-12-20T10:00:00Z"
            local state = run_state.fold({
                flow = { dataflow_id = "df-7", status = "cancelled", created_at = created, updated_at = "2026-12-20T10:00:09Z", metadata = {} },
                nodes = {
                    node("a", "completed", created, { metadata = { title = "Collect", presentation = { order = 1 } } }),
                    node("b", "running", created, { metadata = { title = "Write", presentation = { order = 2 } } }),
                    node("c", "pending", created, { metadata = { title = "Send", presentation = { order = 3 } } }),
                },
                inputs = { { node_id = "b", created_at = "2026-12-20T10:00:05Z" } },
            })
            test.eq(state.steps[2].status, "cancelled")
            test.eq(state.steps[2].duration_ms, 4000)
            test.eq(state.steps[3].status, "pending")
            test.eq(state.counts.running, 0)
        end)

        test.it("carries the code of what caused a failure, else the code of what failed", function()
            local function failed(id: string, record: Map): Map
                return node(id, "failed", "2026-12-20T10:00:01Z", { metadata = { title = id, error = record } })
            end
            local state = run_state.fold({
                flow = { dataflow_id = "df-5", status = "failed", created_at = "2026-12-20T10:00:00Z", updated_at = "2026-12-20T10:00:09Z", metadata = {} },
                run = { run_id = "run-5", status = "failed", error = "Node [n-1] failed: The agent is gone", flow_ref = { id = "wf-5", version = 1 } },
                nodes = {
                    failed("a", { code = "AGENT_LOAD_FAILED", message = "The agent is gone",
                        cause = { kind = "NotFound", message = "The agent is gone", details = { code = "agent_not_found" } } }),
                    failed("b", { code = "AGENT_LOAD_FAILED", message = "The provider is down", cause = { kind = "Unavailable" } }),
                    failed("c", { message = "No code" }),
                },
            })
            test.eq(state.steps[1].code, "agent_not_found")
            test.eq(state.steps[2].code, "AGENT_LOAD_FAILED")
            test.is_nil(state.steps[3].code)
            test.eq(state.reason, "The agent is gone")
            test.eq(state.code, "agent_not_found")
        end)

        test.it("says where a waiting step is answered, and only while it waits", function()
            local answers: Map = { review = "/inbox/one", done = "/inbox/two" }
            local state = run_state.fold({
                flow = { dataflow_id = "df-9", status = "waiting", created_at = "2026-12-20T10:00:00Z", metadata = {} },
                nodes = { node("done", "completed", "2026-12-20T10:00:01Z"), node("review", "waiting", "2026-12-20T10:00:02Z") },
                answers = answers,
            })
            test.is_nil((find_step(state.steps, "done") :: Map).answer_route)
            test.eq((find_step(state.steps, "review") :: Map).answer_route, "/inbox/one")
        end)

        test.it("names the run state component and the run it shows in the artifact content", function()
            local encoded = run_state_card.content("df-3", {
                run_id = "run-3", flow_ref = { kind = "flow", id = "wf-3", version = 2 },
            }, "Weekly report")
            test.not_nil(encoded)
            local content = json.decode(tostring(encoded)) :: Map
            test.eq(content.specification, "wippy-component-tag-1.0")
            test.eq(content.wippy.tagName, "kickside-run-state")
            test.eq(content.props["dataflow-id"], "df-3")
            test.eq(content.props["run-id"], "run-3")
            test.eq(content.props["workflow-id"], "wf-3")
            test.eq(content.props.title, "Weekly report")
            local delegated = json.decode(tostring(run_state_card.content("df-4", { title = "Researcher" }, "Researcher"))) :: Map
            test.eq(delegated.props["dataflow-id"], "df-4")
            test.is_nil(delegated.props["run-id"])
        end)

        test.it("builds the run state component tag artifact for chat runs without event-handler props", function()
            local built, err = run_state_card.build({
                dataflow_id = "df-5",
                session_id = "session-with-approval",
                metadata = { title = "Helper" },
            })
            test.is_nil(err)
            test.not_nil(built)
            local artifact = built :: Map
            test.eq(artifact.kind, "inline")
            test.eq(artifact.title, "Helper")
            local decoded = json.decode(tostring(artifact.content)) :: Map
            test.eq(decoded.specification, "wippy-component-tag-1.0")
            test.eq((decoded.wippy :: Map).tagName, "kickside-run-state")
            local props = decoded.props :: Map
            test.eq(props["dataflow-id"], "df-5")
            test.eq(props.title, "Helper")
            for key, _ in pairs(props) do
                test.is_nil(tostring(key):lower():match("^on"))
            end
        end)

        test.it("reads a finished workflow run with its steps, timing and result", function()
            local owner = "run-state-owner-" .. uuid_v4()
            local id = component_workflow(owner, "Double it")
            apply_and_publish(id, {
                fixture("t"),
                fn("item", { ref = "app:engine_item", title = "Double the value" }),
            }, { e("e0", "t", "item") })
            local launched, c = launch_as(owner, id, { name = "one", value = 21 })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            sc.wait_run_terminal(id, tostring((launched :: Map).run_id))

            local read = state_as(owner, { op = "run_state", dataflow_id = dataflow_id })
            test.is_true(read.success, tostring(read.error))
            local state = read.state :: Map
            test.eq(state.status, "completed")
            test.eq(state.title, "Double it")
            test.eq(state.run_id, (launched :: Map).run_id)
            test.eq(state.workflow_id, id)
            test.not_nil(state.result)
            local found = find_step(state.steps, "Double the value")
            test.not_nil(found)
            local step = found :: Map
            test.eq(step.status, "completed")
            test.is_true(type(step.duration_ms) == "number")
            test.contains(tostring(read.text), "Double the value: completed")
            test.contains(tostring(read.text), "Result: ")

            local by_run = state_as(owner, { op = "run_state_run", run_id = (launched :: Map).run_id })
            test.is_true(by_run.success, tostring(by_run.error))
            test.eq((by_run.state :: Map).dataflow_id, dataflow_id)

            local opened = state_as(owner, { op = "run_state_step", dataflow_id = dataflow_id, node_id = step.id })
            test.is_true(opened.success, tostring(opened.error))
            test.eq(((opened.step :: Map).output :: Map).doubled, 42)

            local stranger = state_as("run-state-stranger-" .. uuid_v4(), { op = "run_state", dataflow_id = dataflow_id })
            test.is_false(stranger.success)
            test.is_true(stranger.not_found)
        end)

        test.it("tells the person who started a waiting run where to answer, and no other reader", function()
            local owner, reader = "run-state-owner-" .. uuid_v4(), "run-state-reader-" .. uuid_v4()
            local id = component_workflow(owner, "Ask first")
            local shared, share_err = call_as(owner, { op = "workflow_component_grant", workflow_id = id, subject_id = reader })
            test.is_nil(share_err)
            test.is_true((shared :: Map).success, tostring((shared :: Map).error))
            apply_and_publish(id, {
                fixture("t"),
                sc.n("ask", "block", { ref = "app:block.test_external_wait", title = "Approve it", config = {} }),
                fn("yes", { ref = "app:engine_arm_a" }),
                fn("no", { ref = "app:engine_arm_b" }),
            }, {
                e("e0", "t", "ask"),
                e("e1", "ask", "yes", { source_port = "then" }),
                e("e2", "ask", "no", { source_port = "else" }),
            })
            local launched = launch_as(owner, id, { amount = 1 })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            local signal = sc.wait_await_signal(dataflow_id)

            local asked: Map = {}
            for _ = 1, 50 do
                local own = state_as(owner, { op = "run_state", dataflow_id = dataflow_id })
                test.is_true(own.success, tostring(own.error))
                asked = find_step((own.state :: Map).steps, "Approve it") :: Map
                if asked.status == "waiting" then break end
                time.sleep("100ms")
            end
            test.eq(asked.status, "waiting")
            test.eq(asked.answer_route, "/answers/" .. dataflow_id .. "/" .. signal.signal_id)

            local other = state_as(reader, { op = "run_state", dataflow_id = dataflow_id })
            test.is_true(other.success, tostring(other.error))
            test.is_nil((find_step((other.state :: Map).steps, "Approve it") :: Map).answer_route)

            local detail = { op = "run_detail", workflow_id = id, run_id = (launched :: Map).run_id }
            local inspected = state_as(owner, detail)
            test.is_true(inspected.success, tostring(inspected.error))
            local own_step = find_step(inspected.nodes, "Approve it") :: Map
            test.eq(own_step.status, "waiting")
            test.eq(own_step.answer_route, asked.answer_route)
            local read_by_other = state_as(reader, detail)
            test.is_true(read_by_other.success, tostring(read_by_other.error))
            local other_step = find_step(read_by_other.nodes, "Approve it") :: Map
            test.eq(other_step.status, "waiting")
            test.is_nil(other_step.answer_route)
        end)

        test.it("reads a failed workflow run with the failing step's reason", function()
            local owner = "run-state-owner-" .. uuid_v4()
            local id = component_workflow(owner, "Check items")
            apply_and_publish(id, {
                fixture("t"),
                fn("check", { ref = "app:engine_item_or_fail", title = "Check the item" }),
            }, { e("e0", "t", "check") })
            local launched, c = launch_as(owner, id, { name = "bluebird", value = 2, fail = true })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_FAILURE)
            sc.wait_run_terminal(id, tostring((launched :: Map).run_id))

            local read = state_as(owner, { op = "run_state", dataflow_id = dataflow_id })
            test.is_true(read.success, tostring(read.error))
            local state = read.state :: Map
            test.eq(state.status, "failed")
            test.contains(tostring(state.reason), "intentional item failure: bluebird")
            local found = find_step(state.steps, "Check the item")
            test.not_nil(found)
            local step = found :: Map
            test.eq(step.status, "failed")
            test.contains(tostring(step.reason), "intentional item failure: bluebird")
            test.is_nil(state.result)
            test.contains(tostring(read.text), "Failed because: ")
            test.contains(tostring(read.text), "intentional item failure: bluebird")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
local function run(options)
    return run_cases(options)
end

return { run = run }
