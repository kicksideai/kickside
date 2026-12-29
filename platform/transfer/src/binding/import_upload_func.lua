local fs = require("fs")
local security = require("security")
local orchestrator = require("orchestrator")

local M = {}

local BUNDLE_MIME = "application/vnd.kickside.bundle"


local function filename(meta: any): string
    if type(meta) ~= "table" then return "" end
    return tostring(meta.filename or meta.original_name or "")
end

local function is_bundle(params: any, meta: any): boolean
    if type(meta) == "table" and meta.transfer_bundle == true then return true end
    local name = filename(meta):lower()
    if name:match("%.kxb$") then return true end
    return tostring(params.mime_type or "") == BUNDLE_MIME
end

local function parent_id(meta: any): string?
    if type(meta) ~= "table" then return nil end
    local target = meta.target_parent_id
    if type(target) == "string" and target ~= "" then return target end
    return nil
end

local function valid_storage_path(path: string): boolean
    if path == "" then return false end
    if string.sub(path, 1, 1) == "/" or string.sub(path, -1) == "/"
        or string.find(path, "\\", 1, true)
        or string.find(path, "[%z%c]") then
        return false
    end
    local pos = 1
    while pos <= #path do
        local slash = string.find(path, "/", pos, true)
        local seg = slash and string.sub(path, pos, slash - 1) or string.sub(path, pos)
        if seg == "" or seg == "." or seg == ".." then
            return false
        end
        if not slash then break end
        pos = slash + 1
    end
    return true
end

local function process(params: any, storage_provider: any, importer: any, actor_provider: any): any
    params = type(params) == "table" and params or {}
    local meta = type(params.metadata) == "table" and params.metadata or {}
    if meta.transfer_imported == true then
        return { success = true, skipped = "transfer_imported" }
    end
    if not is_bundle(params, meta) then return { success = true } end

    if actor_provider ~= nil then
        local actor = actor_provider()
        if not actor then
            return nil, errors.new({ kind = errors.PERMISSION_DENIED, retryable = false,
                message = "transfer import requires an authenticated actor" })
        end
    end

    local storage_id = tostring(params.storage_id or "")
    local storage_path = tostring(params.storage_path or "")
    if storage_id == "" or storage_path == "" then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "transfer import requires upload storage_id and storage_path" })
    end
    if not valid_storage_path(storage_path) then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "invalid upload storage_path" })
    end

    local storage, serr = storage_provider(storage_id)
    if not storage then return nil, "transfer import storage: " .. tostring(serr) end

    local result, ierr = importer(storage, storage_path, {
        parent_id = parent_id(meta),
        storage_id = storage_id,
    })
    if not result or result.success ~= true then
        return {
            success = false,
            retriable = false,
            error = "transfer import failed: " .. tostring(ierr or (result and result.error) or "failed"),
        }
    end

    return {
        success = true,
        skipped = "transfer_imported",
        metadata = {
            transfer_imported = true,
            transfer_created = result.created or {},
            transfer_warnings = result.warnings or {},
        },
    }
end

function M.new(storage_provider: any, importer: any, actor_provider: any?): { process: (any) -> any }
    return {
        process = function(params: any): any
            return process(params, storage_provider, importer, actor_provider)
        end,
    }
end

M.process = M.new(fs.get, orchestrator.import_file, security.actor).process

return M
