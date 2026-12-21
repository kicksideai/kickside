-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local registry = require("registry")
local system = require("system")

local banner = require("banner")
local local_request = require("local_request")

local CONFIG = "kickside.users:banner_config"
local SETUP_CONFIG = "kickside.users:setup_config"

-- listening answers whether the web server named by the setup configuration
-- accepts connections, or the failure it reports.
local function listening(): (boolean, string?)
    local config = registry.get(SETUP_CONFIG)
    local id = config and config.meta and config.meta.server
    if type(id) ~= "string" or id == "" then return true, nil end
    local state = system.supervisor.state(id)
    if not state then return false, nil end
    if state.status == "running" then return true, nil end
    if state.status == "failed" or (state.retry_count or 0) > 0 then
        local entry = registry.get(id)
        local addr = entry and entry.data and entry.data.addr
        return false, banner.failure(type(addr) == "string" and addr or nil, state.details)
    end
    return false, nil
end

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

type Startup = {text: string, ready: boolean, failed: boolean, start_again: banner.StartAgain?}

-- read answers the startup banner for the current state, whether the instance
-- is ready for the step it names, and how it is started again.
local function read(): (Startup?, error?)
    local up, failure = listening()
    if failure then return {text = failure, ready = false, failed = true}, nil end
    local state, state_err = funcs.call("kickside.users:bootstrap_status")
    if state_err then return nil, state_err end
    local public_url, url_err = local_request.public_url()
    if url_err then return nil, url_err end
    local config, config_err = registry.get(CONFIG)
    if config_err then return nil, config_err end
    local cwd = system.process.cwd()
    local info: banner.Info = {
        state = state.state,
        loopback_setup = state.loopback_setup,
        setup_scheme = state.setup_scheme,
        public_url = public_url,
        setup_ready = lookup(config.meta.setup_page),
        listening = up,
        data_dir = data_dir(config.meta.data_dir),
        cwd = type(cwd) == "string" and cwd or nil,
    }
    local text, ready = banner.render(info)
    return {text = text, ready = ready, failed = false, start_again = banner.start_again(info)}, nil
end

return {read = read}
