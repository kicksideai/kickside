local json = require("json")

local M = {}

M.MAX_TOKEN_LENGTH = 8192

local MAX_PARSE_BODY_LENGTH = 32768
local PROVIDER_CODES = {
    access_denied = true,
    authorization_pending = true,
    expired_token = true,
    insufficient_scope = true,
    invalid_client = true,
    invalid_grant = true,
    invalid_request = true,
    invalid_scope = true,
    invalid_token = true,
    server_error = true,
    slow_down = true,
    temporarily_unavailable = true,
    ["temporarily-unavailable"] = true,
    unauthorized_client = true,
    unsupported_grant_type = true,
    unsupported_response_type = true,
}

function M.safe_code(value: any): string?
    if type(value) == "string" and PROVIDER_CODES[value] then return value end
    return nil
end

function M.response_body_len(response: any): integer
    if type(response) == "table" and type(response.body) == "string" then
        return #response.body
    end
    return 0
end

function M.from_body(body: any): string?
    if type(body) ~= "string" or body == "" or #body > MAX_PARSE_BODY_LENGTH then
        return nil
    end
    local decoded = json.decode(body)
    if type(decoded) == "table" then
        return M.safe_code((decoded :: any).error)
    end
    return nil
end

-- Only a rejected refresh grant requires user consent again. Rate limits,
-- server failures, malformed responses and client configuration errors do not
-- establish that the user's refresh token has been revoked.
function M.requires_reauth(status_code: number, provider_code: string?): boolean
    return status_code < 500 and status_code ~= 429 and provider_code == "invalid_grant"
end

function M.http_failure(prefix: string, status_code: any, provider_code: string?): string
    local msg = prefix .. ": HTTP " .. tostring(status_code or "unknown")
    if provider_code then
        msg = msg .. " (" .. provider_code .. ")"
    end
    return msg
end

function M.request_failure(prefix: string, err: any): (string, error?)
    if errors.is(err, errors.PERMISSION_DENIED) then
        return prefix .. ": OAuth provider must use a public HTTPS endpoint"
    end
    local message = prefix .. ": request failed"
    if err ~= nil then return message, errors.wrap(err, message) end
    return message
end

function M.provider_error(prefix: string, provider_code: any): string
    local safe = M.safe_code(provider_code)
    if safe then
        return prefix .. ": " .. safe
    end
    return prefix
end

return M
