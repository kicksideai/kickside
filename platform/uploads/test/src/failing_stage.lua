local jobs = require("jobs")
local artifact_content_repo = require("artifact_content_repo")
local M = {}

local TRANSCRIPTION_ERROR_KEYS = { ocr_error = true, asr_error = true, conversion_error = true }

function M.process(params)
    local ref = type(params) == "table" and params.cancel_ref or nil
    if type(ref) == "table" then
        local alive, err = jobs.heartbeat(ref.job_id, {token = ref.lease_token, execution_seq = ref.execution_seq})
        if err then error(err) end
        if not alive then return nil, "job cancelled" end
    end
    local meta = type(params) == "table" and type(params.metadata) == "table" and params.metadata or {}
    local step = type(params) == "table" and type(params.options) == "table" and params.options.step or nil
    if step == "report" then return { success = true, metadata = meta.first_stage_metadata } end
    if step == "write" then
        local _, err = artifact_content_repo.create_artifact({
            upload_id = params.upload_id, kind = "markdown", role = "primary", mime_type = "text/markdown",
            label = "text.md", ordinal = 1, content = meta.second_stage_text, storage_id = params.storage_id,
        })
        if err then return nil, err end
        return { success = true }
    end
    if type(meta.coded_failure_test) == "table" then
        return { success = false, retriable = false, error = "coded test failure", failure = meta.coded_failure_test }
    end
    if meta.fail_stage_test == true then
        return nil, "test unavailable resource: app:failing_stage"
    end
    local key = meta.transcription_error_test
    if type(key) == "string" and TRANSCRIPTION_ERROR_KEYS[key] then
        local code = meta.transcription_error_code
        if type(code) ~= "string" or code == "" then code = "transcription_failed" end
        return { success = true, metadata = { [key] = code } }
    end
    if meta.transcription_success_test == true then
        return { success = true, metadata = { ocr_error = false, ocr_pages = 1 } }
    end
    return { success = true, metadata = meta.stage_metadata }
end

return M
