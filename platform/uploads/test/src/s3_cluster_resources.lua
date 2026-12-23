-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local adapter = require("adapter")
local cloud = require("cloud")
local base_resources = require("base_resources")

local M = {}
local current_s3_id: string? = ""
local current_storage_id: string = "app:uploads"

function M.set_s3_id(value: string?)
    current_s3_id = value
end

function M.set_storage_id(value: string)
    current_storage_id = value
end

function M.get_db_id(): string
    return base_resources.get_db_id()
end

function M.get_db()
    return base_resources.get_db()
end

function M.get_storage_id(storage_id: string?): string
    if storage_id and storage_id ~= "" then
        return storage_id
    end
    return current_storage_id
end

function M.get_storage(storage_id: string?, query_db: any?)
    local resolved = M.get_storage_id(storage_id)
    return adapter.get(resolved, M.get_db_id(), current_storage_id, current_s3_id, query_db)
end

function M.storage_entry(storage_id: string)
    return base_resources.storage_entry(storage_id)
end

function M.get_s3_id(): string?
    return current_s3_id
end

function M.get_s3()
    if not current_s3_id or current_s3_id == "" then
        return nil, errors.new({
            message = "S3 storage is not configured",
            kind = errors.UNAVAILABLE,
            retryable = false,
            details = { code = "s3_not_configured" },
        })
    end
    return cloud.get(current_s3_id)
end

return M
