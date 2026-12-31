-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local uuid = require("uuid")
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
local wait_answers = require("wait_answers")

type Map = { [string]: any }

local sc = engine_scaffold.new({
    test = test, uuid = uuid, json = json, funcs = funcs, security = security, time = time,
    workflow = workflow, version_publish = version_publish, runs = runs, types = types,
    client = client, consts = consts, data_reader = data_reader, node_reader = node_reader,
    commit_repo = commit_repo,
})

-- The run's steps that wait, by title, once there are as many as expected.
local function waiting_steps(dataflow_id: string, expected: number): Map
    local found: Map = {}
    for _ = 1, 100 do
        local rows, err = node_reader.with_dataflow(dataflow_id):with_statuses("waiting"):all()
        test.is_nil(err)
        if #(rows or {}) == expected then
            for _, row in ipairs(rows :: { Map }) do found[tostring((row.metadata :: Map).title)] = row.node_id end
            return found
        end
        time.sleep("100ms")
    end
    error("the run " .. dataflow_id .. " does not wait at " .. tostring(expected) .. " steps")
end

local function define_tests()
    test.describe("Waiting steps a person ends", function()
        test.it("names the place its arm declares, and no other waiting step", function()
            local owner, id = "wait-answers-" .. uuid.v4(), sc.wid()
            sc.apply_and_publish(id, {
                sc.fixture("t"),
                sc.n("ask", "block", { ref = "app:block.test_external_wait", title = "Ask", config = {} }),
                sc.n("tick", "block", { ref = "app:block.test_silent_wait", title = "Tick", config = {} }),
                sc.fn("asked", { ref = "app:engine_arm_a" }),
                sc.fn("ticked", { ref = "app:engine_arm_b" }),
            }, {
                sc.e("e0", "t", "ask"),
                sc.e("e1", "t", "tick"),
                sc.e("e2", "ask", "asked", { source_port = "then" }),
                sc.e("e3", "tick", "ticked", { source_port = "then" }),
            })
            local launched = sc.launch_as(owner, id, { amount = 1 }) :: Map
            local dataflow_id = tostring(launched.dataflow_id)
            local steps = waiting_steps(dataflow_id, 2)

            local routes, err = wait_answers.routes(dataflow_id)
            test.is_nil(err)
            test.eq((routes :: Map)[steps.Ask], "/answers/" .. dataflow_id .. "/" .. tostring(steps.Ask))
            test.is_nil((routes :: Map)[steps.Tick])
        end)

        test.it("names the caller's places by the rule that accepts the answer", function()
            local me = assert(security.actor()):id()
            local function behind(person: string): Map
                return { actor_meta = { execution_identity = { authorized_by = { kind = "user", id = person } } } }
            end
            local arm = { get = function(): (any, any)
                return { meta = { answer_route = "/answers/{dataflow_id}/{signal_id}" } }, nil
            end }
            for _, case in ipairs({
                { name = "starter", actor_id = me, link = true },
                { name = "human behind a bot", actor_id = "bot", actor_context = behind(me), link = true },
                { name = "human behind a bot, stored as text", actor_id = "bot", actor_context = json.encode(behind(me)), link = true },
                { name = "another reader", actor_id = "bot", actor_context = behind("someone"), link = false },
                { name = "assignee", actor_id = "bot", assignee = me, link = true },
                { name = "starter of a step assigned to another", actor_id = me, assignee = "someone", link = false },
            }) do
                local routes, err = wait_answers.routes_for_caller(
                    { dataflow_id = "df-1", actor_id = case.actor_id, actor_context = case.actor_context },
                    { { node_id = "n-1", status = "waiting",
                        config = { arm_id = "app:arm", block_config = { assignee = case.assignee } } } }, arm)
                test.is_nil(err)
                test.eq((routes :: Map)["n-1"] == "/answers/df-1/n-1", case.link, case.name)
            end
        end)

        test.it("names nothing for a run that waits nowhere", function()
            local routes, err = wait_answers.routes(uuid.v4())
            test.is_nil(err)
            test.is_nil(next(routes :: Map))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
local function run(options)
    return run_cases(options)
end

return { run = run }
