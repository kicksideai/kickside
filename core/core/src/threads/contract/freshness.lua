-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local codec = require("freshness_token")
local readers = require("projection_reader")
local freshness = require("freshness_common")
local time = require("time")
local M = {}
local SERVER_BOUND_NS = 30000000000

type InitialWait = {
    claim: codec.Claim,
    selected: table,
    deadline: number,
    current: readers.Snapshot?,
    checked_at: number,
}

local function cursor_changed(): error
    return errors.new({kind = errors.CONFLICT, retryable = true, message = "projection cursor changed",
        details = {reason = "cursor_changed"}})
end

local function cursor_inactive(): error
    return errors.new({kind = errors.CONFLICT, retryable = true, message = "projection cursor is not active",
        details = {reason = "cursor_inactive"}})
end

local function inactive_for(component_id: string, observed: boolean): error
    if observed then return cursor_inactive() end
    local err = freshness.read_access(component_id)
    if not err then return cursor_inactive() end
    if errors.is(err, errors.PERMISSION_DENIED) then return codec.invalid() end
    return err
end

local function deadline_ns(value: unknown, expiry: number): (number?, error?)
    local bound = math.min(time.now():unix_nano() + SERVER_BOUND_NS, expiry * 1000000000)
    if value == nil then return bound, nil end
    local deadline, err
    if type(value) == "string" then deadline, err = time.parse(time.RFC3339, value) end
    if err or not deadline then
        return nil, errors.new({kind = errors.INVALID, message = "deadline must be an RFC3339 instant"})
    end
    return math.min(bound, deadline:unix_nano()), nil
end

local function expired(at: number): boolean
    return time.now():unix_nano() >= at
end

type ReadAccess = (string) -> error?
type CatchUp = {deadline: number, on_progress: (boolean) -> (boolean?, error?)}

local function status_of(current: readers.Snapshot?, claim: codec.Claim, target: number,
    read_access: ReadAccess): (boolean?, error?)
    if not current or current.id ~= claim.thread_id or current.freshness_thread_incarnation ~= claim.thread_incarnation
        or current.component_id ~= claim.component_id or current.component_incarnation ~= claim.component_incarnation then
        return nil, codec.invalid()
    end
    local observed = claim.cursor_id ~= nil
    if observed then
        local access_err = read_access(current.component_id)
        if access_err then return nil, access_err end
        if current.cursor_id ~= claim.cursor_id or current.generation ~= claim.generation then
            return nil, cursor_changed()
        end
    elseif not current.cursor_id then
        return nil, codec.invalid()
    end
    if (tonumber(current.last_seq) :: number) >= target then return true, nil end
    if current.status ~= "active" then
        return nil, inactive_for(current.component_id, observed)
    end
    return false, nil
end

function M.await(args: unknown, check_access: ReadAccess?, catch_up: CatchUp?): (table?, error?)
    local read_access = check_access or freshness.read_access
    local request = type(args) == "table" and args or {}
    local thread_id, alias = freshness.thread_id(request.thread_id)
    if not thread_id then return nil, codec.invalid() end
    local initial, err = freshness.in_db(function(db: sql.DB): (InitialWait?, error?)
        local claim, token_err = codec.open(db, request.token)
        if token_err or not claim then return nil, token_err end
        if claim.thread_id ~= thread_id and claim.thread_id ~= alias then return nil, codec.invalid() end
        local selected, address_err = freshness.address(request, claim.cursor_id and claim or nil)
        if address_err then return nil, address_err end
        local deadline, deadline_err
        if catch_up then deadline = catch_up.deadline
        else deadline, deadline_err = deadline_ns(request.deadline, claim.exp) end
        if deadline_err then return nil, deadline_err end
        local checked_at = time.now():unix_nano()
        local current, read_err = readers.freshness_snapshot(db, thread_id, selected :: table, alias)
        if read_err then return nil, read_err end
        return {claim = claim, selected = selected :: table, deadline = deadline :: number, current = current, checked_at = checked_at}, nil
    end)
    if err or not initial then return nil, err end

    local claim, at = initial.claim, initial.deadline
    local observed = claim.cursor_id ~= nil
    local target = claim.seq + (observed and claim.through == nil and 1 or 0)
    local current, checked_at = initial.current, initial.checked_at
    local function recheck(): (readers.Snapshot?, error?)
        return freshness.in_db(function(db: sql.DB): (readers.Snapshot?, error?)
            checked_at = time.now():unix_nano()
            return readers.freshness_snapshot(db, claim.thread_id, initial.selected)
        end)
    end
    local waited, expedited = false, false
    local function result(covered: boolean?): table
        return {covered = covered, waited = catch_up and waited}
    end
    while true do
        if catch_up and expired(at) then return result(false), nil end
        local covered, status_err = status_of(current, claim, target, read_access)
        if status_err then return nil, status_err end
        if covered or checked_at >= at then return result(covered), nil end
        if expired(at) then
            current, err = recheck()
            if err then return nil, err end
        else
            local cursor = current :: readers.Snapshot
            -- Catch-up keeps its own budget across bounded broker registrations.
            local slice = catch_up and math.min(at, time.now():unix_nano() + SERVER_BOUND_NS) or at
            waited = true
            local notice, wait_err = require("freshness_wait").wait(cursor, target, slice, observed, not observed,
                function(wake_deadline: number): error?
                    if catch_up and expedited then return nil end
                    expedited = true
                    local _, wake_err = require("funcs").call("kickside.core.projections.persist:wake_freshness",
                        cursor, target, catch_up and at or wake_deadline, catch_up ~= nil)
                    if catch_up and errors.is(wake_err, errors.TIMEOUT) and expired(at) then return nil end
                    return wake_err
                end, catch_up and catch_up.on_progress)
            if wait_err or not notice then return nil, wait_err end
            if notice.failure then return nil, errors.new(notice.failure) end
            if notice.kind == "invalid" then return nil, codec.invalid() end
            if observed and notice.kind ~= "timeout" then
                local access_err = read_access(cursor.component_id)
                if access_err then return nil, access_err end
            end
            if notice.kind == "covered" then
                if notice.checked_on_register then waited = false end
                return result(true), nil
            end
            if notice.kind == "uncovered" and slice == at then return result(false), nil end
            if notice.kind == "cursor_changed" then return nil, cursor_changed() end
            if notice.kind == "inactive" then
                return nil, inactive_for(cursor.component_id, observed)
            end

            -- Resolve a missing reply or a write token's new cursor from committed state.
            current, err = recheck()
            if err then return nil, err end
        end
    end
end

function M.await_projection(args: unknown): (table?, error?)
    return M.await(args)
end

return M
