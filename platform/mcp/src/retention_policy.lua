-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Validated MCP retention policy loaded strictly from kickside.mcp:policy.
local registry = require("registry")
local time = require("time")

local M = {}
M.ENTRY = "kickside.mcp:policy"
M.DEFAULT_IDLE_CLIENT_SECONDS = 90 * 86400
M.DEFAULT_RETIRED_CREDENTIAL_SECONDS = 30 * 86400
M.DEFAULT_BATCH = 500
M.MIN_BATCH = 2
M.MAX_BATCH = 500

local MAX_DAYS = 365

local function invalid(message: string): error
    return (errors.new({ message = M.ENTRY .. ": " .. message, kind = errors.INVALID, retryable = false }) :: error)
end

local function parse_duration_seconds(raw: any, field: string, default_seconds: integer): (integer?, error?)
    if raw == nil then return default_seconds, nil end
    if type(raw) ~= "string" or raw == "" then
        return nil, invalid(field .. " must be a duration")
    end
    local days = string.match(raw, "^(%d+)d$")
    if days then
        local count = tonumber(days)
        if not count or count < 1 or count > MAX_DAYS then
            return nil, invalid(field .. " must be in 1s.." .. tostring(MAX_DAYS) .. "d")
        end
        return math.floor(count * 86400) :: integer, nil
    end
    local parsed, parse_err = time.parse_duration(raw)
    if parse_err or not parsed then
        return nil, invalid(field .. " duration parsing failed: " .. tostring(parse_err))
    end
    local seconds = math.floor(parsed:seconds())
    if seconds < 1 or seconds > MAX_DAYS * 86400 then
        return nil, invalid(field .. " must be in 1s.." .. tostring(MAX_DAYS) .. "d")
    end
    return seconds :: integer, nil
end

local function parse_batch(raw: any, field: string, default_batch: integer): (integer?, error?)
    if raw == nil then return default_batch, nil end
    if type(raw) ~= "number" or raw ~= math.floor(raw) or raw < M.MIN_BATCH or raw > M.MAX_BATCH then
        return nil, invalid(field .. " must be an integer in [" .. tostring(M.MIN_BATCH) .. "," .. tostring(M.MAX_BATCH) .. "]")
    end
    return math.floor(raw) :: integer, nil
end

function M.resolve(meta: any): (table?, error?)
    if type(meta) ~= "table" then
        return nil, invalid("meta must be an object")
    end
    local retention = meta.retention
    if retention == nil then
        return nil, invalid("retention configuration is required")
    end
    if type(retention) ~= "table" then
        return nil, invalid("retention must be an object")
    end
    local idle_s, idle_err = parse_duration_seconds(retention.idle_client, "retention.idle_client",
        M.DEFAULT_IDLE_CLIENT_SECONDS)
    if idle_err then return nil, idle_err end
    local retired_s, retired_err = parse_duration_seconds(retention.retired_credential,
        "retention.retired_credential", M.DEFAULT_RETIRED_CREDENTIAL_SECONDS)
    if retired_err then return nil, retired_err end
    local batch, batch_err = parse_batch(retention.batch, "retention.batch", M.DEFAULT_BATCH)
    if batch_err then return nil, batch_err end
    return {
        idle_client_seconds = idle_s :: integer,
        retired_credential_seconds = retired_s :: integer,
        batch = batch :: integer,
    }, nil
end

function M.policy(): (table?, error?)
    local entry, get_err = registry.get(M.ENTRY)
    if get_err then
        return nil, (errors.new({ message = M.ENTRY .. " unavailable: " .. tostring(get_err),
            kind = errors.UNAVAILABLE, retryable = true }) :: error)
    end
    if type(entry) ~= "table" then
        return nil, (errors.new({ message = M.ENTRY .. " returned malformed entry",
            kind = errors.INTERNAL, retryable = false }) :: error)
    end
    return M.resolve(entry.meta)
end

return M
