-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local system = require("system")
local installer = require("installer")
local state = require("state")
local workspace_setup = require("workspace_setup")

local SERVICE = "kickside.hub.first_boot:service"

-- Returns { ready, reason? } for the public readiness probe.
local function readiness(): { ready: boolean, reason: string? }
    local setup_needed, setup_err = workspace_setup.needed()
    local function read_service() return system.supervisor.state(SERVICE) end
    if workspace_setup.pending(setup_needed, setup_err, read_service) then
        return { ready = false, reason = "installing_modules" }
    end
    local raw, env_err = env.get("kickside.hub.first_boot:install_modules")
    local modules = installer.parse(raw)
    local stored = nil
    if modules and #modules > 0 then
        local value, _, err = state.read()
        if err then return { ready = false, reason = "installing_modules" } end
        stored = value
    end
    local reason = installer.readiness(raw, stored, env_err)
    return { ready = reason == nil, reason = reason }
end

return { readiness = readiness }
