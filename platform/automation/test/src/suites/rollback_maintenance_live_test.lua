-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local json = require("json")
local time = require("time")
local channel = require("channel")
local process = require("process")
local funcs = require("funcs")
local logger = require("logger")
local component = require("component")
local upgrade = require("engine_upgrade")
local h = require("round_harness")
local deletion_worker = require("deletion_worker")
local jobs = require("jobs")

type Map = { [string]: any }
local KIND = "kickside.automation.agent.fixture:automation_type"

local function wait_until(check: () -> boolean, message: string): ()
    local ticker, ticker_err = time.ticker("10ms")
    test.is_nil(ticker_err, tostring(ticker_err))
    local ticks = ticker:response()
    local deadline = time.after("15s")
    while not check() do
        local selected = channel.select({ticks:case_receive(), deadline:case_receive()})
        if selected.channel == deadline then
            ticker:stop()
            test.fail(message)
            return
        end
    end
    ticker:stop()
end

-- An accepted deletion can have a terminal job and a current rollback chain.
local function dead_deletion(env: Map, id: string): string
    local result, err = env.caller:call("kickside.automation.agent:automations_manage", {action = "uninstall", id = id})
    test.is_nil(err, tostring(err))
    test.is_true(result.success, json.encode(result))
    local deletions = h.query("UPDATE kickside_job SET status='dead',attempts=1,last_error='no handler registered for target'"
        .. " WHERE owner_kind='component' AND owner_id=$1 RETURNING id", {id})
    test.eq(#deletions, 1)
    return deletions[1].id :: string
end

return {run = test.run_cases(function()
    test.describe("rollback maintenance with live deletion workers", function()
        local worker: string? = nil
        local held_job: Map? = nil
        test.after_each(function()
            if held_job then
                local _, err = jobs.complete(held_job.id,
                    {token = held_job.lease_token, execution_seq = held_job.execution_seq}, {})
                held_job = nil
                test.is_nil(err, tostring(err))
            end
            if worker then
                -- Drain work left by a failed assertion before the next case
                -- starts its idle pool. This notice is outside the assertion.
                local _, err = jobs.nudge_workers()
                test.is_nil(err, tostring(err))
                wait_until(function(): boolean
                    return #h.query("SELECT id FROM kickside_job WHERE job_type='kickside.component:delete_worker'"
                        .. " AND status IN ('pending','running')", {}) == 0
                end, "deletion fixture drains before pool shutdown")
                h.stop_worker(worker)
                worker = nil
            end
        end)

        local function start_idle_pool(probe_key: string): ()
            local before, health_err = jobs.health()
            test.is_nil(health_err, tostring(health_err))
            local previous_workers: {[string]: boolean} = {}
            for _, slot in ipairs(before.workers) do previous_workers[slot.id] = true end

            worker = h.start_worker()
            local probe_id = h.await_worker_pass(probe_key)
            wait_until(function(): boolean
                local probe, probe_err = jobs.get_job(probe_id)
                test.is_nil(probe_err, tostring(probe_err))
                if probe.status ~= "done" then return false end

                local health, err = jobs.health()
                test.is_nil(err, tostring(err))
                local ready = false
                for _, slot in ipairs(health.workers) do
                    if slot.healthy and not previous_workers[slot.id] then
                        if slot.current_job_id ~= nil then return false end
                        ready = true
                    end
                end
                return ready
            end, "the new Jobs pool settles the probe and becomes idle")
            local pid = process.registry.lookup("kickside.core.jobs.worker_pool", process.registry.CONSISTENT)
            test.eq(pid, worker, "the same pool remains registered after the probe")
        end

        test.it("wakes an idle pool after maintenance commits an accepted deletion", function()
            local env = h.setup("rollback_idle", KIND)
            local deletion_id = dead_deletion(env, env.automation_id)
            local unrelated, enqueue_err = jobs.enqueue({namespace = "automation-live-test", scope = "process",
                key = env.owner, job_type = "kickside.automation:round_live_probe",
                owner_locator = {kind = "test", id = env.owner}, immutable_payload = {}})
            test.is_nil(enqueue_err, tostring(enqueue_err))
            held_job = h.lease_job(unrelated.id)

            start_idle_pool(env.owner)
            local deletion, read_err = jobs.get_job(deletion_id)
            test.is_nil(read_err, tostring(read_err))
            test.eq(deletion.status, "dead", "startup leaves the deletion parked")

            local result, err = funcs.new():call("kickside.automation:rollback_upgrade")
            test.is_nil(err, tostring(err))
            test.eq(result.status, "success", json.encode(result))
            local deleted, delete_err = deletion_worker.await(env.automation_id)
            test.is_nil(delete_err, tostring(delete_err))
            test.is_true(deleted, "maintenance wakes the existing idle pool without another enqueue")
            local held, held_err = jobs.get_job(unrelated.id)
            test.is_nil(held_err, tostring(held_err))
            test.eq(held.status, "running", "the unrelated lease stays active through deletion")
        end)

        test.it("visits every deletion when workers remove the previous page", function()
            local env = h.setup("rollback_pages", KIND)
            local ids: {string} = {env.automation_id}
            for _ = 2, 101 do
                local result, err = env.caller:call("kickside.automation.agent:automations_manage",
                    {action = "install", type = KIND, input = {}})
                test.is_nil(err, tostring(err))
                test.is_true(result.success, json.encode(result))
                ids[#ids + 1] = result.id :: string
            end
            for _, id in ipairs(ids) do dead_deletion(env, id) end
            start_idle_pool(env.owner)
            local previous: {Map} = {}
            local pages = 0
            local engine: any = {}
            upgrade.attach(engine, {
                automation_db = {},
                registry = {find = function(): (any, any) return {{id = KIND}}, nil end},
                funcs = funcs, logger = logger,
                component = {list_system = function(filter: any): (any, any)
                    filter.component_ids = ids
                    -- Isolate paging from the independent post-commit notice guard.
                    if #previous > 0 then
                        local _, nudge_err = jobs.nudge_workers()
                        test.is_nil(nudge_err, tostring(nudge_err))
                    end
                    for _, row in ipairs(previous) do
                        local deleted, err = deletion_worker.await(row.component_id)
                        test.is_nil(err, tostring(err))
                        test.is_true(deleted)
                    end
                    local rows, err = component.list_system(filter)
                    previous = rows or {}
                    if #previous > 0 then pages = pages + 1 end
                    return rows, err
                end},
            }, {})
            local report, err = engine.upgrade_rollbacks()
            test.is_nil(err, tostring(err))
            test.eq(#report.failed, 0, json.encode(report))
            test.eq(report.current, 101, "maintenance visits the page after deleted rows")
            test.eq(pages, 2)
            for _, id in ipairs(ids) do
                local deleted, delete_err = deletion_worker.await(id)
                test.is_nil(delete_err, tostring(delete_err))
                test.is_true(deleted)
            end
        end)
    end)
end)}
