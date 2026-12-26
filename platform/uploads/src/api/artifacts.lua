local http = require("http")
local upload_response = require("upload_response")
local security = require("security")

local upload_query_repo = require("upload_query_repo")
local artifact_content_repo = require("artifact_content_repo")
local artifact_parts_repo = require("artifact_parts_repo")
local artifact_schema = require("artifact_schema")
local metadata_sanitizer = require("metadata_sanitizer")
local upload_tokens = require("upload_tokens")
local original_read = require("original_read")
local http_errors = require("http_errors")
local upload_mime = require("upload_mime")
local binding_errors = require("binding_errors")
local log = require("logger"):named("kickside.uploads.api.artifacts")

local function json_error(res: any, status: any, message: string, details: any?): ()
    res:set_status(status)
    res:set_content_type(http.CONTENT.JSON)
    local body: { [string]: any } = { success = false, error = message }
    if details ~= nil and (tonumber(status) or 500) < 500 then
        body.details = tostring(details)
    end
    res:write_json(body)
end

local function write_error(res: any, err: any, fallback: string?): ()
    local status = http_errors.classify(err)
    res:set_status(status)
    res:set_content_type(http.CONTENT.JSON)
    if status >= 500 then
        res:write_json(http_errors.response(err, fallback and { message = fallback } or nil))
        return
    end
    if fallback then
        res:write_json({ success = false, error = fallback, details = tostring(err) })
        return
    end
    res:write_json({ success = false, error = tostring(err) })
end

local function missing_http_context(): error
    return (errors.new({ kind = errors.INTERNAL, message = "Failed to get HTTP context", retryable = false }) :: error)
end

local function require_owned_upload(req: any, res: any): (any?, string?)
    local actor = security.actor()
    if not actor then
        json_error(res, http.STATUS.UNAUTHORIZED, "Authentication required")
        return nil, "unauthorized"
    end

    local actor_id = actor:id()
    if not actor_id or actor_id == "" then
        json_error(res, http.STATUS.UNAUTHORIZED, "Invalid actor ID")
        return nil, "unauthorized"
    end

    local upload_id = req:param("uuid")
    if not upload_id or upload_id == "" then
        json_error(res, http.STATUS.BAD_REQUEST, "Upload ID is required")
        return nil, "bad_request"
    end

    local upload, err = upload_query_repo.get(upload_id)
    if err and not errors.is(err, errors.NOT_FOUND) then
        write_error(res, err)
        return nil, "lookup_failed"
    end
    if not upload then
        json_error(res, http.STATUS.NOT_FOUND, "Upload not found")
        return nil, "not_found"
    end
    local _, access_err = original_read.authorize_container(upload.actor_id :: string)
    if access_err then
        if errors.is(access_err, errors.PERMISSION_DENIED) or errors.is(access_err, errors.NOT_FOUND) then
            json_error(res, http.STATUS.NOT_FOUND, "Upload not found")
        else
            write_error(res, access_err)
        end
        return nil, "forbidden"
    end
    return upload, nil
end

local function require_readable_upload(req: any, res: any, artifact_id: string?): (any?, string?)
    local upload_id = req:param("uuid")
    if not upload_id or upload_id == "" then
        json_error(res, http.STATUS.BAD_REQUEST, "Upload ID is required")
        return nil, "bad_request"
    end

    local upload, err = upload_query_repo.get(upload_id)
    if err and not errors.is(err, errors.NOT_FOUND) then
        write_error(res, err)
        return nil, "lookup_failed"
    end
    if not upload then
        json_error(res, http.STATUS.NOT_FOUND, "Upload not found")
        return nil, "not_found"
    end

    local token = req:query("token")
    if type(token) == "string" and token ~= "" then
        local cap = upload_tokens.unpack_read(token, { upload_id = upload_id, artifact_id = artifact_id })
        if cap then return upload, nil end
    end

    local actor = security.actor()
    if not actor then
        json_error(res, http.STATUS.UNAUTHORIZED, "Authentication required")
        return nil, "unauthorized"
    end

    local actor_id = actor:id()
    if not actor_id or actor_id == "" then
        json_error(res, http.STATUS.UNAUTHORIZED, "Invalid actor ID")
        return nil, "unauthorized"
    end
    local _, access_err = original_read.authorize_container(upload.actor_id :: string)
    if access_err then
        if errors.is(access_err, errors.PERMISSION_DENIED) or errors.is(access_err, errors.NOT_FOUND) then
            json_error(res, http.STATUS.NOT_FOUND, "Upload not found")
        else
            write_error(res, access_err)
        end
        return nil, "forbidden"
    end
    return upload, nil
