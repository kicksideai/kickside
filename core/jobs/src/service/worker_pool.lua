local proc_supervisor = require("proc_supervisor")
-- The supervised job worker service: a pool root claims into idle execution
-- slots, each with one child loop. A loop exits on OUTDATED once its in-flight
-- execution settles (its replacement loads the new code), when its heartbeat
-- dies, or when it cannot start (database, dialect, policy); the root respawns
-- every exited slot. On OUTDATED the root upgrades in place and hands its slots
-- and their assignments to the new code. Executions keep running while new
-- claims wait for this code's Jobs migrations; it drains on its own cancel.
-- A slot that exits sooner than
-- LOOP_RESPAWN_DELAY_MS after its spawn waits that long before its replacement
-- starts, so a loop that cannot start retries at a steady pace.

local sql = require("sql")
local logger = require("logger")
local time = require("time")
local channel = require("channel")
local process = require("process")
local events = require("events")
local registry = require("registry")
local registry_version = require("registry_version")

local job_types = require("job_types")
local cfg = require("config")
local claim = require("claim")
local reclaim = require("reclaim")
local claim_execution = require("claim_execution")
local jobs = require("jobs")
local retention_schedule = require("retention_schedule")
local claim_refusal = require("claim_refusal")
local job_class = require("job_class")
local clock = require("clock")
local migration_await = require("migration_await")
local runtime_policy = require("runtime_policy")

local MIGRATIONS_NAMESPACE = "kickside.core.jobs.migrations"

-- Registry publication can replace this pool before the install's migrations
-- run. The migration owner supplies readiness; Jobs never executes migrations.
-- The wait reads lifecycle events from `cancel`, so the pool keeps its own
-- event stream.
local function migrations_applied(cancel: any): (boolean?, error?)
    return migration_await.wait({ namespace = MIGRATIONS_NAMESPACE },
        { process = { events = function() return cancel end, event = process.event } })
end

local function construct(dependencies: any): any
local pool = {}
local pool_time = dependencies.time or time
local pool_logger = dependencies.logger or logger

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
        -- As in jobs.health, select the partial lease index explicitly:
        -- without statistics SQLite can prefer status plus a population sort.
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
    local ms = (tonumber(deadline:sub(pool_time.now()):nanoseconds()) :: number) / 1000000
    local kind = tostring(row.kind)
    -- A ready lease must stay ready when another ordinary dispatch reads it.
    return math.max(kind == "lease" and 0 or 1, math.ceil(ms)), kind, nil
end
pool.next_deadline = next_deadline

local sql_get = dependencies.sql_get
local policy_read = dependencies.policy
local pool_process = dependencies.process or process
local pool_channel = dependencies.channel or channel
local native_lifecycle = pool_process == process and pool_channel == channel
local pool_events = dependencies.events or events
local pool_registry = dependencies.registry or registry
local pool_claim = dependencies.claim or claim
local pool_reclaim = dependencies.reclaim or reclaim
local pool_claim_execution = dependencies.claim_execution or claim_execution
local pool_jobs = dependencies.jobs or jobs
local pool_retention_schedule = dependencies.retention_schedule or retention_schedule
local pool_job_class = dependencies.job_class or job_class
local pool_migrations_ready = dependencies.migrations_ready or migrations_applied
-- Admin policy overrides live in Settings; a host without Settings runs on its
-- registry and host policy.
local pool_settings = dependencies.settings
local pool_names = pool_process.registry

local function unavailable(message: string, cause: error?): error
    if cause then return errors.wrap(cause, message) end
    return errors.new({message = message, kind = errors.UNAVAILABLE, retryable = true})
end

-- A failed policy or database read is retried as that failed operation. Return
-- the validated policy with the size so dispatch uses the same snapshot.
local pool_database: string? = nil
local owner_policy: any = nil
local owns_name = false
local function detect_size_policy(has_dedicated: boolean, candidate: table?): (integer?, table?, error?)
    if not pool_database then
        local db, err = sql_get()
        if err or not db then return nil, nil, unavailable("job worker pool database unavailable", err) end
        local dbtype, type_err = db:type()
        db:release()
        if type_err or not dbtype then return nil, nil, unavailable("job worker pool dialect unavailable", type_err) end
        pool_database = tostring(dbtype)
    end
    local policy, policy_err = candidate or owner_policy, nil
    if not policy then policy, policy_err = policy_read() end
    if policy_err or not policy then
        return nil, nil, policy_err or unavailable("job worker pool policy unavailable", nil)
    end
    local general = pool.general_slots(policy :: table, pool_database :: string)
    if not general then return nil, nil, unavailable("job worker pool dialect unsupported: " .. tostring(pool_database), nil) end
    return (general :: integer) + (policy :: any).worker_awaited_slots
        + (has_dedicated and general :: integer or 0), policy :: table, nil
end

