-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- One event-driven retention service pass: sweep durable state, run owner
-- retention operations, and select the next wake-up hint.
local sql = require("sql")
local logger = require("logger")
local process = require("process")
local sweeper = require("sweeper")
local owner_hooks = require("owner_hooks")

local M = {}

type PassResult = { stats: table, deadline_ms: integer?, owner_failures: { table }, owner_blocked: { table } }
local function invalid_response(message: string, field: string): error
    return errors.new({message = message, kind = errors.INTERNAL, retryable = false,
        details = {code = "retention_pass_response", field = field}})
end

local function hand_off(pid: string, topic: string, change: table): error?
    local _, send_err = process.send(pid, topic, change)
    if send_err then return errors.wrap(send_err, "retention continuation handoff failed") end
    return nil
end

local MAX_COALESCED_SCOPED = 32

local CORE_ONLY_WAKES: { [string]: boolean } = {
    events_appended = true,
    projection_eligibility_changed = true,
    pin_advanced = true,
    pin_released = true,
    thread_policy_changed = true,
    receipt_resolution = true,
}

local function scope_key(change: table, is_release: boolean): string?
    local locator = change.owner_locator
    if locator == nil then return nil end
    if type(locator) == "table" then
        local loc = locator :: table
        local loc_kind = type(loc.kind) == "string" and loc.kind or ""
        local loc_id = type(loc.id) == "string" and loc.id or ""
        if loc_id == "" then return nil end
        if is_release and loc_kind == "user" and type(change.job_id) == "string" and change.job_id ~= "" then
            return "u\0" .. loc_id .. "\0" .. change.job_id
        end
        return "o\0" .. loc_kind .. "\0" .. loc_id .. "\0" .. tostring(change.kind)
    end
    return "s\0" .. tostring(locator) .. "\0" .. tostring(change.kind)
end

local function earliest(left: integer?, right: integer?): integer?
    if left == nil or right == nil then return left or right end
    return math.min(left, right)
end

local function should_run_owners(change: table?, traversal: table?, mid_rotation: boolean, owners_pending: boolean): boolean
    if not traversal or not mid_rotation or owners_pending then return true end
    if change == nil then return false end
    if change.owner_locator ~= nil then return true end
    return change.kind ~= "continue" and not CORE_ONLY_WAKES[change.kind]
end