end

local function has_readable_bytes(artifact: any): boolean
    if type(artifact.blob_id) == "string" and artifact.blob_id ~= "" then return true end
    local locator = type(artifact.locator) == "table" and artifact.locator or {}
    return artifact_schema.references_original(artifact) or (type(locator.storage_id) == "string"
        and locator.storage_id ~= ""
        and type(locator.storage_path) == "string"
        and locator.storage_path ~= "")
end

local function raw_url(upload_id: string, artifact: any): (string?, any?)
    if not has_readable_bytes(artifact) then return nil, nil end
    local location, location_err = artifact_content_repo.resolve_storage(artifact)
    if location_err then return nil, location_err end
    return upload_response.delivery_url(location.storage_id, location.storage_path,
        upload_response.raw_path(upload_id, tostring(artifact.artifact_id)))
end

local function public_artifact(upload_id: string, artifact: any, description: any): (any?, any?)
    local artifact_id = tostring(artifact.artifact_id or "")
    local url, url_err = raw_url(upload_id, artifact)
    if url_err then return nil, url_err end
    local metadata = metadata_sanitizer.public(artifact.metadata)
    if description.kind == "table" and type(metadata.text_preview) == "string" then
        description.text_preview = metadata.text_preview
        description.preview_truncated = metadata.preview_truncated
    end
    return {
        artifact_id = artifact_id,
        upload_id = artifact.upload_id,
        parent_artifact_id = artifact.parent_artifact_id,
        kind = artifact.kind,
        role = artifact.role,
        mime_type = artifact.mime_type,
        content_description = description,
        label = artifact.label,
        ordinal = artifact.ordinal,
        checksum = artifact.checksum,
        size = artifact.size or metadata.size or metadata.original_size,
        occurrence_count = artifact.occurrence_count,
        duplicate_count = artifact.duplicate_count,
        occurrence_labels = artifact.occurrence_labels,
        locator = metadata_sanitizer.public_locator(artifact.locator),
        metadata = metadata,
        raw_url = url,
        created_at = artifact.created_at,
        updated_at = artifact.updated_at,
    }
end

local DEFAULT_PARTS_LIMIT = 30
local MAX_PARTS_LIMIT = 100

local function clamp_int(value: any, fallback: number, min: number, max: number): number
    local n = tonumber(value)
    if not n then return fallback end
    n = math.floor(n)
    if n < min then return min end
    if n > max then return max end
    return n
end

-- An upload can fan out into hundreds of extracted parts (page images), so the
-- parts are paginated. The primary content artifact (the converted markdown) is
-- returned separately and in full, since it is the panel's default view.
local function artifacts_handler(): (any?, error?)
    local req = http.request()
    local res = http.response()
    if not req or not res then
        return nil, missing_http_context()
    end
    res:set_content_type(http.CONTENT.JSON)

    local upload = require_owned_upload(req, res)
    if not upload then return end
    local upload_id = tostring(upload.uuid or "")
    local filename = (upload.metadata or {}).filename
    local limit = clamp_int(req:query("limit"), DEFAULT_PARTS_LIMIT, 1, MAX_PARTS_LIMIT)
    local offset = clamp_int(req:query("offset"), 0, 0, 1000000000)

    local total, count_err = artifact_parts_repo.count_artifact_parts(upload.uuid)
    if count_err then
        write_error(res, count_err, "Failed to count artifacts")
        return
    end

    local parts, parts_err = artifact_parts_repo.list_artifact_parts(upload.uuid, limit, offset)
    if parts_err then
        write_error(res, parts_err, "Failed to list artifacts")
        return
    end

    local public_artifacts = {}
    for i, artifact in ipairs(parts or {}) do
        local description, part_err = upload_mime.describe(upload.mime_type, filename, artifact)
        if part_err then
            write_error(res, part_err, "Failed to describe upload artifact")
            return
        end
        local public, delivery_err = public_artifact(upload_id, artifact, description)
        if delivery_err then
            write_error(res, delivery_err, "Failed to obtain artifact delivery URL")
            return
        end
        public_artifacts[i] = public
    end

    local primary_public: { [string]: any }? = nil
    local primary, primary_err, description = artifact_parts_repo.get_primary_content_artifact(upload.uuid, { upload = upload, include_files = true })
    if primary_err and not errors.is(primary_err, errors.NOT_FOUND) then
        write_error(res, primary_err, "Failed to get primary upload artifact")
        return
    end
    if primary then
        local delivery_err
        primary_public, delivery_err = public_artifact(upload_id, primary, description)
        if delivery_err then
            write_error(res, delivery_err, "Failed to obtain artifact delivery URL")
            return
        end
    end

    local source = artifact_schema.references_original(primary) and description or nil
    if not source then
        local describe_err
        source, describe_err = upload_mime.describe(upload.mime_type, filename)
        if describe_err then
            write_error(res, describe_err, "Failed to describe upload content")
            return
        end
    end

    res:set_status(http.STATUS.OK)
    res:write_json({
        success = true,
        upload_id = upload.uuid,
        content_description = source,
        primary = primary_public,
        artifacts = public_artifacts,
        meta = {
            total = total,
            limit = limit,
            offset = offset,
        },
    })
