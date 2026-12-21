-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local registry = require("registry")

local DEFAULTS_ID = "app.env:defaults"
local GATEWAY_ID = "app:gateway"
local LOCAL_URL_VAR_ID = "app.env:local_public_url_var"

local M = {}

-- derive returns the loopback PUBLIC_API_URL for the gateway port when the
-- static default leaves PUBLIC_API_URL empty.
function M.derive(default_url: unknown, gateway_addr: unknown): string?
    if type(default_url) == "string" and default_url ~= "" then return nil end
    if type(gateway_addr) ~= "string" then return nil end
    local digits = gateway_addr:match(":(%d+)$")
    local port = digits and math.tointeger(tonumber(digits)) or nil
    if not port or port < 1 or port > 65535 then return nil end
    return "http://localhost:" .. tostring(port)
end

-- run stores the derived local PUBLIC_API_URL in the memory layer when the
-- profile leaves the static default empty.
function M.run(dependencies: any): (number?, error?)
    local reg = dependencies.registry or registry
    local store = dependencies.env or env
    local defaults, defaults_err = reg.get(DEFAULTS_ID)
    if defaults_err then
        if errors.is(defaults_err, errors.NOT_FOUND) then return 0, nil end
        return nil, defaults_err
    end
    local configured = defaults and defaults.data and defaults.data.values and defaults.data.values.PUBLIC_API_URL
    local gateway, gateway_err = reg.get(GATEWAY_ID)
    if gateway_err then
        if errors.is(gateway_err, errors.NOT_FOUND) then return 0, nil end
        return nil, gateway_err
    end
    local addr = gateway and gateway.data and gateway.data.addr
    local derived = M.derive(configured, addr)
    if not derived then return 0, nil end
    local _, set_err = store.set(LOCAL_URL_VAR_ID, derived)
    if set_err then return nil, set_err end
    return 0, nil
end

function M.main(): (number?, error?)
    return M.run({})
end

return M