-- run_owners completes a pass whose Core share is described by stats.
local function run_owners(db: sql.DB, stats: table, change: table?, traversal: table?, run_owner_hooks: boolean): (PassResult?, error?)
    local s = stats :: table
    local owner_failures: { table } = {}
    local owner_blocked: { table } = {}
    local owner_deadline: integer? = nil
    if run_owner_hooks then
        -- Core passes no foreign table names, cutoff or batch. Each owner callback
        -- applies its own public retention operation and its own policy.
        local owners, owner_err = owner_hooks.run(change)
        if owner_err or not owners then
            local err = owner_err or invalid_response("retention owner discovery returned no report", "owner_hooks.run")
            logger:error("retention owner discovery failed: " .. tostring(err))
            return nil, err
        end
        -- A failed owner keeps its rows until a later pass; the other owners and
        -- Core's own retention proceed.
        for _, failed in ipairs((owners :: table).failures) do
            logger:error("retention owner operation failed: " .. tostring(failed.error), { owner = failed.owner })
        end
        local owner_rows = (owners :: table).deleted :: integer
        owner_failures = (owners :: table).failures
        owner_blocked = (owners :: table).blocked
        owner_deadline = (owners :: table).deadline_ms
        if traversal then
            traversal.owners_continue = (owners :: table).needs_continue == true
            if change == nil or change.owner_locator == nil then
                traversal.owner_deadline_ms = owner_deadline
            else
                traversal.owner_deadline_ms = earliest(traversal.owner_deadline_ms, owner_deadline)
            end
        end
        local deleted_any = s.events > 0 or s.write_receipts > 0 or (owner_rows :: integer) > 0
        if deleted_any then
            logger:info("Core retention pass complete", {
                events_deleted = s.events,
                write_receipts_deleted = s.write_receipts,
                owner_rows_deleted = owner_rows,
            })
            local _, vac_err = sweeper.reclaim_sqlite_pages(db)
            if vac_err then
                logger:warn("SQLite incremental vacuum skipped", { error = tostring(vac_err) })
            end
        else
            local _, vac_err = sweeper.reclaim_sqlite_pages(db, nil, {
                only_if_freelist_above = sweeper.SQLITE_FREELIST_RECLAIM_THRESHOLD or 4096,
            })
            if vac_err then
                logger:warn("SQLite incremental vacuum skipped", { error = tostring(vac_err) })
            end
        end
        s.needs_continue = s.needs_continue or (owners :: table).needs_continue == true
    elseif s.events > 0 or s.write_receipts > 0 then
        logger:info("Core retention pass complete", {
            events_deleted = s.events,
            write_receipts_deleted = s.write_receipts,
            owner_rows_deleted = 0,
        })
        local _, vac_err = sweeper.reclaim_sqlite_pages(db)
        if vac_err then
            logger:warn("SQLite incremental vacuum skipped", { error = tostring(vac_err) })
        end
    else
        local _, vac_err = sweeper.reclaim_sqlite_pages(db, nil, {
            only_if_freelist_above = sweeper.SQLITE_FREELIST_RECLAIM_THRESHOLD or 4096,
        })
        if vac_err then
            logger:warn("SQLite incremental vacuum skipped", { error = tostring(vac_err) })
        end
    end
    if traversal then
        owner_deadline = earliest(traversal.owner_deadline_ms, owner_deadline)
        if traversal.after_thread_id == nil then
            traversal.owner_deadline_ms = nil
        end
    end

    local deadline_ms = s.deadline_ms
    if deadline_ms ~= 0 and not s.needs_continue then
        -- A caller can commit a pending receipt while an owner hook runs.
        local receipt_deadline, receipt_err = sweeper.next_receipt_deadline_ms(db)
        if receipt_err then return nil, receipt_err end
        if receipt_deadline ~= nil then
            deadline_ms = deadline_ms == nil and receipt_deadline or math.min(deadline_ms, receipt_deadline)
        end
    end
    if owner_deadline ~= nil then
        deadline_ms = deadline_ms == nil and owner_deadline or math.min(deadline_ms, owner_deadline)
    end
    return { stats = s, deadline_ms = deadline_ms, owner_failures = owner_failures, owner_blocked = owner_blocked }, nil
end

local function perform(db: sql.DB, pid: string, change: table?, traversal: table?): (PassResult?, error?)
    local state = traversal or {}
    local mid_rotation = state.after_thread_id ~= nil
    local owners_pending = state.owners_continue == true
    local stats, sweep_err = sweeper.run(db, state)
    if sweep_err or not stats then
        local err = sweep_err or invalid_response("retention sweep returned no result", "sweeper.run")
        logger:error("retention sweep failed: " .. tostring(err))
        return nil, err
    end
    local run_owner_hooks = should_run_owners(change, traversal, mid_rotation, owners_pending)
    local result, err = run_owners(db, stats, change, traversal, run_owner_hooks)
    if err or not result then return nil, err end
    if result.stats.needs_continue then
        local send_err = hand_off(pid, "kickside.core.retention.changed",
            { kind = "continue", owner_locator = change and change.owner_locator })
        if send_err then return nil, send_err end
    end
    return result, nil
end

local function note_change(traversal: table?): ()
    if traversal and traversal.end_thread_id then
        traversal.rescan = true
    end
end

function M.recover(db: sql.DB, pid: string, traversal: table?): (PassResult?, error?)
    if type((db :: any).type) == "function" then
        local status, check_err = sweeper.check_sqlite_auto_vacuum(db)
        if check_err then
            logger:warn("SQLite auto_vacuum check failed at retention startup", { error = tostring(check_err) })
        elseif type(status) == "table" and status.needs_offline_vacuum == true then
            logger:warn("SQLite database has auto_vacuum != INCREMENTAL; deleted rows will not shrink the database file on disk until an offline VACUUM enables incremental auto_vacuum. Stop KickSide and run: sqlite3 <db> 'PRAGMA auto_vacuum = INCREMENTAL; VACUUM;'", {
                auto_vacuum = status.auto_vacuum,
                page_count = status.page_count,
                freelist_count = status.freelist_count,
            })
        end
    end
    return perform(db, pid, nil, traversal)
end

