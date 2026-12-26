local http = require("http")
local json = require("json")
local security = require("security")
local admin_repo = require("admin_repo")
local admin_guard = require("admin_guard")
local group_validation = require("group_validation")
local error_response = require("error_response")

local M = {}

local STATUS_BAD_REQUEST: integer = 400
local STATUS_INTERNAL_ERROR: integer = 500
local STATUS_OK: integer = 200

-- process resolves the {id} path param (user_id OR email) to the canonical user_id
-- and applies the requested field updates. Returns (status, body) the HTTP shell
-- writes verbatim. An unknown identifier is a 404, not a repo 500.
function M.process(identifier: string?, body: string?): (integer, any)
    if not identifier or identifier == "" then
        return STATUS_BAD_REQUEST, { success = false, error = "User ID is required" }
    end

    if not body or body == "" then
        return STATUS_BAD_REQUEST, { success = false, error = "Request body is required" }
    end

    local data, err = json.decode(body)
    if err then
        return STATUS_BAD_REQUEST, { success = false, error = "Invalid JSON: " .. err }
    end

    local update_data: { [string]: any } = {}
    if data.email and data.email ~= "" then
        update_data.email = data.email
    end
    if data.full_name and data.full_name ~= "" then
        update_data.full_name = data.full_name
    end
    if data.status and data.status ~= "" then
        update_data.status = data.status
    end
    if data.password and data.password ~= "" then
        update_data.password = data.password
    end

    local groups = data.groups
    if groups ~= nil then
        local valid, validation_err, internal = group_validation.validate(groups)
        if not valid then
            local status = internal and STATUS_INTERNAL_ERROR or STATUS_BAD_REQUEST
            return status, error_response.body(validation_err, status)
        end
    end

    if not next(update_data) and groups == nil then
        return STATUS_BAD_REQUEST, { success = false, error = "No fields to update" }
    end

    local allowed, guard_err = admin_guard.authorize({target = identifier, groups = groups, status = update_data.status})
    if not allowed then return error_response.status(guard_err), error_response.body(guard_err) end

    local result, update_err = admin_repo.update(identifier, update_data, groups)
    if update_err then
        return error_response.status(update_err), error_response.body(update_err)
    end

    -- A password change ends every session of the account, the caller's own included.
    local actor = security.actor()
    local own_password_change = update_data.password ~= nil and actor ~= nil and actor:id() == result.user_id
    return STATUS_OK, { success = true, result = result, reauthentication_required = own_password_change or nil }
end

function M.handler()
    local req = http.request()
    local res = http.response()

    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() or not security.can("access", "kickside.users.api:update_user.endpoint") then
        res:set_status(http.STATUS.FORBIDDEN)
        res:write_json({ success = false, error = "access denied" })
        return
    end

    local status, body = M.process(req:param("id"), req:body())
    res:set_status(status)
    res:write_json(body)
end

return M
