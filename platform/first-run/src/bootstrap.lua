-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local env = require("env")
local registry = require("registry")

local M = {}

M.COMPONENT = "kickside/first-run"
local CONTRACT = "kickside.users:first_admin"
local CONFIG = "kickside.first-run:config"

function M.open()
    local definition, get_err = contract.get(CONTRACT)
    if get_err then return nil, get_err end
    return definition:open()
end

-- public_url returns the configured public base URL without a trailing slash,
-- or nil when the host leaves PUBLIC_API_URL unset: the runtime answers an unset
-- variable with NOT_FOUND.
function M.public_url(): (string?, any?)
    local value, err = env.get("kickside.first-run:public_api_url")
    if err then
        if errors.is(err, errors.NOT_FOUND) then return nil, nil end
        return nil, err
    end
    if type(value) ~= "string" or value == "" then return nil, nil end
    return (value:gsub("/+$", "")), nil
end

-- api_base returns the path where the setup endpoints are served.
function M.api_base()
    local config, config_err = registry.get(CONFIG)
    if config_err then return nil, config_err end
    local router_id = config.meta and config.meta.public_router
    if type(router_id) ~= "string" or router_id == "" then
        return nil, errors.new({kind = errors.INVALID, message = "Public setup router is not configured"})
    end
    local router, router_err = registry.get(router_id)
    if router_err then return nil, router_err end
    local prefix = router.data and router.data.prefix or ""
    return (tostring(prefix):gsub("/+$", "")) .. "/setup"
end

return M
