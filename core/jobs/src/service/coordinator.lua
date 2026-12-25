-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Thin cluster-wide Jobs coordinator: one CONSISTENT singleton per cluster
-- that owns ONLY low-frequency control-plane duties (lease reclaim, retention
-- sweep, future scheduled-job deadline timer, and due-backlog wake watchdog).
-- It NEVER claims or executes jobs; per-node worker pools claim directly from
-- the database and scale horizontally across all nodes.

local sql = require("sql")
local logger = require("logger")
local time = require("time")
local channel = require("channel")
local process = require("process")
local events = require("events")
local registry = require("registry")
local pg = require("pg")

local proc_supervisor = require("proc_supervisor")
local job_types = require("job_types")
local cfg = require("config")
local claim = require("claim")
local reclaim = require("reclaim")
local jobs = require("jobs")
local retention_schedule = require("retention_schedule")
local clock = require("clock")
local migration_await = require("migration_await")
local runtime_policy = require("runtime_policy")
local pool_nudge = require("pool_nudge")

local MIGRATIONS_NAMESPACE = "kickside.core.jobs.migrations"
local DUE_WATCHDOG_MAX_MS = 2000

local function migrations_applied(cancel: any): (boolean?, error?)
    return migration_await.wait({ namespace = MIGRATIONS_NAMESPACE },
        { process = { events = function() return cancel end, event = process.event } })
end

