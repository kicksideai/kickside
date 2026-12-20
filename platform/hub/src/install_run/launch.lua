-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")
local registry = require("registry")

-- Starts and finds the worker of a requested install run.
local M = {
    KEY = "install_run",
    NAME = "kickside.hub.install_run",
}
local WORKER = "kickside.hub.install_run:worker"
local CONFIG = "kickside.hub.install_run:config"

-- spawn starts the worker for the run on the configured process host. The worker keeps the caller's identity
-- and its own lifetime.
function M.spawn(run_id: string): (string?, unknown?)
    local config, err = registry.get(CONFIG)
    if err then return nil, err end
    local host = config and config.meta and config.meta.host
    if type(host) ~= "string" or host == "" then
        return nil, errors.new({ kind = errors.INVALID, message = "the install run process host is not configured" })
    end
    return process.spawn(WORKER, host, run_id)
end

-- active says whether a worker holds the run name.
function M.active(): boolean
    return process.registry.lookup(M.NAME) ~= nil
end

return M
