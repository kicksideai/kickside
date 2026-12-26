local http = require("http")
local security = require("security")
local http_errors = require("http_errors")
local upload_lib = require("upload_lib")
local upload_query_repo = require("upload_query_repo")

local function retry_handler(): (any?, error?)
    local req = http.request()
    local res = http.response()

    if not req or not res then
        return nil, (errors.new({ kind = errors.INTERNAL, message = "Failed to get HTTP context", retryable = false }) :: error)
    end

    res:set_content_type(http.CONTENT.JSON)

    local actor = security.actor()
    local actor_id = actor and actor:id() or nil
    if not actor_id or actor_id == "" then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "Authentication required" })
        return
    end

    local uuid = req:param("uuid")
    if not uuid or uuid == "" then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "Upload ID is required" })
        return
    end

    local upload, err = upload_query_repo.get(uuid)
    if err and not errors.is(err, errors.NOT_FOUND) then
        local status = http_errors.classify(err)
        res:set_status(status)
        res:write_json(http_errors.response(err, { message = "Failed to read upload" }))
        return
    end
    if not upload or upload.actor_id ~= actor_id then
        res:set_status(http.STATUS.NOT_FOUND)
        res:write_json({ success = false, error = "Upload not found" })
        return
    end

    local _, retry_err = upload_lib.retry_upload(uuid)
    if retry_err then
        local status = http_errors.classify(retry_err)
        res:set_status(status)
        if status >= 500 then
            res:write_json(http_errors.response(retry_err, { message = "Failed to retry upload" }))
        else
            res:write_json({ success = false, error = "Failed to retry upload" })
        end
        return
    end

    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, upload_id = uuid })
end

return {
    retry_handler = retry_handler,
}
