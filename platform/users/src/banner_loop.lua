-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local funcs = require("funcs")
local logger = require("logger")
local process = require("process")
local system = require("system")
local time = require("time")
local await = require("await")

local POLL = "1s"
local WAIT_LIMIT_SECONDS = 1200
local MIGRATIONS_NAMESPACE = "kickside.users.migrations"

local function migrations_applied(): (boolean?, error?)
    return await.wait({namespace = MIGRATIONS_NAMESPACE})
end

-- main prints the startup banner once per start: as soon as the instance can
-- be used from the address it names, or after the wait limit as a starting
-- notice. Lua print writes through the runtime logger as one record.
local function run(dependencies: any): number
    local calls = dependencies.funcs or funcs
    local log = (dependencies.logger or logger):named("kickside.users.banner")
    local select = dependencies.channel or channel
    local proc = dependencies.process or process
    local clock = dependencies.time or time
    local halt = dependencies.system or system
    local migrations_ready = dependencies.migrations_ready or migrations_applied
    local lifecycle = proc.events()

    local ready, ready_err = migrations_ready()
    if ready_err or not ready then
        log:error("startup banner is unavailable: migrations not applied", {error = tostring(ready_err)})
        return 0
    end

    local waited = 0
    while true do
        local banner, err = calls.call("kickside.users:startup_banner")
        if err then
            log:warn("startup banner is unavailable", {error = tostring(err)})
            return 0
        end
        if banner.failed then
            print(banner.text)
            halt.exit(1)
            return 1
        end
        if banner.ready or waited >= WAIT_LIMIT_SECONDS then
            print(banner.text)
            return 0
        end
        local timer = clock.after(POLL)
        local picked = select.select({lifecycle:case_receive(), timer:case_receive()})
        if picked.channel == lifecycle then return 0 end
        waited = waited + 1
    end
end

local function main(): number
    return run({})
end

return {main = main, run = run}
