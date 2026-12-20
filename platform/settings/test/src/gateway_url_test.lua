-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local channel = require("channel")
local events = require("events")
local http_client = require("http_client")
local system = require("system")
local test = require("test")
local time = require("time")
local gateway_url = require("gateway_url")

local GATEWAY = "app:gateway"

local function transition(action: string, status: string)
    local updates = assert(events.subscribe("supervisor", "service.update"))
    local inbox = updates:channel()
    local deadline = time.after("10s")
    local ok, err = pcall(function()
        assert(events.send("supervisor", "service." .. action, GATEWAY))
        while true do
            local state = assert(system.supervisor.state(GATEWAY))
            if state.status == status and state.desired == status then return end
            local result = channel.select({inbox:case_receive(), deadline:case_receive()})
            assert(result.ok and result.channel == inbox, "gateway does not reach " .. status)
        end
    end)
    updates:close()
    if not ok then error(err, 0) end
end

local function define_tests()
    test.describe("Settings harness gateway address", function()
        test.it("is available for a gateway that was just started", function()
            transition("stop", "stopped")
            assert(events.send("supervisor", "service.start", GATEWAY))
            local base = gateway_url.url()
            local response = assert(http_client.get(base .. "/api/settings"))
            test.not_nil(response.status_code)
        end)
    end)
end

return {run = test.run_cases(define_tests)}
