-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")
local registry = require("registry")
local channel = require("channel")
local time = require("time")

-- Starts and finds the worker of a requested install run.
local M = {
    KEY = "install_run",
    NAME = "kickside.hub.install_run",
    -- The worker tells its starter on this topic that it holds the run name.
    STARTED = "kickside.hub.install_run.started",
}
local START_TIMEOUT = "10s"
local WORKER = "kickside.hub.install_run:worker"
local CONFIG = "kickside.hub.install_run:config"

-- spawn starts the worker for the run on the configured process host and answers once a worker holds the run
-- name, so a read that follows sees the run active. The worker keeps the caller's identity and its own lifetime.
function M.spawn(run_id: string): (string?, unknown?)
    local config, err = registry.get(CONFIG)
    if err then return nil, err end
    local host = config and config.meta and config.meta.host
    if type(host) ~= "string" or host == "" then
        return nil, errors.new({ kind = errors.INVALID, message = "the install run process host is not configured" })
    end
    local started, listen_err = process.listen(M.STARTED)
    if not started then return nil, listen_err end
    local pid, spawn_err = process.spawn(WORKER, host, run_id, process.pid())
    if not pid then
        process.unlisten(started)
        return nil, spawn_err
    end
    local selected = channel.select({ started:case_receive(), time.after(START_TIMEOUT):case_receive() })
    process.unlisten(started)
    if selected.channel ~= started then
        return nil, errors.new({ kind = errors.INTERNAL, message = "the installer did not start within " .. START_TIMEOUT })
    end
    return pid, nil
end

-- active says whether a worker holds the run name.
function M.active(): boolean
    return process.registry.lookup(M.NAME, process.registry.CONSISTENT) ~= nil
end

return M
