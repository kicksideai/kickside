-- Shared Knowledge string and value helpers.

local util = {}

util.trim = require("text_trim").trim

util.DELIVERY_VERSION_PREFIX = "delivery:"

function util.is_delivery_version(version: any): boolean
    return type(version) == "string"
        and version:sub(1, #util.DELIVERY_VERSION_PREFIX) == util.DELIVERY_VERSION_PREFIX
end

-- Source sinks reserve the "delivery:" external_version namespace so deletion
-- reconciliation can distinguish automated deliveries from human/agent edits.
function util.reject_delivery_version(params: any, metadata: any, source_ref: any): error?
    local raw_param = type(params) == "table" and params.external_version or nil
    local raw_meta = type(metadata) == "table" and metadata.external_version or nil
    local raw_ref = type(source_ref) == "table" and source_ref.external_version or nil
    if util.is_delivery_version(util.trim(raw_param))
        or util.is_delivery_version(util.trim(raw_meta))
        or util.is_delivery_version(util.trim(raw_ref)) then
        return errors.new({
            kind = errors.INVALID,
            retryable = false,
            message = "external_version prefix 'delivery:' is reserved for automated source deliveries",
        })
    end
    return nil
end

function util.same_value(a: any, b: any): boolean
    if type(a) ~= type(b) then return false end
    if type(a) ~= "table" then return a == b end
    for key, value in pairs(a) do
        if not util.same_value(value, b[key]) then return false end
    end
    for key in pairs(b) do if a[key] == nil then return false end end
    return true
end

return util