end

local function safe_filename(value: any): string
    local name = tostring(value or "artifact")
    name = name:gsub("[\r\n\"]", "_")
    if name == "" then return "artifact" end
    return name
end

-- document is true when the browser can show the response as a page.
local function send_artifact(res: any, upload: any, artifact_id: string, bearer: boolean, document: boolean): ()
    local content, content_err, blob, artifact = artifact_content_repo.read_artifact_content(upload.uuid, artifact_id)
    if content_err or type(content) ~= "string" then
        local details = type(content_err) == "userdata" and (content_err :: error):details()
        if details and details.code == "artifact_reference_not_found" then
            json_error(res, http.STATUS.NOT_FOUND, "Artifact not found", content_err)
            return
        end
        log:warn("Failed to read artifact", binding_errors.artifact_diagnostic(content_err, upload.uuid, artifact_id))
        local status = http_errors.classify(content_err)
        local message = status == http.STATUS.NOT_FOUND and "Artifact bytes not found" or "Failed to read artifact"
        json_error(res, status, message)
        return
    end

    local content_type = artifact.mime_type or (blob and blob.mime_type) or "application/octet-stream"
    local inert, inline = upload_mime.inert_type(content_type)
    if document then content_type = inert end
    local disposition = inline and "inline" or "attachment"
    if bearer then
        res:set_header("Cache-Control", "private, no-store")
    end
    res:set_header("Referrer-Policy", "no-referrer")
    res:set_content_type(content_type)
    res:set_header("Content-Disposition", disposition .. '; filename="' .. safe_filename(artifact.label or artifact.artifact_id) .. '"')
    res:set_header("X-Content-Type-Options", "nosniff")
    res:set_status(http.STATUS.OK)
    res:write(content)
end

local function artifact_raw_handler(): (any?, error?)
    local req = http.request()
    local res = http.response()
    if not req or not res then
        return nil, missing_http_context()
    end

    local artifact_id = req:param("artifact_id")
    if not artifact_id or artifact_id == "" then
        json_error(res, http.STATUS.BAD_REQUEST, "Artifact ID is required")
        return
    end

    local upload = require_readable_upload(req, res, artifact_id)
    if not upload then return end
    return send_artifact(res, upload, artifact_id, false, req:header("Sec-Fetch-Dest") ~= "empty")
end

-- Serve artifact bytes for a read token alone. This handler has no session:
-- the token is checked before any lookup.
local function token_artifact_raw_handler(): (any?, error?)
    local req = http.request()
    local res = http.response()
    if not req or not res then
        return nil, missing_http_context()
    end

    local upload_id = req:param("uuid")
    local artifact_id = req:param("artifact_id")
    local token = req:query("token")
    local cap = type(upload_id) == "string" and upload_id ~= "" and type(artifact_id) == "string" and artifact_id ~= ""
        and type(token) == "string" and token ~= ""
        and upload_tokens.unpack_read(token, { upload_id = upload_id, artifact_id = artifact_id })
    local upload, err
    if cap then upload, err = upload_query_repo.get(upload_id) end
    if err and not errors.is(err, errors.NOT_FOUND) then
        json_error(res, http_errors.classify(err), "Failed to read upload")
        return
    end
    if not upload then
        json_error(res, http.STATUS.UNAUTHORIZED, "A valid read token is required")
        return
    end
    return send_artifact(res, upload, artifact_id :: string, true, req:header("Sec-Fetch-Dest") ~= "empty")
end

return {
    artifacts_handler = artifacts_handler,
    artifact_raw_handler = artifact_raw_handler,
    token_artifact_raw_handler = token_artifact_raw_handler,
}
