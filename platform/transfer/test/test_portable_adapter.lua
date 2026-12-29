-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Real kickside.contract:portable test adapter. Intentionally declares NO
-- security.policies of its own (matching kickside.skills.portability:export_func)
-- so scratch fs.get succeeds ONLY when invoked through transfer's service_only
-- boundary and fails when a member calls it directly.

local fs = require("fs")
local ctx = require("ctx")
local security = require("security")
local component = require("component")
local portable_io = require("portable_io")

local M = {}

function M.export(args: any)
    local component_id = ctx.get("component_id")
    if type(component_id) ~= "string" or component_id == "" then
        return { success = false, error = "no component_id in context" }
    end
    local storage_id = type(args) == "table" and args.storage_id or nil
    local path = type(args) == "table" and args.path or nil
    if type(storage_id) ~= "string" or type(path) ~= "string" then
        return { success = false, error = "storage_id and path are required" }
    end

    local storage, ferr = fs.get(storage_id)
    if ferr or not storage then
        return { success = false, error = "storage: " .. tostring(ferr) }
    end

    local payload = ctx.get("payload")
    if type(payload) ~= "string" then
        payload = "default-portable-payload"
    end

    local rel = "data/payload.bin"
    local full = path .. "/" .. rel
    local parent_ok, parent_err = portable_io.ensure_parent(storage, full)
    if parent_err or not parent_ok then
        return { success = false, error = tostring(parent_err) }
    end

    local wok, werr = storage:writefile(full, payload)
    if not wok then
        return { success = false, error = "write payload: " .. tostring(werr) }
    end

    if ctx.get("fail_after_write") == true then
        return { success = false, error = "simulated partial export failure" }
    end

    return {
        success = true,
        manifest = {
            files = { rel },
            counts = { files = 1 },
        },
    }
end

function M.import_into(args: any)
    local component_id = ctx.get("component_id")
    if type(component_id) ~= "string" or component_id == "" then
        return { success = false, error = "no component_id in context" }
    end
    local storage_id = type(args) == "table" and args.storage_id or nil
    local path = type(args) == "table" and args.path or nil
    if type(storage_id) ~= "string" or type(path) ~= "string" then
        return { success = false, error = "storage_id and path are required" }
    end

    local storage, ferr = fs.get(storage_id)
    if ferr or not storage then
        return { success = false, error = "storage: " .. tostring(ferr) }
    end

    local bytes, rerr = storage:readfile(path .. "/data/payload.bin")
    if rerr or type(bytes) ~= "string" then
        return { success = false, error = "read payload: " .. tostring(rerr) }
    end

    local actor = security.actor()
    local actor_id = actor and actor:id() or ""
    local ok, merr = component.set_meta(component_id, {
        imported_payload = bytes,
        imported_by = actor_id,
    })
    if not ok or merr then
        return { success = false, error = "set_meta: " .. tostring(merr) }
    end

    return {
        success = true,
        id_map = args.id_map,
        warnings = {},
    }
end

return M
