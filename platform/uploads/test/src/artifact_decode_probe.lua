-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Counts how often each extracted part is decoded while a caller lists parts.
local http = require("probe")
local artifacts = require("artifacts")
local view_files = require("view_files")
local content_repo = require("content_repo")

local function counted(read: () -> any): any
    local decoded: { [string]: integer } = {}
    local normalize = content_repo.normalize_artifact_row
    content_repo.normalize_artifact_row = function(row: any): (any?, any?)
        if row and row.role == "extracted-image" then
            local id = tostring(row.artifact_id)
            decoded[id] = (decoded[id] or 0) + 1
        end
        return normalize(row)
    end
    local result = read()
    content_repo.normalize_artifact_row = normalize
    return { result = result, decoded = decoded }
end

local function read(args: any): any
    return {
        api = counted(function()
            http.reset()
            artifacts.artifacts_handler()
            return { status = http.status, body = http.body }
        end),
        tool = counted(function()
            local result, err = view_files.handle({ upload_ids = { args.upload_id }, artifact_limit = 2, artifact_offset = 1 })
            return { files = result and result.files, error = err and tostring(err) or nil }
        end),
    }
end

return { read = read }
