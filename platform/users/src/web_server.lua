-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local system = require("system")

local SETUP_CONFIG = "kickside.users:setup_config"

local M = {}

local function port_in_use(detail: string?): boolean
    if type(detail) ~= "string" then return false end
    local lower = detail:lower()
    return lower:find("address already in use", 1, true) ~= nil
        or lower:find("only one usage of each socket address", 1, true) ~= nil
end

local function has_port(address: string?): boolean
    local digits = type(address) == "string" and address:match(":(%d+)$") or nil
    local port = digits and math.tointeger(tonumber(digits)) or nil
    return port ~= nil and port >= 1 and port <= 65535
end

-- failure names a web server that cannot listen.
function M.failure(address: string?, detail: string?): string
    local where = address and (" on " .. address) or ""
    local why = detail and detail ~= "" and (": " .. detail) or ""
    local next_line = "\n  next: free this port or stop the program that uses it, then start KickSide again"
    if port_in_use(detail) and has_port(address) then
        next_line = next_line .. ", or start with --set vars.local_port=<free port> (for example 9090)"
    end
    return "KickSide cannot start its web server" .. where .. why .. next_line
end

-- server_id answers the web server the setup configuration names, or nil.
local function server_id(): string?
    local config = registry.get(SETUP_CONFIG)
    local id = config and config.meta and config.meta.server
    return type(id) == "string" and id ~= "" and id or nil
end

-- state answers whether the web server named by the setup configuration
-- accepts connections, or the failure it reports.
function M.state(): (boolean, string?)
    local id = server_id()
    if not id then return true, nil end
    local state = system.supervisor.state(id)
    if not state then return false, nil end
    if state.status == "running" then return true, nil end
    if state.status == "failed" or (state.retry_count or 0) > 0 then
        local entry = registry.get(id)
        local addr = entry and entry.data and entry.data.addr
        return false, M.failure(type(addr) == "string" and addr or nil, state.details)
    end
    return false, nil
end

-- starts_with_boot answers whether the web server starts by itself.
function M.starts_with_boot(): boolean
    local id = server_id()
    local entry = id and registry.get(id)
    local lifecycle = entry and entry.data and entry.data.lifecycle
    return lifecycle ~= nil and lifecycle.auto_start == true
end

return M
