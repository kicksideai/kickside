-- Claim failures reach the pool as typed errors: an occupied worker marker
-- contradicts the slot's idle notice and retires the slot, while any other
-- claim failure is retried on its backoff deadline with the slot kept.
local test = require("test")
local sql = require("sql")
local process = require("process")
local worker_pool = require("worker_pool")
local coordinator = require("coordinator")
local job_fixture = require("job_fixture")
local time = require("time")
local uuid = require("uuid")
local clock = require("clock")
local lifecycle = require("lifecycle")
local claim = require("claim")
local events = require("events")
local channel = require("channel")
local logger = require("logger")
local retention = require("retention")

local IDLE_TOPIC = "kickside.core.jobs:worker_idle"
local WORKER_ID = "claim-worker"

local function claim_failure(): error
    return (errors.new({ message = "claim batch candidates failed", kind = errors.INTERNAL }) :: error)
end

local function marker_conflict(): error
    return (errors.new({ message = "worker is not available for another claim", kind = errors.CONFLICT,
        details = { reason = "worker_marker_occupied" } }) :: error)
end

-- run_pool drives one pool root through: an idle notice, then cancellation.
-- claim_batch(call) answers each claim; due_count is the due backlog every
-- backlog read reports. The result reports what the pool did.
local function run_pool(claim_batch: (integer) -> (table[]?, error?), queued_wakes: integer?, queued_idle: integer?,
        awaited: boolean?, due_count: integer?, backlog: ((string?) -> (table?, error?))?, claim_at: string?,
        maintenance: any?, recycle: boolean?): table
    local events_ch = { case_receive = function(self) return self end }
    local registry_ch = { case_receive = function(self) return self end }
    local idle_ch = { case_receive = function(self) return self end }
    local wake_ch = { case_receive = function(self) return self end }
    local timer_ch = { case_receive = function(self) return self end }
    local outcome = { db_acquisitions = 0, backlog_reads = 0, claims = 0, cancels = 0, retired = 0, assignments = 0, timers = 0, max_drained = 0, trace = {} }
    local selections = 0
    local pending_wakes = queued_wakes or 0
    local pending_idle = queued_idle or 0
    local spare_worker = "spare-worker"
    local workers_spawned = 0
    local spare_idle = recycle == true
    local completed_epoch: integer? = nil
    local drained = 0
    local retention_driver = job_fixture.no_retention_schedule
    if maintenance then retention_driver = nil end
    local gate = job_fixture.schema_gate()
    local pool = worker_pool.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
        job_class = { awaited_types = function() return awaited and { "awaited" } or {}, nil end,
            dedicated_types = function() return {}, nil end },
        retention_schedule = retention_driver,
        jobs = maintenance and {retention_sweep = maintenance.sweep} or nil,
        sql_get = function()
            outcome.db_acquisitions = outcome.db_acquisitions + 1
            return {
            type = function() return sql.type.SQLITE end,
            query = function() outcome.trace[#outcome.trace + 1] = "deadline"; return {}, nil end,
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
            due_backlog = function(_db, _dbtype, _grace, at: string?)
                outcome.backlog_reads = outcome.backlog_reads + 1
                if backlog then return backlog(at) end
                return { count = due_count or 0, oldest_age_ms = 1000, overdue = 0 }, nil
            end,
            claim_batch = function()
                outcome.claims = outcome.claims + 1
                outcome.trace[#outcome.trace + 1] = "claim"
                local batch, err = claim_batch(outcome.claims)
                return batch, err, nil, nil, claim_at
            end,
        },
        claim_execution = { release_unstarted = function() return false, nil end },
        process = {
            event = process.event,
            pid = function() return "claim-pool" end,
            events = function() return events_ch end,
            set_options = function() end,
            listen = function(topic: string) return topic == IDLE_TOPIC and idle_ch or wake_ch end,
            unlisten = function() end,
            registry = {
                register = function() return true, nil end,
                unregister = function() return true, nil end,
            },
            spawn_linked_monitored = function()
                workers_spawned = workers_spawned + 1
                return recycle and workers_spawned == 2 and spare_worker or WORKER_ID
            end,
            send = function(_pid, _topic, offer)
                outcome.trace[#outcome.trace + 1] = "assignment"
                outcome.assignments = outcome.assignments + 1
                if recycle then completed_epoch = offer.epoch end
                return true, nil
            end,
            cancel = function() outcome.cancels = outcome.cancels + 1 end,
        },
        time = {
            now = function() return { unix_nano = function() return 0 end } end,
            after = function() outcome.timers = outcome.timers + 1; return timer_ch end,
        },
        channel = { select = function(cases: any)
            local gated = gate.deliver(cases); if gated then return gated end
            if cases.default == true then
                local receives_idle = false
                for _, case in ipairs(cases) do
                    if case == idle_ch then receives_idle = true end
                end
                if receives_idle and selections >= 1 and spare_idle then
                    spare_idle = false
                    return { channel = idle_ch, value = { kind = "idle", worker_id = spare_worker, version = "v1", epoch = 0 } }
                end
                if receives_idle and completed_epoch then
                    local epoch = completed_epoch
                    completed_epoch = nil
                    return { channel = idle_ch, value = { kind = "idle", worker_id = WORKER_ID, version = "v1", epoch = epoch } }
                end
                if receives_idle and selections >= 1 and pending_idle > 0 then
                    pending_idle = pending_idle - 1
                    return { channel = idle_ch, value = { kind = "idle", worker_id = WORKER_ID, version = "v1", epoch = 0 } }
                end
                if pending_wakes > 0 then
                    pending_wakes = pending_wakes - 1
                    drained = drained + 1
                    outcome.max_drained = math.max(outcome.max_drained, drained)
                    return { channel = wake_ch, value = { kind = "wake" } }
                end
                return { default = true }
            end
            drained = 0
            if selections == 1 and pending_wakes > 0 then
                pending_wakes = pending_wakes - 1
                return { channel = wake_ch, value = { kind = "wake" } }
            end
            if selections == 1 and pending_idle > 0 then
                pending_idle = pending_idle - 1
                return { channel = idle_ch, value = { kind = "idle", worker_id = WORKER_ID, version = "v1", epoch = 0 } }
            end
            if selections >= 1 and maintenance and maintenance.pending() then
                return { channel = timer_ch }
            end
            selections = selections + 1
            if selections > 2 then
                local exited = recycle and selections == 4 and spare_worker or WORKER_ID
                return { channel = events_ch, value = { kind = process.event.EXIT, from = exited } }
            end
            if selections == 1 then
                return { channel = idle_ch,
                    value = { kind = "idle", worker_id = WORKER_ID, version = "v1", epoch = 0 } }
            end
            -- Draining cancels every live slot; only cancels before it are the pool's decisions.
            outcome.retired = outcome.cancels
            return { channel = events_ch, value = { kind = process.event.CANCEL } }
        end },
        registry = { current_version = function()
            return { id = function() return "v1" end }, nil
        end },
        events = { subscribe = function()
            return { channel = function() return registry_ch end, close = function() end }, nil
        end },
    })
    pool.main()
    return outcome
end

local function define_tests()
    test.describe("job pool claim refusals", function()
        test.it("dispatches between bounded passes across 100000 expired runs and 100000 completed fences", function()
            local db, dbtype, db_err = job_fixture.private_queue("app:private_queue_retention_dispatch")
            test.is_nil(db_err)
            if not db then error("retention dispatch queue is unavailable") end
            local owner, id = uuid.v7(), uuid.v7()
            local _, seed_err = db:execute([[INSERT INTO kickside_job
                (id,owner_kind,owner_id,job_type,status,job_identity)
                VALUES ($1,'test',$2,'test.retention','done',$2)]], {id, owner})
            test.is_nil(seed_err)
            test.eq(job_fixture.seed_runs(db, 100000, id, owner, "2000-01-01T00:00:00Z"), 100000)
            test.eq(job_fixture.seed_completed_fences(db, 100000), 100000)
            local pending, enqueue_err = lifecycle.enqueue_job(db, dbtype, {
                owner_locator = {kind = "test", id = owner}, job_type = "test.retention",
                job_identity = {namespace = "retention", scope = owner, key = "dispatch"},
            })
            test.is_nil(enqueue_err)
            local _, worker_err = db:execute("INSERT INTO kickside_job_worker(id,registry_version) VALUES ($1,'v1')", {WORKER_ID})
            test.is_nil(worker_err)
            local deleted, run_passes, fence_passes = 0, 0, 0
            local scanning_fences = true
            local started = time.now()
            local dispatched_ms: number? = nil
            local events_ch = { case_receive = function(self) return self end }
            local registry_ch = { case_receive = function(self) return self end }
            local wake_ch = { case_receive = function(self) return self end }
            local timer_ch = { case_receive = function(self) return self end }
            local gate = job_fixture.schema_gate()
            local did_dispatch = false
            local coord = coordinator.new({
                migrations_ready = function() return true, nil end, schema_channel = gate,
                sql_get = function() return {
                    type = function() return dbtype end,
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
                claim = { due_backlog = function() return { count = 0, oldest_age_ms = 0, overdue = 0 }, nil end },
                pool_nudge = { wake_idle_pools = function() return 0, nil end, run = function() return 0, nil end },
                jobs = {
                    retention_sweep = function(job_cursor, completed_fence_cursor)
                        local stats, err = retention.sweep(db, dbtype, job_cursor, completed_fence_cursor)
                        if err then error(err) end
                        if stats.job_runs > 0 then run_passes = run_passes + 1 end
                        if completed_fence_cursor ~= false then fence_passes = fence_passes + 1 end
                        deleted = deleted + stats.job_runs
                        scanning_fences = stats.completed_fence_cursor ~= nil
                        return stats, nil
                    end,
                },
                process = {
                    event = process.event,
                    pid = function() return "retention-coordinator" end,
                    events = function() return events_ch end,
                    set_options = function() end,
                    listen = function() return wake_ch end,
                    unlisten = function() end,
                    registry = job_fixture.process_registry("retention-coordinator"),
                },
                time = {
                    now = function() return { unix_nano = function() return 0 end } end,
                    after = function() return timer_ch end,
                },
                channel = { select = function(cases: any)
                    local gated = gate.deliver(cases); if gated then return gated end
                    if cases.default == true then return { default = true } end
                    if not did_dispatch and deleted > 0 and fence_passes > 0 then
                        did_dispatch = true
                        local batch, claim_err = claim.claim_batch(db, dbtype, 1, nil, nil, {WORKER_ID})
                        test.is_nil(claim_err)
                        test.eq(#batch, 1)
                        test.eq(batch[1].id, pending)
                        dispatched_ms = time.now():sub(started):nanoseconds() / 1000000
                        test.is_true(deleted > 0 and deleted < 100000, "dispatch runs before the backlog drains")
                        test.is_true(fence_passes > 0 and scanning_fences, "dispatch runs while fence inspection advances")
                    end
                    if deleted < 100000 or scanning_fences then
                        return { channel = timer_ch }
                    end
                    return { channel = events_ch, value = { kind = process.event.CANCEL } }
                end },
                events = { subscribe = function()
                    return { channel = function() return registry_ch end, close = function() end }, nil
                end },
            })
            local _, coord_err = coord.main()
            db:release()
            test.is_nil(coord_err)
            test.eq(deleted, 100000)
            test.eq(run_passes, 200)
            test.is_true(fence_passes > 200)
            test.is_false(scanning_fences)
            test.is_true(did_dispatch)
            test.not_nil(dispatched_ms)
            test.is_true(dispatched_ms < 5000, "dispatch exceeds the existing five-second start bound")
        end)

        test.it("coalesces ordinary wakes without extra capacity SQL", function()
            local empty = run_pool(function() return {}, nil end)
            local waking = run_pool(function() return {}, nil end, 3)
            test.eq(waking.db_acquisitions, empty.db_acquisitions)
        end)
        test.it("observes both durable deadline classes in one database read", function()
            local db, dbtype, db_err = job_fixture.private_queue("app:private_queue_claim_selection_test")
            test.is_nil(db_err)
            if not db or not dbtype then error("test queue is absent") end
            local reads = 0
            local probe = job_fixture.observe_db(db, function() reads = reads + 1 end)
            local delay, kind, deadline_err = worker_pool.next_deadline(probe, dbtype, clock.now(dbtype))
            db:release()
            test.is_nil(deadline_err)
            test.is_nil(delay)
            test.is_nil(kind)
            test.eq(reads, 1)
        end)

        test.it("arms a deadline for work that becomes due after the dispatch instant", function()
            local db, dbtype, db_err = job_fixture.private_queue("app:private_queue_claim_selection_test")
            test.is_nil(db_err)
            if not db or not dbtype then error("test queue is absent") end
            -- The dispatch claimed at dispatch_at; the row became due after that
            -- instant and before the dispatch reads its next deadline.
            local started = time.now()
            local dispatch_at = clock.format(started:add(-2 * time.SECOND), dbtype)
            local _, enqueue_err = lifecycle.enqueue_job(db, dbtype, {
                owner_locator = { kind = "test", id = "worker_pool_claim_test" },
                thread_id = uuid.v7(), job_type = "test.deadline",
                scheduled_at = clock.format(started:add(-1 * time.SECOND), dbtype),
            })
            test.is_nil(enqueue_err)
            local delay, kind, deadline_err = worker_pool.next_deadline(db, dbtype, dispatch_at)
            db:release()
            test.is_nil(deadline_err)
            test.eq(kind, "due", "work due after the claim instant arms no dispatch deadline")
            test.eq(delay, 1)
        end)

        test.it("seeks the earliest lease through a large running population", function()
            local db, dbtype, db_err = job_fixture.private_queue("app:private_queue_claim_selection_test")
            if db_err or not db or not dbtype then error(db_err or "test queue is absent") end
            -- The first plan must precede statistics on this private fixture.
            if dbtype == sql.type.POSTGRES then
                assert(db:execute("ALTER TABLE kickside_job SET (autovacuum_enabled=false)"))
            end
            local now = time.now()
            local dispatch_at = clock.format(now, dbtype)
            local lease_at = clock.format(now:add(60 * time.SECOND), dbtype)
            local numbers = dbtype == sql.type.POSTGRES and "SELECT generate_series(1,50000) AS n"
                or "WITH RECURSIVE seq(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM seq WHERE n<50000) SELECT n FROM seq"
            local id = dbtype == sql.type.POSTGRES and "md5(n::text)::uuid" or "printf('%032d',n)"
            assert(db:execute([[INSERT INTO kickside_job (id,owner_kind,owner_id,job_type,job_identity,status,lease_until)
                SELECT ]] .. id .. ",'test','deadline','test.deadline',CAST(n AS TEXT),'running',$1 FROM (" .. numbers .. ") numbered", {lease_at}))
            local statement, params
            local probe = {query = function(_, query, args)
                statement, params = query, args
                return db:query(query, args)
            end} :: any
            local delay, kind, err = worker_pool.next_deadline(probe, dbtype, dispatch_at)
            test.is_nil(err)
            test.eq(kind, "lease")
            test.is_true(delay > 0 and delay <= 60000)
            -- Check before statistics too: existing SQLite installs need the
            -- bounded seek even when ANALYZE has never run.
            for _, analyzed in ipairs({false, true}) do
                if analyzed then assert(db:execute("ANALYZE kickside_job")) end
                local prefix = dbtype == sql.type.POSTGRES and "EXPLAIN (ANALYZE, BUFFERS) " or "EXPLAIN QUERY PLAN "
                local rows = assert(db:query(prefix .. statement, params))
                local lines = {}
                for _, row in ipairs(rows) do
                    for _, value in pairs(row) do
                        if type(value) == "string" then lines[#lines + 1] = value end
                    end
                end
                local plan = table.concat(lines, "\n")
                if dbtype == sql.type.SQLITE then
                    test.is_true(plan:find("idx_kickside_job_lease_reap", 1, true) ~= nil, plan)
                    test.is_true(plan:find("lease_until>?", 1, true) ~= nil, plan)
                else
                    -- PostgreSQL gives the copied partial index a new name in this fixture.
                    local lease_scan = plan:match("Index [^\n]*using kickside_job_lease_until_idx[^\n]*") or ""
                    test.is_true(lease_scan:find("rows=1 loops=1", 1, true) ~= nil, plan)
                end
            end
            local pending = assert(lifecycle.enqueue_job(db, dbtype, {
                owner_locator = {kind = "test", id = "deadline"},
                thread_id = uuid.v7(), job_type = "test.deadline", scheduled_at = lease_at,
            }))
            local _, tied_kind = worker_pool.next_deadline(db, dbtype, dispatch_at)
            test.eq(tied_kind, "lease", "equal deadlines reclaim leases first")
            assert(db:execute("UPDATE kickside_job SET scheduled_at=$1 WHERE id=$2",
                {clock.format(now:add(30 * time.SECOND), dbtype), pending}))
            local _, earlier_kind = worker_pool.next_deadline(db, dbtype, dispatch_at)
            test.eq(earlier_kind, "due")
            assert(db:execute("UPDATE kickside_job SET lease_until=$1 WHERE status='running'", {dispatch_at}))
            assert(db:execute("UPDATE kickside_job SET scheduled_at=$1 WHERE id=$2", {dispatch_at, pending}))
            local expired_delay, expired_kind, expired_err = worker_pool.next_deadline(db, dbtype, dispatch_at)
            test.is_nil(expired_err)
            test.eq(expired_delay, 0, "the expired lease is ready for reclaim")
            test.eq(expired_kind, "lease")
            assert(db:execute("UPDATE kickside_job SET lease_until=NULL WHERE status='running'"))
            local none, no_kind, no_err = worker_pool.next_deadline(db, dbtype, dispatch_at)
            test.is_nil(no_err)
            test.is_nil(none, "pending jobs at the dispatch snapshot were already considered")
            test.is_nil(no_kind)
            db:release()
        end)

        test.it("sends committed awaited work before reading maintenance deadlines", function()
            local outcome = run_pool(function()
                return { { id = "awaited-job", job_type = "awaited", worker_id = WORKER_ID,
                    run_ctx = { id = "awaited-run" } } }, nil
            end, nil, nil, true)
            test.eq(outcome.assignments, 1)
            local claim_index = nil
            for index, event in ipairs(outcome.trace) do
                if event == "claim" then claim_index = index; break end
            end
            test.is_true(claim_index ~= nil)
            if claim_index == nil then error("claim is absent") end
            test.eq(outcome.trace[claim_index + 1], "assignment")
        end)

        test.it("reads the due backlog only when an idle general slot claims nothing", function()
            local empty = run_pool(function() return {}, nil end)
            test.eq(empty.claims, 1)
            test.eq(empty.backlog_reads, 1)
            local claimed = run_pool(function()
                return { { id = "general-job", job_type = "general", worker_id = WORKER_ID,
                    run_ctx = { id = "general-run" } } }, nil
            end)
            test.eq(claimed.assignments, 1)
            test.eq(claimed.backlog_reads, 0)
            local failed = run_pool(function() return nil, claim_failure() end)
            test.eq(failed.backlog_reads, 0)
        end)

        -- error_logs runs fn and returns the error-level log messages it emits.
        local function error_logs(fn: () -> ()): { string }
            local subscription, subscription_err = events.subscribe("logs", "logs.entry")
            test.is_nil(subscription_err)
            local logs = subscription:channel()
            -- Earlier tests' logs stream asynchronously: start after a boundary.
            local start = "pool claim test start " .. uuid.v7()
            logger:info(start)
            local start_deadline = time.after("5s")
            while true do
                local selected = channel.select({ logs:case_receive(), start_deadline:case_receive() })
                test.is_true(selected.channel == logs, "log start boundary does not arrive")
                if selected.value.data.entry.message == start then break end
            end
            local boundary = "pool claim test boundary " .. uuid.v7()
            fn()
            logger:info(boundary)
            local found: { string } = {}
            local deadline = time.after("5s")
            while true do
                local selected = channel.select({ logs:case_receive(), deadline:case_receive() })
                test.is_true(selected.channel == logs, "log boundary does not arrive")
                local entry = selected.value.data.entry
                if entry.message == boundary then break end
                if entry.level >= 2 then found[#found + 1] = entry.message end
            end
            subscription:close()
            return found
        end

        test.it("returns the candidate cutoff for empty and successful claims", function()
            local db, dbtype, db_err = job_fixture.private_queue("app:private_queue_claim_selection_test")
            test.is_nil(db_err)
            if not db or not dbtype then error("test queue is absent") end
            local observed: string? = nil
            local probe: sql.DB = job_fixture.observe_db(db)
            probe.query = function(_, statement: string, params: table?)
                if not params then error("claim candidate parameters are absent") end
                if statement:find("AS candidates ORDER", 1, true) then
                    observed = nil
                    for _, value in ipairs(params) do
                        if type(value) == "string" and value:match("^%d%d%d%d%-%d%d%-%d%d[ T]") then
                            observed = value
                        end
                    end
                    test.not_nil(observed, "candidate query binds the observation cutoff")
                end
                return db:query(statement, params)
            end
            local empty, empty_err, _, _, empty_at = claim.claim_batch(probe, dbtype, 1)
            test.is_nil(empty_err)
            test.eq(#empty, 0)
            test.not_nil(empty_at)
            test.eq(empty_at, observed)
            local _, enqueue_err = lifecycle.enqueue_job(db, dbtype, {
                owner_locator = { kind = "test", id = "worker_pool_claim_test" },
                thread_id = uuid.v7(), job_type = "test.cutoff", scheduled_at = "2000-01-01 00:00:00" })
            test.is_nil(enqueue_err)
            local batch, batch_err, _, _, claimed_at = claim.claim_batch(probe, dbtype, 1)
            test.is_nil(batch_err)
            test.eq(#batch, 1)
            test.not_nil(claimed_at)
            test.eq(claimed_at, observed)
            db:release()
        end)

        test.it("measures due backlog and grace against the supplied claim cutoff", function()
            local db, dbtype, db_err = job_fixture.private_queue("app:private_queue_claim_selection_test")
            test.is_nil(db_err)
            if not db or not dbtype then error("test queue is absent") end
            local instant, parse_err = clock.parse("2001-01-01T00:00:00.500000Z")
            test.is_nil(parse_err)
            for _, offset in ipairs({ -2000, -500, 0, 5 }) do
                local _, enqueue_err = lifecycle.enqueue_job(db, dbtype, {
                    owner_locator = { kind = "test", id = "worker_pool_claim_test" },
                    thread_id = uuid.v7(), job_type = "test.cutoff",
                    scheduled_at = clock.format(instant:add(offset * time.MILLISECOND), dbtype) })
                test.is_nil(enqueue_err)
            end
            local backlog, backlog_err = claim.due_backlog(db, dbtype, 1, clock.format(instant, dbtype))
            test.is_nil(backlog_err)
            test.eq(backlog.count, 3)
            test.eq(backlog.overdue, 1)
            test.eq(backlog.oldest_age_ms, 2000)
            local current, current_err = claim.due_backlog(db, dbtype, 1)
            test.is_nil(current_err)
            test.eq(current.count, 4)
            test.eq(current.overdue, 4)
            db:release()
        end)

        test.it("does not report work that is due only on the later database clock", function()
            local db, dbtype, db_err = job_fixture.private_queue("app:private_queue_claim_selection_test")
            test.is_nil(db_err)
            if not db or not dbtype then error("test queue is absent") end
            local instant, parse_err = clock.parse("2001-01-01T00:00:00.500000Z")
            test.is_nil(parse_err)
            local claim_at = clock.format(instant, dbtype)
            local _, enqueue_err = lifecycle.enqueue_job(db, dbtype, {
                owner_locator = { kind = "test", id = "worker_pool_claim_test" },
                thread_id = uuid.v7(), job_type = "test.cutoff",
                scheduled_at = clock.format(instant:add(5 * time.MILLISECOND), dbtype) })
            test.is_nil(enqueue_err)
            local outcome: table = {}
            local logged = error_logs(function()
                outcome = run_pool(function() return {}, nil end,
                    nil, nil, nil, nil, function(at)
                        return claim.due_backlog(db, dbtype, 0, at)
                    end, claim_at)
            end)
            db:release()
            test.eq(#logged, 0, table.concat(logged, "\n"))
            test.eq(outcome.claims, 1)
            test.eq(outcome.backlog_reads, 1)
        end)

        test.it("claims work committed after its candidate read before it reports unclaimed due work", function()
            local outcome: table = {}
            local logged = error_logs(function()
                outcome = run_pool(function(call: integer)
                    if call == 1 then return {}, nil end
                    return { { id = "late-job", job_type = "general", worker_id = WORKER_ID,
                        run_ctx = { id = "late-run" } } }, nil
                end, nil, nil, nil, 1)
            end)
            test.eq(outcome.claims, 2)
            test.eq(outcome.backlog_reads, 1)
            test.eq(outcome.assignments, 1)
            test.eq(#logged, 0, table.concat(logged, "\n"))
        end)

        test.it("reports due work that a claim made after its evidence still left unclaimed", function()
            local outcome: table = {}
            local logged = error_logs(function()
                outcome = run_pool(function() return {}, nil end, nil, nil, nil, 1)
            end)
            test.eq(outcome.claims, 2)
            test.eq(outcome.backlog_reads, 1)
            test.eq(outcome.assignments, 0)
            test.eq(#logged, 1)
            test.is_true(string.find(logged[1], "claimed nothing while claimable work is due", 1, true) ~= nil, logged[1])
        end)

        test.it("coalesces queued current idle reports with wakes before the authoritative scan", function()
            local outcome = run_pool(function() return {}, nil end, 3, 5)
            test.eq(outcome.claims, 1)
            test.eq(outcome.assignments, 0)
            test.eq(outcome.retired, 0)
        end)

        test.it("dispatches successive claims while a spare slot stays idle", function()
            local jobs = 250
            local outcome = run_pool(function(call)
                if call > jobs then return {}, nil end
                local id = "job-" .. tostring(call)
                return { { id = id, job_type = "general", worker_id = WORKER_ID,
                    run_ctx = { id = id } } }, nil
            end, nil, nil, nil, nil, nil, nil, nil, true)
            test.eq(outcome.assignments, jobs)
            test.eq(outcome.claims, jobs + 1)
        end)

        test.it("coalesces queued durable wake notices before scanning for runnable jobs", function()
            local outcome = run_pool(function() return {}, nil end, 5)
            test.eq(outcome.claims, 1)
            test.eq(outcome.assignments, 0)
            test.eq(outcome.retired, 0)
        end)

        test.it("bounds each wake drain and dispatches the remaining notices", function()
            local bound = job_fixture.pool_policy().worker_claim_batch
            local notices = bound * 3
            local outcome = run_pool(function() return {}, nil end, notices)
            test.eq(outcome.max_drained, bound)
            -- Boot drains one batch before the fixture's idle registration.
            test.eq(outcome.claims, 1 + math.ceil((notices - 2 * bound) / (bound + 1)))
            test.eq(outcome.assignments, 0)
            test.eq(outcome.retired, 0)
        end)

        test.it("retries a failed claim on its backoff deadline without retiring the slot", function()
            local outcome = run_pool(function()
                return nil, claim_failure()
            end)
            test.eq(outcome.claims, 1)
            test.eq(outcome.assignments, 0)
            test.eq(outcome.retired, 0)
            test.is_true(outcome.timers > 0, "the failed dispatch is retried on its backoff deadline")
        end)

        test.it("retires the slot whose occupied marker contradicts its idle notice", function()
            local outcome = run_pool(function() return nil, marker_conflict() end)
            test.eq(outcome.claims, 1)
            test.eq(outcome.retired, 1)
            test.eq(outcome.assignments, 0)
        end)
    end)
end

return test.run_cases(define_tests)
