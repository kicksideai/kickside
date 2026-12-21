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
local store = require("store")
local admission = require("admission")

type Map = { [string]: any }

local sc = engine_scaffold.new({
    test = test, uuid = uuid, json = json, funcs = funcs, security = security, time = time,
    workflow = workflow, version_publish = version_publish, runs = runs, types = types,
    client = client, consts = consts, data_reader = data_reader, node_reader = node_reader,
    commit_repo = commit_repo,
})

local IDENTITY = '{"version":2,"principal":{"kind":"user","id":"parked-capacity"},'
    .. '"authorized_by":{"kind":"user","id":"parked-capacity"},"captured_at":"2026-01-01T00:00:00Z"}'

local function query(statement: string, params: { any }): { any }
    local db, open_err = store.open_db()
    test.is_nil(open_err)
    local rows, err = db:query(statement, params)
    db:release()
    test.is_nil(err, tostring(err))
    return rows or {}
end

-- A run whose steps wait, delivered by the trigger, once its flow is passivated.
local function parked_run(trigger: string, waits: { string }): Map
    local id = sc.wid()
    local nodes, edges = { sc.fixture("t") }, {}
    for index, block in ipairs(waits) do
        local step, after = "wait" .. index, "after" .. index
        nodes[#nodes + 1] = sc.n(step, "block", { ref = block, title = step, config = {} })
        nodes[#nodes + 1] = sc.fn(after, { ref = "app:engine_arm_a" })
        edges[#edges + 1] = sc.e("in" .. index, "t", step, nil)
        edges[#edges + 1] = sc.e("out" .. index, step, after, { source_port = "then" })
    end
    sc.apply_and_publish(id, nodes, edges)
    local launched = sc.launch_as("parked-capacity-" .. uuid.v4(), id, { amount = 1 }) :: Map
    local dataflow_id = tostring(launched.dataflow_id)
    for _ = 1, 100 do
        local rows = query("SELECT status FROM dataflows WHERE dataflow_id=$1", { dataflow_id })
        if rows[1] and rows[1].status == "waiting" then
            query("UPDATE workflow_runs SET trigger_id=$1,trigger_kind='binding',binding_id=$1,binding_revision=1 WHERE dataflow_id=$2 RETURNING run_id",
                { trigger, dataflow_id })
            return { workflow_id = id, dataflow_id = dataflow_id }
        end
        time.sleep("100ms")
    end
    error("the run " .. dataflow_id .. " does not passivate")
end

local function reserve(trigger: string, workflow_id: string, limit: integer): (any?, any?)
    local run_id, dataflow_id = uuid.v4(), uuid.v4()
    return admission.reserve({ workflow_id = workflow_id, version = 1, trigger_id = trigger, trigger_kind = "binding",
        dedup_key = run_id, automation_revision = 1, max_active_runs = limit, run_id = run_id, dataflow_id = dataflow_id,
        execution_identity_json = IDENTITY,
        creation_payload_json = '{"version":1,"input":{},"commands":[],"options":{"dataflow_id":"' .. dataflow_id
            .. '","metadata":{"run_id":"' .. run_id .. '"}},"start_options":{}}' })
end

local PERSON, SILENT = "app:block.test_external_wait", "app:block.test_silent_wait"

local function define_tests()
    test.describe("Run slots of an automation", function()
        test.it("gives a run that waits only for a person no slot", function()
            local trigger = "automation-" .. uuid.v4()
            local parked = parked_run(trigger, { PERSON })
            local admitted, err = reserve(trigger, parked.workflow_id, 1)
            test.is_nil(err, tostring(err))
            test.not_nil(admitted.row, "the parked run holds the only slot")

            local full, full_err = reserve(trigger, parked.workflow_id, 1)
            test.is_nil(full_err, tostring(full_err))
            test.eq(full.capacity, true, "the going run holds the slot")
            query("DELETE FROM workflow_runs WHERE trigger_id=$1 RETURNING run_id", { trigger })
        end)

        test.it("counts a run again once its flow goes on", function()
            local trigger = "automation-" .. uuid.v4()
            local parked = parked_run(trigger, { PERSON })
            query("UPDATE dataflows SET status='running' WHERE dataflow_id=$1 RETURNING dataflow_id", { parked.dataflow_id })
            local result, err = reserve(trigger, parked.workflow_id, 1)
            test.is_nil(err, tostring(err))
            test.eq(result.capacity, true)
            query("DELETE FROM workflow_runs WHERE trigger_id=$1 RETURNING run_id", { trigger })
        end)

        local others: { [string]: { string } } = { ["for something else"] = { SILENT }, ["also for something else"] = { PERSON, SILENT } }
        for name, waits in pairs(others) do
            test.it("keeps the slot of a run that waits " .. name, function()
                local trigger = "automation-" .. uuid.v4()
                local parked = parked_run(trigger, waits)
                local result, err = reserve(trigger, parked.workflow_id, 1)
                test.is_nil(err, tostring(err))
                test.eq(result.capacity, true)
                query("DELETE FROM workflow_runs WHERE trigger_id=$1 RETURNING run_id", { trigger })
            end)
        end
    end)
end

local run_cases = test.run_cases(define_tests)
local function run(options)
    return run_cases(options)
end

return { run = run }