function M.on_wake(db: sql.DB, pid: string, change: table, traversal: table?): (PassResult?, error?)
    if type(change) ~= "table" or type(change.kind) ~= "string" or change.kind == "" then
        return nil, (errors.new({ message = "retention wake requires a change kind", kind = errors.INVALID }) :: error)
    end
    if change.kind ~= "continue" then note_change(traversal) end
    return perform(db, pid, change, traversal)
end

-- Unscoped changes are durable recovery hints. One full recovery covers them;
-- scoped owner requests deduplicate by owner and collapse bursts into one full
-- recovery pass so high job throughput cannot multiply redundant owner sweeps.
local function requests(changes: table[], is_release: boolean): ({ { change: table? } }?, boolean, error?)
    if #changes == 0 then
        return nil, false, (errors.new({ message = "retention wakes require changes", kind = errors.INVALID }) :: error)
    end
    local pending: { { change: table? } } = {}
    local seen: { [string]: boolean } = {}
    local scoped_count = 0
    local collapsed = false
    local recovered = false
    local changed = false
    for _, change in ipairs(changes) do
        if type(change.kind) ~= "string" or change.kind == "" then
            return nil, false, (errors.new({ message = "retention wake requires a change kind", kind = errors.INVALID }) :: error)
        end
        changed = changed or change.kind ~= "continue"
        if collapsed then
            -- Already collapsed to one full unscoped recovery pass; keep validating kinds.
        elseif change.owner_locator ~= nil then
            local key = scope_key(change, is_release)
            if key == nil or not seen[key] then
                if key ~= nil then seen[key] = true end
                scoped_count = scoped_count + 1
                if scoped_count > MAX_COALESCED_SCOPED then
                    collapsed = true
                    pending = { {} }
                    recovered = true
                else
                    pending[#pending + 1] = { change = change }
                end
            end
        elseif not recovered then
            pending[#pending + 1] = {}
            recovered = true
        end
    end
    return pending, changed, nil
end

local function merge(aggregate: PassResult?, result: PassResult): PassResult
    if aggregate == nil then return result end
    aggregate.stats.events = aggregate.stats.events + result.stats.events
    aggregate.stats.write_receipts = aggregate.stats.write_receipts + result.stats.write_receipts
    aggregate.stats.needs_continue = aggregate.stats.needs_continue or result.stats.needs_continue
    aggregate.deadline_ms = result.deadline_ms
    for _, failure in ipairs(result.owner_failures) do aggregate.owner_failures[#aggregate.owner_failures + 1] = failure end
    for _, blocked in ipairs(result.owner_blocked) do aggregate.owner_blocked[#aggregate.owner_blocked + 1] = blocked end
    return aggregate
end

function M.on_wakes(db: sql.DB, pid: string, changes: table[], traversal: table?): (PassResult?, error?)
    local pending, changed, pending_err = requests(changes, false)
    if pending_err or not pending then return nil, pending_err end
    if changed then note_change(traversal) end
    local aggregate: PassResult? = nil
    for _, request in ipairs(pending) do
        local result, err = perform(db, pid, request.change, traversal)
        if err or not result then return nil, err or invalid_response("retention recovery returned no result", "runner.perform") end
        aggregate = merge(aggregate, result)
    end
    return aggregate, nil
end

-- A released job can unblock an owner's cleanup. Event floors come from pins,
-- projection cursors and policies, so the thread rotation keeps its place.
function M.on_releases(db: sql.DB, pid: string, changes: table[]): (PassResult?, error?)
    local pending, _, pending_err = requests(changes, true)
    if pending_err or not pending then return nil, pending_err end
    local aggregate: PassResult? = nil
    for _, request in ipairs(pending) do
        local result, err = run_owners(db, { events = 0, write_receipts = 0, needs_continue = false }, request.change, nil, true)
        if err or not result then return nil, err end
        aggregate = merge(aggregate, result)
    end
    if aggregate and aggregate.stats.needs_continue then
        local send_err = hand_off(pid, "kickside.jobs.lease_released", { kind = "continue" })
        if send_err then return nil, send_err end
    end
    return aggregate, nil
end

function M.on_deadline(db: sql.DB, pid: string, traversal: table?): (PassResult?, error?)
    return perform(db, pid, nil, traversal)
end

return M
