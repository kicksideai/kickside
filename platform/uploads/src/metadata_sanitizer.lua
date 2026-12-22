local metadata_sanitizer = {}
local execution_identity = require("execution_identity")

local PRIVATE_LOCATOR_KEYS = {
    storage_id = true,
    storage_path = true,
    original_storage_id = true,
    original_storage_path = true,
    checksum = true,
}

local MANAGED_METADATA_KEYS = {
    [assert(execution_identity.CONTEXT_KEY, "execution_identity.CONTEXT_KEY is required")] = true,
}

function metadata_sanitizer.validate_client(value)
    if type(value) ~= "table" then
        return errors.new({ message = "metadata must be an object", kind = errors.INVALID,
            retryable = false, details = { error_kind = "declaration" } })
    end
    local seen: { [table]: boolean } = {}
    local function validate(node: table): error?
        if seen[node] then return nil end
        seen[node] = true
        for key, item in pairs(node) do
            if type(key) == "string" and (key:sub(1, 1) == "_" or
                PRIVATE_LOCATOR_KEYS[key] or MANAGED_METADATA_KEYS[key]) then
                return errors.new({ message = "private upload metadata key is forbidden: " .. key,
                    kind = errors.INVALID, retryable = false, details = { error_kind = "declaration" } })
            end
            if type(item) == "table" then
                local err = validate(item)
                if err then return err end
            end
        end
        return nil
    end
    return validate(value)
end

-- Transcription stages report a stable code under these keys. Any other text is
-- provider detail and must not leave the server.
metadata_sanitizer.TRANSCRIPTION_ERROR_KEYS = { "ocr_error", "asr_error", "conversion_error" }
local TRANSCRIPTION_KEY_SET = { ocr_error = true, asr_error = true, conversion_error = true }
local TRANSCRIPTION_CODES = {
    no_text_detected = true,
    too_large = true,
    transcript_too_large = true,
    transcription_failed = true,
    persist_failed = true,
    storage_unavailable = true,
    storage_stat_failed = true,
    storage_read_failed = true,
    storage_pointer_missing = true,
}

-- Why an upload is kept without text, by the code its stage reports: any code
-- under _missing_text, or a code listed here under a transcription key. The
-- pipeline keeps the code under _missing_text while the upload has no text, and
-- false once it has. A code without a sentence of its own reads as the general one.
metadata_sanitizer.MISSING_TEXT_KEY = "_missing_text"
local MISSING_TEXT_GENERAL = "No text could be read from this file."
local MISSING_TEXT_REASONS = {
    transcriber_missing = "This audio has no text because no transcriber is installed. "
        .. "An administrator can add one in System > Modules. Then upload the file again.",
    transcriber_unavailable = "This audio has no text because the transcriber could not be started. "
        .. "An administrator can check it in System > Modules. Then upload the file again.",
    model_missing = "No text was read from this file because no model is set up for reading images. "
        .. "An administrator can add one in System > Models. Then upload the file again.",
}

function metadata_sanitizer.is_missing_text_code(value): boolean
    return type(value) == "string" and MISSING_TEXT_REASONS[value] ~= nil
end

-- The code a stage result reports for text it could not read, or nil.
function metadata_sanitizer.missing_text_code(metadata): string?
    if type(metadata) ~= "table" then return nil end
    local code = metadata[metadata_sanitizer.MISSING_TEXT_KEY]
    if type(code) == "string" and code ~= "" then return code end
    for _, key in ipairs(metadata_sanitizer.TRANSCRIPTION_ERROR_KEYS) do
        if metadata_sanitizer.is_missing_text_code(metadata[key]) then return metadata[key] end
    end
    return nil
end

-- The sentence for a reader of an upload that has no text, or nil.
function metadata_sanitizer.missing_text_reason(metadata): string?
    if type(metadata) ~= "table" then return nil end
    local code = metadata[metadata_sanitizer.MISSING_TEXT_KEY]
    -- Audio has no text but its transcript, and earlier uploads carry only this code.
    if code == nil and metadata_sanitizer.is_missing_text_code(metadata.asr_error) then code = metadata.asr_error end
    if type(code) ~= "string" or code == "" then return nil end
    return MISSING_TEXT_REASONS[code] or MISSING_TEXT_GENERAL
end

-- True when text is missing for want of a reader, so the same file is worth processing again.
function metadata_sanitizer.awaits_reader(metadata): boolean
    return metadata_sanitizer.missing_text_code(metadata) ~= nil
end

function metadata_sanitizer.transcription_code(value)
    if value == nil or value == false or value == "" then return value end
    if type(value) == "string" and (TRANSCRIPTION_CODES[value] or MISSING_TEXT_REASONS[value]) then return value end
    return "transcription_failed"
end

function metadata_sanitizer.public(value)
    if type(value) ~= "table" then return {} end
    local out = {}
    for key, item in pairs(value) do
        if type(key) ~= "string" or (key:sub(1, 1) ~= "_" and not PRIVATE_LOCATOR_KEYS[key] and not MANAGED_METADATA_KEYS[key]) then
            if TRANSCRIPTION_KEY_SET[key] then item = metadata_sanitizer.transcription_code(item) end
            out[key] = item
        end
    end
    return out
end

function metadata_sanitizer.public_locator(value)
    if type(value) ~= "table" then return {} end
    local out = {}
    for key, item in pairs(value) do
        if type(key) ~= "string" or (key:sub(1, 1) ~= "_" and not PRIVATE_LOCATOR_KEYS[key] and not MANAGED_METADATA_KEYS[key]) then
            out[key] = item
        end
    end
    return out
end

return metadata_sanitizer
