local registry = require("registry")
local time = require("time")
local resources = require("uploads_resources")
local metadata_sanitizer = require("metadata_sanitizer")
local upload_mime = require("upload_mime")

-- Normalize old numeric timestamps and current RFC3339 strings for frontend use.
local function format_date(timestamp: any): string?
    if timestamp == nil then return nil end
    if type(timestamp) == "string" then
        if timestamp == "" then return nil end
        if tonumber(timestamp) == nil then return timestamp end
    end

    if type(timestamp) ~= "number" then
        timestamp = tonumber(timestamp)
    end

    if not timestamp then return nil end

    local date = time.unix(timestamp, 0)
    return date:format_rfc3339()
end

local function public_error(value: any): string?
    if value == nil or value == "" then return nil end
    return "Upload processing failed. Check the file and try again."
end

-- The list carries only the transcription codes, so the preview can name a failure.
local function transcription_meta(metadata: any): any?
    local out = nil
    for _, key in ipairs(metadata_sanitizer.TRANSCRIPTION_ERROR_KEYS) do
        if metadata[key] ~= nil then
            out = out or {}
            out[key] = metadata[key]
        end
    end
    return out
end

-- The first page text recognition could not read, with its code and the data
-- the stage recorded for it, so the screen can say why in its own words.
local function page_failure(metadata: any): any?
    local outcomes = type(metadata) == "table" and metadata.ocr_page_outcomes or nil
    if type(outcomes) ~= "table" then return nil end
    local first, failed = nil, 0
    for _, outcome in ipairs(outcomes) do
        if type(outcome) == "table" and outcome.status == "failed" then
            failed = failed + 1
            first = first or outcome
        end
    end
    if not first then return nil end
    return {
        page = first.page,
        code = first.error,
        failed_pages = failed,
        size = first.size,
        width = first.width,
        height = first.height,
        max_bytes = first.max_bytes,
        max_edge = first.max_edge,
    }
end

-- The failure a stage named for the whole upload: its code and the scalar data
-- recorded with it (for example the size and the limit of a document too large).
local function failure(metadata: any): any?
    local recorded = type(metadata) == "table" and metadata.processing_failure or nil
    if type(recorded) ~= "table" or type(recorded.code) ~= "string" then return nil end
    local out = {}
    for key, value in pairs(recorded) do
        if type(key) == "string" and (type(value) == "string" or type(value) == "number") then out[key] = value end
    end
    return out
end

local function raw_path(upload_id: string, artifact_id: string?): string
    local path = "/api/v1/uploads/" .. upload_id
    if artifact_id then path = path .. "/artifacts/" .. artifact_id end
    return path .. "/raw"
end

-- Path that needs a read token and no session.
local function token_raw_path(upload_id: string, artifact_id: string?): string
    local path = "/api/public/uploads/" .. upload_id
    if artifact_id then path = path .. "/artifacts/" .. artifact_id end
    return path .. "/raw"
end

local function view_base(): (string?, any?)
    local nav, err = registry.get("kickside.uploads:nav_item")
    if err then return nil, err end
    local path = nav and nav.meta and nav.meta.path
    if type(path) ~= "string" or path == "" then
        return nil, errors.new({kind = errors.INTERNAL, message = "Upload navigation path is unavailable"})
    end
    return path, nil
end

local function delivery_url(storage_id: string, storage_path: string, raw_url: string?, options: any?): (string?, any?)
    local storage, storage_err = resources.get_storage(storage_id)
    if storage_err then return nil, storage_err end
    if storage.signed_url then
        local url, _, sign_err = storage:signed_url(storage_path, options)
        if sign_err then return nil, sign_err end
        if url then return url, nil end
    end
    return raw_url, nil
end

local function attach_delivery(upload: any, public: any): (any?, string?)
    local description, describe_err = upload_mime.describe(upload.mime_type, (upload.metadata or {}).filename)
    if describe_err then return describe_err, "Failed to describe upload content" end
    local url, delivery_err = delivery_url(upload.storage_id, upload.storage_path, public.raw_url)
    if delivery_err then return delivery_err, "Failed to obtain upload delivery URL" end
    public.content_description = description
    public.raw_url = url
    return nil, nil
end

local function format_list_upload(upload: any, base: string?): any
    local metadata = metadata_sanitizer.public(upload.metadata)
    return {
        uuid = upload.uuid,
        raw_url = upload.uuid and raw_path(upload.uuid) or nil,
        view_url = upload.uuid and base and (base .. "/" .. upload.uuid) or nil,
        size = upload.size,
        mime_type = upload.mime_type,
        status = upload.status,
        error = public_error(upload.error),
        created_at = upload.created_at,
        updated_at = upload.updated_at,
        filename = metadata.filename,
        meta = transcription_meta(metadata),
        page_failure = page_failure(metadata),
        failure = failure(metadata),
        missing_text_reason = metadata_sanitizer.missing_text_reason(upload.metadata),
    }
end

local function format_get_upload(upload: any, base: string?): any
    local metadata = metadata_sanitizer.public(upload.metadata)
    return {
        uuid = upload.uuid,
        raw_url = upload.uuid and raw_path(upload.uuid) or nil,
        view_url = upload.uuid and base and (base .. "/" .. upload.uuid) or nil,
        size = upload.size,
        mime_type = upload.mime_type,
        status = upload.status,
        error = public_error(upload.error),
        created_at = format_date(upload.created_at),
        updated_at = format_date(upload.updated_at),
        meta = metadata,
        page_failure = page_failure(metadata),
        failure = failure(metadata),
        missing_text_reason = metadata_sanitizer.missing_text_reason(upload.metadata),
    }
end

return {
    format_date = format_date,
    raw_path = raw_path,
    token_raw_path = token_raw_path,
    view_base = view_base,
    delivery_url = delivery_url,
    attach_delivery = attach_delivery,
    format_list_upload = format_list_upload,
    format_get_upload = format_get_upload,
}
