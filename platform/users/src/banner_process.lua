-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local funcs = require("funcs")
local logger = require("logger")
local process = require("process")
local system = require("system")
local time = require("time")

local log = logger:named("kickside.users.banner")
local POLL = "1s"
local WAIT_LIMIT_SECONDS = 1200

-- main prints the startup banner once per start: as soon as the instance can
-- be used from the address it names, or after the wait limit as a starting
-- notice. Lua print writes through the runtime logger as one record.
local function main(): number
    local lifecycle = process.events()
    local waited = 0
    while true do
        local banner, err = funcs.call("kickside.users:startup_banner")
        if err then
            log:warn("startup banner is unavailable", {error = tostring(err)})
            return 0
        end
        if banner.failed then
            print(banner.text)
            system.exit(1)
            return 1
        end
        if banner.ready or waited >= WAIT_LIMIT_SECONDS then
            print(banner.text)
            return 0
        end
        local timer = time.after(POLL)
        local picked = channel.select({lifecycle:case_receive(), timer:case_receive()})
        if picked.channel == lifecycle then return 0 end
        waited = waited + 1
    end
end

return {main = main}
