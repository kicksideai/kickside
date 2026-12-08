-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local uuid = require("uuid")
local codec = require("freshness_token")
local trim = require("text_trim").trim
local envelope = require("error_envelope")
local core_db = require("core_db")
local READ = require("core_types").ACCESS.READ

local M = {}
local DEFAULT_KEY = "default"

function M.in_db<T>(operation: (sql.DB) -> (T?, error?)): (T?, error?)
    local resource, config_err = core_db.resolve()
    if config_err then return nil, config_err end
    local db, err = sql.get(resource :: string)
    if err or not db then return nil, err end
    local value, operation_err = operation(db)
    local release_err = envelope.cleanup(function() return db:release() end, operation_err, "release projection freshness database")
    if release_err then return nil, release_err end
    return value, nil
end

function M.denied(): error
    return errors.new({kind = errors.PERMISSION_DENIED, retryable = false, message = "access denied",
        details = {code = "thread_event_read_denied", error_kind = "access"}})
end

function M.read_access(component_id: string): error?
    local allowed, err = require("threads_component").has_access(component_id, READ)
    if errors.is(err, errors.PERMISSION_DENIED) or errors.is(err, errors.NOT_FOUND) or (not err and not allowed) then
        return M.denied()
    end
    if err then
        return errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "component READ check unavailable",
            details = {cause_kind = err:kind()}})
    end
    return nil
end

function M.thread_id(value: unknown): (string?, string?)
    if type(value) ~= "string" then return nil, nil end
    local canonical = uuid.format(value)
    return canonical, canonical and canonical ~= value and value or nil
end

function M.address(args: table, claim: table?): (table?, error?)
    local result = {}
    for _, field in ipairs({"kind", "projection_key", "cursor_key"}) do
        local given = args[field]
        local value = trim(given)
        if field == "kind" and value == "" and (given ~= nil or not claim) then
            return nil, errors.new({kind = errors.INVALID, message = "kind is required"})
        end
        if given ~= nil and type(given) ~= "string" then return nil, codec.invalid() end
        if field ~= "kind" and value == "" then value = DEFAULT_KEY end
        if claim and given ~= nil and value ~= claim[field] then return nil, codec.invalid() end
        result[field] = claim and claim[field] or value
    end
    return result, nil
end

return M
