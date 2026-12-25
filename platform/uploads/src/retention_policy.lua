local registry = require("registry")

local M = {}
local ENTRY = "kickside.uploads:policy"
local HOUR_MS = 3600000
local DAY_MS = 86400000
local DEFAULT_INCOMPLETE_UPLOAD_MS = 24 * HOUR_MS
local DEFAULT_BATCH_INCOMPLETE_UPLOAD = 100

local function invalid(message: string): error
    return (errors.new({ message = ENTRY .. ": " .. message, kind = errors.INVALID }) :: error)
end

local function parse_incomplete_duration(raw: any): (integer?, error?)
    if raw == nil then return DEFAULT_INCOMPLETE_UPLOAD_MS, nil end
    if type(raw) ~= "string" then return nil, invalid("retention.incomplete_upload must be a duration") end
    local hours = string.match(raw, "^(%d+)h$")
    if hours then
        local h = tonumber(hours)
        if not h or h < 1 or h > 365 * 24 then
            return nil, invalid("retention.incomplete_upload must be 1h..365d")
        end
        return (h * HOUR_MS) :: integer, nil
    end
    local days = string.match(raw, "^(%d+)d$")
    local d = days and tonumber(days) or nil
    if not d or d < 1 or d > 365 then
        return nil, invalid("retention.incomplete_upload must be 1h..365d")
    end
    return (d * DAY_MS) :: integer, nil
end

function M.resolve(meta: any): (any?, error?)
    local retention = type(meta) == "table" and meta.retention or nil
    if type(retention) ~= "table" then return nil, invalid("retention section is required") end
    local raw = retention.deleted_read_model
    if type(raw) ~= "string" then return nil, invalid("retention.deleted_read_model must be a duration") end
    local days = string.match(raw, "^(%d+)d$")
    local n = days and tonumber(days) or nil
    if not n or n < 1 or n > 365 then
        return nil, invalid("retention.deleted_read_model must be 1d..365d")
    end
    local batch = retention.batch_deleted_read_model
    if type(batch) ~= "number" or batch ~= math.floor(batch) or batch < 1 or batch > 500 then
        return nil, invalid("retention.batch_deleted_read_model must be an integer in [1,500]")
    end
    local blob_days = type(retention.orphan_blob) == "string"
        and tonumber(string.match(retention.orphan_blob, "^(%d+)d$")) or nil
    if not blob_days or blob_days < 1 or blob_days > 365 then
        return nil, invalid("retention.orphan_blob must be 1d..365d")
    end
    local blob_batch = retention.batch_orphan_blob
    if type(blob_batch) ~= "number" or blob_batch ~= math.floor(blob_batch)
        or blob_batch < 1 or blob_batch > 500 then
        return nil, invalid("retention.batch_orphan_blob must be an integer in [1,500]")
    end
    local incomplete_ms, incomplete_err = parse_incomplete_duration(retention.incomplete_upload)
    if incomplete_err then return nil, incomplete_err end
    local incomplete_batch = retention.batch_incomplete_upload
    if incomplete_batch == nil then
        incomplete_batch = DEFAULT_BATCH_INCOMPLETE_UPLOAD
    elseif type(incomplete_batch) ~= "number" or incomplete_batch ~= math.floor(incomplete_batch)
        or incomplete_batch < 1 or incomplete_batch > 500 then
        return nil, invalid("retention.batch_incomplete_upload must be an integer in [1,500]")
    end
    return { deleted_read_model_ms = n * DAY_MS, batch_deleted_read_model = batch,
        orphan_blob_ms = blob_days * DAY_MS, batch_orphan_blob = blob_batch,
        incomplete_upload_ms = incomplete_ms :: integer, batch_incomplete_upload = incomplete_batch }, nil
end

function M.policy(): (any?, error?)
    local entry, get_err = registry.get(ENTRY)
    if get_err or type(entry) ~= "table" then
        return nil, (errors.new({ message = ENTRY .. " unavailable: " .. tostring(get_err),
            kind = errors.UNAVAILABLE, retryable = true }) :: error)
    end
    return M.resolve(entry.meta)
end

return M
