local test = require("test")
local registry = require("registry")
local response = require("upload_response")
return { run = test.run_cases(function()
    test.describe("upload public processing errors", function()
        test.it("derives view links from the module navigation entry", function()
            local nav = assert(registry.get("kickside.uploads:nav_item"))
            for _, format in ipairs({response.format_get_upload, response.format_list_upload}) do
                test.eq(nav.meta.path .. "/file", format({uuid = "file", metadata = {}}, nav.meta.path).view_url)
                test.is_nil(format({metadata = {}}).view_url)
            end
        end)
        test.it("exposes a clean message in list and detail without mutating diagnostic state", function()
            local raw = 'upload stage "Converting to Markdown" (kickside.uploads.documents:processor) failed: kickside.uploads.documents:processor:211: PDF parsing error: startxref not found'
            local upload = { uuid = "file", status = "error", error = raw, metadata = {} }
            for _, format in ipairs({ response.format_list_upload, response.format_get_upload }) do
                local result = format(upload)
                test.eq(result.error, "Upload processing failed. Check the file and try again.")
            end
            test.eq(upload.error, raw)
        end)
        test.it("keeps shared response formatting free of signed credentials and storage state", function()
            local stored = {uuid = "file", storage_id = "app:uploads", storage_path = "s3://app:objects/file", metadata = {}}
            for _, format in ipairs({response.format_get_upload, response.format_list_upload}) do
                local public = format(stored)
                test.eq("/api/v1/uploads/file/raw", public.raw_url)
                test.is_nil(public.storage_path)
                test.is_nil(stored.raw_url)
            end
        end)
        test.it("names the first page that could not be read, with its code and data, in list and detail", function()
            local upload = { uuid = "file", status = "error", error = "ocr_error: transcription_failed", metadata = {
                ocr_error = "transcription_failed",
                ocr_page_outcomes = {
                    { page = 1, status = "readable", source = "text" },
                    { page = 2, status = "failed", source = "ocr", error = "image_too_large",
                      size = 4500054, width = 1500, height = 1000, max_bytes = 3932160, max_edge = 8000 },
                    { page = 3, status = "failed", source = "ocr", error = "transcription_failed" },
                },
            } }
            for _, format in ipairs({ response.format_list_upload, response.format_get_upload }) do
                local failure = format(upload).page_failure
                test.eq(failure.page, 2)
                test.eq(failure.code, "image_too_large")
                test.eq(failure.size, 4500054)
                test.eq(failure.width, 1500)
                test.eq(failure.height, 1000)
                test.eq(failure.max_bytes, 3932160)
                test.eq(failure.max_edge, 8000)
                test.eq(failure.failed_pages, 2)
                test.is_nil(failure.source)
            end
            for _, format in ipairs({ response.format_list_upload, response.format_get_upload }) do
                test.is_nil(format({ uuid = "file", status = "completed", metadata = { ocr_page_outcomes = {
                    { page = 1, status = "readable", source = "ocr" } } } }).page_failure)
                test.is_nil(format({ uuid = "file", status = "error", error = "x", metadata = {} }).page_failure)
            end
        end)
        test.it("says why a kept upload has no text in list and detail", function()
            for _, format in ipairs({ response.format_list_upload, response.format_get_upload }) do
                local silent = format({ uuid = "file", status = "completed", metadata = { asr_error = "transcriber_missing" } })
                test.contains(silent.missing_text_reason, "System > Modules")
                local scan = format({ uuid = "file", status = "completed", metadata = {
                    ocr_error = "model_missing", _missing_text = "model_missing" } })
                test.contains(scan.missing_text_reason, "System > Models")
                test.eq(scan.meta.ocr_error, "model_missing")
                test.is_nil(scan.meta._missing_text)
                test.is_nil(format({ uuid = "file", status = "completed",
                    metadata = { ocr_error = "model_missing" } }).missing_text_reason)
            end
        end)
        test.it("names the stage's coded failure of the upload in list and detail", function()
            local upload = { uuid = "file", status = "error", error = "x", metadata = {
                processing_failure = { code = "document_too_large", size = 6000, limit = 5000 } } }
            for _, format in ipairs({ response.format_list_upload, response.format_get_upload }) do
                local failure = format(upload).failure
                test.eq(failure.code, "document_too_large")
                test.eq(failure.size, 6000)
                test.eq(failure.limit, 5000)
                test.is_nil(format({ uuid = "file", status = "error", error = "x", metadata = {} }).failure)
            end
        end)
        test.it("does not invent errors for successful uploads", function()
            test.is_nil(response.format_list_upload({ status = "completed", metadata = {} }).error)
        end)
    end)
end) }
