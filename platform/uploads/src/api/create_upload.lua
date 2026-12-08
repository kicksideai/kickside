local http = require("http")
local http_errors = require("http_errors")
local security = require("security")
local json = require("json")
local logger = require("logger")
local env = require("env")

local upload_lib = require("upload_lib")
local metadata_sanitizer = require("metadata_sanitizer")
local upload_types = require("types")

local upload_log = logger:named("uploads.api")

local TEMP_DIR_ENV = "kickside.uploads.env:temp_dir"
local MAX_UPLOAD_BYTES = 2 * 1024 * 1024 * 1024
local MEMORY_BYTES_WITH_TEMP_DIR = 32 * 1024 * 1024

local function new(dependencies: any?): any
    local deps = dependencies or {}
    local http = deps.http or http
    local security = deps.security or security
    local upload_lib = deps.upload_lib or upload_lib
    local log = deps.log or upload_log
    local env = deps.env or env

-- parse_multipart takes the number of bytes that it keeps in memory, not a size limit. Above this number it
-- writes the file to the temporary directory of the host. A host with a read-only root has no such
-- directory unless TMPDIR names one, and then the full file must stay in memory.
local function multipart_memory_bytes(): number
    local dir = env.get(TEMP_DIR_ENV)
    if type(dir) == "string" and dir ~= "" then
        return MEMORY_BYTES_WITH_TEMP_DIR
    end

    return MAX_UPLOAD_BYTES
end

local function form_value(values, key): string?
    if type(values) ~= "table" then
        return nil
    end

    local raw = values[key]
    if type(raw) == "string" then
        return raw
    end

    if type(raw) == "table" and type(raw[1]) == "string" then
        return raw[1]
    end

    return nil
end

-- Upload file handler
local function handler()
    local req, err = http.request()
    local res = http.response()

    if err then
        -- Handle request creation error
        if res then
            res:set_status((http_errors.classify(err)))
            res:write_json({
                success = false,
                error = "Failed to create request context",
                details = err
            })
        end
        return
    end

    if not req or not res then
        return nil, "Failed to get HTTP context"
    end

    -- Set JSON content type for response
    res:set_content_type(http.CONTENT.JSON)

    -- Check for multipart content
    if not req:is_content_type(http.CONTENT.MULTIPART) then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({
            success = false,
            error = "Request must be multipart/form-data"
        })
        return
    end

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

    local form, err = req:parse_multipart(multipart_memory_bytes())
    if err then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({
            success = false,
            error = "Failed to parse form data",
            details = err
        })
        return
    end

    -- Check if we have the file field
    if not form.files or not form.files.file or #form.files.file == 0 then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({
            success = false,
            error = "No file uploaded",
            details = "Missing 'file' field in form data"
        })
        return
    end

    -- Get the file from the parsed form
    local file_part = form.files.file[1]

    local filename = file_part:name() or "unknown"
    local mime_type = file_part:header("Content-Type") or "application/octet-stream"
    local file_size = file_part:size() or 0

    -- Validate file
    if file_size <= 0 then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({
            success = false,
            error = "Empty file"
        })
        return
    end

    -- Get file stream
    local stream, err = file_part:stream()
    if err then
        res:set_status((http_errors.classify(err)))
        res:write_json({
            success = false,
            error = "Failed to create file stream",
            details = tostring(err)
        })
        return
    end

    -- Parse metadata if provided
    local metadata = {}
    local metadata_str = form_value(form.values, "metadata")
    if metadata_str then
        local decoded, decode_err = json.decode(metadata_str)
        if decode_err or type(decoded) ~= "table" then
            res:set_status(http.STATUS.BAD_REQUEST)
            res:write_json({ success = false, error = "metadata must be a JSON object" })
            return
        end
        metadata = decoded
    end
    local metadata_err = metadata_sanitizer.validate_client(metadata)
    if metadata_err then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = tostring(metadata_err) })
        return
    end

    -- The explicit completion token must be a single text field.
    local token_field = type(form.values) == "table" and form.values.upload_token or nil
    local upload_token = form_value(form.values, "upload_token")
    if form.files.upload_token or (token_field ~= nil
        and (upload_token == nil or (type(token_field) == "table" and #token_field ~= 1))) then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "upload_token must be a single text field" })
        return
    end

    -- Determine storage type if specified
    local storage_type: string? = form_value(form.values, "storage_type")

    -- Upload the file
    local upload, err = upload_lib.upload_file(
        actor_id,
        stream,
        filename,
        file_size,
        mime_type,
        storage_type,
        metadata,
        nil,
        upload_token
    )

    if err then
        local status, classified = http_errors.classify(err)
        local details = classified.details
        local sqlstate = type(details) == "table" and details.sqlstate or nil
        if type(sqlstate) ~= "string" or #sqlstate ~= 5 or not sqlstate:match("^[A-Z0-9]+$") then
            sqlstate = nil
        end
        local sqlite_code = type(details) == "table" and details.sqlite_code or nil
        local sqlite_busy_or_locked = sqlite_code == 5 or sqlite_code == 6
        local retryable = classified.retryable == true
        if status >= 500 or (status == 409 and retryable and (sqlstate ~= nil or sqlite_busy_or_locked)) then
            log:warn("upload creation failed", {
                operation = "create_upload", status = status, kind = classified.kind or errors.UNKNOWN,
                retryable = retryable, sqlstate = sqlstate,
                sqlite_code = sqlite_busy_or_locked and sqlite_code or nil,
            })
        end
        res:set_status(status)
        res:write_json({
            success = false,
            error = "Failed to upload file",
            details = tostring(err)
        })
        return
    end

    res:set_status(http.STATUS.OK)
    local component_id = upload_types.component_id_for_owner(actor_id)
    res:write_json({
        success = true,
        uuid = upload.uuid,
        component_id = component_id,
        deduped = upload.deduped == true or nil,
    })
end

return {
    handler = handler
}
end

local default = new()
default.new = new
return default
