-- The single Core policy reader for event/receipt retention windows and the
-- per-row size limit.
local registry = require("registry")
local time = require("time")
local row_size = require("row_size")
local consts = require("ret_consts")

local M = {}
M.ENTRY = "kickside.core:policy"
-- Retrying a failed owner is scheduler infrastructure, not a retention window.
M.OWNER_RETRY_MS = 30000
M.OWNER_RETRY_MIN_MS = 1000
M.OWNER_RETRY_MAX_MS = 3600000

local function invalid(message: string): error
    return (errors.new({ message = M.ENTRY .. " " .. message, kind = errors.INVALID,
        retryable = false }) :: error)
end

local function duration_ms(value: any, field: string, max_days: integer): (integer?, error?)
    if type(value) ~= "string" or value == "" then return nil, invalid(field .. " must be a duration") end
    local days = value:match("^(%d+)d$")
    if days then
        local count = tonumber(days)
        if not count or count < 1 or count > max_days then
            return nil, invalid(field .. " must be positive and finite")
        end
        return (count * 86400000) :: integer, nil
    end
    local parsed, parse_err = time.parse_duration(value)
    if parse_err then return nil, errors.wrap(parse_err, M.ENTRY .. " " .. field .. " duration parsing failed") end
    if not parsed then
        return nil, errors.new({message = M.ENTRY .. " duration parser returned no duration", kind = errors.INTERNAL,
            retryable = false, details = {code = "retention_policy_response", field = field}})
    end
    local millis = parsed:milliseconds()
    if millis < 1 or millis > max_days * 86400000 then
        return nil, invalid(field .. " must be positive and finite")
    end
    return millis :: integer, nil
end

local function positive_integer(value: any, field: string, maximum: integer): (integer?, error?)
    if type(value) ~= "number" or value < 1 or value > maximum or value ~= math.floor(value) then
        return nil, invalid(field .. " must be an integer in [1," .. tostring(maximum) .. "]")
    end
    return value :: integer, nil
end

local function max_row_bytes(meta: any): (integer?, error?)
    local limits = type(meta) == "table" and meta.limits or nil
    if type(limits) ~= "table" then return nil, invalid("limits must be an object") end
    return positive_integer(limits.max_row_bytes, "limits.max_row_bytes", 2147483647)
end

function M.resolve(meta: any): (table?, error?)
    local retention = type(meta) == "table" and meta.retention or nil
    local sweep = type(meta) == "table" and meta.sweep or nil
    if type(retention) ~= "table" then return nil, invalid("retention must be an object") end
    if type(sweep) ~= "table" then return nil, invalid("sweep must be an object") end
    local event_window = retention.events
    if event_window == nil then event_window = tostring(consts.DEFAULTS.event_hot_retention_days) .. "d" end
    local events_ms, events_err = duration_ms(event_window, "retention.events", 36500)
    if events_err then return nil, events_err end
    local receipts_ms, receipts_err = duration_ms(retention.receipts_orphan,
        "retention.receipts_orphan", 36500)
    if receipts_err then return nil, receipts_err end
    local batch_events, events_batch_err = positive_integer(sweep.batch_events, "sweep.batch_events", 5000)
    if events_batch_err then return nil, events_batch_err end
    local batch_receipts, receipts_batch_err = positive_integer(sweep.batch_receipts,
        "sweep.batch_receipts", 500)
    if receipts_batch_err then return nil, receipts_batch_err end
    local row_bytes, row_bytes_err = max_row_bytes(meta)
    if row_bytes_err then return nil, row_bytes_err end
    return {
        events_ms = events_ms :: integer,
        receipts_orphan_ms = receipts_ms :: integer,
        batch_events = batch_events :: integer,
        batch_receipts = batch_receipts :: integer,
        max_row_bytes = row_bytes :: integer,
    }, nil
end

local cached_version: string? = nil
local cached_policy: table? = nil

local function policy_copy(value: table): table
    local out: table = {}
    for key, item in pairs(value) do out[key] = item end
    return out
end

function M.policy(): (table?, error?)
    local version, version_err = registry.current_version()
    if version_err then return nil, errors.wrap(version_err, M.ENTRY .. " registry version unavailable") end
    if not version then
        return nil, errors.new({message = M.ENTRY .. " registry returned no version", kind = errors.INTERNAL,
            retryable = false, details = {code = "retention_policy_response", field = "registry.version"}})
    end
    local id = tostring(version:id())
    if cached_version == id and cached_policy then return policy_copy(cached_policy), nil end
    local entry, get_err = registry.get(M.ENTRY)
    if get_err then return nil, errors.wrap(get_err, M.ENTRY .. " lookup failed") end
    if type(entry) ~= "table" then
        return nil, errors.new({message = M.ENTRY .. " registry returned no policy entry", kind = errors.INTERNAL,
            retryable = false, details = {code = "retention_policy_response", field = M.ENTRY .. ".entry"}})
    end
    local resolved, resolve_err = M.resolve(entry.meta)
    if resolve_err or not resolved then return nil, resolve_err end
    cached_version, cached_policy = id, resolved
    return policy_copy(resolved), nil
end


local EDITABLE_KEYS: { [string]: boolean } = {
    ["retention.events"] = true,
    ["retention.receipts_orphan"] = true,
}

local function copy_table(value: any): any
    if type(value) ~= "table" then return value end
    local out: table = {}
    for key, item in pairs(value) do out[key] = copy_table(item) end
    return out
end

function M.editable(key: any): boolean
    return type(key) == "string" and EDITABLE_KEYS[key :: string] == true
end

-- runtime(overrides) resolves the registered Core policy with admin Settings
-- overrides laid over the editable retention keys.
function M.runtime(overrides: table?): (table?, error?)
    local entry, get_err = registry.get(M.ENTRY)
    if get_err then return nil, errors.wrap(get_err, M.ENTRY .. " lookup failed") end
    if type(entry) ~= "table" then
        return nil, errors.new({message = M.ENTRY .. " registry returned no policy entry", kind = errors.INTERNAL,
            retryable = false, details = {code = "retention_policy_response", field = M.ENTRY .. ".entry"}})
    end
    if type(overrides) ~= "table" or next(overrides) == nil then
        return M.resolve(entry.meta)
    end
    local meta = copy_table(entry.meta)
    if type(meta) ~= "table" then return nil, invalid("meta must be an object") end
    for key, value in pairs(overrides) do
        if not M.editable(key) then
            return nil, invalid("key is not live-editable: " .. tostring(key))
        end
        local group, field = tostring(key):match("^([^.]+)%.(.+)$")
        if not group or not field or type(meta[group]) ~= "table" then
            return nil, invalid(tostring(group or key) .. " is required")
        end
        meta[group][field] = copy_table(value)
    end
    return M.resolve(meta)
end

-- check_row(scope, bytes, operation) applies limits.max_row_bytes to one row.
function M.check_row(scope: string, bytes: integer, operation: string): error?
    local values, policy_err = M.policy()
    if policy_err then return policy_err end
    local cap = (values :: table).max_row_bytes
    return row_size.check(scope, bytes, cap, operation)
end

return M
