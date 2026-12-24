local test = require("test")
local sql = require("sql")
local time = require("time")
local registry = require("registry")
local process = require("process")
local channel = require("channel")
local worker_pool = require("worker_pool")
local coordinator = require("coordinator")
local lifecycle = require("lifecycle")
local reclaim = require("reclaim")
local clock = require("clock")
local job_fixture = require("job_fixture")
local uuid = require("uuid")

local function unavailable(err: error?): ()
    test.not_nil(err)
    test.eq((err :: error):kind(), errors.UNAVAILABLE)
    test.is_true((err :: any):retryable())
end

local function empty_claim()
    return {
        due_backlog = function() return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil end,
        claim_batch = function() return {}, nil end,
        release_unstarted = function() return false, nil end,
    }
end

local function empty_reclaim()
    return {
        reclaim_expired = function() return 0, nil end,
        reclaim_terminated = function() return 0, nil, 0 end,
        close_lost_runs = function() return 0, nil end,
    }
end

local function empty_pool_db(dbtype: string)
    return {
        type = function() return dbtype end,
        query = function() return {}, nil end,
        release = function() end,
    }
end

local function run_deadline_case(kind: string, reclaim_failure: boolean?): (integer, integer, { string })
    local event_ch = { case_receive = function(self) return self end }
    local registry_ch = { case_receive = function(self) return self end }
    local wake_ch = { case_receive = function(self) return self end }
    local timer_ch = { case_receive = function(self) return self end }
    local epoch = assert(time.parse(time.RFC3339, "1970-01-01T00:00:00Z"))
    local deadline_ms = 250
    local retry_ms = job_fixture.pool_policy().slot_retry_after_ms
    local now_ms = 0
    local selections = 0
    local timer_durations: { string } = {}
    local reclaim_calls = 0
    local wakes = 0
    local did_wake = false
    local reclaimed_job = false
    local db = {
        type = function() return sql.type.SQLITE end,
        release = function() end,
        query = function(_, statement: string)
            test.not_nil((string.find(statement, "scheduled_at", 1, true)))
            test.not_nil((string.find(statement, "lease_until", 1, true)))
            if kind == "due" then
                if now_ms < deadline_ms then
                    return { { deadline = epoch:add(deadline_ms * time.MILLISECOND):format("2006-01-02 15:04:05.000000"), kind = "due" } }, nil
                end
                return { { deadline = epoch:add((now_ms + 45000) * time.MILLISECOND):format("2006-01-02 15:04:05.000000"), kind = "lease" } }, nil
            end
            if kind == "lease" then
                if not reclaimed_job then
                    return { { deadline = epoch:add(deadline_ms * time.MILLISECOND):format("2006-01-02 15:04:05.000000"), kind = "lease" } }, nil
                end
                return { { deadline = epoch:add((now_ms + 45000) * time.MILLISECOND):format("2006-01-02 15:04:05.000000"), kind = "lease" } }, nil
            end
            if kind == "renewed" then
                if now_ms >= deadline_ms then
                    return { { deadline = epoch:add((now_ms + 45000) * time.MILLISECOND):format("2006-01-02 15:04:05.000000"), kind = "lease" } }, nil
                end
                return { { deadline = epoch:add(deadline_ms * time.MILLISECOND):format("2006-01-02 15:04:05.000000"), kind = "lease" } }, nil
            end
            return {}, nil
        end,
    }
    local gate = job_fixture.schema_gate()
    local coord = coordinator.new({
        migrations_ready = function() return true, nil end, schema_channel = gate,
        retention_schedule = job_fixture.no_retention_schedule,
        sql_get = function() return db, nil end,
        policy = function() return job_fixture.pool_policy({ worker_count_sqlite = 1,
            worker_count_postgres = 1 }), nil end,
        reclaim = {
            reclaim_expired = function()
                reclaim_calls = reclaim_calls + 1
                if reclaim_failure and reclaim_calls == 2 then
                    return 0, errors.new({kind = errors.UNAVAILABLE, message = "injected reclaim failure"})
                end
                if kind == "lease" and now_ms >= deadline_ms then reclaimed_job = true; return 1, nil end
                return 0, nil
            end,
            reclaim_terminated = function() return 0, nil, 0 end,
            close_lost_runs = function() return 0, nil end,
        },
        claim = {
            due_backlog = function()
                if kind == "due" and now_ms >= deadline_ms and not did_wake then
                    return { count = 1, oldest_age_ms = 0, overdue = 0 }, nil
                end
                return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil
            end,
        },
        pool_nudge = {
            wake_idle_pools = function(count: integer)
                if count > 0 and now_ms >= deadline_ms and not did_wake and (kind == "due" or reclaimed_job) then
                    did_wake = true
                    wakes = wakes + 1
                    return 1, nil
                end
                return 0, nil
            end,
            run = function() return 0, nil end,
        },
        process = {
            event = process.event,
            pid = function() return "deadline-coordinator" end,
            events = function() return event_ch end,
            set_options = function() end,
            listen = function() return wake_ch end,
            unlisten = function() end,
            registry = {
                CONSISTENT = process.registry.CONSISTENT,
                LOCAL = process.registry.LOCAL,
                register = function(name: string)
                    test.eq(name, "kickside.core.jobs.coordinator")
                    return true, nil
                end,
                unregister = function(name: string)
                    test.eq(name, "kickside.core.jobs.coordinator")
                    return true, nil
                end,
            },
        },
        time = {
            now = function() return epoch:add(now_ms * time.MILLISECOND) end,
            after = function(duration: string)
                timer_durations[#timer_durations + 1] = duration
                return timer_ch
            end,
        },
        channel = { select = function(cases: any)
            local gated = gate.deliver(cases); if gated then return gated end
            if cases.default == true then return { default = true } end
            selections = selections + 1
            if selections == 1 then
                test.eq(cases[#cases], timer_ch)
                now_ms = deadline_ms
                return { channel = timer_ch }
            elseif not reclaim_failure and did_wake and selections == 2 then
                test.eq(cases[#cases], timer_ch, "one-shot due watchdog must arm after waking workers")
                test.eq(timer_durations[#timer_durations], "2000ms")
                now_ms = now_ms + 2000
                return { channel = timer_ch }
            elseif reclaim_failure and selections == 2 then
                test.eq(timer_durations[#timer_durations], tostring(retry_ms) .. "ms")
                return { channel = wake_ch, value = { kind = "wake" } }
            elseif reclaim_failure and selections == 3 then
                test.eq(cases[#cases], timer_ch, "the wake must keep the pending reclaim dispatch")
                test.eq(reclaim_calls, 2, "the wake must respect the existing reclaim backoff")
                now_ms = deadline_ms + retry_ms
                return { channel = timer_ch }
            end
            return { channel = event_ch, value = { kind = process.event.CANCEL } }
        end },
        events = { subscribe = function()
            return { channel = function() return registry_ch end, close = function() end }, nil
        end },
    })
    coord.main()
    return wakes, reclaim_calls, timer_durations
end

local function define_tests()
    test.describe("job pool registry subscription failures", function()
        test.it("keeps a shared coordinator contender alive until the owner exits", function()
            local event_ch = { case_receive = function(self) return self end }
            local registrations, monitors, selections, closed = 0, 0, 0, 0
            local gate = job_fixture.schema_gate()
            local coord = coordinator.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
                retention_schedule = job_fixture.no_retention_schedule,
                sql_get = function() return empty_pool_db(sql.type.SQLITE), nil end,
                policy = function() return job_fixture.pool_policy(), nil end,
                reclaim = empty_reclaim(),
                claim = empty_claim(),
                pool_nudge = { wake_idle_pools = function() return 0, nil end, run = function() return 0, nil end },
                process = {
                    event = process.event,
                    pid = function() return "standby-coordinator" end,
                    events = function() return event_ch end,
                    set_options = function() end,
                    listen = function() return { case_receive = function(self) return self end } end,
                    unlisten = function() end,
                    monitor = function(owner: string)
                        test.eq(owner, "remote-coordinator")
                        monitors = monitors + 1
                        return true, nil
                    end,
                    registry = {
                        CONSISTENT = process.registry.CONSISTENT,
                        LOCAL = process.registry.LOCAL,
                        register = function(name: string, owner: any, scope: any)
                            test.eq(name, "kickside.core.jobs.coordinator")
                            test.is_nil(owner)
                            test.eq(scope, process.registry.CONSISTENT)
                            registrations = registrations + 1
                            if registrations == 1 then
                                return false, errors.new({ kind = errors.ALREADY_EXISTS, message = "remote owner" })
                            end
                            return true, nil
                        end,
                        lookup = function(name: string, scope: any)
                            test.eq(name, "kickside.core.jobs.coordinator")
                            test.eq(scope, process.registry.CONSISTENT)
                            return "remote-coordinator", nil
                        end,
                        unregister = function(name: string, scope: any)
                            test.eq(name, "kickside.core.jobs.coordinator")
                            test.eq(scope, process.registry.CONSISTENT)
                            return true, nil
                        end,
                    },
                },
                events = { subscribe = function()
                    return { channel = function() return { case_receive = function(self) return self end } end,
                        close = function() closed = closed + 1 end }, nil
                end },
                time = { now = function() return time.now() end, after = function() return { case_receive = function(self) return self end } end },
                channel = { select = function(cases: any)
                    local gated = gate.deliver(cases); if gated then return gated end
                    if cases.default == true then return { default = true } end
                    selections = selections + 1
                    if selections == 1 then
                        test.eq(#cases, 1)
                        test.eq(cases[1], event_ch)
                        return { channel = event_ch, value = { kind = process.event.EXIT, from = "other-coordinator" } }
                    elseif selections == 2 then
                        test.eq(#cases, 1)
                        test.eq(cases[1], event_ch)
                        return { channel = event_ch, value = { kind = process.event.EXIT, from = "remote-coordinator" } }
                    end
                    test.eq(registrations, 2)
                    return { channel = event_ch, value = { kind = process.event.CANCEL } }
                end },
            })
            local _, err = coord.main()
            test.is_nil(err)
            test.eq(registrations, 2)
            test.eq(monitors, 1)
            test.eq(selections, 3)
            test.eq(closed, 1)
        end)

        test.it("claims work committed before slot registration without a producer nudge", function()
            local db, dbtype, queue_err = job_fixture.private_queue("app:private_queue_pool_registration_and_timers_test")
            if not db or not dbtype then error("test queue unavailable: " .. tostring(queue_err)) end
            test.is_nil(queue_err)
            test.not_nil(db)
            local worker_id = "late-register-worker"
            local _, worker_err = db:execute("INSERT INTO kickside_job_worker"
                .. "(id,registry_version,last_seen_at) VALUES($1,'v1',CURRENT_TIMESTAMP)", { worker_id })
            test.is_nil(worker_err)
            local job_id, enqueue_err = lifecycle.enqueue_job(db, dbtype, {
                owner_locator = { kind = "test", id = "worker_pool_failure_test" },
                thread_id = uuid.v7(), job_type = "late-register-job" })
            test.is_nil(enqueue_err)
            test.not_nil(job_id)
            local event_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local idle_ch = { case_receive = function(self) return self end }
            local timer_ch = { case_receive = function(self) return self end }
            local clock_base = time.now()
            local now_ns, selections, sends = 0, 0, 0
            local gate = job_fixture.schema_gate()
            local root = worker_pool.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
                retention_schedule = job_fixture.no_retention_schedule,
                sql_get = function() return {
                    type = function() return db:type() end,
                    query = function(_, ...) return db:query(...) end,
                    begin = function() return db:begin() end,
                    release = function() end,
                }, nil end,
                policy = function() return job_fixture.pool_policy({ worker_count_sqlite = 1,
                    worker_count_postgres = 1 }), nil end,
                process = {
                    registry = job_fixture.process_registry("late-register-pool"),
                    event = process.event, pid = function() return "late-register-pool" end,
                    events = function() return event_ch end, set_options = function() end,
                    listen = function() return idle_ch end, unlisten = function() end,
                    spawn_linked_monitored = function() return worker_id end,
                    send = function(_, topic, message)
                        test.eq(topic, "kickside.core.jobs:worker_assign")
                        test.eq(message.job.id, job_id)
                        test.eq(message.epoch, 1)
                        sends = sends + 1
                        return true, nil
                    end,
                    cancel = function() end,
                },
                time = {
                    now = function() return clock_base:add(now_ns) end,
                    after = function() return timer_ch end,
                },
                channel = { select = function(cases)
                    local gated = gate.deliver(cases); if gated then return gated end
                    if cases.default == true then return { default = true } end
                    if #cases == 3 then
                        return { channel = event_ch, value = { kind = process.event.EXIT, from = worker_id } }
                    end
                    selections = selections + 1
                    if selections == 1 then
                        return { channel = idle_ch,
                            value = { kind = "idle", worker_id = worker_id, version = "v1", epoch = 0 } }
                    elseif selections == 2 then
                        now_ns = 2000000
                        return { channel = timer_ch }
                    end
                    return { channel = event_ch, value = { kind = process.event.CANCEL } }
                end },
                registry = { current_version = function()
                    return { id = function() return "v1" end }, nil
                end },
                events = { subscribe = function() return {
                    channel = function() return registry_ch end, close = function() end,
                } end },
            })
            root.main()
            db:release()
            test.eq(sends, 1)
        end)

        test.it("claims a committed enqueue from the pool nudge without a wait timer", function()
            local db, dbtype, queue_err = job_fixture.private_queue("app:private_queue_pool_registration_and_timers_test")
            if not db or not dbtype then error("test queue unavailable: " .. tostring(queue_err)) end
            test.is_nil(queue_err)
            test.not_nil(db)
            local worker_id = "notified-worker"
            local _, worker_err = db:execute("INSERT INTO kickside_job_worker"
                .. "(id,registry_version,last_seen_at) VALUES($1,'v1',CURRENT_TIMESTAMP)", { worker_id })
            test.is_nil(worker_err)
            local event_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local idle_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local timer_ch = { case_receive = function(self) return self end }
            local clock_base = time.now()
            local now_ns, selections, sends, timer_count = 0, 0, 0, 0
            local job_id: string? = nil
            local enqueue_err: error? = nil
            local gate = job_fixture.schema_gate()
            local root = worker_pool.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
                retention_schedule = job_fixture.no_retention_schedule,
                sql_get = function() return {
                    type = function() return db:type() end,
                    query = function(_, ...) return db:query(...) end,
                    begin = function() return db:begin() end,
                    release = function() end,
                }, nil end,
                policy = function() return job_fixture.pool_policy({ worker_count_sqlite = 1,
                    worker_count_postgres = 1 }), nil end,
                process = {
                    registry = job_fixture.process_registry("notified-pool"),
                    event = process.event, pid = function() return "notified-pool" end,
                    events = function() return event_ch end, set_options = function() end,
                    listen = function(topic)
                        return topic == "kickside.core.jobs:worker_idle" and idle_ch or wake_ch
                    end, unlisten = function() end,
                    spawn_linked_monitored = function() return worker_id end,
                    send = function(_, topic, message)
                        test.eq(topic, "kickside.core.jobs:worker_assign")
                        test.eq(message.job.id, job_id)
                        test.eq(message.epoch, 1)
                        sends = sends + 1
                        return true, nil
                    end,
                    cancel = function() end,
                },
                time = {
                    now = function() return clock_base:add(now_ns) end,
                    after = function(duration)
                        if duration == "5s" then return timer_ch end
                        timer_count = timer_count + 1
                        test.eq(sends, 1, "the pool nudge must claim before the lease timer")
                        test.is_true(tonumber(string.match(duration, "^(%d+)ms$")) > 40000)
                        return timer_ch
                    end,
                },
                channel = { select = function(cases)
                    local gated = gate.deliver(cases); if gated then return gated end
                    if cases.default == true then return { default = true } end
                    if #cases == 3 then
                        return { channel = event_ch, value = { kind = process.event.EXIT, from = worker_id } }
                    end
                    selections = selections + 1
                    if selections == 1 then
                        test.eq(#cases, 4)
                        return { channel = idle_ch,
                            value = { kind = "idle", worker_id = worker_id, version = "v1", epoch = 0 } }
                    elseif selections == 2 then
                        test.eq(timer_count, 0, "the empty pool blocks without an idle re-scan timer")
                        job_id, enqueue_err = lifecycle.enqueue_job(db, dbtype, {
                            owner_locator = { kind = "test", id = "worker_pool_failure_test" },
                            thread_id = uuid.v7(), job_type = "notified-enqueue-job" })
                        return { channel = wake_ch, value = { kind = "committed" } }
                    end
                    test.eq(sends, 1)
                    test.eq(timer_count, 0, "the node pool arms no lease expiry timer")
                    return { channel = event_ch, value = { kind = process.event.CANCEL } }
                end },
                registry = { current_version = function()
                    return { id = function() return "v1" end }, nil
                end },
                events = { subscribe = function() return {
                    channel = function() return registry_ch end, close = function() end,
                } end },
            })
            root.main()
            db:release()
            test.is_nil(enqueue_err)
            test.not_nil(job_id)
            test.eq(sends, 1)
        end)

        test.it("claims a future scheduled job at its indexed deadline", function()
            local assigned, reclaim_calls, timers = run_deadline_case("due")
            test.eq(assigned, 1)
            test.eq(reclaim_calls, 1)
            test.eq(timers[1], "250ms")
            test.eq(timers[#timers], "45000ms")
        end)

        test.it("reclaims an expired lease at its exact deadline", function()
            local assigned, reclaim_calls, timers = run_deadline_case("lease")
            test.eq(assigned, 1)
            test.eq(reclaim_calls, 2)
            test.eq(timers[1], "250ms")
            test.eq(timers[#timers], "45000ms")
        end)

        test.it("keeps the failed reclaim's backoff when an ordinary wake sees the expired lease", function()
            local assigned, reclaim_calls, timers = run_deadline_case("lease", true)
            test.eq(assigned, 1)
            test.eq(reclaim_calls, 3)
            test.eq(#timers, 3)
        end)

        test.it("reclaims an abandoned lease when coordinator wake wins selection at expiry", function()
            local queue_id = "app:private_queue_pool_registration_and_timers_test"
            local db, dbtype, queue_err = job_fixture.private_queue(queue_id)
            if not db or not dbtype then error(queue_err or "test queue unavailable") end
            local job_id = assert(lifecycle.enqueue_job(db, dbtype, {
                owner_locator = {kind = "test", id = "lease-recovery"},
                thread_id = uuid.v7(), job_type = "test.lease-recovery", parked = true,
            }))
            -- Commit an execution without a surviving owner, as after a runtime kill.
            assert(job_fixture.lease_own(db, dbtype, job_id))
            local started = time.now()
            local lease_window = 60 * time.SECOND
            assert(db:execute("UPDATE kickside_job SET lease_until=$1 WHERE id=$2",
                {clock.format(started:add(lease_window), dbtype), job_id}))

            local event_ch = {case_receive = function(self) return self end}
            local registry_ch = {case_receive = function(self) return self end}
            local wake_ch = {case_receive = function(self) return self end}
            local timer_ch = {case_receive = function(self) return self end}
            local elapsed, reclaim_calls, woken = 0, 0, 0
            local gate = job_fixture.schema_gate()
            local coord = coordinator.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
                retention_schedule = job_fixture.no_retention_schedule,
                sql_get = function() return sql.get(queue_id) end,
                policy = function() return job_fixture.pool_policy({worker_count_sqlite = 1,
                    worker_count_postgres = 1, worker_awaited_slots = 0}), nil end,
                reclaim = {
                    reclaim_expired = function(...)
                        reclaim_calls = reclaim_calls + 1
                        return reclaim.reclaim_expired(...)
                    end,
                    reclaim_terminated = reclaim.reclaim_terminated,
                    close_lost_runs = reclaim.close_lost_runs,
                },
                pool_nudge = {
                    wake_idle_pools = function(count: integer)
                        woken = woken + count
                        return count, nil
                    end,
                    run = function() return 0, nil end,
                },
                process = {
                    registry = job_fixture.process_registry("lease-recovery-coord"),
                    event = process.event, pid = function() return "lease-recovery-coord" end,
                    events = function() return event_ch end, set_options = function() end,
                    listen = function() return wake_ch end,
                    unlisten = function() end,
                },
                time = {
                    now = function() return started:add(elapsed) end,
                    after = function() return timer_ch end,
                },
                channel = {select = function(cases)
                    local gated = gate.deliver(cases); if gated then return gated end
                    if cases.default then return {default = true} end
                    if elapsed == 0 then
                        test.eq(cases[#cases], timer_ch, "the abandoned lease armed the coordinator timer at boot")
                        test.eq(reclaim_calls, 1, "boot found the lease still current")
                        elapsed = lease_window
                        -- Advance the persisted lease past the real reclaim clock while the
                        -- virtual timer becomes ready. Select the competing wake first.
                        assert(db:execute("UPDATE kickside_job SET lease_until=$1 WHERE id=$2",
                            {clock.format(started:add(-time.SECOND), dbtype), job_id}))
                        return {channel = wake_ch, value = {kind = "wake"}}
                    end
                    return {channel = event_ch, value = {kind = process.event.CANCEL}}
                end},
                events = {subscribe = function() return {
                    channel = function() return registry_ch end, close = function() end,
                } end},
            })
            local _, coord_err = coord.main()
            local rows, row_err = db:query("SELECT status, lease_token FROM kickside_job WHERE id=$1", {job_id})
            db:release()
            test.is_nil(coord_err)
            test.is_nil(row_err)
            test.eq(reclaim_calls, 2, "the ready lease must survive ordinary coordinator wake")
            test.eq(woken, 1, "reclaiming the abandoned lease wakes an idle pool")
            test.eq(rows[1].status, "pending")
            test.is_nil(rows[1].lease_token)
        end)

        test.it("rearms a stale lease timer to the renewed committed expiry", function()
            local assigned, reclaim_calls, timers = run_deadline_case("renewed")
            test.eq(assigned, 0)
            test.eq(reclaim_calls, 2)
            test.eq(timers[1], "250ms")
            test.eq(timers[#timers], "45000ms")
        end)

        test.it("leaves an idle pool blocked without a discovery timer", function()
            local event_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local idle_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local timer_ch = { case_receive = function(self) return self end }
            local selections, timer_count, drain_timers = 0, 0, 0
            local gate = job_fixture.schema_gate()
            local pool = worker_pool.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
                retention_schedule = job_fixture.no_retention_schedule,
                sql_get = function() return {
                    type = function() return sql.type.SQLITE end,
                    query = function() return {}, nil end,
                    release = function() end,
                }, nil end,
                policy = function() return job_fixture.pool_policy({ worker_count_sqlite = 1,
                    worker_count_postgres = 1 }), nil end,
                reclaim = {
                    reclaim_expired = function() return 0, nil end,
                    reclaim_terminated = function() return 0, nil, 0 end,
                    close_lost_runs = function() return 0, nil end,
                },
                claim = {
                    due_backlog = function() return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil end,
                    claim_batch = function() return {}, nil end,
                    release_unstarted = function() return false, nil end,
                },
                process = {
                    event = process.event,
                    pid = function() return "idle-pool" end,
                    events = function() return event_ch end,
                    set_options = function() end,
                    listen = function(topic: string) return topic == "kickside.core.jobs:worker_idle" and idle_ch or wake_ch end,
                    unlisten = function() end,
                    registry = { register = function() return true, nil end, unregister = function() return true, nil end },
                    spawn_linked_monitored = function() return "idle-worker" end,
                    send = function() return true, nil end,
                    cancel = function() end,
                },
                time = {
                    now = function() return { unix_nano = function() return 0 end } end,
                    after = function(duration)
                        if duration == "5s" then
                            drain_timers = drain_timers + 1
                            return timer_ch
                        end
                        timer_count = timer_count + 1
                        error("empty pool armed a timer")
                    end,
                },
                channel = { select = function(cases: any)
                    local gated = gate.deliver(cases); if gated then return gated end
                    if cases.default == true then return { default = true } end
                    if #cases == 3 then
                        return { channel = event_ch, value = { kind = process.event.EXIT, from = "idle-worker" } }
                    end
                    selections = selections + 1
                    test.eq(#cases, 4)
                    if selections == 1 then
                        return { channel = idle_ch,
                            value = { kind = "idle", worker_id = "idle-worker", version = "v1", epoch = 0 } }
                    end
                    return { channel = event_ch, value = { kind = process.event.CANCEL } }
                end },
                registry = { current_version = function() return { id = function() return "v1" end }, nil end },
                events = { subscribe = function() return {
                    channel = function() return registry_ch end, close = function() end,
                }, nil end },
            })
            pool.main()
            test.eq(selections, 2)
            test.eq(timer_count, 0)
            test.eq(drain_timers, 1)
        end)

        test.it("re-reads pool size when a version-recycling slot exits without a commit hint", function()
            local reads, spawns, selections, drained = 0, 0, 0, 0
            local cancelled: { string } = {}
            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local idle_ch = { case_receive = function(self) return self end }
            local timer_ch = { case_receive = function(self) return self end }
            local gate = job_fixture.schema_gate()
            local pool = worker_pool.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
                retention_schedule = job_fixture.no_retention_schedule,
                sql_get = function() return empty_pool_db(sql.type.POSTGRES) end,
                claim = empty_claim(),
                reclaim = empty_reclaim(),
                policy = function()
                    reads = reads + 1
                    return job_fixture.pool_policy({ worker_count_postgres = reads == 1 and 2 or 1,
                        worker_count_sqlite = 1, worker_awaited_slots = 1 }), nil
                end,
                process = {
                    registry = job_fixture.process_registry("lost-registry-hint"),
                    event = process.event, pid = function() return "lost-registry-hint" end,
                    events = function() return events_ch end,
                    set_options = function() end,
                    listen = function() return idle_ch end,
                    unlisten = function() end,
                    spawn_linked_monitored = function()
                        spawns = spawns + 1
                        return "slot-" .. tostring(spawns)
                    end,
                    cancel = function(pid) cancelled[#cancelled + 1] = pid end,
                },
                time = {
                    now = function() return { unix_nano = function() return 0 end } end,
                    after = function() return timer_ch end,
                },
                channel = { select = function(cases)
                    local gated = gate.deliver(cases); if gated then return gated end
                    if cases.default == true then return { default = true } end
                    if #cases == 3 then
                        drained = drained + 1
                        return { channel = events_ch, value = { kind = process.event.EXIT,
                            from = "slot-" .. tostring(drained + 1) } }
                    end
                    selections = selections + 1
                    if selections == 1 then
                        test.eq(#cases, 4)
                        return { channel = events_ch,
                            value = { kind = process.event.EXIT, from = "slot-1" } }
                    end
                    test.eq(reads, 2, "a lost commit hint must not retain the old pool size")
                    test.eq(cancelled[1], "slot-3")
                    return { channel = events_ch, value = { kind = process.event.CANCEL } }
                end },
                events = { subscribe = function() return {
                    channel = function() return registry_ch end, close = function() end,
                } end },
            })
            pool.main()
            test.eq(spawns, 3)
            test.eq(selections, 2)
            test.eq(drained, 2)
        end)

        test.it("returns typed UNAVAILABLE for an error or missing subscription before reading policy", function()
            for _, mode in ipairs({ "error", "missing" }) do
                local reads = 0
                local gate = job_fixture.schema_gate()
                local pool = worker_pool.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
                    retention_schedule = job_fixture.no_retention_schedule,
                    sql_get = function() reads = reads + 1; return nil end,
                    policy = function() reads = reads + 1; return nil end,
                    process = { pid = function() return "failed-subscribe" end,
                        events = function() return {} end, set_options = function() end },
                    events = { subscribe = function(system, kind)
                        test.eq(system, "registry")
                        test.eq(kind, "registry.commit")
                        if mode == "error" then
                            return nil, errors.new({ kind = errors.UNAVAILABLE, message = "bus down", retryable = true })
                        end
                        return nil, nil
                    end },
                })
                local result, err = pool.main()
                test.is_nil(result)
                unavailable(err)
                test.eq(reads, 0)
            end
        end)

    end)
end
return test.run_cases(define_tests)
