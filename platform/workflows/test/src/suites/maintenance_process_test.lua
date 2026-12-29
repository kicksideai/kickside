-- Deterministic maintenance orchestration and boot recovery coverage.
local test = require("test")
local uuid = require("uuid")
local json = require("json")
local process = require("process")
local channel = require("channel")
local sql = require("sql")
local time = require("time")
local registry = require("registry")
local pg = require("pg")
local security = require("security")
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
    local settings_listeners: { any } = {}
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
            if step == "settings" then
                return { channel = selected, ok = true, value = { revision = 1 } }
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
        listen = function(topic: string): any
            local ch = { kind = "settings", topic = topic, closed = false }
            ch.case_receive = receive_case
            settings_listeners[#settings_listeners + 1] = ch
            return ch
        end,
        unlisten = function(ch: any): ()
            if type(ch) == "table" then ch.closed = true end
        end,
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
        registry = {
            get = function(): (nil, error)
                return nil, errors.new({ kind = errors.NOT_FOUND, message = "settings not mounted" })
            end,
            current_version = function(): (any, nil)
                return { id = function(): string return "ver-1" end }, nil
            end,
        },
        pg = {
            open = function(): (nil, nil)
                error("pg.open must not be called when settings scope is absent")
            end,
        },
    }
    return { deps = deps, trace = trace, timers = timers, calls = calls, subscriptions = subscriptions, settings_listeners = settings_listeners }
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

        test.it("paginates Lane B past 64 ineligible over-cap workflows so workflow #65 is never starved", function()
            local function exec_sql(sql_text: string, params: { any }): ()
                local db, open_err = store.open_db()
                if open_err or not db then error(tostring(open_err)) end
                local _, err = db:execute(sql_text, params)
                db:release()
                if err then error(tostring(err)) end
            end

            local db_check = assert(store.open_db())
            local pending_false: any = db_check:type() == sql.type.SQLITE and 0 or false
            db_check:release()

            local now = time.now():utc()
            local recent_ts = now:add(-60 * time.SECOND):format(time.RFC3339)
            local eligible_ts = now:add(-3600 * time.SECOND):format(time.RFC3339)

            local created_workflows: { string } = {}
            local ok, test_err = pcall(function()
                -- 64 higher-count workflows (terminal_runs = 5) whose runs are ALL inside the 15m grace period.
                for i = 1, 64 do
                    local wf = "starve-top-" .. string.format("%03d", i) .. "-" .. uuid.v4()
                    created_workflows[#created_workflows + 1] = wf
                    exec_sql("INSERT INTO workflow_def_state (workflow_id, head_seq, terminal_runs) VALUES ($1, 1, 5)", { wf })
                    for r = 1, 5 do
                        exec_sql([[INSERT INTO workflow_runs
                            (run_id, workflow_id, version, trigger_kind, status, started_at, finished_at, terminal_event_pending)
                            VALUES ($1, $2, 1, 'manual', 'completed', $3, $3, $4)]],
                            { uuid.v4(), wf, recent_ts, pending_false })
                    end
                end

                -- Workflow #65 has lower terminal_runs (4 < 5), so it sorts STRICTLY at rank #65,
                -- but its runs are aged past the 15m count_cap_min_age grace window (1h old, within 3d retention.runs).
                local wf65 = "starve-65-" .. uuid.v4()
                created_workflows[#created_workflows + 1] = wf65
                exec_sql("INSERT INTO workflow_def_state (workflow_id, head_seq, terminal_runs) VALUES ($1, 1, 4)", { wf65 })
                for r = 1, 4 do
                    exec_sql([[INSERT INTO workflow_runs
                        (run_id, workflow_id, version, trigger_kind, status, started_at, finished_at, terminal_event_pending)
                        VALUES ($1, $2, 1, 'manual', 'completed', $3, $3, $4)]],
                        { uuid.v4(), wf65, eligible_ts, pending_false })
                end

                local owner = maintenance.new({
                    policy = {
                        policy = function(): (any, nil)
                            return {
                                completion_batch = 100,
                                completion_initial_ms = 30000,
                                completion_max_ms = 300000,
                                retention_runs_days = 3,
                                retention_runs_ms = 3 * 24 * 60 * 60 * 1000,
                                retention_max_runs_per_workflow = 2,
                                retention_count_cap_min_age_ms = 15 * 60 * 1000,
                            }, nil
                        end,
                    },
                })
                local pruned, prune_err = owner.prune_terminal(10)
                test.is_nil(prune_err, tostring(prune_err))
                test.eq(pruned, 2, "workflow #65 must be pruned down from 4 to max_runs=2 despite 64 ineligible top workflows")

                local wf65_rows = rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf65 })
                test.eq(#wf65_rows, 2)
                local wf65_state = rows("SELECT terminal_runs FROM workflow_def_state WHERE workflow_id=$1", { wf65 })
                test.eq(tonumber(wf65_state[1].terminal_runs), 2)
            end)
            for _, wf in ipairs(created_workflows) do
                exec_sql("DELETE FROM workflow_runs WHERE workflow_id=$1", { wf })
                exec_sql("DELETE FROM workflow_def_state WHERE workflow_id=$1", { wf })
            end
            if not ok then error(test_err, 0) end
        end)

        test.it("threads Lane B count_cap_cursor through maintenance_loop and M.worker across ticks, preserves it across Lane A and delete failures", function()
            local function exec_sql(sql_text: string, params: { any }): ()
                local db, open_err = store.open_db()
                if open_err or not db then error(tostring(open_err)) end
                local _, err = db:execute(sql_text, params)
                db:release()
                if err then error(tostring(err)) end
            end

            local db_check = assert(store.open_db())
            local pending_false: any = db_check:type() == sql.type.SQLITE and 0 or false
            db_check:release()

            local now = time.now():utc()
            local eligible_ts = now:add(-3600 * time.SECOND):format(time.RFC3339)
            local lane_a_expired_ts = now:add(-5 * 24 * 3600 * time.SECOND):format(time.RFC3339)

            local fixed_policy = {
                policy = function(): (any, nil)
                    return {
                        completion_batch = 2,
                        completion_initial_ms = 30000,
                        completion_max_ms = 300000,
                        retention_runs_days = 3,
                        retention_runs_ms = 3 * 24 * 60 * 60 * 1000,
                        retention_max_runs_per_workflow = 2,
                        retention_count_cap_min_age_ms = 15 * 60 * 1000,
                    }, nil
                end,
            }

            local function seed_workflow(wf: string, count: integer, ts: string?): ()
                exec_sql("INSERT INTO workflow_def_state (workflow_id, head_seq, terminal_runs) VALUES ($1, 1, $2)", { wf, count })
                for _ = 1, count do
                    exec_sql([[INSERT INTO workflow_runs
                        (run_id, workflow_id, version, trigger_kind, status, started_at, finished_at, terminal_event_pending)
                        VALUES ($1, $2, 1, 'manual', 'completed', $3, $3, $4)]],
                        { uuid.v4(), wf, ts or eligible_ts, pending_false })
                end
            end

            local created_workflows: { string } = {}
            local ok, test_err = pcall(function()
                -- 1) Multi-tick cursor threading via maintenance_loop -> M.worker with a FRESH
                --    maintenance.new(...) per dispatch (simulating worker pool eviction / multi-worker)
                --    AND preserving count_cap_cursor across an intervening Lane A full-cap tick!
                local suffix = uuid.v4()
                local wf_a = "cursor-rot-a-" .. suffix
                local wf_b = "cursor-rot-b-" .. suffix
                local wf_c = "cursor-rot-c-" .. suffix
                local wf_lane_a = "cursor-lane-a-" .. suffix
                created_workflows = { wf_a, wf_b, wf_c, wf_lane_a }
                seed_workflow(wf_a, 4)
                seed_workflow(wf_b, 4)
                seed_workflow(wf_c, 4)

                local dispatch_count = 0
                local loop_driver = make_driver({ "inbox", "inbox", "events" }, { 60000, 60000, 60000 }, nil, {
                    func_call = function(_entry: string, args: any): (any?, any?)
                        dispatch_count = dispatch_count + 1
                        -- Tick 1 (boot): prunes wf_a (2 runs) and emits count_cap_cursor pointing at wf_a.
                        -- Before tick 2: re-bump wf_a AND seed 2 Lane A expired runs so tick 2 fills cap via Lane A.
                        -- Before tick 3: Lane A is empty again; tick 3 MUST resume from preserved wf_a cursor and prune wf_b!
                        if dispatch_count == 2 then
                            for _ = 1, 2 do
                                exec_sql([[INSERT INTO workflow_runs
                                    (run_id, workflow_id, version, trigger_kind, status, started_at, finished_at, terminal_event_pending)
                                    VALUES ($1, $2, 1, 'manual', 'completed', $3, $3, $4)]],
                                    { uuid.v4(), wf_a, eligible_ts, pending_false })
                            end
                            exec_sql("UPDATE workflow_def_state SET terminal_runs=4 WHERE workflow_id=$1", { wf_a })
                            seed_workflow(wf_lane_a, 2, lane_a_expired_ts)
                        end
                        -- Fresh maintenance instance per worker call proves cursor survives pool eviction!
                        local fresh_worker = maintenance.new({ policy = fixed_policy })
                        local stats, err = fresh_worker.worker({
                            limit = 2,
                            recover = false,
                            dataflow_after = args.dataflow_after,
                            count_cap_cursor = args.count_cap_cursor,
                        })
                        if err then return nil, err end
                        -- Force loop to wait on scripted inbox steps between ticks so we inspect each tick.
                        (stats :: any).continue_immediately = false
                        return stats, nil
                    end,
                })
                maintenance_loop.run(loop_driver.deps)

                test.eq(dispatch_count, 3)
                test.is_nil(loop_driver.calls[1].count_cap_cursor, "boot tick starts with nil cursor")
                test.not_nil(loop_driver.calls[2].count_cap_cursor, "tick 1 must pass count_cap_cursor to loop")
                test.eq(loop_driver.calls[2].count_cap_cursor.workflow_id, wf_a)
                test.not_nil(loop_driver.calls[3].count_cap_cursor, "Lane A full-cap tick 2 must preserve count_cap_cursor")
                test.eq(loop_driver.calls[3].count_cap_cursor.workflow_id, wf_a)
                test.eq(#rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf_lane_a }), 0,
                    "tick 2 must drain Lane A expired runs")
                test.eq(#rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf_b }), 2,
                    "tick 3 must resume from preserved count_cap_cursor and prune wf_b instead of restarting at wf_a")
                test.eq(#rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf_a }), 4,
                    "wf_a must not be re-pruned before cursor finishes scanning wf_b/wf_c")

                -- 2) Cursor non-advancement on engine_api.delete_finished failure through maintenance_loop:
                local wf_e1 = "cursor-eng-a-" .. suffix
                local wf_e2 = "cursor-eng-b-" .. suffix
                created_workflows[#created_workflows + 1] = wf_e1
                created_workflows[#created_workflows + 1] = wf_e2
                seed_workflow(wf_e1, 6)
                seed_workflow(wf_e2, 6)

                local eng_calls = 0
                local eng_policy = {
                    policy = function(): (any, nil)
                        return {
                            completion_batch = 4,
                            completion_initial_ms = 30000,
                            completion_max_ms = 300000,
                            retention_runs_days = 3,
                            retention_runs_ms = 3 * 24 * 60 * 60 * 1000,
                            retention_max_runs_per_workflow = 2,
                            retention_count_cap_min_age_ms = 15 * 60 * 1000,
                        }, nil
                    end,
                }
                local eng_driver = make_driver({ "inbox", "events" }, { 60000, 60000 }, nil, {
                    run_time = { until_ms = function(): (number, nil) return 60000, nil end },
                    func_call = function(_entry: string, args: any): (any?, any?)
                        local w = maintenance.new({
                            policy = eng_policy,
                            engine_api = {
                                RUN_HANDLERS = { "kickside.workflows.runs:resume" },
                                list_finished = function(): (any, nil) return {}, nil end,
                                delete_finished = function(): any
                                    eng_calls = eng_calls + 1
                                    if eng_calls == 1 then
                                        return errors.new({ kind = errors.UNAVAILABLE, message = "engine delete failed" })
                                    end
                                    return nil
                                end,
                            },
                        })
                        local stats, err = w.worker({
                            limit = 4,
                            recover = false,
                            count_cap_cursor = args.count_cap_cursor,
                        })
                        if err then return nil, err end
                        (stats :: any).continue_immediately = false
                        return stats, nil
                    end,
                })
                maintenance_loop.run(eng_driver.deps)
                test.eq(eng_calls, 2)
                test.is_nil(eng_driver.calls[2].count_cap_cursor,
                    "failed engine_api.delete_finished tick must not advance count_cap_cursor in maintenance_loop")
                test.eq(#rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf_e1 }), 2,
                    "retry after engine_api.delete_finished failure must still prune wf_e1, not skip past it")
                test.eq(#rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf_e2 }), 6)

                -- 3) Cursor non-advancement when the delete transaction itself fails:
                local wf_t1 = "cursor-tx-a-" .. suffix
                local wf_t2 = "cursor-tx-b-" .. suffix
                created_workflows[#created_workflows + 1] = wf_t1
                created_workflows[#created_workflows + 1] = wf_t2
                seed_workflow(wf_t1, 8)
                seed_workflow(wf_t2, 8)

                local tx_calls = 0
                local tx_policy = {
                    policy = function(): (any, nil)
                        return {
                            completion_batch = 6,
                            completion_initial_ms = 30000,
                            completion_max_ms = 300000,
                            retention_runs_days = 3,
                            retention_runs_ms = 3 * 24 * 60 * 60 * 1000,
                            retention_max_runs_per_workflow = 2,
                            retention_count_cap_min_age_ms = 15 * 60 * 1000,
                        }, nil
                    end,
                }
                local tx_admission = setmetatable({
                    transaction = function(fn: any): (any?, any?)
                        tx_calls = tx_calls + 1
                        -- In prune_terminal: tx #1 selects candidates, tx #2 deletes rows. Fail tx #2 once.
                        if tx_calls == 2 then
                            return nil, errors.new({ kind = errors.UNAVAILABLE, message = "delete tx aborted" })
                        end
                        return admission.transaction(fn)
                    end,
                }, { __index = admission })

                local tx_owner = maintenance.new({
                    policy = tx_policy,
                    admission = tx_admission,
                })

                local tx_fail_pruned, tx_fail_err, _, _, tx_fail_cursor = tx_owner.prune_terminal(6, nil)
                test.is_nil(tx_fail_pruned)
                test.not_nil(tx_fail_err)
                test.is_nil(tx_fail_cursor)
                test.is_true(errors.is(tx_fail_err, errors.UNAVAILABLE))
                test.eq(#rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf_t1 }), 8)

                local tx_retry_pruned, tx_retry_err, _, _, tx_retry_cursor = tx_owner.prune_terminal(6, tx_fail_cursor)
                test.is_nil(tx_retry_err, tostring(tx_retry_err))
                test.eq(tx_retry_pruned, 6)
                test.not_nil(tx_retry_cursor)
                test.eq((tx_retry_cursor :: any).workflow_id, wf_t1)
                test.eq(#rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf_t1 }), 2,
                    "retry after delete transaction failure must still prune wf_t1, not skip past it")
                test.eq(#rows("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { wf_t2 }), 8)
            end)
            for _, wf in ipairs(created_workflows) do
                exec_sql("DELETE FROM workflow_runs WHERE workflow_id=$1", { wf })
                exec_sql("DELETE FROM workflow_def_state WHERE workflow_id=$1", { wf })
            end
            if not ok then error(test_err, 0) end
        end)

        test.it("skips SQLite reclaim on 0-deletion recovery ticks and reclaims only when rows or orphans are deleted", function()
            local reclaim_calls = 0
            local admission_spy = setmetatable({
                reclaim_sqlite_pages = function(): (boolean, nil)
                    reclaim_calls = reclaim_calls + 1
                    return true, nil
                end,
            }, { __index = admission })

            local orphan_pages: { any } = {}
            local engine_stub = {
                RUN_HANDLERS = { "kickside.workflows.runs:resume" },
                list_finished = function(_handler: string, _after: string?, _cap: integer): (any, nil)
                    return orphan_pages, nil
                end,
                delete_finished = function(_rows: { any }, _handler: string?): nil
                    return nil
                end,
            }

            local owner = maintenance.new({
                admission = admission_spy,
                engine_api = engine_stub,
            })

            -- First tick: 0 expired runs, 0 orphans deleted -> reclaim MUST NOT run.
            local stats_zero, err_zero = owner.tick(10, "zero-delete-reclaim-test", true)
            test.is_nil(err_zero, tostring(err_zero))
            test.eq((stats_zero :: Map).pruned, 0)
            test.eq(reclaim_calls, 0, "0-deletion recovery tick must not invoke SQLite vacuum/checkpoint")

            -- Second tick: 1 unlinked orphan deleted -> reclaim MUST run once.
            orphan_pages = { { dataflow_id = "orphan-" .. uuid.v4() } }
            local stats_one, err_one = owner.tick(10, "one-orphan-reclaim-test", true)
            test.is_nil(err_one, tostring(err_one))
            test.eq((stats_one :: Map).pruned, 0)
            test.eq(reclaim_calls, 1, "recovery tick that deletes an orphan must invoke SQLite reclaim")
        end)

        test.it("wires kickside.settings:changes policies on maintenance.service and logs subscription errors cleanly", function()
            local svc = assert(registry.get("kickside.workflows.runs:maintenance.service"))
            local sec = ((svc :: any).data.lifecycle :: any).security :: any
            local pol_set: { [string]: boolean } = {}
            for _, p in ipairs(sec.policies or {}) do pol_set[tostring(p)] = true end
            test.is_true(pol_set["kickside.workflows.policy:settings_overrides_call"],
                "maintenance.service must declare kickside.workflows.policy:settings_overrides_call")
            test.is_true(pol_set["kickside.workflows.policy:settings_changes_subscribe"],
                "maintenance.service must declare kickside.workflows.policy:settings_changes_subscribe")

            -- Failure cases: lookup error, open error, join error must log warnings (never silently drop).
            local real_scope_entry = { id = "kickside.settings:changes", kind = "pg.scope", meta = {}, data = {} }
            local function run_with_settings_stubs(reg_stub: any, pg_stub: any, wake_on_settings: boolean?): ({ any }, number)
                local warns: { any } = {}
                local steps = wake_on_settings and { "settings", "events" } or { "events" }
                local driver = make_driver(steps, { 60000 })
                driver.deps.logger = {
                    named = function(): any
                        return {
                            warn = function(_self: any, msg: string, fields: any): ()
                                warns[#warns + 1] = { msg = msg, fields = fields }
                            end,
                        }
                    end,
                }
                driver.deps.registry = reg_stub
                driver.deps.pg = pg_stub
                maintenance_loop.run(driver.deps)
                return warns, #driver.calls
            end

            local lookup_warns = run_with_settings_stubs(
                { get = function(): (nil, error) return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "denied" }) end },
                { open = function(): (nil, nil) error("pg.open should not be called after lookup failure") end }
            )
            test.eq(#lookup_warns, 1)
            test.contains(lookup_warns[1].msg, "lookup failed")

            local open_warns = run_with_settings_stubs(
                { get = function(): (table, nil) return real_scope_entry, nil end },
                { open = function(): (nil, error) return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "open denied" }) end }
            )
            test.eq(#open_warns, 1)
            test.contains(open_warns[1].msg, "open failed")

            local join_released = 0
            local join_warns = run_with_settings_stubs(
                { get = function(): (table, nil) return real_scope_entry, nil end },
                { open = function(): (table, nil)
                    return {
                        join = function(): (nil, error) return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "join denied" }) end,
                        release = function(): () join_released = join_released + 1 end,
                    }, nil
                end }
            )
            test.eq(#join_warns, 1)
            test.contains(join_warns[1].msg, "subscription failed")
            test.eq(join_released, 1, "failed scope:join must release the opened pg scope handle")

            -- Happy path: joins group, listens on kickside.settings.changed via process.listen, wakes immediately,
            -- and calls leave + release on CANCEL exit without leaking handles.
            local joined_group: string? = nil
            local happy_left = 0
            local happy_released = 0
            local ok_warns, tick_count = run_with_settings_stubs(
                { get = function(): (table, nil) return real_scope_entry, nil end },
                { open = function(): (table, nil)
                    return {
                        join = function(_self: any, group: string): (boolean, nil) joined_group = group; return true, nil end,
                        leave = function(_self: any, group: string): (boolean, nil)
                            test.eq(group, "kickside.settings.subscribers")
                            happy_left = happy_left + 1
                            return true, nil
                        end,
                        release = function(): () happy_released = happy_released + 1 end,
                    }, nil
                end },
                true
            )
            test.eq(#ok_warns, 0)
            test.eq(joined_group, "kickside.settings.subscribers")
            test.eq(tick_count, 2, "boot tick + immediate wake tick on settings listener channel")
            test.eq(happy_left, 1, "CANCEL must call scope:leave before exit")
            test.eq(happy_released, 1, "CANCEL must call scope:release before exit")

            -- Listener creation failure (nil return or thrown error) MUST leave + release scope cleanly.
            for _, mode in ipairs({ "nil", "throw" }) do
                local l_warns: { any } = {}
                local l_left = 0
                local l_released = 0
                local l_driver = make_driver({ "events" }, { 60000 })
                l_driver.deps.logger = {
                    named = function(): any
                        return { warn = function(_self: any, msg: string, fields: any): () l_warns[#l_warns + 1] = { msg = msg, fields = fields } end }
                    end,
                }
                l_driver.deps.registry = { get = function(): (table, nil) return real_scope_entry, nil end }
                l_driver.deps.pg = {
                    open = function(): (table, nil)
                        return {
                            join = function(): (boolean, nil) return true, nil end,
                            leave = function(): (boolean, nil) l_left = l_left + 1; return true, nil end,
                            release = function(): () l_released = l_released + 1 end,
                        }, nil
                    end,
                }
                l_driver.deps.process.listen = function(): any
                    if mode == "throw" then error("listen boom") end
                    return nil
                end
                maintenance_loop.run(l_driver.deps)
                test.eq(#l_warns, 1, "listen failure (" .. mode .. ") must log warning")
                test.contains(l_warns[1].msg, "listener failed")
                test.eq(l_left, 1, "listen failure (" .. mode .. ") must call scope:leave")
                test.eq(l_released, 1, "listen failure (" .. mode .. ") must call scope:release")
            end

            -- Scope lifecycle across registry commits + listener channel close with bounded backoff:
            -- 1) Unrelated registry.commit keeps existing live scope (no redundant open/join/leak).
            -- 2) Scope removal (NOT_FOUND) calls unlisten + leave + release.
            -- 3) Scope re-mount opens + joins + listens cleanly.
            -- 4) Listener channel close (ok = false) unsubscribes and arms a backoff timer (NO immediate hot-spin re-open!).
            -- 5) When the backoff timer fires, it re-opens + re-joins + re-listens cleanly.
            -- 6) Final CANCEL calls unlisten + leave + release cleanly.
            local scope_present = true
            local open_calls = 0
            local join_calls = 0
            local leave_calls = 0
            local release_calls = 0
            local opens_right_after_close: integer? = nil
            local timer_armed_after_close = false
            local retry_due = false
            local re_driver = make_driver({ "registry", "registry", "registry", "settings", "timer", "events" },
                { 60000, 60000, 60000, 60000, 60000, 60000 }, nil, {
                    run_time = {
                        until_ms = function(): (number, nil)
                            return retry_due and 0 or 5000, nil
                        end,
                    },
                })
            re_driver.deps.registry = {
                get = function(): (any, any)
                    if not scope_present then
                        return nil, errors.new({ kind = errors.NOT_FOUND, message = "removed" })
                    end
                    return real_scope_entry, nil
                end,
            }
            re_driver.deps.pg = {
                open = function(): (table, nil)
                    open_calls = open_calls + 1
                    return {
                        join = function(): (boolean, nil) join_calls = join_calls + 1; return true, nil end,
                        leave = function(): (boolean, nil) leave_calls = leave_calls + 1; return true, nil end,
                        release = function(): () release_calls = release_calls + 1 end,
                    }, nil
                end,
            }
            local orig_re_select = re_driver.deps.channel.select
            local commit_idx = 0
            local saw_settings_close = false
            re_driver.deps.channel.select = function(cases: { any }): any
                if saw_settings_close and opens_right_after_close == nil then
                    -- Right after settings_ch closed, before the backoff timer fires:
                    -- open_calls MUST NOT have incremented yet (no immediate spin!),
                    -- and a 5000ms backoff timer MUST have been armed.
                    opens_right_after_close = open_calls
                    local last_timer = re_driver.timers[#re_driver.timers]
                    timer_armed_after_close = last_timer ~= nil and last_timer.duration == "5000ms"
                    retry_due = true
                end
                local picked = orig_re_select(cases)
                if picked.channel.kind == "registry" then
                    commit_idx = commit_idx + 1
                    -- commit 1: unrelated commit while present -> keep live scope (0 extra opens)
                    -- commit 2: scope removed -> unlisten + leave + release
                    -- commit 3: scope re-mounted -> open + join + listen
                    scope_present = (commit_idx ~= 2)
                elseif picked.channel.kind == "settings" then
                    -- Simulate closed settings listener channel -> unsubscribe + arm backoff timer.
                    saw_settings_close = true
                    picked.ok = false
                    picked.value = nil
                end
                return picked
            end
            maintenance_loop.run(re_driver.deps)
            test.eq(opens_right_after_close, 2,
                "settings_ch ok==false must NOT synchronously spin-reopen before backoff timer fires")
            test.is_true(timer_armed_after_close,
                "settings_ch ok==false must arm a bounded 5000ms backoff timer")
            test.eq(open_calls, 3, "must open on boot, after removal/remount, and once backoff timer fires (NOT on unrelated commit)")
            test.eq(join_calls, 3)
            test.eq(leave_calls, 3, "every joined scope must be left on removal, listener close, and CANCEL")
            test.eq(release_calls, 3, "every opened scope must be released with zero handle leaks")
            test.eq(#re_driver.settings_listeners, 3)
            for i = 1, 3 do
                test.is_true(re_driver.settings_listeners[i].closed, "listener #" .. tostring(i) .. " must be unlistened")
            end

            -- (a) Retry expiry when Settings was unmounted (NOT_FOUND) MUST NOT re-arm a 5s spin timer.
            local unmounted_present = true
            local unmount_due = false
            local unmount_driver = make_driver({ "settings", "timer", "events" }, { nil, nil, nil }, nil, {
                run_time = {
                    until_ms = function(): (number, nil)
                        return unmount_due and 0 or 5000, nil
                    end,
                },
            })
            unmount_driver.deps.registry = {
                get = function(): (any, any)
                    if not unmounted_present then
                        return nil, errors.new({ kind = errors.NOT_FOUND, message = "unmounted" })
                    end
                    return real_scope_entry, nil
                end,
            }
            unmount_driver.deps.pg = {
                open = function(): (table, nil)
                    return {
                        join = function(): (boolean, nil) return true, nil end,
                        leave = function(): (boolean, nil) return true, nil end,
                        release = function(): () end,
                    }, nil
                end,
            }
            local unmount_timers_after_not_found: integer? = nil
            local unmount_orig_select = unmount_driver.deps.channel.select
            local unmount_step = 0
            unmount_driver.deps.channel.select = function(cases: { any }): any
                unmount_step = unmount_step + 1
                if unmount_step == 2 then
                    unmount_due = true
                    unmounted_present = false
                elseif unmount_step == 3 then
                    -- After retry timer fired and saw NOT_FOUND, loop must stay idle (no 2nd 5s timer armed!).
                    unmount_timers_after_not_found = #unmount_driver.timers
                end
                local picked = unmount_orig_select(cases)
                if picked.channel.kind == "settings" then
                    picked.ok = false
                    picked.value = nil
                end
                return picked
            end
            maintenance_loop.run(unmount_driver.deps)
            test.eq(unmount_timers_after_not_found, 1,
                "retry expiry when Settings is NOT_FOUND must NOT re-arm a 5s timer loop")

            -- (b) Transient pg.open failure at boot MUST arm retry timer and succeed once timer fires.
            local boot_open_attempts = 0
            local boot_joins = 0
            local boot_due = false
            local boot_driver = make_driver({ "timer", "events" }, { 60000, 60000 }, nil, {
                run_time = {
                    until_ms = function(): (number, nil)
                        return boot_due and 0 or 5000, nil
                    end,
                },
            })
            boot_driver.deps.registry = {
                get = function(): (table, nil) return real_scope_entry, nil end,
            }
            boot_driver.deps.pg = {
                open = function(): (any, any)
                    boot_open_attempts = boot_open_attempts + 1
                    if boot_open_attempts == 1 then
                        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "pg starting" })
                    end
                    return {
                        join = function(): (boolean, nil) boot_joins = boot_joins + 1; return true, nil end,
                        leave = function(): (boolean, nil) return true, nil end,
                        release = function(): () end,
                    }, nil
                end,
            }
            local boot_orig_select = boot_driver.deps.channel.select
            boot_driver.deps.channel.select = function(cases: { any }): any
                boot_due = true
                return boot_orig_select(cases)
            end
            maintenance_loop.run(boot_driver.deps)
            test.eq(boot_driver.timers[1].duration, "5000ms",
                "transient pg.open failure at boot must arm 5000ms retry timer")
            test.eq(boot_open_attempts, 2, "retry timer must retry pg.open once due")
            test.eq(boot_joins, 1, "subsequent retry after transient boot failure must subscribe cleanly")
        end)

        test.it("wakes live maintenance_loop via real pg.open, scope:join, process.listen, and broadcast_local under settings_changes_subscribe policy", function()
            local reply_topic = "workflow.maintenance.settings_wake." .. uuid.v4()
            local ticks_ch = process.listen(reply_topic)
            local probe_pid: string? = nil

            local ok, test_err = pcall(function()
                local spawned, spawn_err = process.spawn_monitored("app:maintenance_settings_wake_probe", "app:processes", {
                    reply_pid = tostring(process.pid()),
                    reply_topic = reply_topic,
                })
                test.is_nil(spawn_err, tostring(spawn_err))
                test.not_nil(spawned)
                probe_pid = tostring(spawned)

                -- Wait for boot tick (tick #1) to confirm maintenance_loop joined kickside.settings:changes
                -- using real pg.open + scope:join + process.listen under settings_changes_subscribe policy.
                local boot_timeout = time.after("5s")
                local boot_sel = channel.select({ ticks_ch:case_receive(), boot_timeout:case_receive() })
                test.eq(boot_sel.channel, ticks_ch, "live maintenance_loop probe did not complete boot tick")
                test.eq(boot_sel.value, 1, "expected boot tick #1")

                -- Broadcast a REAL local settings change on kickside.settings:changes!
                local scope, open_err = pg.open("kickside.settings:changes")
                test.is_nil(open_err, tostring(open_err))
                test.not_nil(scope)
                local pg_scope: any = scope
                local _, bcast_err = pg_scope:broadcast_local(
                    "kickside.settings.subscribers",
                    "kickside.settings.changed",
                    { revision = 99 }
                )
                pg_scope:release()
                test.is_nil(bcast_err, tostring(bcast_err))

                -- Probe MUST wake immediately via real process.listen("kickside.settings.changed") and run tick #2.
                local wake_timeout = time.after("5s")
                local wake_sel = channel.select({ ticks_ch:case_receive(), wake_timeout:case_receive() })
                test.eq(wake_sel.channel, ticks_ch,
                    "live maintenance_loop did not wake on real pg broadcast_local(kickside.settings.changed)")
                test.eq(wake_sel.value, 2, "expected immediate wake tick #2 after real settings broadcast_local")
            end)

            if probe_pid then
                pcall(function() process.cancel(probe_pid, "2s") end)
            end
            process.unlisten(ticks_ch)
            if not ok then error(test_err, 0) end
        end)
    end)
end

local runner = test.run_cases(define_tests)

local function settings_wake_probe(args: any): ()
    local reply_pid = tostring(args.reply_pid)
    local reply_topic = tostring(args.reply_topic)
    local tick_count = 0
    -- Uses REAL pg, REAL registry, REAL process (inbox/events/listen/unlisten),
    -- REAL channel.select, and REAL registry events under maintenance.service's
    -- security policies; only worker execution/registration/schedule are stubbed.
    maintenance_loop.run({
        maintenance_wake = {
            register = function(): (boolean, nil) return true, nil end,
            unregister = function(): (boolean, nil) return true, nil end,
            TOPIC = maintenance_wake.TOPIC,
        },
        migrations_ready = function(): (boolean, nil) return true, nil end,
        schedule = {
            next_deadline_ms = function(): (number, nil) return 60000, nil end,
        },
        policy = {
            policy = function(): (any, nil) return { completion_initial_ms = 5000 }, nil end,
        },
        funcs = {
            call = function(): (any, nil)
                tick_count = tick_count + 1
                process.send(reply_pid, reply_topic, tick_count)
                return { continue_immediately = false }, nil
            end,
        },
    })
end

return {
    run = runner,
    settings_wake_probe = settings_wake_probe,
}
