local http = require("http")
local http_errors = require("http_errors")
local security = require("security")
local json = require("json")
local logger = require("logger")
local contract = require("contract")

local upload_lib = require("upload_lib")
local metadata_sanitizer = require("metadata_sanitizer")
local upload_types = require("types")

local upload_log = logger:named("uploads.api")

local DEFAULT_MULTIPART_MEMORY_BYTES = 2147483648

local function new(dependencies: any?): any
    local deps = dependencies or {}
    local http = deps.http or http
    local security = deps.security or security
    local upload_lib = deps.upload_lib or upload_lib
    local log = deps.log or upload_log
    local contract = deps.contract or contract

local function multipart_memory_bytes(): (number?, any?)
    local def, err = contract.get("kickside.settings:settings")
    if errors.is(err, errors.NOT_FOUND) then return DEFAULT_MULTIPART_MEMORY_BYTES end
    if err or not def then return nil, err or "Settings contract unavailable" end
    local inst, open_err = def:open()
    if open_err or not inst then return nil, open_err or "Settings binding unavailable" end
    local response, read_err = inst:get_namespace({ namespace = "kickside.uploads" })
    if read_err then return nil, read_err end
    if not response or not response.success or not response.values then
        return nil, response and response.error or "Invalid Uploads settings response"
    end
    local bytes = response.values.multipart_memory_bytes
    if bytes == nil then return DEFAULT_MULTIPART_MEMORY_BYTES end
    return bytes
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

    local memory_bytes, settings_err = multipart_memory_bytes()
    if settings_err then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({
            success = false,
            error = "Failed to read upload settings",
            details = tostring(settings_err)
        })
        return
    end
    local form, err = req:parse_multipart(memory_bytes)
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
