local http = require("http")
local registry = require("registry")
local system = require("system")

local M = {}

function M.describe(state: any, notices: any, runtime_version: any, application_id: string?): ({ [string]: any }?, string?)
    local resolution = state and state.resolution
    if type(resolution) ~= "table" or type(resolution.modules) ~= "table" then
        return nil, "Installed module information is unavailable"
    end
    if type(notices) ~= "string" or notices == "" then
        return nil, "Third-party notices are unavailable"
    end
    local application_owner: string? = nil
    if type(state.entries) == "table" then
        for _, entry in ipairs(state.entries) do
            if type(entry) == "table" and tostring(entry.id) == application_id then
                local reg = entry.registry
                if type(reg) == "table" then
                    application_owner = reg.owner
                end
                break
            end
        end
    end
    local version: string? = nil
    for _, module in ipairs(resolution.modules) do
        if type(module) == "table" and module.name == application_owner then
            version = module.version
            break
        end
    end
    return { success = true, version = version, runtime_version = runtime_version, notices = notices }, nil
end

function M.handler(): (any?, string?)
    local res = http.response()
    if not res then return nil, "Failed to get HTTP context" end
    res:set_content_type("application/json")
    local snapshot, snapshot_err = registry.snapshot()
    if snapshot_err or not snapshot then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = "Application information is unavailable" })
        return
    end
    local state, state_err = snapshot:state()
    if state_err or not state then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = "Installed module information is unavailable" })
        return
    end
    local content, content_err = snapshot:get("kickside.settings:about_content")
    if content_err or type(content) ~= "table" or type(content.data) ~= "table" then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = "Third-party notices are unavailable" })
        return
    end
    local info, info_err = M.describe(state, content.data.notices, system.version(), "app:definition")
    if info_err then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = info_err })
        return
    end
    res:write_json(info)
end

return M
