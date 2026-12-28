-- Deterministic maintenance orchestration and boot recovery coverage.
local test = require("test")
local uuid = require("uuid")
local json = require("json")
local process = require("process")
local channel = require("channel")
local sql = require("sql")
local time = require("time")
local registry = require("registry")
local store = require("store")
local admission = require("admission")
local maintenance = require("maintenance")
local maintenance_loop = require("maintenance_loop")
local maintenance_schedule = require("maintenance_schedule")
local maintenance_wake = require("maintenance_wake")
local policy_config = require("policy_config")
local run_time = require("run_time")

type Map = { [string]: any }

local function make_driver(select_steps: any, deadlines: { any }, ticks: { any }?, options: any?): any
    local trace: { string } = {}
    local timers: { any } = {}
    local calls: { any } = {}
    local subscriptions: { any } = {}
    local inbox = { kind = "inbox" }
    local registry_channel = { kind = "registry" }
    local events = { kind = "events" }
    local function receive_case(self: any): any return { channel = self } end
    inbox.case_receive = receive_case
    registry_channel.case_receive = receive_case
    events.case_receive = receive_case
    local function channel_for(step: string, cases: { any }): any
        for _, case in ipairs(cases) do
            local source = case.channel
            if step == source.kind or (step == "timer" and source.kind == "timer") then return source end
        end
        error("requested " .. step .. " channel is not selectable")
    end
    local fake_channel = {
        select = function(cases: { any }): any
            local step = type(select_steps) == "function" and select_steps(cases)
                or table.remove(select_steps, 1)
            if not step then error("maintenance loop selected more times than scripted") end
            local selected = channel_for(step, cases)
            if step == "inbox" then
                return { channel = selected, ok = true, value = { topic = function(): string
                    return maintenance_wake.TOPIC
                end } }
            end
            if step == "events" then
                return { channel = selected, ok = true, value = { kind = "cancel" } }
            end
            if step == "registry" then
                return { channel = selected, ok = true, value = { kind = "registry.commit" } }
            end
            return { channel = selected, ok = true, value = true }
        end,
    }
    local fake_time = {
        MILLISECOND = 1000000,
        now = function(): any return {
            utc = function(self: any): any return self end,
            add = function(self: any, _duration: number): any return self end,
            format = function(_self: any, _layout: string): string return "retry-deadline" end,
        } end,
        after = function(duration: string): any
            local timer = { kind = "timer", duration = duration }
            timer.case_receive = receive_case
            timers[#timers + 1] = timer
            return timer
        end,
    }
    local fake_process = {
        event = { CANCEL = "cancel", OUTDATED = "outdated" },
        registry = {
            register = function(): (boolean, nil) trace[#trace + 1] = "register"; return true, nil end,
            unregister = function(): (boolean, nil) trace[#trace + 1] = "unregister"; return true, nil end,
        },
        inbox = function(): any return inbox end,
        events = function(): any return events end,
        upgrade = function(): () trace[#trace + 1] = "upgrade" end,
    }
    local scheduler = options and options.schedule or {
        next_deadline_ms = function(): (any, nil) return table.remove(deadlines, 1), nil end,
    }
    local deps = {
        time = fake_time,
        channel = fake_channel,
        process = fake_process,
        registry_events = {
            subscribe = function(namespace: string, topic: string): (any, nil)
                trace[#trace + 1] = "subscribe"
                subscriptions[#subscriptions + 1] = { namespace = namespace, topic = topic }
                return { channel = function(): any return registry_channel end,
                    close = function(): () trace[#trace + 1] = "close" end }, nil
            end,
        },
        maintenance_wake = { register = function(): (boolean, nil) return true, nil end,
            unregister = function(): (boolean, nil) return true, nil end, TOPIC = maintenance_wake.TOPIC },
        schedule = scheduler,
        migrations_ready = function(): (boolean, nil)
            trace[#trace + 1] = "migrations_ready"
            return true, nil
        end,
        run_time = options and options.run_time or nil,
        policy = { policy = function(): (any, nil) return { completion_initial_ms = 5000 }, nil end },
        funcs = { call = function(_entry: string, args: any): (any, nil)
            calls[#calls + 1] = args
            trace[#trace + 1] = args.recover and "boot_tick" or "tick"
            if options and options.func_call then return options.func_call(_entry, args) end
            local result = ticks and table.remove(ticks, 1) or nil
            return result or { continue_immediately = false }, nil
        end },
        logger = { named = function(): any return { warn = function(): () end } end },
    }
    return { deps = deps, trace = trace, timers = timers, calls = calls, subscriptions = subscriptions }
end

local function reserve_args(): Map
    local run_id, dataflow_id = uuid.v4(), uuid.v4()
    local payload, encode_err = json.encode({ version = 1, input = {}, commands = {},
        options = { dataflow_id = dataflow_id, metadata = { run_id = run_id } }, start_options = {} })
    if encode_err then error(tostring(encode_err)) end
    return {
        run_id = run_id, dataflow_id = dataflow_id, workflow_id = uuid.v4(), version = 1,
        trigger_kind = "manual", origin = "published", execution_identity_json =
            '{"version":2,"principal":{"kind":"user","id":"maintenance-test"}}',
        creation_payload_json = payload,
    }
end

local function rows(sql_text: string, params: { any }): { Map }
    local db, open_err = store.open_db()
    if open_err or not db then error(tostring(open_err)) end
    local result, read_err = db:query(sql_text, params)
    db:release()
    if read_err then error(tostring(read_err)) end
    return result :: { Map }
end

local function define_tests()
    test.describe("workflow maintenance owner process", function()
        test.it("exits a cancelled standby without running recovery and closes its subscription", function()
            local driver = make_driver({}, {})
            driver.deps.maintenance_wake.register = function() return nil, nil, true end
            maintenance_loop.run(driver.deps)
            test.eq(#driver.calls, 0)
            test.eq(driver.trace[1], "subscribe")
            test.eq(driver.trace[2], "close")
        end)
        test.it("handles a committed run wake in an already-running owner", function()
            local inbox = process.inbox()
            local registered, register_err = maintenance_wake.register()
            test.is_nil(register_err)
            test.is_true(registered == true)

            local args = reserve_args()
            local reservation, reserve_err = admission.reserve(args)
            test.is_nil(reserve_err)
            test.not_nil(reservation)
            local received = channel.select({ inbox:case_receive() })
            test.eq(received.value:topic(), maintenance_wake.TOPIC)
            local committed = rows("SELECT run_id FROM workflow_runs WHERE run_id=$1", { args.run_id })
            test.eq(#committed, 1, "wake was delivered before the run commit became visible")

            local unregistered, unregister_err = maintenance_wake.unregister()
            test.is_nil(unregister_err)
            test.is_true(unregistered == true)
        end)

        test.it("waits for its migrations before the boot tick", function()
            local driver = make_driver({ "events" }, { nil })
            maintenance_loop.run(driver.deps)
            test.eq(driver.trace[1], "subscribe")
            test.eq(driver.trace[2], "migrations_ready")
            test.eq(driver.trace[3], "boot_tick")
        end)
        test.it("fails the start without a tick when the process is cancelled during the wait", function()
            local driver = make_driver({}, {})
            driver.deps.migrations_ready = function(): (nil, any)
                return nil, errors.new({ kind = errors.CANCELED, message = "migration wait cancelled" })
            end
            local ok = pcall(maintenance_loop.run, driver.deps)
            test.is_false(ok)
            test.eq(#driver.calls, 0)
        end)
        test.it("fails the start without a tick when its migrations are not applied in time", function()
            local driver = make_driver({}, {})
            driver.deps.migrations_ready = function(): (nil, any)
                return nil, errors.new({ kind = errors.TIMEOUT, message = "migrations pending" })
            end
            local ok = pcall(maintenance_loop.run, driver.deps)
            test.is_false(ok)
            test.eq(#driver.calls, 0)
            test.eq(driver.trace[#driver.trace], "close")
        end)
        test.it("runs a worker tick when the owner inbox receives a committed-change wake", function()
            local driver = make_driver({ "inbox", "events" }, { nil })
            maintenance_loop.run(driver.deps)
            test.eq(#driver.calls, 2)
            test.eq(driver.calls[1].recover, true)
            test.eq(driver.calls[2].recover, false)
            test.eq(driver.trace[3], "boot_tick")
            test.eq(driver.trace[4], "tick")
        end)

        test.it("runs a worker tick when registry.commit is received", function()
            local driver = make_driver({ "registry", "events" }, { nil })
            maintenance_loop.run(driver.deps)
            test.eq(#driver.calls, 2)
            test.eq(driver.calls[1].recover, true)
            test.eq(driver.calls[2].recover, false)
            test.eq(driver.trace[1], "subscribe")
            test.eq(driver.subscriptions[1].namespace, "registry")
            test.eq(driver.subscriptions[1].topic, "registry.commit")
        end)

        test.it("retries a failed boot maintenance tick from its exact retry timer", function()
            local retry_delays = { 1000, 0 }
            local failed_once = false
            local driver = make_driver({ "timer", "events" }, { nil, nil }, nil, {
                run_time = { until_ms = function(_deadline: string): (number, nil)
                    return table.remove(retry_delays, 1) or 0, nil
                end },
                func_call = function(_entry: string, _args: any): (any?, any?)
                    if not failed_once then failed_once = true; return nil, "simulated maintenance failure" end
                    return { continue_immediately = false }, nil
                end,
            })
            maintenance_loop.run(driver.deps)
            test.eq(#driver.calls, 2)
            test.eq(driver.calls[1].recover, true)
            test.eq(driver.calls[2].recover, true)
            test.eq(#driver.timers, 1)
            test.eq(driver.timers[1].duration, "1000ms")
        end)

        test.it("waits for the retry deadline when failed retention is still overdue", function()
            local driver = make_driver({ "events" }, { 0 }, nil, {
                run_time = { until_ms = function(_deadline: string): (number, nil) return 1000, nil end },
                func_call = function(): (any?, error?)
                    return nil, errors.new({ kind = errors.CONFLICT, retryable = true,
                        message = "Dataflow family is active" })
                end,
            })
            maintenance_loop.run(driver.deps)
            test.eq(driver.timers[1].duration, "1000ms")
        end)

        test.it("fires the earliest exact deadline once and rearms from the next schedule", function()
            local driver = make_driver({ "timer", "events" }, { 1250, 3000 })
            maintenance_loop.run(driver.deps)
            test.eq(#driver.calls, 2)
            test.eq(driver.calls[1].recover, true)
            test.eq(driver.calls[2].recover, false)
            test.eq(#driver.timers, 2)
            test.eq(driver.timers[1].duration, "1250ms")
            test.eq(driver.timers[2].duration, "3000ms")
            test.eq(driver.trace[1], "subscribe", "registry events must be subscribed before boot recovery")
        end)

        test.it("arms due and overdue work with a positive timer duration", function()
            for _, deadline in ipairs({ 0, -5, 0.5 }) do
                local driver = make_driver({ "timer", "events" }, { deadline, 3000 })
                maintenance_loop.run(driver.deps)
                test.eq(driver.timers[1].duration, "1ms")
                test.eq(#driver.calls, 2)
                test.eq(driver.calls[2].recover, false)
            end
        end)

        test.it("creates no timer when no work has a pending deadline", function()
            local driver = make_driver({ "events" }, { nil })
            maintenance_loop.run(driver.deps)
            test.eq(#driver.calls, 1)
            test.eq(driver.calls[1].recover, true)
            test.eq(#driver.timers, 0)
        end)

        test.it("boot recovery publishes a persisted terminal event after restart", function()
            local args = reserve_args()
            local reservation, reserve_err = admission.reserve(args)
            test.is_nil(reserve_err)
            test.not_nil(reservation)
            local db, open_err = store.open_db()
            test.is_nil(open_err)
            local _, update_err = db:execute([[UPDATE workflow_runs SET status='completed', finished_at=$1,
                completion_check_at=NULL,  terminal_event_pending=TRUE,
                terminal_event_check_at='2000-01-01T00:00:00Z', public_meta_refreshed_at=$1 WHERE run_id=$2]],
                { (reservation :: Map).row.started_at, args.run_id })
            db:release()
            test.is_nil(update_err)

            local published: { any } = {}
            local fake_client = {}
            function fake_client:get_status(): (any, nil) error("publication must not read the engine") end
            function fake_client:create_workflow(): (any, nil) error("publication must not create a flow") end
            function fake_client:activate(): (any, nil) error("publication must not start a flow") end
            function fake_client:release(): (any, nil) error("publication must not start a flow") end
            function fake_client:wait(): (any, nil) error("publication must not execute a flow") end
            function fake_client:output(): (any, nil) error("publication must not read output") end
            local owner = maintenance.new({ client_new = function(): (any, nil) return fake_client, nil end,
                append_event = function(_workflow: string, event: any): (boolean, nil)
                    published[#published + 1] = event
                    return true, nil
                end })
            local result, tick_err = owner.tick(nil, args.run_id, true)
            test.is_nil(tick_err)
            test.eq((result :: Map).published, 1)
            test.eq(#published, 1)
            local pending = rows("SELECT terminal_event_pending,creation_payload_json FROM workflow_runs WHERE run_id=$1", { args.run_id })
            test.is_true(pending[1].terminal_event_pending == false or tonumber(pending[1].terminal_event_pending) == 0)
            test.is_nil(pending[1].creation_payload_json, "acknowledge_event must clear creation_payload_json after settlement")
        end)

        test.it("schedules the earliest persisted completion, publication, or retention deadline", function()
            local completion_args, publication_args, retention_args = reserve_args(), reserve_args(), reserve_args()
            for _, args in ipairs({ completion_args, publication_args, retention_args }) do
                local reservation, reserve_err = admission.reserve(args)
                test.is_nil(reserve_err)
                test.not_nil(reservation)
            end
            local settings, settings_err = policy_config.policy()
            test.is_nil(settings_err)
            local retention_ms = settings.retention_runs_days * 24 * 60 * 60 * 1000

            local function execute(sql_text: string, params: { any }): ()
                local db, open_err = store.open_db()
                if open_err or not db then error(tostring(open_err)) end
                local _, execute_err = db:execute(sql_text, params)
                db:release()
                if execute_err then error(tostring(execute_err)) end
            end

            local scenarios = {
                { completion = "1900-01-01T00:00:00Z", publication = "1901-01-01T00:00:00Z",
                    retention = "1902-01-01T00:00:00Z", earliest = "1900-01-01T00:00:00Z" },
                { completion = "1901-01-01T00:00:00Z", publication = "1900-01-01T00:00:00Z",
                    retention = "1902-01-01T00:00:00Z", earliest = "1900-01-01T00:00:00Z" },
                { completion = "1901-01-01T00:00:00Z", publication = "1902-01-01T00:00:00Z",
                    retention = "1900-01-01T00:00:00Z", earliest = "1900-01-01T00:00:00Z" },
            }
            for _, scenario in ipairs(scenarios) do
                local retention_finished_at, finish_err = run_time.after_ms(scenario.retention, -retention_ms)
                test.is_nil(finish_err)
                execute("UPDATE workflow_runs SET status='running',completion_check_at=$1 WHERE run_id=$2",
                    { scenario.completion, completion_args.run_id })
                execute([[UPDATE workflow_runs SET status='completed',completion_check_at=NULL,
                    terminal_event_pending=TRUE,terminal_event_check_at=$1,
                    finished_at='1903-01-01T00:00:00Z' WHERE run_id=$2]],
                    { scenario.publication, publication_args.run_id })
                execute([[UPDATE workflow_runs SET status='completed',completion_check_at=NULL,
                    terminal_event_pending=FALSE,terminal_event_check_at=NULL,
                    finished_at=$1 WHERE run_id=$2]],
                    { retention_finished_at, retention_args.run_id })

                local expected_ms, expected_err = run_time.until_ms(scenario.earliest)
                test.is_nil(expected_err)
                local actual_ms, schedule_err = maintenance_schedule.next_deadline_ms()
                test.is_nil(schedule_err)
                test.is_true(actual_ms ~= nil)
                test.is_true(math.abs((actual_ms :: number) - (expected_ms :: number)) < 1000,
                    "scheduler did not choose " .. scenario.earliest)
            end

            execute("UPDATE workflow_runs SET status='running',completion_check_at='2099-01-01T00:00:00Z' WHERE run_id=$1",
                { completion_args.run_id })
            execute([[UPDATE workflow_runs SET terminal_event_check_at='2099-01-01T00:00:00Z'
                WHERE run_id=$1]], { publication_args.run_id })
            execute([[UPDATE workflow_runs SET finished_at=$1 WHERE run_id=$2]],
                { run_time.after_ms("2099-01-01T00:00:00Z", -retention_ms), retention_args.run_id })
        end)

        test.it("boot recovers due completion rows across multiple maintenance batches", function()
            local workflow_id = uuid.v4()
            for _ = 1, 101 do
                local args = reserve_args()
                args.workflow_id = workflow_id
                args.trigger_id = uuid.v4()
                args.dedup_key = uuid.v4()
                local reservation, reserve_err = admission.reserve(args)
                test.is_nil(reserve_err)
                test.not_nil(reservation)
                local db, open_err = store.open_db()
                test.is_nil(open_err)
                local _, update_err = db:execute([[UPDATE workflow_runs SET started_at='1900-01-01T00:00:00Z',
                    completion_check_at='1900-01-01T00:00:00Z' WHERE run_id=$1]], { args.run_id })
                db:release()
                test.is_nil(update_err)
            end

            local fake_client = {}
            local observed = 0
            function fake_client:get_status(_dataflow: string): (any, nil)
                observed = observed + 1
                return "running", nil
            end
            function fake_client:activate(): (any, nil) error("running flow must not start again") end
            function fake_client:release(): (any, nil) error("running flow must not start again") end
            function fake_client:create_workflow(): (any, nil) error("running flow must not be recreated") end
            function fake_client:wait(): (any, nil) error("running flow must not execute again") end
            function fake_client:output(): (any, nil) return {}, nil end
            local owner = maintenance.new({ client_new = function(): (any, nil) return fake_client, nil end })
            local driver = make_driver(function(_cases: { any }): string
                local pending = rows([[SELECT run_id FROM workflow_runs WHERE workflow_id=$1
                    AND status IN ('pending','running') AND completion_check_at <= $2]],
                    { workflow_id, admission.now() })
                return #pending > 0 and "timer" or "events"
            end, {}, nil, {
                schedule = maintenance_schedule,
                func_call = function(_entry: string, args: any): (any?, any?)
                    return owner.worker(args)
                end,
            })
            maintenance_loop.run(driver.deps)

            test.is_true(#driver.calls >= 2, "boot completion recovery did not cross a batch boundary")
            test.eq(driver.calls[1].recover, true)
            for index = 2, #driver.calls do test.eq(driver.calls[index].recover, false) end
            test.is_true(observed >= 101)
            local recovered = rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1 AND status='running'",
                { workflow_id })
            test.eq(#recovered, 101)
        end)

        test.it("enforces per-workflow count cap with grace period while preserving active and pending-event runs", function()
            local original_version = assert(registry.current_version())
            local policy_entry = assert(registry.get("kickside.workflows:policy"))
            local workflow_id = uuid.v4()
            local ok, err = pcall(function()
                -- Drain any expired rows left by earlier tests in this shared harness DB.
                repeat
                    local drained, drain_err = maintenance.prune_terminal(100)
                    test.is_nil(drain_err, tostring(drain_err))
                until (drained or 0) == 0

                -- Set a tight count cap of 2 and 15m grace period via registry policy
                local encoded_meta = assert(json.encode(policy_entry.meta))
                local meta = assert(json.decode(encoded_meta))
                meta.retention.runs = "30d"
                meta.retention.max_runs_per_workflow = 2
                meta.retention.count_cap_min_age = "15m"
                local changes = assert(registry.snapshot()):changes()
                changes:update({ id = policy_entry.id, kind = policy_entry.kind, meta = meta, data = policy_entry.data })
                assert(changes:apply())

                local function exec_sql(stmt: string, params: { any })
                    local db, open_err = store.open_db()
                    test.is_nil(open_err)
                    local _, ex_err = db:execute(stmt, params)
                    db:release()
                    test.is_nil(ex_err, tostring(ex_err))
                end

                exec_sql("INSERT INTO workflow_def_state (workflow_id, terminal_runs) VALUES ($1, $2)", { workflow_id, 6 })
                local now = time.now():utc()
                local function seed_run(status: string, offset_sec: number, event_pending: boolean): string
                    local args = reserve_args()
                    args.workflow_id = workflow_id
                    args.trigger_id = uuid.v4()
                    args.dedup_key = uuid.v4()
                    local res, res_err = admission.reserve(args)
                    test.is_nil(res_err)
                    test.not_nil(res)
                    local ts = now:add(offset_sec * time.SECOND):format(time.RFC3339)
                    if status == "running" or status == "pending" then
                        exec_sql("UPDATE workflow_runs SET status=$1,started_at=$2,completion_check_at='2099-01-01T00:00:00Z' WHERE run_id=$3",
                            { status, ts, args.run_id })
                    else
                        local pending_val: any = event_pending
                        local db, _ = store.open_db()
                        if db and db:type() == sql.type.SQLITE then pending_val = event_pending and 1 or 0 end
                        if db then db:release() end
                        exec_sql([[UPDATE workflow_runs SET status=$1,started_at=$2,finished_at=$2,
                            completion_check_at=NULL,terminal_event_pending=$3,
                            terminal_event_check_at=$4,dataflow_id=$5 WHERE run_id=$6]],
                            { status, ts, pending_val, event_pending and "2099-01-01T00:00:00Z" or sql.NULL,
                              event_pending and args.dataflow_id or sql.NULL, args.run_id })
                    end
                    return args.run_id
                end

                -- 3 old settled runs (past 15m grace, within 30d age cap) -> eligible for count cap
                local old1 = seed_run("completed", -3600, false)
                local old2 = seed_run("failed", -3000, false)
                local old3 = seed_run("completed", -2400, false)
                -- 2 fresh settled runs (within 15m grace) -> protected by count_cap_min_age
                local fresh1 = seed_run("completed", -120, false)
                local fresh2 = seed_run("completed", -60, false)
                -- 1 settled run with terminal_event_pending=TRUE -> NEVER pruned
                local unpub = seed_run("completed", -7200, true)
                -- 1 active running run -> NEVER pruned
                local active = seed_run("running", -7200, false)

                -- Count cap is 2; terminal_runs is 6 -> excess is 4, but only 3 runs are past grace.
                local pruned, prune_err = maintenance.prune_terminal(100)
                test.is_nil(prune_err, tostring(prune_err))
                test.eq(pruned, 3, "count cap must prune only the 3 oldest runs past count_cap_min_age")

                local remaining = rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { workflow_id })
                local kept: { [string]: boolean } = {}
                for _, r in ipairs(remaining) do kept[tostring(r.run_id)] = true end
                test.is_nil(kept[old1])
                test.is_nil(kept[old2])
                test.is_nil(kept[old3])
                test.is_true(kept[fresh1], "fresh run inside grace period must remain")
                test.is_true(kept[fresh2], "fresh run inside grace period must remain")
                test.is_true(kept[unpub], "terminal_event_pending run must never be pruned")
                test.is_true(kept[active], "active running run must never be pruned")

                local def_state = rows("SELECT terminal_runs FROM workflow_def_state WHERE workflow_id=$1", { workflow_id })
                test.eq(tonumber(def_state[1].terminal_runs), 3)

                -- Still over cap (terminal_runs=3 > 2), waiting on fresh1's grace period:
                -- next_deadline_ms must schedule at fresh1.finished_at + 15m (~13m from now, not 30d).
                local wait_ms, sched_err = maintenance_schedule.next_deadline_ms()
                test.is_nil(sched_err, tostring(sched_err))
                test.not_nil(wait_ms)
                test.is_true((wait_ms :: number) > 0 and (wait_ms :: number) <= 15 * 60 * 1000,
                    "count-cap grace deadline must wake within 15m, got " .. tostring(wait_ms))

                -- Reclaim SQLite pages helper is safe on both SQLite and Postgres
                local db, open_err = store.open_db()
                test.is_nil(open_err)
                local dbtype = db:type()
                db:release()
                local ran_vac, vac_err = admission.reclaim_sqlite_pages(32)
                test.is_nil(vac_err, tostring(vac_err))
                test.eq(ran_vac, dbtype == sql.type.SQLITE)

                -- Clean up test rows so subsequent tests see a clean state
                exec_sql("DELETE FROM workflow_runs WHERE workflow_id=$1", { workflow_id })
                exec_sql("DELETE FROM workflow_def_state WHERE workflow_id=$1", { workflow_id })
            end)
            assert(registry.apply_version(original_version))
            if not ok then error(err, 0) end
        end)
    end)
end

return test.run_cases(define_tests)
