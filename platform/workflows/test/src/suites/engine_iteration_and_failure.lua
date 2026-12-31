local test = require("test")
local uuid = require("uuid")
local uuid_v4 = uuid.v4
local sql = require("sql")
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

type Map = { [string]: any }

local sc = engine_scaffold.new({
    test = test,
    uuid = uuid,
    json = json,
    funcs = funcs,
    security = security,
    time = time,
    workflow = workflow,
    version_publish = version_publish,
    runs = runs,
    types = types,
    client = client,
    consts = consts,
    data_reader = data_reader,
    node_reader = node_reader,
    commit_repo = commit_repo,
})
local wid = sc.wid
local n = sc.n
local fixture = sc.fixture
local fn = sc.fn
local e = sc.e
local apply_and_publish = sc.apply_and_publish
local launch = sc.launch
local output_for = sc.output_for
local nodes_by_def = sc.nodes_by_def
local wait_terminal = sc.wait_terminal
local call_as = sc.call_as

-- The run row once the engine works on one of its steps.
local function wait_for_working_step(workflow_id: string): Map?
    for _ = 1, 60 do
        local db = sql.get("app:db")
        local found, read_err = (db :: any):query(
            "SELECT run_id, dataflow_id, status FROM workflow_runs WHERE workflow_id = $1", { workflow_id })
        local working: any, nodes_err: any = nil, nil
        if found and found[1] then
            working, nodes_err = (db :: any):query(
                "SELECT node_id FROM dataflow_nodes WHERE dataflow_id = $1 AND status = 'running'",
                { found[1].dataflow_id })
        end
        ;(db :: any):release()
        test.is_nil(read_err)
        test.is_nil(nodes_err)
        if working and working[1] then return found[1] end
        time.sleep("20ms")
    end
    return nil
end

