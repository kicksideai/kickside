local ctx = require("ctx")
local security = require("security")
local component = require("component")
local oauth_repo = require("oauth_repo")
local refresh_schedule = require("refresh_schedule")

local function handle(request_dto)
    -- Get component ID from context
    local component_id, err = ctx.get("component_id")
    if err then
        return {
            success = false,
            error = "No component context: " .. err
        }
    end
    if type(component_id) ~= "string" or component_id == "" then
        return {
            success = false,
            error = "No component context: component_id is required"
        }
    end

    local actor = security.actor()
    if actor ~= nil then
        local _, access_err = component.validate_access(component_id :: string, component.ACCESS.DELETE)
        if access_err then
            return {
                success = false,
                error = tostring(access_err)
            }
        end
    else
        local pending, pending_err = oauth_repo.is_delete_pending(component_id :: string)
        if pending_err then
            return {
                success = false,
                error = "Failed to verify deletion state: " .. tostring(pending_err)
            }
        end
        if not pending then
            return {
                success = false,
                error = "permission denied: component access requires an actor or active deletion intent"
            }
        end
    end

    local cancel_result, cancel_err = refresh_schedule.cancel_for_component(component_id)
    if cancel_result and cancel_result.missing == true then
        return { success = true, already_deleted = true }
    end
    if cancel_err or not cancel_result or not cancel_result.success then
        return { success = false, error = tostring(cancel_err or (cancel_result and cancel_result.error) or "unknown error") }
    end

    -- Delete the OAuth connection and all its data
    local delete_result, delete_err = oauth_repo.delete_connection(component_id)
    if delete_err then
        return {
            success = false,
            error = "Failed to delete OAuth connection: " .. tostring(delete_err)
        }
    end

    -- Return success according to deletable contract
    return {
        success = true
    }
end

return { handle = handle }
