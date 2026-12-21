-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local refresh_schedule = require("refresh_schedule")
local await = require("await")
local process = require("process")
local channel = require("channel")

local M = {}

local MIGRATIONS_NAMESPACE = "kickside.oauth.migrations"

local function migrations_applied(): (boolean?, error?)
    return await.wait({ namespace = MIGRATIONS_NAMESPACE })
end

function M.run(dependencies: any?): ()
    local deps = dependencies or {}
    local schedule = deps.refresh_schedule or refresh_schedule
    local proc = deps.process or process
    local select = deps.channel or channel
    local migrations_ready = deps.migrations_ready or migrations_applied

    local ready, ready_err = migrations_ready()
    if ready_err or not ready then error("oauth migrations not applied: " .. tostring(ready_err), 0) end
    local _, err = schedule.bootstrap()
    if err then error(tostring(err)) end
    local events = proc.events()
    while true do
        local selected = select.select({ events:case_receive() })
        if selected.ok == false then return end
        local event = selected.value
        if event.kind == proc.event.CANCEL then return end
        if event.kind == proc.event.OUTDATED then proc.upgrade() end
    end
end

return M