-- The run ends with this status, and the step after the slow one stays unstarted.
local function expect_no_further_step(id: string, row: Map, status: string)
    -- The slow step works for two seconds; a step after it would start by now.
    time.sleep("2500ms")
    local run, run_err = runs.get_run(id, row.run_id)
    test.is_nil(run_err)
    test.eq((run :: Map).status, status)
    local after = nodes_by_def(tostring(row.dataflow_id)).after
    test.is_true(after == nil or (after :: Map).status == "pending" or (after :: Map).status == "cancelled",
        "the step after the stop has status " .. tostring(after and (after :: Map).status))
    local db = sql.get("app:db")
    local results, results_err = (db :: any):query(
        "SELECT node_id FROM dataflow_data WHERE dataflow_id = $1 AND type = 'node.result'",
        { row.dataflow_id })
    ;(db :: any):release()
    test.is_nil(results_err)
    test.eq(#results, 0)
end

local function define_tests()
    test.describe("Workflow compiler live dataflow execution: branches, Awaits and items", function()




        test.it("shows a synchronous run and its steps while the first step works", function()
            local id = wid()
            apply_and_publish(id, { fn("slow", { ref = "app:engine_slow_linear" }) }, {})

            local done = channel.new(1)
            coroutine.spawn(function()
                local launched, launch_err = call_as("engine-live-test", {
                    op = "launch", workflow_id = id, input = { text = "slow" }, mode = "sync", owner = "caller",
                })
                done:send({ launched = launched, err = launch_err })
            end)

            local row = wait_for_working_step(id)
            local engine_running = row ~= nil
            row = row or {}
            local run, run_err = runs.get_run(id, row.run_id)
            local headers, headers_err = runs.run_node_headers(id, row.run_id)

            local finished = done:receive() :: Map
            test.is_nil(finished.err)
            local result = ((finished.launched :: Map).result) :: Map
            test.eq(result.status, "completed")
            test.eq((((result.data :: Map).result) :: Map).text, "slow")

            test.is_true(engine_running, "the step does not start")
            test.is_nil(run_err)
            test.is_nil(headers_err)
            test.eq((run :: Map).status, "running")
            test.eq(#(headers :: { any }), 1)
            test.eq(((headers :: { Map })[1]).def_node_id, "slow")
        end)

        for op, status in pairs({ cancel = "cancelled", terminate = "terminated" }) do
            test.it("a " .. status .. " run answers its waiting caller and starts no further step", function()
                local id = wid()
                apply_and_publish(id, {
                    fn("slow", { ref = "app:engine_slow_linear" }),
                    fn("after", { ref = "app:engine_linear" }),
                }, { e("next", "slow", "after") })

                local done = channel.new(1)
                coroutine.spawn(function()
                    local launched, launch_err = call_as("engine-live-test", {
                        op = "launch", workflow_id = id, input = { text = "slow" }, mode = "sync", owner = "caller",
                    })
                    done:send({ launched = launched, err = launch_err })
                end)
                local row = wait_for_working_step(id) or {}
                local stopped, stop_err = call_as("engine-live-test", { op = op, dataflow_id = row.dataflow_id })
                local answered = channel.select({ done:case_receive(), time.after("10s"):case_receive() })
                test.eq(answered.channel, done)
                test.is_nil(stop_err)
                test.eq((stopped :: Map).success, true, tostring((stopped :: Map).error))

                local finished = answered.value :: Map
                test.is_nil(finished.err)
                test.eq((finished.launched :: Map).success, true, tostring((finished.launched :: Map).error))
                local result = (finished.launched :: Map).result :: Map
                test.eq(result.success, false)
                test.eq(result.pending, false)
                test.eq(result.status, status)

                expect_no_further_step(id, row, status)
            end)
        end

        test.it("a run the overseer starts answers its caller as running, and a cancel ends it", function()
            local id = wid()
            apply_and_publish(id, {
                fn("slow", { ref = "app:engine_slow_linear" }),
                fn("after", { ref = "app:engine_linear" }),
            }, { e("next", "slow", "after") })

            local launched, launch_err = call_as("engine-live-test", {
                op = "launch", workflow_id = id, input = { text = "slow" }, mode = "sync", owner = "overseer",
            })
            test.is_nil(launch_err)
            test.eq((launched :: Map).success, true, tostring((launched :: Map).error))
            local result = (launched :: Map).result :: Map
            test.eq(result.status, "running")
            test.eq(result.success, true)
            test.eq(result.pending, true)
            test.eq(result.passivated, false)

            local row = wait_for_working_step(id) or {}
            test.eq(row.run_id, result.run_id)
            local stopped, stop_err = call_as("engine-live-test", { op = "cancel", dataflow_id = row.dataflow_id })
            test.is_nil(stop_err)
            test.eq((stopped :: Map).success, true, tostring((stopped :: Map).error))
            local observed, observe_err = call_as("engine-live-test", { op = "observe_run", run_id = row.run_id })
            test.is_nil(observe_err)
            test.eq((observed :: Map).success, true, tostring((observed :: Map).error))
            expect_no_further_step(id, row, "cancelled")
        end)

        test.it("runs a for_each body and emits an ordered result array", function()
            local id = wid()
            apply_and_publish(id, {
                fixture("t"),
                n("p", "for_each", { config = { source_array_key = "items", batch_size = 2 } }),
                fn("item", { ref = "app:engine_item" }),
            }, {
                e("e0", "t", "p"),
                e("body", "p", "item", { source_port = "body" }),
            })

            local launched, c = launch(id, {
                items = {
                    { name = "one", value = 1 },
                    { name = "two", value = 2 },
                    { name = "three", value = 3 },
                },
            })
            local dataflow_id = tostring((launched :: Map).dataflow_id or "")
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)

            local result = (output_for(c, dataflow_id).result :: { any })
            test.eq(#result, 3)
            for i, expected in ipairs({ 2, 4, 6 }) do
                test.eq(((result[i] :: Map).doubled), expected)
            end

            local nodes = nodes_by_def(dataflow_id)
            local iteration_rows = data_reader.with_dataflow(dataflow_id)
                :with_nodes((nodes.p :: Map).node_id)
                :with_data_types(consts.DATA_TYPE.ITERATION_RESULT)
                :all()
            test.eq(#(iteration_rows :: { any }), 3)
        end)

        test.it("joins each loop item directly with its derived output", function()
            local id = wid()
            apply_and_publish(id, {
                n("p", "for_each", { config = { source_array_key = "items", batch_size = 2 } }),
                fn("item", { ref = "app:engine_item" }),
                n("join", "combine", { config = { mode = "wait_all" } }),
            }, {
                e("body-item", "p", "item", { source_port = "body" }),
                e("body-join", "p", "join", { source_port = "body",
                    transform = { v = 1, mode = "expr", expr = "{ item: output }" } }),
                e("item-join", "item", "join", {
                    transform = { v = 1, mode = "expr", expr = "{ derived: output }" } }),
            })

            local launched, c = launch(id, { items = {
                { name = "one", value = 1 },
                { name = "two", value = 2 },
            } })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            local result = output_for(c, dataflow_id).result :: { Map }
            test.eq(#result, 2)
            for i, name in ipairs({ "one", "two" }) do
                local joined = result[i]
                test.is_table(joined.in1)
                test.eq(((joined.in1 :: Map).derived :: Map).doubled, i * 2)
                test.eq(((joined.in2 :: Map).item :: Map).name, name)
            end
        end)

        test.it("preserves scalar loop items through transformed direct joins", function()
            local id = wid()
            apply_and_publish(id, {
                n("p", "for_each", { config = { source_array_key = "items", batch_size = 2 } }),
                fn("item", { ref = "app:engine_item" }),
                n("join", "combine", { config = { mode = "wait_all" } }),
            }, {
                e("body-item", "p", "item", { source_port = "body" }),
                e("body-join", "p", "join", { source_port = "body",
                    transform = { v = 1, mode = "expr", expr = "{ item: output * 3 }" } }),
                e("item-join", "item", "join", {
                    transform = { v = 1, mode = "expr", expr = "{ derived: output.doubled }" } }),
            })

            local launched, c = launch(id, { items = { 1, 2 } })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            local result = output_for(c, dataflow_id).result :: { Map }
            test.eq(#result, 2)
            for index, item in ipairs(result) do
                test.eq(tonumber(((item.in1 :: Map).derived)), index * 2)
                test.eq(tonumber(((item.in2 :: Map).item)), index * 3)
            end
        end)

        test.it("joins cycle context directly with its body result", function()
            local id = wid()
            apply_and_publish(id, {
                n("c", "cycle", { config = {
                    continue_condition = "false",
                    max_iterations = 2,
                    initial_state = { seed = 5 },
                } }),
                fn("step", { ref = "app:coverage_cycle_step" }),
                n("join", "combine", { config = { mode = "wait_all" } }),
            }, {
                e("body-step", "c", "step", { source_port = "body" }),
                e("body-join", "c", "join", { source_port = "body",
                    transform = { v = 1, mode = "expr", expr = "{ context_iteration: output.iteration, context_seed: output.state.seed }" } }),
                e("step-join", "step", "join", {
                    transform = { v = 1, mode = "expr", expr = "{ derived_iteration: output.result.iteration }" } }),
            })

            local launched, c = launch(id, { input = { name = "one" } })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            local result = output_for(c, dataflow_id).result :: Map
            test.eq(tonumber(((result.in1 :: Map).derived_iteration)), 1)
            test.eq(tonumber(((result.in2 :: Map).context_iteration)), 1)
            test.eq(tonumber(((result.in2 :: Map).context_seed)), 5)
        end)

        test.it("surfaces an item failure reason in continue_on_error output", function()
            local id = wid()
            apply_and_publish(id, {
                fixture("t"),
                n("p", "for_each", { config = { source_array_key = "items", batch_size = 2, continue_on_error = true } }),
                fn("item", { ref = "app:engine_item_or_fail" }),
            }, {
                e("e0", "t", "p"),
                e("body", "p", "item", { source_port = "body" }),
            })

            local launched, c = launch(id, {
                items = {
                    { name = "good", value = 1 },
                    { name = "bluebird", value = 2, fail = true },
                },
            })
            local dataflow_id = tostring((launched :: Map).dataflow_id or "")
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)

            local result = output_for(c, dataflow_id).result :: { any }
            test.eq(#result, 2)
            local failed = result[2] :: Map
            test.is_table(failed.error)
            test.eq(tostring((failed.error :: Map).code), "FUNCTION_EXECUTION_FAILED")
            test.contains(tostring((failed.error :: Map).message), "intentional item failure: bluebird")
        end)

        test.it("completes with every item error when continue_on_error is explicit", function()
            local id = wid()
            apply_and_publish(id, {
                n("p", "for_each", { config = { continue_on_error = true } }),
                fn("item", { ref = "app:engine_item_or_fail" }),
            }, {
                e("body", "p", "item", { source_port = "body" }),
            })
            local launched, c = launch(id, { items = {
                { name = "one", fail = true },
                { name = "two", fail = true },
            } })
            local dataflow_id = tostring((launched :: Map).dataflow_id)
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            local run = sc.wait_run_terminal(id, tostring((launched :: Map).run_id))
            test.eq(run.status, types.RUN_STATUS.COMPLETED)
            local result = output_for(c, dataflow_id).result :: { Map }
            test.eq(#result, 2)
            for i, name in ipairs({ "one", "two" }) do
                test.is_nil(result[i].result)
                test.is_table(result[i].error)
                test.eq((result[i].error :: Map).code, "FUNCTION_EXECUTION_FAILED")
                test.contains(tostring((result[i].error :: Map).message), "intentional item failure: " .. name)
            end
        end)

        test.it("fails fast by default with the structured item failure reason", function()
            local id = wid()
            apply_and_publish(id, {
                fixture("t"),
                n("p", "for_each", { config = { source_array_key = "items" } }),
                fn("item", { ref = "app:engine_item_or_fail" }),
            }, {
                e("e0", "t", "p"),
                e("body", "p", "item", { source_port = "body" }),
            })

            local launched, c = launch(id, {
                items = {
                    { name = "bluebird", value = 2, fail = true },
                    { name = "later", value = 3 },
                },
            })
            local dataflow_id = tostring((launched :: Map).dataflow_id or "")
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_FAILURE)

            local node = nodes_by_def(dataflow_id).p :: Map
            test.eq(tostring(node.status), consts.STATUS.COMPLETED_FAILURE)
            local reason = ((node.metadata :: Map).error :: Map)
            test.is_table(reason)
            test.eq(tostring(reason.code), "FUNCTION_EXECUTION_FAILED")
            test.contains(tostring(reason.message), "intentional item failure: bluebird")
        end)

        test.it("routes a wired generic Failed port as the stable payload and completes through recovery", function()
            local id = wid()
            apply_and_publish(id, {
                fixture("t"),
                fn("fail", { ref = "app:engine_item_or_fail" }),
                fn("recover", { ref = "app:engine_compose_brief" }),
            }, {
                e("e0", "t", "fail"),
                e("failed", "fail", "recover", { source_port = "failed" }),
            })

            local launched, c = launch(id, { name = "bluebird", fail = true })
            local dataflow_id = tostring((launched :: Map).dataflow_id or "")
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)

            local result = output_for(c, dataflow_id).result :: Map
            test.eq(tostring(result.code), "FUNCTION_EXECUTION_FAILED")
            test.contains(tostring(result.message), "intentional item failure: bluebird")
            test.eq(tostring((nodes_by_def(dataflow_id).fail :: Map).status), consts.STATUS.COMPLETED_FAILURE)
        end)

        test.it("routes a tool's typed error to its Failed port", function()
            local id = wid()
            apply_and_publish(id, {
                fixture("t"),
                n("tool", "block", { ref = "app:tool_outcome", config = { outcome = "typed" } }),
                fn("recover", { ref = "app:engine_compose_brief" }),
            }, {
                e("e0", "t", "tool"),
                e("failed", "tool", "recover", { source_port = "failed" }),
            })

            local launched, c = launch(id, { name = "bluebird" })
            local dataflow_id = tostring((launched :: Map).dataflow_id or "")
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            local result = output_for(c, dataflow_id).result :: Map
            test.eq(tostring(result.code), "FUNCTION_EXECUTION_FAILED")
            test.contains(tostring(result.message), "tool backend unavailable")
            test.eq(tostring((nodes_by_def(dataflow_id).tool :: Map).status), consts.STATUS.COMPLETED_FAILURE)
        end)

        test.it("delivers a tool's domain error as its structured result", function()
            local id = wid()
            apply_and_publish(id, {
                fixture("t"),
                n("tool", "block", { ref = "app:tool_outcome", config = { outcome = "domain", lead_id = "lead-7" } }),
                fn("next", { ref = "app:engine_compose_brief" }),
            }, {
                e("e0", "t", "tool"),
                e("e1", "tool", "next"),
            })

            local launched, c = launch(id, { name = "bluebird" })
            local dataflow_id = tostring((launched :: Map).dataflow_id or "")
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_SUCCESS)
            local result = output_for(c, dataflow_id).result :: Map
            test.eq(result.success, false)
            test.eq(result.error, "lead not found")
            test.eq(result.code, "lead_not_found")
            test.eq(result.lead_id, "lead-7")
        end)

        test.it("keeps an unwired generic Failed port fatal", function()
            local id = wid()
            apply_and_publish(id, {
                fixture("t"),
                fn("fail", { ref = "app:engine_item_or_fail" }),
            }, {
                e("e0", "t", "fail"),
            })

            local launched, c = launch(id, { name = "bluebird", fail = true })
            local dataflow_id = tostring((launched :: Map).dataflow_id or "")
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_FAILURE)
            local reason = ((nodes_by_def(dataflow_id).fail :: Map).metadata :: Map).error :: Map
            test.eq(tostring(reason.code), "FUNCTION_EXECUTION_FAILED")
            test.contains(tostring(reason.message), "intentional item failure: bluebird")
        end)

        test.it("fails the run with the block error reason when an unrouted role error port fires", function()
            local owner = "run-code-unrouted-" .. uuid_v4()
            local created = select(1, call_as(owner, {
                op = "workflow_create_and_publish",
                title = "Run Code unrouted failure",
                nodes = {
                    { id = "start", kind = "start", title = "Start", config = {
                        input_schema = { type = "object", additionalProperties = true },
                    } },
                    { id = "code", kind = "block", ref = "app:block.engine_run_code", title = "Run Code", config = {} },
                    { id = "finish", kind = "finish", title = "Finish", config = {
                        output_schema = { type = "object", additionalProperties = true },
                    } },
                },
                edges = {
                    { id = "e0", source_id = "start", target_id = "code" },
                    { id = "ok", source_id = "code", source_port = "result", target_id = "finish" },
                },
            })) :: Map
            test.is_true(created.success, tostring(created.error))
            local wf_id = tostring(created.workflow_id or "")

            local invoked = select(1, call_as(owner, {
                op = "workflow_traits_invoke",
                workflow_id = wf_id,
                input = { fail = true, kind = "timeout", message = "Code execution exceeds the 5-second limit." },
            })) :: Map
            test.is_true(invoked.success, tostring(invoked.error))
            local tool_res = invoked.result :: Map
            test.not_nil(tool_res)
            test.is_false(tool_res.success)
            test.contains(tostring(tool_res.error), "timeout")
            test.contains(tostring(tool_res.error), "Code execution exceeds the 5-second limit.")
            test.not_nil(tool_res.run_id)

            local list, list_err = runs.list_runs(wf_id)
            test.is_nil(list_err)
            local row = (list :: { Map })[1]
            test.not_nil(row)
            test.eq(tostring(row.run_id), tostring(tool_res.run_id))
            test.eq(tostring(row.status), "failed")
            test.contains(tostring(row.error), "timeout")
            test.contains(tostring(row.error), "Code execution exceeds the 5-second limit.")
        end)

        test.it("follows a connected role error branch and completes the run", function()
            local owner = "run-code-routed-" .. uuid_v4()
            local created = select(1, call_as(owner, {
                op = "workflow_create_and_publish",
                title = "Run Code routed failure",
                nodes = {
                    { id = "start", kind = "start", title = "Start", config = {
                        input_schema = { type = "object", additionalProperties = true },
                    } },
                    { id = "code", kind = "block", ref = "app:block.engine_run_code", title = "Run Code", config = {} },
                    { id = "recover", kind = "block", ref = "app:block.engine_compose_brief", title = "Recover", config = {} },
                    { id = "finish", kind = "finish", title = "Finish", config = {
                        output_schema = { type = "object", additionalProperties = true },
                    } },
                },
                edges = {
                    { id = "e0", source_id = "start", target_id = "code" },
                    { id = "ok", source_id = "code", source_port = "result", target_id = "finish" },
                    { id = "err", source_id = "code", source_port = "error", target_id = "recover" },
                    { id = "done", source_id = "recover", target_id = "finish" },
                },
            })) :: Map
            test.is_true(created.success, tostring(created.error))
            local wf_id = tostring(created.workflow_id or "")

            local invoked = select(1, call_as(owner, {
                op = "workflow_traits_invoke",
                workflow_id = wf_id,
                input = { fail = true, kind = "invalid", message = "bad script" },
            })) :: Map
            test.is_true(invoked.success, tostring(invoked.error))

            local list, list_err = runs.list_runs(wf_id)
            test.is_nil(list_err)
            local row = (list :: { Map })[1]
            test.not_nil(row)
            test.eq(tostring(row.status), "completed")
        end)

        test.it("fails a single-block workflow with no Finish boundary when its role error port fires", function()
            local id = wid()
            apply_and_publish(id, {
                { id = "code", kind = "block", ref = "app:block.engine_run_code", title = "Run Code", config = {} },
            }, {})

            local launched, c = launch(id, { fail = true, kind = "timeout", message = "Code execution exceeds the 5-second limit." })
            local dataflow_id = tostring((launched :: Map).dataflow_id or "")
            local run_id = tostring((launched :: Map).run_id or "")
            test.eq(wait_terminal(c, dataflow_id), consts.STATUS.COMPLETED_FAILURE)

            local run = sc.wait_run_terminal(id, run_id)
            test.eq(tostring(run.status), types.RUN_STATUS.FAILED)
            test.contains(tostring(run.error), "timeout")
            test.contains(tostring(run.error), "Code execution exceeds the 5-second limit.")
        end)

        test.it("completes the run when an ordinary conditional port like Reject is unconnected", function()
            local owner = "review-reject-unrouted-" .. uuid_v4()
            local created = select(1, call_as(owner, {
                op = "workflow_create_and_publish",
                title = "Review reject unrouted",
                nodes = {
                    { id = "start", kind = "start", title = "Start", config = {
                        input_schema = { type = "object", additionalProperties = true },
                    } },
                    { id = "review", kind = "block", ref = "app:block.engine_review_outcome", title = "Review", config = {} },
                    { id = "finish", kind = "finish", title = "Finish", config = {
                        output_schema = { type = "object", additionalProperties = true },
                    } },
                },
                edges = {
                    { id = "e0", source_id = "start", target_id = "review" },
                    { id = "approved", source_id = "review", source_port = "then", target_id = "finish" },
                },
            })) :: Map
            test.is_true(created.success, tostring(created.error))
            local wf_id = tostring(created.workflow_id or "")

            local invoked = select(1, call_as(owner, {
                op = "workflow_traits_invoke",
                workflow_id = wf_id,
                input = { approve = false },
            })) :: Map
            test.is_true(invoked.success, tostring(invoked.error))

            local list, list_err = runs.list_runs(wf_id)
            test.is_nil(list_err)
            local row = (list :: { Map })[1]
            test.not_nil(row)
            test.eq(tostring(row.status), "completed")
        end)
    end)
end


local run_cases = test.run_cases(define_tests)
local function run_flow_control(options)
    return run_cases(options)
end

return { run_flow_control = run_flow_control }
