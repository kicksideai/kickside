-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local codec = require("freshness_token")
local readers = require("projection_reader")
local writer = require("projection_writer")
local waiters = require("cursor_waiters")
local component = require("component_client")
local common = require("contract_common")
local event_access = require("event_access")
local envelope = require("error_envelope")
local core_db = require("core_db")

local M = {}
local SERVER_BOUND_NS = 30000000000
local DEFAULT_KEY = "default"

local function in_db(operation: (sql.DB) -> (any?, error?)): (any?, error?)
    local resource, config_err = core_db.resolve()
    if config_err then return nil, config_err end
    local db, err = sql.get(resource :: string)
    if err or not db then return nil, err end
    local value, operation_err = operation(db)
    local release_err = envelope.cleanup(function() return db:release() end, operation_err, "release projection freshness database")
    if release_err then return nil, release_err end
    return value, nil
end

local function read_access(snapshot: table): error?
    local _, err = component.validate_access(snapshot.component_id, component.ACCESS.READ)
    if errors.is(err, errors.PERMISSION_DENIED) or errors.is(err, errors.NOT_FOUND) then return event_access.denied() end
    return err
end

local function address(args: table, claim: table?): (table?, error?)
    local result = {}
    for _, field in ipairs({"kind", "projection_key", "cursor_key"}) do
        if args[field] ~= nil and type(args[field]) ~= "string" then return nil, codec.invalid() end
        local value = common.trim(args[field])
        if claim then
            if args[field] ~= nil and (value ~= "" and value or DEFAULT_KEY) ~= claim[field] then
                return nil, codec.invalid()
            end
            result[field] = claim[field]
        else
            result[field] = value ~= "" and value or (field ~= "kind" and DEFAULT_KEY or nil)
        end
    end
    if not result.kind then return nil, codec.invalid() end
    return result, nil
end

local function cursor_changed(): error
    return errors.new({kind = errors.CONFLICT, retryable = true, message = "projection cursor changed",
        details = {reason = "cursor_changed"}})
end

function M.observe_projection(args: any): (table?, error?)
    args = type(args) == "table" and args or {}
    local selected, address_err = address(args)
    if address_err then return nil, address_err end
    if type(args.thread_id) ~= "string" or not uuid.validate(args.thread_id) then return nil, event_access.denied() end

    local current, err = in_db(function(db: sql.DB): (table?, error?)
        return readers.freshness_snapshot(db, args.thread_id, selected :: table)
    end)
    if err then return nil, err end
    if not current then return nil, event_access.denied() end
    local access_err = read_access(current)
    if access_err then return nil, access_err end
    if not current.cursor_id then
        return nil, errors.new({kind = errors.NOT_FOUND, message = "projection cursor not found"})
    end
    local claim = codec.position(current, tonumber(current.last_seq) :: number)
    claim.cursor_id, claim.generation = current.cursor_id, current.generation
    for key, value in pairs(selected :: table) do claim[key] = value end
    local token, seal_err = codec.seal(claim)
    if seal_err then return nil, seal_err end
    return {token = token}, nil
end

local function deadline_ns(value: any, expiry: number): (number?, error?)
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

local function status_of(current: table?, claim: table, target: number): (boolean?, error?)
    if not current or current.id ~= claim.thread_id or current.thread_incarnation ~= claim.thread_incarnation
        or current.component_id ~= claim.component_id
        or current.freshness_component_incarnation ~= claim.component_incarnation then
        return nil, codec.invalid()
    end
    local observed = claim.cursor_id ~= nil
    if observed then
        local access_err = read_access(current)
        if access_err then return nil, access_err end
        if current.cursor_id ~= claim.cursor_id or current.generation ~= claim.generation then
            return nil, cursor_changed()
        end
    elseif not current.cursor_id then
        return nil, codec.invalid()
    end
    if (tonumber(current.last_seq) :: number) >= target then return true, nil end
    if current.status ~= "active" then
        return nil, errors.new({kind = errors.CONFLICT, retryable = true, message = "projection cursor is not active"})
    end
    return false, nil
end

function M.await_projection(args: any): (table?, error?)
    args = type(args) == "table" and args or {}
    if type(args.thread_id) ~= "string" or not uuid.validate(args.thread_id) then return nil, codec.invalid() end
    local claim, token_err = codec.open(args.token)
    if token_err or not claim then return nil, token_err end
    if claim.thread_id ~= args.thread_id then return nil, codec.invalid() end

    local observed = claim.cursor_id ~= nil
    local selected, address_err = address(args, observed and claim or nil)
    if address_err then return nil, address_err end
    local deadline, deadline_err = deadline_ns(args.deadline, claim.exp)
    if deadline_err then return nil, deadline_err end
    local at = deadline :: integer
    local target = claim.seq + (observed and 1 or 0)
    local function snapshot(): (table?, error?)
        return in_db(function(db: sql.DB): (table?, error?)
            return readers.freshness_snapshot(db, claim.thread_id, selected :: table)
        end)
    end
    while true do
        local current, err = snapshot()
        if err then return nil, err end
        local covered, status_err = status_of(current, claim, target)
        if status_err then return nil, status_err end
        if covered or expired(at) then return {covered = covered}, nil end
        local cursor = current :: table
        local notice, wait_err = waiters.await_freshness(cursor, target, at, observed,
            not observed and readers.freshness_wake_needed(cursor, target), function(): error?
                local _, wake_err = in_db(function(db: sql.DB): (any?, error?)
                    return nil, writer.wake_freshness(db, cursor, target, function()
                        local remaining = (at - time.now():unix_nano()) / 1000000
                        if remaining <= 0 then
                            return nil, errors.new({kind = errors.TIMEOUT, message = "projection wait deadline elapsed"})
                        end
                        return remaining, nil
                    end)
                end)
                return wake_err
            end)
        if wait_err or not notice then return nil, wait_err end
        if notice.failure then return nil, errors.new(notice.failure) end
        if notice.kind == "invalid" then return nil, codec.invalid() end
        if observed then
            local access_err = read_access(cursor)
            if access_err then return nil, access_err end
        end
        if notice.kind == "cursor_changed" then return nil, cursor_changed() end
        if notice.kind == "inactive" then
            return nil, errors.new({kind = errors.CONFLICT, retryable = true, message = "projection cursor is not active"})
        end
        if notice.kind == "covered" or notice.kind == "timeout" then
            return {covered = notice.kind == "covered"}, nil
        end
        -- A write token can still cover the newly registered cursor.
    end
end

return M
