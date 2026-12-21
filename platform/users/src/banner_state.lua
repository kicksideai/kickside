-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")
local system = require("system")

local banner = require("banner")
local local_request = require("local_request")
local web_server = require("web_server")

local CONFIG = "kickside.users:banner_config"

local function lookup(id: unknown): boolean
    if type(id) ~= "string" or id == "" then return false end
    local entry, err = registry.get(id)
    return entry ~= nil and err == nil
end

local function data_dir(id: unknown): string?
    if type(id) ~= "string" or id == "" then return nil end
    local entry = registry.get(id)
    local directory = entry and entry.data and entry.data.directory
    return type(directory) == "string" and directory or nil
end

-- read answers the startup banner for the current state and whether the
-- instance is ready for the step it names.
local function read(): ({text: string, ready: boolean}?, error?)
    local state, state_err = funcs.call("kickside.users:bootstrap_status")
    if state_err then return nil, state_err end
    local public_url, url_err = local_request.public_url()
    if url_err then return nil, url_err end
    local config, config_err = registry.get(CONFIG)
    if config_err then return nil, config_err end
    local cwd = system.process.cwd()
    local text, ready = banner.render({
        state = state.state,
        loopback_setup = state.loopback_setup,
        setup_scheme = state.setup_scheme,
        public_url = public_url,
        setup_ready = lookup(config.meta.setup_page),
        listening = (web_server.state()),
        data_dir = data_dir(config.meta.data_dir),
        cwd = type(cwd) == "string" and cwd or nil,
    })
    return {text = text, ready = ready}, nil
end

return {read = read}
