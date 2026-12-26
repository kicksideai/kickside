local http = require("http")
local uploads_resources = require("uploads_resources")

local upload_query_repo = require("upload_query_repo")
local upload_tokens = require("upload_tokens")
local http_errors = require("http_errors")
local original_read = require("original_read")
local types = require("types")
local upload_mime = require("upload_mime")

local function write_error(res: any, err: any, fallback: string?): ()
    local status = http_errors.classify(err)
    res:set_status(status)
    res:set_content_type(http.CONTENT.JSON)
    if status >= 500 then
        res:write_json(http_errors.response(err, fallback and { message = fallback } or nil))
        return
    end
    res:write_json({ success = false, error = tostring(err) })
end

local function missing_http_context(): error
    return (errors.new({ kind = errors.INTERNAL, message = "Failed to get HTTP context", retryable = false }) :: error)
end

-- document is true when the browser can show the response as a page.
local function send(res: any, upload: any, bearer: boolean, document: boolean): (any?, any?)
    local storage = uploads_resources.get_storage(upload.storage_id :: string)
    if not storage or not storage:exists(upload.storage_path) then
        res:set_status(http.STATUS.NOT_FOUND)
        res:set_content_type(http.CONTENT.JSON)
        res:write_json({ success = false, error = "File not in storage" })
        return
    end
    local file, open_err = storage:open(upload.storage_path :: string, "r")
    if open_err or not file then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:set_content_type(http.CONTENT.JSON)
        res:write_json({ success = false, error = "Failed to read file" })
        return
    end

    local content_type = upload.mime_type or "application/octet-stream"
    local inert, inline = upload_mime.inert_type(upload.mime_type)
    if document then content_type = inert end
    local filename = tostring((upload.metadata or {}).filename or upload.uuid):gsub('[%c"\\]', "_")
    local component_owned = not bearer and types.owned_component(upload.actor_id) ~= nil
    if bearer or component_owned then
        res:set_header("Cache-Control", "private, no-store")
    end
    local disposition = (inline and not component_owned) and "inline" or "attachment"
    res:set_header("X-Content-Type-Options", "nosniff")
    res:set_header("Referrer-Policy", "no-referrer")
    res:set_header("Content-Disposition", disposition .. '; filename="' .. filename .. '"')
    res:set_content_type(content_type)
    res:set_status(http.STATUS.OK)
    while true do
        local chunk, read_err = file:read(1024 * 1024)
        if read_err then
            if errors.is(read_err, errors.NOT_FOUND) then break end
            file:close(); return nil, read_err
        end
        if not chunk or #chunk == 0 then break end
        local _, write_err = res:write(chunk)
        if write_err then file:close(); return nil, write_err end
    end
    local _, close_err = file:close()
    if close_err then return nil, close_err end
end

-- Stream original bytes after verifying upload access or an authorized reference.
local function raw_handler(): (any?, any?)
    local req = http.request()
    local res = http.response()
    if not req or not res then
        return nil, missing_http_context()
    end

    local uuid = req:param("uuid")
    if not uuid or uuid == "" then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:set_content_type(http.CONTENT.JSON)
        res:write_json({ success = false, error = "Upload ID is required" })
        return
    end

    local upload, err = upload_query_repo.get(uuid)
    if err and not errors.is(err, errors.NOT_FOUND) then
        write_error(res, err, "Failed to read upload")
        return
    end
    if not upload then
        res:set_status(http.STATUS.NOT_FOUND)
        res:set_content_type(http.CONTENT.JSON)
        res:write_json({ success = false, error = "Upload not found" })
        return
    end

    local bearer_ok = false
    local token = req:query("token")
    local component_owned = types.owned_component(upload.actor_id) ~= nil
    if not component_owned and type(token) == "string" and token ~= "" then
        local cap = upload_tokens.unpack_read(token, { upload_id = uuid, artifact_id = false })
        bearer_ok = cap ~= nil
    end
    if not bearer_ok then
        local _, access_err = original_read.authorize(upload :: types.UploadReadRef)
        if access_err then
            local details = access_err:details() or {}
            if details.code == "authentication_required" then
                res:set_status(http.STATUS.UNAUTHORIZED)
                res:set_content_type(http.CONTENT.JSON)
                res:write_json({ success = false, error = tostring(access_err) })
                return
            end
            write_error(res, access_err)
            return
        end
    end

    return send(res, upload, false, req:header("Sec-Fetch-Dest") ~= "empty")
end

-- Stream original bytes for a read token alone. This handler has no session:
-- the token is checked before any lookup.
local function token_raw_handler(): (any?, any?)
    local req = http.request()
    local res = http.response()
    if not req or not res then
        return nil, missing_http_context()
    end

    local uuid = req:param("uuid")
    local token = req:query("token")
    local cap = type(uuid) == "string" and uuid ~= "" and type(token) == "string" and token ~= ""
        and upload_tokens.unpack_read(token, { upload_id = uuid, artifact_id = false })
    local upload, err
    if cap then upload, err = upload_query_repo.get(uuid) end
    if err and not errors.is(err, errors.NOT_FOUND) then
        res:set_status(http_errors.classify(err))
        res:set_content_type(http.CONTENT.JSON)
        res:write_json({ success = false, error = "Failed to read upload" })
        return
    end
    if not upload or types.owned_component(upload.actor_id) ~= nil then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:set_content_type(http.CONTENT.JSON)
        res:write_json({ success = false, error = "A valid read token is required" })
        return
    end
    return send(res, upload, true, req:header("Sec-Fetch-Dest") ~= "empty")
end

return {
    raw_handler = raw_handler,
    token_raw_handler = token_raw_handler,
}
