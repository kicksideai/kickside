local http = require("http")
local security = require("security")

local upload_response = require("upload_response")
local upload_types = require("types")
local upload_read_model = require("upload_read_model")
local upload_query_repo = require("upload_query_repo")
local component = require("component")
local http_errors = require("http_errors")

local function write_error(res: any, err: any, fallback: string?): ()
    local status = http_errors.classify(err)
    res:set_status(status)
    if status >= 500 then
        res:write_json(http_errors.response(err, fallback and { message = fallback } or nil))
        return
    end
    if fallback then
        res:write_json({ success = false, error = fallback, details = tostring(err) })
        return
    end
    res:write_json(http_errors.response(err))
end

-- Handler to get a single upload by ID
local function get_handler(): (any?, error?)
    local req = http.request()
    local res = http.response()

    if not req or not res then
        return nil, (errors.new({ kind = errors.INTERNAL, message = "Failed to get HTTP context", retryable = false }) :: error)
    end

    -- Set JSON content type for response
    res:set_content_type(http.CONTENT.JSON)

    -- Get current actor from security context
    local actor = security.actor()
    if not actor then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({
            success = false,
            error = "Authentication required"
        })
        return
    end

    -- Get actor ID from actor
    local actor_id = actor:id()
    if not actor_id or actor_id == "" then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({
            success = false,
            error = "Invalid actor ID"
        })
        return
    end

    -- Get upload ID from path parameter
    local uuid = req:param("uuid")
    if not uuid or uuid == "" then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({
            success = false,
            error = "Upload ID is required"
        })
        return
    end

    -- Get upload by ID from the storage row joined with its projected lifecycle row.
    local stored, stored_err = upload_query_repo.get(uuid)
    if stored_err and not errors.is(stored_err, errors.NOT_FOUND) then
        write_error(res, stored_err, "Failed to read upload")
        return
    end
    if not stored then
        res:set_status(http.STATUS.NOT_FOUND)
        res:write_json({ success = false, error = "Upload not found" })
        return
    end
    local component_id = upload_types.component_id_for_owner(stored.actor_id)
    if not component_id then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = "Upload owner is invalid" })
        return
    end
    local _, access_err = component.validate_access(component_id, component.ACCESS.READ)
    if access_err then
        write_error(res, access_err)
        return
    end
    local upload, err = stored, nil
    if upload_types.owned_component(stored.actor_id) then
        if stored.storage_state ~= "completed" then
            res:set_status(http.STATUS.NOT_FOUND)
            res:write_json({success = false, error = "Upload not found"})
            return
        end
    else
        upload, err = upload_read_model.get_for_actor(stored.actor_id, uuid)
    end
    if err and not errors.is(err, errors.NOT_FOUND) then
        write_error(res, err, "Failed to read upload")
        return
    end
    if err or not upload then
        res:set_status(http.STATUS.NOT_FOUND)
        res:write_json({
            success = false,
            error = "Upload not found",
        })
        return
    end

    -- Navigation is optional presentation metadata. A host without this page
    -- can still use the authorized file API and its delivery URLs.
    local base = upload_response.view_base()
    local public = upload_response.format_get_upload(upload, base)
    local delivery_err, message
    if not upload_types.owned_component(stored.actor_id) then
        delivery_err, message = upload_response.attach_delivery(upload, public)
    end
    if delivery_err then
        res:set_status(http_errors.classify(delivery_err))
        res:write_json({success = false, error = message})
        return
    end

    -- Return success with upload
    res:set_status(http.STATUS.OK)
    res:write_json({
        success = true,
        component_id = component_id,
        upload = public
    })
end

return {
    get_handler = get_handler
}
