local refresh_schedule = require("refresh_schedule")
local oauth_types = require("oauth_types")
local migration_runner = require("migration_runner")
local process = require("process")
local channel = require("channel")

local M = {}

local MIGRATIONS_NAMESPACE = "kickside.oauth.migrations"

local function migrations_applied(): (boolean?, error?)
    local db_id = oauth_types.db_id()
    return migration_runner.setup(db_id):await({ namespace = MIGRATIONS_NAMESPACE })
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
