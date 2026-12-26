local consts = require("consts")

local M = {}

local function public_details(details: any): { [string]: any }?
    if type(details) ~= "table" then return nil end
    local code = details.code
    if type(code) == "string" and code ~= "" then
        return { code = code }
    end
    return nil
end

function M.status(err: any): integer
    if consts.has_error_code(err, consts.ERROR_CODE.USER_NOT_FOUND) then return 404 end
    if consts.has_error_code(err, consts.ERROR_CODE.USER_ALREADY_EXISTS) then return 400 end
    if consts.has_error_code(err, consts.ERROR_CODE.MISSING_REQUIRED_FIELD) then return 400 end
    if consts.has_error_code(err, consts.ERROR_CODE.INVALID_FIELD_VALUE) then return 400 end
    if consts.has_error_code(err, consts.ERROR_CODE.ADMINISTRATOR_REQUIRED) then return 403 end
    if consts.has_error_code(err, consts.ERROR_CODE.LAST_ADMINISTRATOR) then return 403 end
    if type(err) == "userdata" and errors.is(err, errors.UNAVAILABLE) then
        local details = err:details()
        if type(details) == "table" and details.error_kind == "membership_revision" then
            return 409
        end
    end
    return 500
end

function M.body(err: any, explicit_status: integer?): { [string]: any }
    local status = explicit_status or M.status(err)
    if type(err) ~= "userdata" then
        if status >= 500 then
            return { success = false, error = "Internal server error" }
        end
        return { success = false, error = tostring(err) }
    end
    local details = err:details()
    if status >= 500 then
        local safe_details = public_details(details)
        return {
            success = false,
            error = "Internal server error",
            kind = err:kind(),
            code = safe_details and safe_details.code or nil,
            retryable = err:retryable(),
            details = safe_details,
        }
    end
    return {
        success = false,
        error = err:message(),
        kind = err:kind(),
        code = type(details) == "table" and details.code or nil,
        retryable = err:retryable(),
        details = details,
    }
end

return M
