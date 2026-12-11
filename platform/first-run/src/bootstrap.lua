-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local env = require("env")
local registry = require("registry")

local M = {}

M.COMPONENT = "kickside/first-run"
local CONTRACT = "kickside.users:first_admin"
local CONFIG = "kickside.first-run:config"
local WIZARD_PAGE = "kickside.first-run:wizard_page"

function M.open()
    local definition, get_err = contract.get(CONTRACT)
    if get_err then return nil, get_err end
    return definition:open()
end

-- public_url returns the configured public base URL without a trailing slash,
-- or nil when the host leaves PUBLIC_API_URL unset: the runtime answers an unset
-- variable with NOT_FOUND.
function M.public_url(): (string?, error?)
    local value, err = env.get("PUBLIC_API_URL")
    if err then
        if errors.is(err, errors.NOT_FOUND) then return nil, nil end
        return nil, err
    end
    if type(value) ~= "string" or value == "" then return nil, nil end
    return (value:gsub("/+$", "")), nil
end

local function router_prefix(field: string): (string?, error?)
    local config, config_err = registry.get(CONFIG)
    if config_err then return nil, config_err end
    local router_id = config.meta and config.meta[field]
    if type(router_id) ~= "string" or router_id == "" then
        return nil, errors.new({kind = errors.INVALID, message = "Setup router is not configured: " .. field})
    end
    local router, router_err = registry.get(router_id)
    if router_err then return nil, router_err end
    local prefix = router.data and router.data.prefix or ""
    return (tostring(prefix):gsub("/+$", "")), nil
end

-- api_base returns the path where the public account endpoint is served.
function M.api_base(): (string?, error?)
    local prefix, err = router_prefix("public_router")
    if err then return nil, err end
    return prefix .. "/setup", nil
end

-- wizard_path returns the route the workspace host renders the setup wizard
-- at, inside the page's /<literal>/:part(.*)* mount route.
function M.wizard_path(): (string?, error?)
    local page, err = registry.get(WIZARD_PAGE)
    if err then return nil, err end
    local route = page.meta and page.meta.mountRoute
    local literal = type(route) == "string" and route:match("^/([%l%d%-]+)/:part%(%.%*%)%*$")
    if not literal then
        return nil, errors.new({kind = errors.INVALID, message = "Setup wizard page has no mount route"})
    end
    return "/" .. literal .. "/continue", nil
end

return M
