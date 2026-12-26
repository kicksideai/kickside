local http = require("http")
local security = require("security")
local http_errors = require("http_errors")

local upload_response = require("upload_response")
local upload_types = require("types")
local component = require("component")
local upload_read_model = require("upload_read_model")

local function write_error(res: any, err: any, fallback: string?): ()
    local status = http_errors.classify(err)
    res:set_status(status)
    if status >= 500 then
        res:write_json(http_errors.response(err, fallback and { message = fallback } or nil))
        return
    end
    if fallback then
        res:write_json({
            success = false,
            error = fallback,
            details = tostring(err),
        })
        return
    end
    res:write_json(http_errors.response(err))
end

-- Handler to list actor uploads
local function list_handler(): (any?, error?)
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

    -- Get query parameters
    local limit = tonumber(req:query("limit") or "20")
    local offset = tonumber(req:query("offset") or "0")
    local opts = {
        q = req:query("q"),
        status = req:query("status"),
    }

    -- Get total count of uploads for pagination (same filters as the list).
    local total_count, count_err = upload_read_model.count_for_actor(actor_id, opts)
    if count_err then
        write_error(res, count_err, "Failed to count uploads")
        return
    end

    -- Get uploads for the actor
    local uploads, err = upload_read_model.list_for_actor(actor_id, limit, offset, opts)
    if err then
        write_error(res, err, "Failed to list uploads")
        return
    end

    local component_id = upload_types.component_id_for_owner(actor_id)
    if #uploads > 0 then
        if not component_id then
            res:set_status(http.STATUS.INTERNAL_ERROR)
            res:write_json({success = false, error = "Upload owner is invalid"})
            return
        end
        local _, access_err = component.validate_access(component_id, component.ACCESS.READ)
        if access_err then
            write_error(res, access_err)
            return
        end
    end

    -- Format the uploads for frontend use
    -- Navigation is optional presentation metadata. A host without this page
    -- can still use the authorized file API and its delivery URLs.
    local base = upload_response.view_base()
    local formatted_uploads = {}
    for _, upload in ipairs(uploads) do
        local public = upload_response.format_list_upload(upload, base)
        local delivery_err, message = upload_response.attach_delivery(upload, public)
        if delivery_err then
            res:set_status(http_errors.classify(delivery_err))
            res:write_json({success = false, error = message})
            return
        end
        formatted_uploads[#formatted_uploads + 1] = public
    end

    -- Return success with uploads
    res:set_status(http.STATUS.OK)
    res:write_json({
        success = true,
        uploads = formatted_uploads,
        component_id = component_id,
        meta = {
            limit = limit,
            offset = offset,
            total = total_count or #uploads,
        }
    })
end

return {
    list_handler = list_handler
}
