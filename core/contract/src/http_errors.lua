local error_envelope = require("error_envelope")
local logger = require("logger")

local log = logger:named("http_errors")
local M = {}

local STATUS_BY_KIND: { [string]: integer } = {}
STATUS_BY_KIND[errors.INVALID] = 400
STATUS_BY_KIND[errors.PERMISSION_DENIED] = 403
STATUS_BY_KIND[errors.NOT_FOUND] = 404
STATUS_BY_KIND[errors.CONFLICT] = 409
STATUS_BY_KIND[errors.ALREADY_EXISTS] = 409
STATUS_BY_KIND[errors.UNAVAILABLE] = 503
STATUS_BY_KIND[errors.RATE_LIMITED] = 429
STATUS_BY_KIND[errors.TIMEOUT] = 504
STATUS_BY_KIND[errors.CANCELED] = 500
STATUS_BY_KIND[errors.INTERNAL] = 500
STATUS_BY_KIND[errors.UNKNOWN] = 500

local DEFAULT_500_MESSAGE = "Internal server error"

local PUBLIC_MESSAGE_BY_STATUS: { [integer]: string } = {
    [500] = DEFAULT_500_MESSAGE,
    [503] = "Service unavailable",
    [504] = "Request timed out",
}

local function public_details(details: any): { [string]: any }?
    if type(details) ~= "table" then return nil end
    local code = (details :: { [string]: any }).code
    if type(code) == "string" and code ~= "" then
        return { code = code }
    end
    return nil
end

function M.classify(err: any): (integer, { kind: string?, retryable: boolean?, details: any? })
    for kind, status in pairs(STATUS_BY_KIND) do
        if errors.is(err, kind) then
            return status, { kind = kind, retryable = err:retryable(), details = err:details() }
        end
    end
    return 500, {}
end

function M.status(err: any, default_msg: string?): (integer, string)
    local status, classification = M.classify(err)
    local kind = classification.kind
    if kind == errors.INVALID or kind == errors.PERMISSION_DENIED or kind == errors.NOT_FOUND
        or kind == errors.CONFLICT or kind == errors.ALREADY_EXISTS then
        return status, tostring(err or default_msg or "Request failed")
    end
    if err ~= nil then
        log:error("http 500 error", {
            status = status,
            kind = kind,
            error = tostring(err),
        })
    end
    return 500, default_msg or DEFAULT_500_MESSAGE
end

function M.for_error(err: any): integer
    local status, classification = M.classify(err)
    local kind = classification.kind
    if kind == errors.INVALID or kind == errors.PERMISSION_DENIED or kind == errors.NOT_FOUND
        or kind == errors.CONFLICT then return status end
    return 500
end

function M.response(err: error | string, opts: { message: string? }?): { [string]: any }
    local native = type(err) == "userdata" and (err :: error)
        or errors.new({ kind = errors.UNKNOWN, message = tostring(err) })
    local status = M.classify(native)
    local payload = error_envelope.encode(native)
    if status >= 500 then
        log:error("http server error", {
            status = status,
            kind = payload.kind,
            retryable = payload.retryable,
            error = payload.message,
            details = payload.details,
        })
        local custom = type(opts) == "table" and opts.message or nil
        local safe_message = (type(custom) == "string" and #custom > 0)
            and custom
            or PUBLIC_MESSAGE_BY_STATUS[status]
            or DEFAULT_500_MESSAGE
        local redacted: { [string]: any } = {
            success = false,
            error = safe_message,
            kind = payload.kind,
            retryable = payload.retryable,
        }
        local safe_details = public_details(payload.details)
        if safe_details then redacted.details = safe_details end
        return redacted
    end
    payload.success, payload.error, payload.message = false, payload.message, nil
    return payload
end

return M