function pool.detect_size(): (integer?, error?)
    local dedicated, dedicated_err = pool_job_class.dedicated_types()
    if dedicated_err or not dedicated then return nil, dedicated_err end
    local desired, _, err = detect_size_policy(#dedicated > 0)
    return desired, err
end

-- general_slots(policy, dbtype) -> the slots of ordinary jobs. The pool adds
-- worker_awaited_slots for awaited jobs, and as many slots as the general ones
-- for dedicated jobs while a dedicated job type is registered.
function pool.general_slots(policy: table, dbtype: string): integer?
    if dbtype == sql.type.SQLITE then return (policy :: any).worker_count_sqlite end
    if dbtype == sql.type.POSTGRES then return (policy :: any).worker_count_postgres end
    return nil
end

-- Slots added or retired to move from one known capacity to another.
function pool.resize_slots(current: integer, desired: integer): { integer }
    local slots: { integer } = {}
    if desired > current then
        for slot = current + 1, desired do slots[#slots + 1] = slot end
    else
        for slot = current, desired + 1, -1 do slots[#slots + 1] = slot end
    end
    return slots
end

-- respawn_after_ns(lived_ns, delay_ns) -> how long an exited slot waits before
-- its replacement: none after a full run, the rest of the delay after an
-- early exit.
function pool.respawn_after_ns(lived_ns: number, delay_ns: number): number
    if lived_ns >= delay_ns then return 0 end
    return delay_ns - lived_ns
end

type Slots = { children: { [string]: boolean }, assigned: { [string]: table } }
type Shutdown = {
    begin: () -> any,
    requested: () -> boolean,
    planned: () -> boolean,
    preserve_assignment: ((string) -> ())?,
    cancel_slot: ((string) -> ())?,
}

local function slot_state(handover: any?): Slots
    local state: Slots = { children = {}, assigned = {} }
    if type(handover) == "table" then
        for _, records in ipairs({ handover.slots or {}, handover.retired or {} }) do
            for _, record in ipairs(records) do
                local pid = type(record) == "table" and tostring(record.pid) or tostring(record)
                state.children[pid] = true
                if type(record) == "table" and type(record.assignment) == "table" then
                    state.assigned[pid] = record.assignment
                end
            end
        end
    end
    return state
end

-- The owner serializes claims, slot state and durable settlement.
local function run_pool(handover: any?, events_ch: any, state: Slots, shutdown: Shutdown): (any?, error?, table?)
    local size = 0
    local pid = tostring(pool_process.pid())
    local subscription, subscription_err = pool_events.subscribe("registry", "registry.commit")
    if subscription_err or not subscription then
        return nil, unavailable("job worker pool registry subscription unavailable", subscription_err)
    end
    local registry_ch = subscription:channel()
    local idle_ch = pool_process.listen(cfg.IDLE_TOPIC)
    local wake_ch = pool_process.listen(cfg.WAKE_TOPIC)
    local claim_names: any = native_lifecycle and {
        register = function(name: string, target: any, scope: any): any
            local ok, err = pool_names.register(name, target, scope)
            if ok and not err and name == cfg.POOL_NAME then owns_name = true end
            return ok, err
        end,
        lookup = pool_names.lookup,
        unregister = pool_names.unregister,
    } or pool_names
    local registered, standby_stopped, register_err, stop_kind = proc_supervisor.claim_singleton(cfg.POOL_NAME, events_ch, { process = pool_process, registry = claim_names, channel = pool_channel })
    if standby_stopped or register_err or not registered then
        if stop_kind == pool_process.event.OUTDATED and native_lifecycle then return nil, nil, {} end
        subscription:close()
        pool_process.unlisten(idle_ch)
        pool_process.unlisten(wake_ch)
        if stop_kind == pool_process.event.OUTDATED then return nil, nil, {} end
        if standby_stopped then return nil, nil end
        return nil, unavailable("job worker pool process registration failed", register_err)
    end
    owns_name = true
    -- Subscribe first, then take the initial version snapshot. Registry commits
    -- refresh this cached value and resize the pool.
    local version, version_err = registry_version.id(pool_registry)
    if version_err or not version then
        owns_name = false
        pool_names.unregister(cfg.POOL_NAME, process.registry.CONSISTENT)
        subscription:close()
        pool_process.unlisten(idle_ch)
        pool_process.unlisten(wake_ch)
        return nil, unavailable("job worker pool registry version unavailable", version_err)
    end
    local current_version = version
    -- The Settings change channel; nil while unsubscribed or when Settings is
    -- not installed.
    local settings_ch: any = nil
    local settings_subscribed = false
    local delay_ns = (job_types.LOOP_RESPAWN_DELAY_MS :: number) * 1e6
    logger:info("job_worker pool root pid=" .. pid .. " detecting configured loops")

    local slot_of: { [string]: integer } = {}
    local live: { [integer]: string } = {}
    -- Retired slots remain children until their monitored EXIT arrives.
    local children = state.children
    local retiring: { [string]: boolean } = {}
    local draining = false
    local admitted = false
    local waiting_for_schema = false
    -- The migrations wait runs beside the pool loop, which keeps serving its
    -- lifecycle events. Its answer arrives on schema_ch.
    local schema_ch = dependencies.schema_channel or channel.new(1)
    local schema_done = false
    local schema_cancel: any = nil
    local function start_schema_wait(): ()
        if schema_cancel ~= nil or shutdown.requested() then return end
        local cancel = channel.new(1)
        schema_cancel = cancel
        coroutine.spawn(function()
            local ok, err = pool_migrations_ready(cancel)
            schema_ch:send({ ok = ok == true, err = err })
        end)
    end
    local function stop_schema_wait(): ()
        local cancel = schema_cancel
        if cancel == nil then return end
        schema_cancel = nil
        cancel:send({ kind = pool_process.event.CANCEL })
    end
    local started_ns: { [integer]: number } = {}
    local due_ns: { [integer]: number } = {}
    local idle: { [string]: string } = {}
    local assigned = state.assigned
    local assignment_epoch: { [string]: integer } = {}
    local deadline_ns: number? = nil
    local deadline_kind: string? = nil
    local tier_step = 0
    local dispatch_retry_ns: number? = nil
    local dispatch_retry_reclaim = false
    local size_retry_ns: number? = nil
    local active_policy: any = nil
    local dispatch_retry_count = 0
    local dispatch_retry_delay_ms = job_types.LOOP_RESPAWN_DELAY_MS :: number
    local retention_driver = pool_retention_schedule.new({
        policy = policy_read,
        now = pool_time.now,
        sweep = function(cursor, completed_fence_cursor, scan_wake)
            return pool_jobs.retention_sweep(cursor, completed_fence_cursor, scan_wake)
        end,
        logger = logger,
        fallback_retry_ms = function() return dispatch_retry_delay_ms end,
    })

    -- The job classes of the current registry version.
    local class_cache: { awaited: { string }, dedicated: { string } }? = nil
    local class_cache_version: string? = nil
    local function class_types(): (any?, error?)
        if class_cache and class_cache_version == current_version then return class_cache, nil end
        local awaited, awaited_err = pool_job_class.awaited_types()
        if awaited_err or not awaited then return nil, awaited_err end
        local dedicated, dedicated_err = pool_job_class.dedicated_types()
        if dedicated_err or not dedicated then return nil, dedicated_err end
        class_cache, class_cache_version = { awaited = awaited, dedicated = dedicated }, current_version
        return class_cache, nil
    end

    local function reclaim_retry_pending(): boolean
        return dispatch_retry_ns ~= nil and dispatch_retry_reclaim
    end

    local function job_deadline(): number?
        -- A failed reclaim already has a dispatch deadline on the existing backoff.
        if deadline_kind == "lease" and reclaim_retry_pending() then return nil end
        return deadline_ns
    end

    local function retry_dispatch(reclaim_due: boolean): ()
        if not reclaim_due and reclaim_retry_pending() then return end
        if active_policy then
            local exponent = math.min(dispatch_retry_count, 20)
            dispatch_retry_delay_ms = math.min(active_policy.slot_retry_after_ms * (2 ^ exponent),
                active_policy.slot_retry_max_delay_ms)
        end
        dispatch_retry_count = dispatch_retry_count + 1
        dispatch_retry_ns = pool_time.now():unix_nano() + dispatch_retry_delay_ms * 1000000
        dispatch_retry_reclaim = reclaim_due
    end

    local function retire_idle(worker_id: string): ()
        idle[worker_id] = nil
        -- Cancellation reaches only an idle slot; busy executions finish first.
        pool_process.cancel(worker_id, job_types.LOOP_CANCEL_GRACE)
    end

    local function accept_idle(value: any): boolean
        if type(value) ~= "table" then return false end
        local worker_id = tostring(value.worker_id or "")
        local epoch = value.epoch
        if retiring[worker_id] then
            if type(epoch) == "number" and epoch == assignment_epoch[worker_id] and value.kind == "idle" then
                assigned[worker_id] = nil
                retire_idle(worker_id)
            end
            return false
        end
        if not slot_of[worker_id] or live[slot_of[worker_id]] ~= worker_id
            or type(epoch) ~= "number" or epoch % 1 ~= 0
            or epoch ~= assignment_epoch[worker_id] then return false end
        if value.kind == "idle" then
            local was_assigned = assigned[worker_id] ~= nil
            assigned[worker_id] = nil
            if shutdown.planned() then
                -- The shutdown snapshot spared this slot while it was busy.
                if was_assigned and shutdown.cancel_slot then shutdown.cancel_slot(worker_id) end
                return false
            end
            if type(value.version) == "string" and value.version ~= "" then
                idle[worker_id] = value.version
            end
        end
        return idle[worker_id] ~= nil
    end

    local policy_pending = false
    -- The admin overrides of the active policy; registry commits and slot
    -- recycling re-resolve host policy with them without rereading Settings.
    local owner_overrides: table = {}
    local refresh_size: (number, table?) -> error?
    local fail_policy: ((error) -> ())? = nil
    -- apply_policy resolves the registry/host policy with the Settings overrides,
    -- read again when read_settings is set, and resizes to it. A failed
    -- subscription, read, resolution or resize leaves the last good snapshot
    -- active and its busy slots running.
    local function apply_policy(read_settings: boolean): error?
        -- A failed read follows the existing retry deadline; busy job events
        -- must not turn a Settings outage into a read per event.
        if policy_pending and size_retry_ns ~= nil and pool_time.now():unix_nano() < size_retry_ns then return nil end
        local snapshot: table?, resolve_err: error? = nil, nil
        local overrides = owner_overrides
        if pool_settings then
            if read_settings or policy_pending then
                -- Subscribe before the read so a change committed in between
                -- still arrives. A live update can upgrade this root before the
                -- update's Settings change scope starts.
                if not settings_subscribed then
                    local changes, changes_err = pool_settings.subscribe()
                    if changes_err then
                        policy_pending = true
                        return unavailable("job worker pool settings subscription unavailable", changes_err)
                    end
                    settings_ch, settings_subscribed = changes, true
                end
                local current, read_err = pool_settings.overrides()
                if read_err then policy_pending = true; return read_err end
                overrides = current :: table
            end
            snapshot, resolve_err = cfg.runtime(overrides)
        else
            snapshot, resolve_err = policy_read()
        end
        if resolve_err or not snapshot then
            policy_pending = true
            return resolve_err or unavailable("Jobs policy resolution failed", nil)
        end
        local resize_err = refresh_size(pool_time.now():unix_nano(), snapshot)
        if resize_err then policy_pending = true; return resize_err end
        owner_policy, owner_overrides, policy_pending = snapshot, overrides, false
        return nil
    end

    -- Registry commits can change host policy, and slot recycling recovers a
    -- lost commit hint; both re-resolve it with the active overrides.
    local function refresh_registry_policy(): (boolean, error?)
        local fresh, fresh_err = registry_version.id(pool_registry)
        if fresh_err or not fresh then
            logger:error("job_worker pool registry version refresh failed: " .. tostring(fresh_err))
            size_retry_ns = pool_time.now():unix_nano() + delay_ns
            return false, nil
        end
        local changed = fresh ~= current_version
        current_version = fresh
        return changed, apply_policy(false)
    end

    -- due_evidence is a due backlog read before this dispatch's claim: every row
    -- it counts was committed before the claim read its candidates.
    local function dispatch_pass(reclaim_due: boolean, due_evidence: table?): (boolean, table?)
        if draining or not admitted or shutdown.requested() then return false, nil end
        local policy = active_policy
        if not policy then return false, nil end
        -- Apply queued capacity reports before the authoritative scan, under
        -- the same assignment fence as the selected report. The bounded drain
        -- also coalesces committed wake demand without delaying new notices.
        for _ = 1, policy.worker_claim_batch do
            local queued = pool_channel.select({ idle_ch:case_receive(), wake_ch:case_receive(), default = true })
            if queued.default or queued.ok == false then break end
            if queued.channel == idle_ch then accept_idle(queued.value) end
        end
        local worker_ids: { string } = {}
        for worker_id, idle_version in pairs(idle) do
            if idle_version == current_version then
                worker_ids[#worker_ids + 1] = worker_id
            end
        end
        table.sort(worker_ids)
        local db, db_err = sql_get()
        if db_err or not db then
            logger:error("job_worker dispatcher db unavailable: " .. tostring(db_err))
            retry_dispatch(reclaim_due)
            return false, nil
        end
        local raw_type, type_err = db:type()
        if type_err then
            db:release()
            logger:error("job_worker dispatcher db type failed: " .. tostring(type_err))
            retry_dispatch(reclaim_due)
            return false, nil
        end
        local dbtype = tostring(raw_type)
        local dispatch_at = clock.now(dbtype)
        while #worker_ids > (policy :: any).worker_claim_batch do table.remove(worker_ids) end
        local reclaim_err: error? = nil
        if reclaim_due then
            local reclaim_limit = (policy :: any).worker_claim_batch
            repeat
                local count, pass_err = pool_reclaim.reclaim_expired(db, dbtype, reclaim_limit)
                if pass_err then reclaim_err = pass_err; break end
            until count < reclaim_limit or shutdown.requested()
            if not reclaim_err and not shutdown.requested() then
                repeat
                    local _, pass_err, processed = pool_reclaim.reclaim_terminated(db, dbtype, reclaim_limit)
                    if pass_err then reclaim_err = pass_err; break end
                until processed < reclaim_limit or shutdown.requested()
            end
            if not reclaim_err and not shutdown.requested() then
                repeat
                    local count, pass_err = pool_reclaim.close_lost_runs(db, dbtype, reclaim_limit)
                    if pass_err then reclaim_err = pass_err; break end
                until (count or 0) < reclaim_limit or shutdown.requested()
            end
            if reclaim_err then logger:warn("job_worker reclaim failed: " .. tostring(reclaim_err)) end
        end
        local claimed: table[] = {}
        local general_capacity, dedicated_capacity = 0, 0
        local dedicated_types: { string } = {}
        local claim_err: error? = nil
        local claim_at: string? = nil
        local refused_ids: { string } = {}
        local function assign(batch: table[]): ()
            local offers: { table } = {}
            for i, job in ipairs(batch) do
                local worker_id = tostring(job.worker_id)
                idle[worker_id] = nil
                local run_ctx = job.run_ctx
                job.run_ctx = nil
                local epoch = (assignment_epoch[worker_id] or 0) + 1
                assignment_epoch[worker_id] = epoch
                assigned[worker_id] = { job = job, run_id = run_ctx.id, epoch = epoch }
                offers[i] = { job = job, run_ctx = run_ctx, epoch = epoch }
            end
            -- Publish every committed claim before a send can yield. If the
            -- claim returned during shutdown, transfer its proof as well.
            if shutdown.requested() and shutdown.preserve_assignment then
                for _, offer in ipairs(offers) do shutdown.preserve_assignment(tostring(offer.job.worker_id)) end
                return
            end
            for _, offer in ipairs(offers) do
                if not shutdown.requested() then
                    local worker_id = tostring(offer.job.worker_id)
                    local _, send_err = pool_process.send(worker_id, cfg.ASSIGN_TOPIC, offer)
                    if send_err and errors.is(send_err, errors.NOT_FOUND) then
                        -- EXIT releases the assignment if the slot has recycled.
                        logger:info("job_worker slot exited before its assignment worker=" .. worker_id)
                    elseif send_err then
                        logger:error("job_worker assignment send failed worker=" .. worker_id .. ": " .. tostring(send_err))
                        pool_process.cancel(worker_id, job_types.LOOP_CANCEL_GRACE)
                    end
                end
            end
        end
        if #worker_ids > 0 and not shutdown.requested() then
            local classes, classes_err = class_types()
            if classes_err or not classes then
                claim_err = classes_err
            elseif not shutdown.requested() then
                local class_of: { [string]: string } = {}
                for _, job_type in ipairs(classes.awaited) do class_of[job_type] = job_types.JOB_CLASS.AWAITED end
                for _, job_type in ipairs(classes.dedicated) do class_of[job_type] = job_types.JOB_CLASS.DEDICATED end
                local awaited_busy, dedicated_busy, general_busy = 0, 0, 0
                for _, assignment in pairs(assigned) do
                    local class = class_of[tostring(assignment.job and assignment.job.job_type)]
                    if class == job_types.JOB_CLASS.AWAITED then awaited_busy = awaited_busy + 1
                    elseif class == job_types.JOB_CLASS.DEDICATED then dedicated_busy = dedicated_busy + 1
                    else general_busy = general_busy + 1 end
                end
                -- Awaited jobs beyond their reserved slots run in general ones.
                -- So do jobs of a type that became dedicated while more of them
                -- ran than the class has slots; the awaited slots stay free.
                local awaited_slots = (policy :: any).worker_awaited_slots
                local general = pool.general_slots(policy :: table, dbtype) or 0
                general_busy = general_busy + math.max(0, awaited_busy - awaited_slots)
                    + math.max(0, dedicated_busy - general)
                general_capacity = math.max(0, general - general_busy)
                dedicated_capacity = #classes.dedicated > 0 and math.max(0, general - dedicated_busy) or 0
                dedicated_types = classes.dedicated
                local batch, batch_err, next_step, refused, cutoff = pool_claim.claim_batch(db, dbtype, #worker_ids, nil, nil,
                    worker_ids, nil, { awaited_types = classes.awaited, dedicated_types = classes.dedicated,
                        general_capacity = general_capacity, dedicated_capacity = dedicated_capacity,
                        awaited_capacity = math.max(0, awaited_slots - awaited_busy),
                        tier_step = tier_step, policy = policy })
                claim_at = cutoff
                for _, refusal in ipairs(refused or {}) do
                    logger:error("job_worker claim refused job=" .. tostring(refusal.id) .. " execution_seq="
                        .. tostring(refusal.execution_seq) .. ": " .. tostring(refusal.error))
                end
                if batch_err then
                    claim_err = batch_err
                    refused_ids = worker_ids
                elseif batch and #batch > 0 then
                    claimed = batch
                    if next_step ~= nil then tier_step = next_step end
                    assign(batch)
                end
            end
        end
        if shutdown.requested() then
            db:release()
            return false, nil
        end
        -- An idle general slot claims any claimable due row, so a dispatch that
        -- leaves such work unclaimed is a fault to surface at once. A backlog
        -- read after the claim may count rows committed after the claim read its
        -- candidates; those rows are claimed by a dispatch that follows the
        -- read, and only a claim that runs after the evidence judges it. The
        -- backlog uses the claim cutoff so a later database clock cannot
        -- count work that neither claim considers due yet.
        local recheck: table? = nil
        if #worker_ids > 0 and general_capacity > 0 and not claim_err and #claimed == 0 then
            if due_evidence then
                logger:error("job_worker dispatch claimed nothing while claimable work is due: idle="
                    .. tostring(#worker_ids) .. " due=" .. tostring(due_evidence.count)
                    .. " oldest_due_ms=" .. tostring(due_evidence.oldest_age_ms))
            else
                local backlog, backlog_err = pool_claim.due_backlog(db, dbtype, 0, claim_at,
                    dedicated_capacity == 0 and dedicated_types or nil)
                if backlog_err then
                    logger:error("job_worker due backlog read failed: " .. tostring(backlog_err))
                elseif backlog and backlog.count > 0 then
                    recheck = backlog
                end
            end
        end
        local delay_ms, kind, deadline_err = next_deadline(db, dbtype, dispatch_at)
        db:release()
        if claim_err then
            logger:error("job_worker batch claim failed: " .. tostring(claim_err))
            if claim_refusal.is_marker_occupied(claim_err) then
                -- An occupied marker contradicts an idle notice. Retire these
                -- slots; retrying the identical batch would starve healthy work.
                for _, worker_id in ipairs(refused_ids) do
                    idle[worker_id] = nil
                    pool_process.cancel(worker_id, job_types.LOOP_CANCEL_GRACE)
                end
            else
                retry_dispatch(reclaim_due)
            end
        end
        if deadline_err then logger:warn("job_worker deadline failed: " .. tostring(deadline_err)) end
        if reclaim_err then retry_dispatch(true) end
        if deadline_err then
            retry_dispatch(reclaim_due)
            deadline_ns = nil
            deadline_kind = nil
        elseif delay_ms then
            deadline_ns = pool_time.now():unix_nano() + delay_ms * 1000000
            deadline_kind = kind
        else
            deadline_ns = nil
            deadline_kind = nil
        end
        if not reclaim_err and not deadline_err and not (claim_err and not claim_refusal.is_marker_occupied(claim_err))
            and (reclaim_due or not reclaim_retry_pending()) then
            dispatch_retry_ns = nil
            dispatch_retry_count = 0
        end
        return recheck ~= nil or (#claimed > 0 and next(idle) ~= nil), recheck
    end

    local function dispatch_idle(reclaim_due: boolean): ()
        -- Workers can finish during every pass, so sustained progress has
        -- no fixed batch count. Each pass returns before the next starts.
        local more, due_evidence = dispatch_pass(reclaim_due, nil)
        while more do
            more, due_evidence = dispatch_pass(false, due_evidence)
        end
    end

    local function release_exited_assignment(worker_id: string): error?
        local assignment = assigned[worker_id]
        if not assignment then return end
        local db, db_err = sql_get()
        if db_err or not db then
            assigned[worker_id] = nil
            logger:error("job_worker exited assignment db unavailable: " .. tostring(db_err))
            return unavailable("job worker exited assignment database unavailable", db_err)
        end
        local released, release_err = pool_claim_execution.release_unstarted(db, assignment.job, worker_id, assignment.run_id)
        db:release()
        assigned[worker_id] = nil
        if release_err then
            logger:error("job_worker exited assignment release failed: " .. tostring(release_err))
            return release_err
        end
        if released then dispatch_idle(false) end
    end

    local function drain(): error?
        draining = true
        stop_schema_wait()
        local deadline = shutdown.begin()
        if not native_lifecycle then
            for child_pid in pairs(children) do
                if not retiring[child_pid] or assigned[child_pid] then
                    local _, cancel_err = pool_process.cancel(child_pid, "job worker pool draining")
                    if cancel_err and not errors.is(cancel_err, errors.NOT_FOUND) then
                        return unavailable("job worker pool drain cancellation failed", cancel_err)
                    end
                end
            end
        end
        local function coordinating_slots(): boolean
            for child_pid in pairs(children) do
                if not shutdown.planned() or not assigned[child_pid] then return true end
            end
            return false
        end
        while coordinating_slots() do
            local cases = { events_ch:case_receive(), idle_ch:case_receive() }
            if deadline then cases[#cases + 1] = deadline:case_receive() end
            local selected = pool_channel.select(cases)
            if deadline and selected.channel == deadline then
                return unavailable("job worker pool drain timed out", nil)
            elseif selected.channel == idle_ch and shutdown.planned() then
                accept_idle(selected.value)
            elseif selected.channel == events_ch then
                local event = selected.value
                if type(event) == "table" and event.kind == pool_process.event.EXIT then
                    local child_pid = tostring(event.from)
                    if children[child_pid] then
                        children[child_pid] = nil
                        local release_err = release_exited_assignment(child_pid)
                        if release_err then return release_err end
                    end
                end
            end
        end
        subscription:close()
        pool_process.unlisten(idle_ch)
        pool_process.unlisten(wake_ch)
        owns_name = false
        pool_names.unregister(cfg.POOL_NAME, process.registry.CONSISTENT)
        return nil
    end

    local function spawn(slot: integer): ()
        local now = pool_time.now():unix_nano()
        local child_pid, err = pool_process.spawn_linked_monitored(job_types.LOOP_PROCESS_ID, cfg.process_host(),
            { dispatcher_pid = pid })
        if err or not child_pid then
            logger:error("job_worker pool: spawn slot " .. tostring(slot) .. " failed: " .. tostring(err))
            due_ns[slot] = now + delay_ns
            return
        end
        slot_of[tostring(child_pid)] = slot
        live[slot] = tostring(child_pid)
        children[tostring(child_pid)] = true
        assignment_epoch[tostring(child_pid)] = 0
        started_ns[slot] = now
        due_ns[slot] = nil
        if shutdown.requested() and shutdown.cancel_slot then shutdown.cancel_slot(tostring(child_pid)) end
    end

    refresh_size = function(now: number, candidate: table?): error?
        if shutdown.requested() then return nil end
        if not admitted then
            if size_retry_ns ~= nil and now < size_retry_ns then return nil end
            if not schema_done then
                if not waiting_for_schema then
                    logger:info("job_worker pool waiting for Jobs migrations")
                    waiting_for_schema = true
                end
                start_schema_wait()
                return nil
            end
            admitted = true
        end
        local classes, classes_err = class_types()
        if classes_err or not classes then
            logger:error("job_worker pool: job classes unavailable: " .. tostring(classes_err))
            size_retry_ns = now + delay_ns
            return classes_err or unavailable("Job classes are unavailable", nil)
        end
        local desired, policy, detect_err = detect_size_policy(#(classes :: any).dedicated > 0, candidate)
        if detect_err or not desired or not policy then
            logger:error("job_worker pool: size detection failed: " .. tostring(detect_err))
            size_retry_ns = now + delay_ns
            return detect_err or unavailable("Pool size is unavailable", nil)
        end
        if shutdown.requested() then return nil end
        active_policy = policy
        dispatch_retry_delay_ms = (policy :: any).slot_retry_after_ms
        size_retry_ns = nil
        for _, slot in ipairs(pool.resize_slots(size, desired)) do
            if shutdown.requested() then return nil end
            if desired > size then
                spawn(slot)
            else
                local child_pid = live[slot]
                if child_pid then
                    slot_of[child_pid] = nil
                    live[slot] = nil
                    idle[child_pid] = nil
                    retiring[child_pid] = true
                    if not assigned[child_pid] then retire_idle(child_pid) end
                end
                due_ns[slot] = nil
                started_ns[slot] = nil
            end
        end
        if size ~= desired then pool_logger:debug("job_worker pool: configured loops " .. tostring(desired)) end
        size = desired
    end
    -- An upgraded root adopts the live slots, their assignments and the
    -- retired slots still exiting; their EXIT events reach this same PID.
    local function adopt(state: table): ()
        owner_policy, active_policy = state.policy, state.policy
        pool_database = state.database
        size = math.floor(tonumber(state.size) or 0) :: integer
        tier_step = math.floor(tonumber(state.tier_step) or 0) :: integer
        for _, record in ipairs(state.slots or {}) do
            local slot = math.floor(tonumber(record.slot) or 0) :: integer
            local child_pid = tostring(record.pid)
            slot_of[child_pid] = slot
            live[slot] = child_pid
            started_ns[slot] = tonumber(record.started_ns) or 0
            assignment_epoch[child_pid] = math.floor(tonumber(record.epoch) or 0) :: integer
            if type(record.idle_version) == "string" then idle[child_pid] = record.idle_version end
        end
        for _, record in ipairs(state.retired or {}) do
            local child_pid = type(record) == "table" and tostring(record.pid) or tostring(record)
            retiring[child_pid] = true
            if type(record) == "table" then
                assignment_epoch[child_pid] = record.epoch
            end
        end
        for _, record in ipairs(state.due or {}) do
            due_ns[math.floor(tonumber(record.slot) or 0) :: integer] = tonumber(record.at) or 0
        end
    end

    local function handover_state(): table
        local slots: { table } = {}
        for slot, child_pid in pairs(live) do
            slots[#slots + 1] = { slot = slot, pid = child_pid, started_ns = started_ns[slot],
                epoch = assignment_epoch[child_pid] or 0, assignment = assigned[child_pid],
                idle_version = idle[child_pid] }
        end
        table.sort(slots, function(a: table, b: table): boolean return a.slot < b.slot end)
        local retired: { table } = {}
        for child_pid in pairs(children) do
            if not slot_of[child_pid] then retired[#retired + 1] = {
                pid = child_pid, assignment = assigned[child_pid], epoch = assignment_epoch[child_pid] } end
        end
        table.sort(retired, function(a, b) return a.pid < b.pid end)
        local due: { table } = {}
        for slot, at in pairs(due_ns) do due[#due + 1] = { slot = slot, at = at } end
        return { size = size, tier_step = tier_step, slots = slots, retired = retired, due = due,
            policy = owner_policy, database = pool_database }
    end

    fail_policy = function(err: error): ()
        policy_pending = true
        -- Startup may fail before any slot exists to produce another event.
        -- Reuse the owner retry deadline for failed reads as well as resizing.
        size_retry_ns = pool_time.now():unix_nano() + delay_ns
        logger:error("Jobs policy remains pending: " .. tostring(err))
    end

    if type(handover) == "table" then adopt(handover :: table) end
    local initial_err = apply_policy(true)
    if initial_err then fail_policy(initial_err) end
    -- Recover due work and leases before processing messages. There is no idle
    -- rescan timer; only durable deadlines discovered here can arm one.
    dispatch_idle(true)
    if admitted and not shutdown.requested() then retention_driver.run(pool_time.now():unix_nano()) end

    local wait_timer: any = nil
    local wait_timer_at: number? = nil
    while true do
        local now = pool_time.now():unix_nano()
        local wait_ns: number? = nil
        local function consider_retry(at: number?): ()
            if at ~= nil then
                local left = math.max(0, (at :: number) - now)
                if wait_ns == nil or left < (wait_ns :: number) then wait_ns = left end
            end
        end
        consider_retry(dispatch_retry_ns)
        consider_retry(size_retry_ns)
        if admitted then
            for _, at in pairs(due_ns) do
                local left = math.max(0, at - now)
                if wait_ns == nil or left < (wait_ns :: number) then wait_ns = left end
            end
        end
        local function consider(at: number?): ()
            if at ~= nil then
                local left = math.max(0, at - now)
                if wait_ns == nil or left < (wait_ns :: number) then wait_ns = left end
            end
        end
        consider(job_deadline())
        if admitted then consider(retention_driver.deadline()) end
        local cases = { events_ch:case_receive(), registry_ch:case_receive(), idle_ch:case_receive(), wake_ch:case_receive() }
        if settings_ch then cases[#cases + 1] = settings_ch:case_receive() end
        if not schema_done then cases[#cases + 1] = schema_ch:case_receive() end
        if wait_ns ~= nil then
            local at = now + (wait_ns :: number)
            if wait_timer == nil or wait_timer_at ~= at then
                wait_timer = pool_time.after(tostring(math.max(1, math.ceil((wait_ns :: number) / 1e6))) .. "ms")
                wait_timer_at = at
            end
            cases[#cases + 1] = wait_timer:case_receive()
        end
        local selected = pool_channel.select(cases)
        if selected.channel == wait_timer then wait_timer, wait_timer_at = nil, nil end
        if selected.channel == registry_ch then
            if selected.ok == false then
                local drain_err = drain()
                return nil, drain_err or unavailable("job worker pool registry subscription closed", nil)
            end
            local was_admitted = admitted
            local changed, apply_err = refresh_registry_policy()
            if apply_err then fail_policy(apply_err) end
            if changed or (admitted and not was_admitted) then dispatch_idle(not was_admitted) end
        end
        if settings_ch and selected.channel == settings_ch then
            if selected.ok == false then
                settings_ch = nil
            else
                local apply_err = apply_policy(true)
                if apply_err then fail_policy(apply_err) end
                dispatch_idle(false)
            end
        end
        if selected.channel == schema_ch then
            local result = selected.value
            schema_cancel = nil
            if type(result) == "table" and result.ok == true then
                schema_done = true
                local was_admitted = admitted
                -- The policy resolved at start sizes the pool; a pending one is resolved again.
                local apply_err: error? = nil
                if owner_policy ~= nil and not policy_pending then
                    apply_err = refresh_size(pool_time.now():unix_nano(), owner_policy)
                else
                    apply_err = apply_policy(false)
                end
                if apply_err then fail_policy(apply_err) end
                if admitted and not was_admitted then
                    dispatch_idle(true)
                    retention_driver.run(pool_time.now():unix_nano())
                end
            elseif type(result) == "table" and not errors.is(result.err, errors.CANCELED) then
                logger:error("job_worker pool: Jobs migrations wait failed: " .. tostring(result.err))
                size_retry_ns = pool_time.now():unix_nano() + delay_ns
            end
        end
        local event = selected.channel == events_ch and selected.value or nil
        if selected.channel == idle_ch then
            if policy_pending then
                local apply_err = apply_policy(false)
                if apply_err then fail_policy(apply_err) end
            end
            if accept_idle(selected.value) then dispatch_idle(false) end
        elseif selected.channel == wake_ch then
            dispatch_idle(false)
        end
        if type(event) == "table" then
            if event.kind == pool_process.event.CANCEL then
                logger:info("job_worker pool root cancelled, draining loops")
                local drain_err = drain()
                return nil, drain_err
            elseif event.kind == pool_process.event.OUTDATED then
                logger:info("job_worker pool root is outdated, upgrading in place with its slots")
                stop_schema_wait()
                if not native_lifecycle then
                    subscription:close()
                    pool_process.unlisten(idle_ch)
                    pool_process.unlisten(wake_ch)
                end
                return nil, nil, handover_state()
            elseif event.kind == pool_process.event.EXIT then
                local from = tostring(event.from)
                children[from] = nil
                retiring[from] = nil
                release_exited_assignment(from)
                idle[from] = nil
                assignment_epoch[from] = nil
                local slot = slot_of[from]
                if slot then
                    slot_of[from] = nil
                    live[slot] = nil
                    idle[from] = nil
                    assignment_epoch[from] = nil
                    local lived = pool_time.now():unix_nano() - (started_ns[slot] or 0)
                    due_ns[slot] = pool_time.now():unix_nano() + pool.respawn_after_ns(lived, delay_ns)
                    -- Slot recycling recovers a lost registry commit hint. The
                    -- dialect and committed overrides stay in the owner; this
                    -- capacity check resolves registry policy without SQL.
                    local _, apply_err = refresh_registry_policy()
                    if apply_err then fail_policy(apply_err) end
                end
            end
        end
        now = pool_time.now():unix_nano()
        if dispatch_retry_ns ~= nil and now >= dispatch_retry_ns then
            local reclaim_retry = dispatch_retry_reclaim
            dispatch_retry_ns = nil
            dispatch_idle(reclaim_retry)
        end
        if size_retry_ns ~= nil and now >= size_retry_ns then
            local was_admitted = admitted
            size_retry_ns = nil
            local resize_err = apply_policy(false)
            if resize_err then fail_policy(resize_err) end
            if admitted and not was_admitted then
                dispatch_idle(true)
                retention_driver.run(now)
            end
        end
        if admitted and not shutdown.requested() then
            for slot, at in pairs(due_ns) do
                if shutdown.requested() then break end
                if at <= now then spawn(slot) end
            end
        end
        local job_at = job_deadline()
        if job_at ~= nil and job_at <= now then
            local reclaim_due = deadline_kind == "lease"
            deadline_ns = nil
            deadline_kind = nil
            dispatch_idle(reclaim_due)
        end
        local retention_deadline = retention_driver.deadline()
        if admitted and not shutdown.requested() and retention_deadline ~= nil and retention_deadline <= now then
            retention_driver.run(now)
        end
    end
end

-- main(handover) keeps the shutdown deadline selectable while the owner
-- yields to SQL, process operations or subscription cleanup.
function pool.main(handover: any?): (any?, error?)
    local lifecycle = pool_process.events()
    pool_process.set_options({ trap_links = true, upgradable = true })
    local state = slot_state(handover)
    if not native_lifecycle then
        -- Injected schedulers drive their own event and timer selection.
        local result, err, upgrade = run_pool(handover, lifecycle, state, {
            begin = function() return pool_time.after(job_types.LOOP_CANCEL_GRACE) end,
            requested = function() return false end,
            planned = function() return false end,
        })
        if upgrade then
            if next(upgrade) == nil then return pool_process.upgrade() end
            return pool_process.upgrade(nil, upgrade)
        end
        return result, err
    end

    local events_ch = channel.new(0)
    local drain_started = channel.new(1)
    local finished = channel.new(1)
    local cleanup_ready = channel.new(0)
    local pending: { table } = {}
    local head, tail = 1, 0
    local outdated: table? = nil
    local upgrading = false
    local deadline: any = nil
    local shutdown_at: number? = nil
    local planned = false
    local cleanup_pid: string? = nil
    local cleanup_err: error? = nil
    local cleanup_requested = false
    local cleanup_started = false
    local function assignment_proof(assignment: table?): table?
        if not assignment or not assignment.job.lease_token then return nil end
        local job = assignment.job
        return { run_id = assignment.run_id,
            job = { id = job.id, lease_token = job.lease_token, execution_seq = job.execution_seq } }
    end

    local function start_cleanup(assignments: table): ()
        cleanup_requested = true
        coroutine.spawn(function()
            local pid, err = process.spawn("kickside.core.jobs.service:worker_shutdown", cfg.process_host(),
                tostring(process.pid()), not planned, assignments)
            if pid then cleanup_pid = tostring(pid) end
            cleanup_err = err
            cleanup_started = true
            cleanup_ready:close()
        end)
    end

    local function stop_slot(pid: string): ()
        -- The deadline owner can cancel slots while dispatch is blocked and
        -- while a rollback removes the shutdown process definition.
        coroutine.spawn(function()
            local _, err = process.cancel(pid, "job worker pool draining")
            if err and not errors.is(err, errors.NOT_FOUND) then
                logger:error("job worker pool slot cancellation failed: " .. tostring(err))
            end
        end)
    end

    local function start_shutdown(preserve_running: boolean): ()
        if shutdown_at then return end
        planned = preserve_running
        local grace = assert(time.parse_duration(job_types.LOOP_CANCEL_GRACE))
        shutdown_at = pool_time.now():unix_nano() + grace:nanoseconds()
        deadline = pool_time.after(job_types.LOOP_CANCEL_GRACE)
        for pid in pairs(state.children) do
            if not planned or not state.assigned[pid] then stop_slot(pid) end
        end
        local assignments: table = {}
        for pid, assignment in pairs(state.assigned) do assignments[pid] = assignment_proof(assignment) end
        if next(assignments) then start_cleanup(assignments) end
    end

    local function preserve_assignment(pid: string): ()
        local proof = assignment_proof(state.assigned[pid])
        if not proof then return end
        local assignment = { [pid] = proof }
        if not cleanup_requested then
            start_cleanup(assignment)
            return
        end
        if not cleanup_started then cleanup_ready:receive() end
        if not cleanup_pid then return end
        local _, err = process.send(cleanup_pid, cfg.SHUTDOWN_TOPIC, assignment)
        if err then logger:error("job worker shutdown assignment handoff failed: " .. tostring(err)) end
    end
    local result: any = nil
    local err: error? = nil
    local upgrade: table? = nil
    coroutine.spawn(function()
        result, err, upgrade = run_pool(handover, events_ch, state, {
            begin = function() drain_started:send(true) end,
            requested = function() return shutdown_at ~= nil end,
            planned = function() return planned end,
            preserve_assignment = preserve_assignment,
            cancel_slot = stop_slot,
        })
        finished:send(true)
    end)

    local function finish_timeout(): (any?, error?)
        -- Release the singleton name before exiting so a successor sees it free on EXIT.
        if owns_name then
            owns_name = false
            local _, unregister_err = pool_names.unregister(cfg.POOL_NAME, process.registry.CONSISTENT)
            if unregister_err and not errors.is(unregister_err, errors.NOT_FOUND) then
                logger:error("job_worker pool name release failed: " .. tostring(unregister_err))
            end
        end
        return nil, unavailable("job worker pool drain timed out", nil)
    end

    local owner_finished = false
    while true do
        if shutdown_at and pool_time.now():unix_nano() >= shutdown_at then
            return finish_timeout()
        end
        if owner_finished and (not cleanup_requested or cleanup_started) then
            if cleanup_err then return nil, unavailable("job worker pool shutdown start failed", cleanup_err) end
            if upgrade then return pool_process.upgrade(nil, upgrade) end
            return result, err
        end

        local cases = { finished:case_receive(), drain_started:case_receive() }
        if not upgrading then cases[#cases + 1] = lifecycle:case_receive() end
        if head <= tail then
            cases[#cases + 1] = events_ch:case_send(pending[head])
        elseif outdated and not shutdown_at then
            cases[#cases + 1] = events_ch:case_send(outdated)
        end
        if deadline then cases[#cases + 1] = deadline:case_receive() end
        if owner_finished and not cleanup_started then cases[#cases + 1] = cleanup_ready:case_receive() end

        local selected = channel.select(cases)
        if selected.channel == finished then
            owner_finished = true
        elseif selected.channel == lifecycle then
            local event = selected.value
            if selected.ok == false then return nil, unavailable("job worker pool lifecycle channel closed", nil) end
            if type(event) == "table" then
                if event.kind == process.event.OUTDATED then
                    outdated = event
                else
                    if event.kind == process.event.CANCEL then
                        start_shutdown(true)
                    end
                    tail = tail + 1
                    pending[tail] = event
                end
            end
        elseif selected.channel == events_ch then
            if head <= tail then
                pending[head] = nil
                head = head + 1
            else
                -- The owner has reached the upgrade boundary. All captured
                -- events were delivered. Any newer events stay on the runtime
                -- mailbox, which the previous revision can read directly.
                outdated, upgrading = nil, true
            end
        elseif selected.channel == drain_started then
            start_shutdown(false)
        elseif selected.channel == deadline then
            return finish_timeout()
        end
    end
end

pool.new = construct
return pool
end

return construct({ sql_get = function() return sql.get(cfg.db_id()) end, policy = cfg.policy,
    settings = runtime_policy })