local function construct(dependencies: any): any
    local coord = {}
    local coord_time = dependencies.time or time
    local coord_logger = dependencies.logger or logger
    local sql_get = dependencies.sql_get
    local policy_read = dependencies.policy
    local coord_process = dependencies.process or process
    local coord_channel = dependencies.channel or channel
    local coord_events = dependencies.events or events
    local coord_registry = dependencies.registry or registry
    local coord_pg = dependencies.pg or pg
    local coord_claim = dependencies.claim or claim
    local coord_reclaim = dependencies.reclaim or reclaim
    local coord_jobs = dependencies.jobs or jobs
    local coord_retention_schedule = dependencies.retention_schedule or retention_schedule
    local coord_migrations_ready = dependencies.migrations_ready or migrations_applied
    local coord_settings = dependencies.settings
    local coord_names = coord_process.registry
    local coord_nudge = dependencies.pool_nudge or pool_nudge.new({
        process = coord_process,
        pg = coord_pg,
        registry = coord_names,
    })

    local function unavailable(message: string, cause: error?): error
        if cause then return errors.wrap(cause, message) end
        return errors.new({ message = message, kind = errors.UNAVAILABLE, retryable = true })
    end

    -- There is no idle re-scan. Pending jobs at or before the dispatch instant
    -- already had a chance to be claimed. A running lease remains a deadline
    -- until it is renewed or settled, since an ordinary dispatch skips reclaim.
    local function next_deadline(db: sql.DB, dbtype: string, dispatch_at: string): (number?, string?, error?)
        local due_sql: string
        local lease_sql: string
        if dbtype == sql.type.POSTGRES then
            due_sql = [[SELECT scheduled_at AS deadline
                FROM kickside_job WHERE status='pending' AND scheduled_at > CAST($1 AS TIMESTAMPTZ)
                ORDER BY scheduled_at LIMIT 1]]
            lease_sql = [[SELECT lease_until AS deadline
                FROM kickside_job WHERE status='running' AND lease_until IS NOT NULL ORDER BY lease_until LIMIT 1]]
        else
            due_sql = [[SELECT scheduled_at AS deadline
                FROM kickside_job WHERE status='pending' AND scheduled_at > $1 ORDER BY scheduled_at LIMIT 1]]
            lease_sql = [[SELECT lease_until AS deadline
                FROM kickside_job INDEXED BY idx_kickside_job_lease_reap
                WHERE status='running' AND lease_until IS NOT NULL ORDER BY lease_until LIMIT 1]]
        end
        local rows, err = db:query("SELECT kind, deadline FROM (SELECT 'due' AS kind, deadline FROM ("
            .. due_sql .. ") AS due UNION ALL SELECT 'lease' AS kind, deadline FROM ("
            .. lease_sql .. ") AS lease) AS deadlines WHERE deadline IS NOT NULL ORDER BY deadline ASC, kind DESC LIMIT 1",
            { dispatch_at })
        if err then return nil, nil, errors.wrap(err, "worker deadline lookup failed") end
        local row = rows and rows[1]
        if not row then return nil, nil, nil end
        local deadline, parse_err = clock.parse(row.deadline)
        if parse_err then return nil, nil, errors.wrap(parse_err, "worker deadline is invalid") end
        local ms = (tonumber(deadline:sub(coord_time.now()):nanoseconds()) :: number) / 1000000
        local kind = tostring(row.kind)
        return math.max(kind == "lease" and 0 or 1, math.ceil(ms)), kind, nil
    end
    coord.next_deadline = next_deadline

    -- Prefer the coordinator's guaranteed-alive local node_pool first (spilling
    -- count - 1 to idle peers via pool_nudge.run) so a freshly SIGKILLed peer
    -- still present in pg idle_pools cannot black-hole a single-job wake.
    local function wake_workers(count: integer, from_watchdog: boolean?): ()
        if count <= 0 then return end
        local woken, run_err = coord_nudge.run({ count = count, force_local = from_watchdog == true })
        if run_err then
            coord_logger:warn("job_coordinator local-first wake failed: " .. tostring(run_err))
        end
        if (woken or 0) == 0 then
            local _, wake_err = coord_nudge.wake_idle_pools(count)
            if wake_err then
                coord_logger:warn("job_coordinator idle pool wake failed: " .. tostring(wake_err))
            end
        end
    end

    function coord.main(_handover: any?): (any?, error?)
        local pid = tostring(coord_process.pid())
        local events_ch = coord_process.events()
        -- Do NOT trap links: coordinator is spawned linked to its node's worker_pool
        -- and has no linked children of its own. Keeping trap_links=false guarantees
        -- coordinator exits immediately if its supervising worker_pool terminates,
        -- rather than surviving as an orphan holding COORDINATOR_NAME.
        coord_process.set_options({ upgradable = true })

        local wake_ch = coord_process.listen(cfg.COORDINATOR_WAKE_TOPIC)
        local subscription, subscription_err = coord_events.subscribe("registry", "registry.commit")
        if subscription_err or not subscription then
            coord_process.unlisten(wake_ch)
            return nil, unavailable("job coordinator registry subscription unavailable", subscription_err)
        end
        local registry_ch = subscription:channel()

        local owns_name = false
        local claim_names: any = {
            CONSISTENT = coord_names.CONSISTENT,
            LOCAL = coord_names.LOCAL,
            register = function(name: string, target: any, scope: any): any
                local ok, err = coord_names.register(name, target, scope)
                if ok and not err and name == cfg.COORDINATOR_NAME then owns_name = true end
                return ok, err
            end,
            lookup = coord_names.lookup,
            unregister = coord_names.unregister,
        }
        local registered, standby_stopped, register_err, stop_kind = proc_supervisor.claim_singleton(
            cfg.COORDINATOR_NAME, events_ch, { process = coord_process, registry = claim_names, channel = coord_channel })
        if standby_stopped or register_err or not registered then
            subscription:close()
            coord_process.unlisten(wake_ch)
            if stop_kind == coord_process.event.OUTDATED then return coord_process.upgrade() end
            if standby_stopped then return nil, nil end
            return nil, unavailable("job coordinator registration failed", register_err)
        end
        owns_name = true
        coord_logger:info("job_coordinator elected pid=" .. pid)

        local delay_ns = (job_types.LOOP_RESPAWN_DELAY_MS :: number) * 1e6
        local admitted = false
        local schema_done = false
        local schema_cancel: any = nil
        local schema_ch = dependencies.schema_channel or channel.new(1)
        local settings_ch: any = nil
        local settings_subscribed = false
        local owner_overrides: table = {}
        local active_policy: any = nil
        local policy_pending = false
        local retry_ns: number? = nil
        local retry_reclaim = false
        local retry_count = 0
        local retry_delay_ms = job_types.LOOP_RESPAWN_DELAY_MS :: number
        local policy_retry_ns: number? = nil
        local deadline_ns: number? = nil
        local deadline_kind: string? = nil
        local due_watchdog_ns: number? = nil

        local function start_schema_wait(): ()
            if schema_cancel ~= nil then return end
            local cancel = channel.new(1)
            schema_cancel = cancel
            coroutine.spawn(function()
                local ok, err = coord_migrations_ready(cancel)
                schema_ch:send({ ok = ok == true, err = err })
            end)
        end
        local function stop_schema_wait(): ()
            local cancel = schema_cancel
            if cancel == nil then return end
            schema_cancel = nil
            cancel:send({ kind = coord_process.event.CANCEL })
        end

        local function cleanup(keep_name: boolean?): ()
            stop_schema_wait()
            subscription:close()
            coord_process.unlisten(wake_ch)
            if owns_name and not keep_name then
                owns_name = false
                local _, uerr = coord_names.unregister(cfg.COORDINATOR_NAME, coord_names.CONSISTENT)
                if uerr and not errors.is(uerr, errors.NOT_FOUND) then
                    coord_logger:error("job_coordinator name release failed: " .. tostring(uerr))
                end
            end
        end

        local retention_driver = coord_retention_schedule.new({
            policy = function()
                if active_policy then return active_policy, nil end
                return policy_read()
            end,
            now = coord_time.now,
            sweep = function(cursor, completed_fence_cursor, scan_wake)
                return coord_jobs.retention_sweep(cursor, completed_fence_cursor, scan_wake)
            end,
            logger = coord_logger,
            fallback_retry_ms = function() return retry_delay_ms end,
        })

        local function apply_policy(read_settings: boolean): error?
            if policy_pending and policy_retry_ns ~= nil and coord_time.now():unix_nano() < policy_retry_ns then
                return nil
            end
            local overrides = owner_overrides
            local snapshot: table?, resolve_err: error? = nil, nil
            if coord_settings then
                if read_settings or policy_pending then
                    if not settings_subscribed then
                        local changes, changes_err = coord_settings.subscribe()
                        if changes_err then
                            policy_pending = true
                            return unavailable("job coordinator settings subscription unavailable", changes_err)
                        end
                        settings_ch, settings_subscribed = changes, true
                    end
                    local current, read_err = coord_settings.overrides()
                    if read_err then policy_pending = true; return read_err end
                    overrides = current :: table
                end
                snapshot, resolve_err = cfg.runtime(overrides)
            else
                snapshot, resolve_err = policy_read()
            end
            if resolve_err or not snapshot then
                policy_pending = true
                return resolve_err or unavailable("job coordinator policy resolution failed", nil)
            end
            active_policy, owner_overrides, policy_pending = snapshot, overrides, false
            retry_delay_ms = (snapshot :: any).slot_retry_after_ms
            policy_retry_ns = nil
            return nil
        end

        local function schedule_retry(reclaim_due: boolean): ()
            if not reclaim_due and retry_ns ~= nil and retry_reclaim then return end
            if active_policy then
                local exponent = math.min(retry_count, 20)
                retry_delay_ms = math.min(active_policy.slot_retry_after_ms * (2 ^ exponent),
                    active_policy.slot_retry_max_delay_ms)
            end
            retry_count = retry_count + 1
            retry_ns = coord_time.now():unix_nano() + retry_delay_ms * 1000000
            retry_reclaim = reclaim_due
        end

        local function housekeeping_pass(reclaim_due: boolean, wake_due: boolean, from_watchdog: boolean?): ()
            if not admitted then return end
            local policy = active_policy
            if not policy then return end
            -- Coalesce queued coordinator wakes before querying the DB.
            for _ = 1, 16 do
                local queued = coord_channel.select({ wake_ch:case_receive(), default = true })
                if queued.default or queued.ok == false then break end
            end

            local db, db_err = sql_get()
            if db_err or not db then
                coord_logger:error("job_coordinator db unavailable: " .. tostring(db_err))
                schedule_retry(reclaim_due)
                return
            end
            local raw_type, type_err = db:type()
            if type_err then
                db:release()
                coord_logger:error("job_coordinator db type failed: " .. tostring(type_err))
                schedule_retry(reclaim_due)
                return
            end
            local dbtype = tostring(raw_type)
            local now_t = coord_time.now()
            local dispatch_at = type((now_t :: any).format) == "function" and clock.format(now_t, dbtype) or clock.now(dbtype)
            local reclaim_err: error? = nil
            local reclaimed_jobs = 0

            if reclaim_due then
                local limit = (policy :: any).worker_claim_batch
                repeat
                    local count, pass_err = coord_reclaim.reclaim_expired(db, dbtype, limit)
                    if pass_err then reclaim_err = pass_err; break end
                    reclaimed_jobs = reclaimed_jobs + (count or 0)
                until (count or 0) < limit
                if not reclaim_err then
                    repeat
                        local count, pass_err, processed = coord_reclaim.reclaim_terminated(db, dbtype, limit)
                        if pass_err then reclaim_err = pass_err; break end
                        reclaimed_jobs = reclaimed_jobs + (count or 0)
                    until (processed or 0) < limit
                end
                if not reclaim_err then
                    repeat
                        local count, pass_err = coord_reclaim.close_lost_runs(db, dbtype, limit)
                        if pass_err then reclaim_err = pass_err; break end
                    until (count or 0) < limit
                end
                if reclaim_err then coord_logger:warn("job_coordinator reclaim failed: " .. tostring(reclaim_err)) end
            end

            local wake_count = reclaimed_jobs
            if wake_due and wake_count == 0 then
                local backlog, backlog_err = coord_claim.due_backlog(db, dbtype, 0, dispatch_at)
                if backlog_err then
                    coord_logger:error("job_coordinator due backlog read failed: " .. tostring(backlog_err))
                elseif backlog and backlog.count > 0 then
                    wake_count = backlog.count
                end
            end

            local delay_ms, kind, deadline_err = next_deadline(db, dbtype, dispatch_at)
            db:release()

            if deadline_err then coord_logger:warn("job_coordinator deadline failed: " .. tostring(deadline_err)) end
            if reclaim_err then schedule_retry(true) end
            if deadline_err then
                schedule_retry(reclaim_due)
                deadline_ns = nil
                deadline_kind = nil
            elseif delay_ms then
                deadline_ns = coord_time.now():unix_nano() + delay_ms * 1000000
                deadline_kind = kind
            else
                deadline_ns = nil
                deadline_kind = nil
            end
            if not reclaim_err and not deadline_err and (reclaim_due or not (retry_ns ~= nil and retry_reclaim)) then
                retry_ns = nil
                retry_count = 0
            end
            if wake_count > 0 then
                wake_workers(math.floor(wake_count) :: integer, from_watchdog)
                local watchdog_ms = math.max(1, math.min(
                    tonumber((policy :: any).slot_retry_after_ms) or DUE_WATCHDOG_MAX_MS,
                    DUE_WATCHDOG_MAX_MS
                ))
                due_watchdog_ns = coord_time.now():unix_nano() + watchdog_ms * 1000000
            elseif wake_due then
                due_watchdog_ns = nil
            end
        end

        local function try_admit(): ()
            if admitted then return end
            if not schema_done then
                start_schema_wait()
                return
            end
            local err = apply_policy(true)
            if err then
                policy_retry_ns = coord_time.now():unix_nano() + delay_ns
                coord_logger:error("job_coordinator policy pending: " .. tostring(err))
                return
            end
            admitted = true
            housekeeping_pass(true, true)
            retention_driver.run(coord_time.now():unix_nano())
        end

        try_admit()

        local wait_timer: any = nil
        local wait_timer_at: number? = nil
        while true do
            local now = coord_time.now():unix_nano()
            local wait_ns: number? = nil
            local function consider(at: number?): ()
                if at ~= nil then
                    local left = math.max(0, (at :: number) - now)
                    if wait_ns == nil or left < (wait_ns :: number) then wait_ns = left end
                end
            end
            consider(retry_ns)
            consider(policy_retry_ns)
            if admitted then
                if not (deadline_kind == "lease" and retry_ns ~= nil and retry_reclaim) then
                    consider(deadline_ns)
                end
                consider(due_watchdog_ns)
                consider(retention_driver.deadline())
            end

            local cases = { events_ch:case_receive(), registry_ch:case_receive(), wake_ch:case_receive() }
            if settings_ch then cases[#cases + 1] = settings_ch:case_receive() end
            if not schema_done then cases[#cases + 1] = schema_ch:case_receive() end
            if wait_ns ~= nil then
                local at = now + (wait_ns :: number)
                if wait_timer == nil or wait_timer_at ~= at then
                    wait_timer = coord_time.after(tostring(math.max(1, math.ceil((wait_ns :: number) / 1e6))) .. "ms")
                    wait_timer_at = at
                end
                cases[#cases + 1] = wait_timer:case_receive()
            end

            local selected = coord_channel.select(cases)
            if selected.channel == wait_timer then wait_timer, wait_timer_at = nil, nil end

            if selected.channel == events_ch then
                local event = selected.value
                if selected.ok == false then
                    cleanup(false)
                    return nil, unavailable("job coordinator lifecycle channel closed", nil)
                end
                if type(event) == "table" then
                    if event.kind == coord_process.event.CANCEL or event.kind == coord_process.event.LINK_DOWN then
                        coord_logger:info("job_coordinator stopping on lifecycle event: " .. tostring(event.kind))
                        cleanup(false)
                        return nil, nil
                    elseif event.kind == coord_process.event.OUTDATED then
                        coord_logger:info("job_coordinator outdated, upgrading in place")
                        cleanup(true)
                        return coord_process.upgrade()
                    end
                end
            elseif selected.channel == registry_ch then
                if selected.ok == false then
                    cleanup(false)
                    return nil, unavailable("job coordinator registry subscription closed", nil)
                end
                local err = apply_policy(false)
                if err then policy_retry_ns = coord_time.now():unix_nano() + delay_ns end
                if not admitted and schema_done and not err then try_admit() end
            elseif settings_ch and selected.channel == settings_ch then
                if selected.ok == false then
                    settings_ch = nil
                else
                    local err = apply_policy(true)
                    if err then policy_retry_ns = coord_time.now():unix_nano() + delay_ns end
                end
            elseif selected.channel == schema_ch then
                local result = selected.value
                schema_cancel = nil
                if type(result) == "table" and result.ok == true then
                    schema_done = true
                    try_admit()
                elseif type(result) == "table" and not errors.is(result.err, errors.CANCELED) then
                    coord_logger:error("job_coordinator migrations wait failed: " .. tostring(result.err))
                    policy_retry_ns = coord_time.now():unix_nano() + delay_ns
                end
            elseif selected.channel == wake_ch then
                if admitted then housekeeping_pass(false, true) end
            end

            now = coord_time.now():unix_nano()
            if policy_retry_ns ~= nil and now >= policy_retry_ns then
                policy_retry_ns = nil
                if not admitted then
                    try_admit()
                else
                    local err = apply_policy(false)
                    if err then policy_retry_ns = now + delay_ns end
                end
            end
            if retry_ns ~= nil and now >= retry_ns then
                local do_reclaim = retry_reclaim
                retry_ns = nil
                deadline_ns = nil
                deadline_kind = nil
                due_watchdog_ns = nil
                housekeeping_pass(do_reclaim, true, false)
            elseif admitted and deadline_ns ~= nil and deadline_ns <= now
                and not (deadline_kind == "lease" and retry_ns ~= nil and retry_reclaim) then
                local do_reclaim = deadline_kind == "lease"
                local watchdog_due = due_watchdog_ns ~= nil and due_watchdog_ns <= now
                local do_wake = deadline_kind == "due" or watchdog_due
                deadline_ns = nil
                deadline_kind = nil
                if watchdog_due then due_watchdog_ns = nil end
                housekeeping_pass(do_reclaim, do_wake, watchdog_due)
            elseif admitted and due_watchdog_ns ~= nil and due_watchdog_ns <= now then
                due_watchdog_ns = nil
                housekeeping_pass(false, true, true)
            end
            local retention_at = retention_driver.deadline()
            if admitted and retention_at ~= nil and retention_at <= now then
                retention_driver.run(now)
            end
        end
    end

    coord.new = construct
    return coord
end

return construct({
    sql_get = function() return sql.get(cfg.db_id()) end,
    policy = cfg.policy,
    settings = runtime_policy,
})
