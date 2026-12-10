-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local security = require("security")
local registry = require("registry")
local funcs = require("funcs")
local component = require("component")
local http_errors = require("http_errors")
local engines = require("engines")
local kb_access = require("kb_access")

local BROWSE = "kickside.google.source:browse_drive_folders"
local RESOLVE = "kickside.google.source:resolve_drive_item"
local DRIVE_PORT = "kickside.google.source:drive_folder"

local function available(): boolean
    return registry.get(BROWSE) ~= nil
end

-- Google declares include_subfolders on its Drive source from 0.1.38.
local function subfolders_declared(): boolean
    local entry = registry.get(DRIVE_PORT)
    if not entry then return false end
    local data = (entry :: any).data or entry
    local schema = (data :: any).config_schema
    return type(schema) == "table" and schema.include_subfolders ~= nil
end

local function displays_relative_paths(kb_id: string): boolean
    local kb = kb_access.get(kb_id, component.ACCESS.WRITE)
    if not kb then return false end
    local engine
    local kb_type = kb.meta.kb_type
    if type(kb_type) == "string" and kb_type ~= "" then
        engine = engines.resolve(kb_type)
    else
        engine = engines.by_impl(kb.impl_id)
    end
    return engine ~= nil and engine.impl_id == kb.impl_id and engine.displays_relative_paths == true
end

local function reject(res: any, status: number, message: string)
    res:set_status(status)
    res:write_json({success = false, error = message})
end

local function handle(action: string)
    local req, res = http.request(), http.response()
    if not req or not res then return nil, "no HTTP context" end
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")

    local actor = security.actor()
    if not actor then
        return reject(res, http.STATUS.UNAUTHORIZED, "Authentication required")
    end
    local kb_id = req:param("id")
    if type(kb_id) ~= "string" or kb_id == "" then
        return reject(res, http.STATUS.BAD_REQUEST, "Knowledge base ID is required")
    end
    local _, access_err = component.validate_access(kb_id, component.ACCESS.WRITE)
    if access_err then
        return reject(res, http_errors.classify(access_err), tostring(access_err))
    end
    local enabled = available()
    if action == "availability" then
        res:write_json({success = true, available = enabled, link_available = enabled and registry.get(RESOLVE) ~= nil,
            recursive_supported = enabled and subfolders_declared() and displays_relative_paths(kb_id),
            actor_id = enabled and actor:id() or nil})
        return
    end
    if not enabled then
        return reject(res, http.STATUS.SERVICE_UNAVAILABLE, "Google Drive folder sync is unavailable")
    end
    if action == "resolve" and not registry.get(RESOLVE) then
        return reject(res, http.STATUS.SERVICE_UNAVAILABLE, "Google Drive link lookup is unavailable")
    end

    local body, read_err = req:body_json()
    if read_err or type(body) ~= "table" then
        return reject(res, http.STATUS.BAD_REQUEST, "A Drive listing request is required")
    end
    -- Inherit the authenticated caller. The provider opens this connection with
    -- component READ and checks the granted Google OAuth scope on each request.
    local target = action == "resolve" and RESOLVE or BROWSE
    local input = action == "resolve" and {connection_id = body.connection_id, value = body.value} or {
        action = body.action, connection_id = body.connection_id, drive_id = body.drive_id,
        parent_id = body.parent_id, cursor = body.cursor,
    }
    local result, err = funcs.call(target, input)
    if err then return reject(res, http_errors.classify(err), err:message()) end
    if not result then return reject(res, http.STATUS.SERVICE_UNAVAILABLE, "Drive returned no result") end
    if action == "resolve" then
        return res:write_json({success = true, item = result})
    end
    res:write_json({success = true, items = result.items, parent = result.parent, next_cursor = result.next_cursor})
end

return {
    availability = function() return handle("availability") end,
    browse = function() return handle("browse") end,
    resolve = function() return handle("resolve") end,
}
