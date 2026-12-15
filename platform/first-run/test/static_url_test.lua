-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs in the first suite, before any case writes the env file, so reads fall
-- through to the static defaults exactly as on a quickstart instance.
local test = require("test")
local funcs = require("funcs")
local http_client = require("http_client")
local json = require("json")
local system = require("system")

local STATIC_URL = "http://localhost:8085"

local function base()
    local gateway = assert(system.supervisor.state("app:gateway"))
    return "http://127.0.0.1:" .. assert(tostring(gateway.details):match(":(%d+)$"))
end

return {run = test.run_cases(function()
    test.describe("PUBLIC_API_URL from static defaults", function()
        test.it("is read by first-run and by the application alike", function()
            test.eq(assert(funcs.call("app:app_public_url")), STATIC_URL)
            -- The harness already declares a loopback setup listener.
            local result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.status, "success")
            test.eq(result.message, "first administrator setup is open")
            -- Setup continues at the configured origin, where the session lives.
            local response = assert(http_client.get(base() .. "/api/public/user/bootstrap", {timeout = "10s"}))
            test.eq(response.status_code, 200, response.body)
            local body = assert(response.body)
            local bootstrap = assert(json.decode(body))
            test.eq(bootstrap.setup_origin, STATIC_URL)
            test.is_false(bootstrap.local_setup)
            test.eq(assert(funcs.call("app:app_public_url")), STATIC_URL)
        end)
    end)
end)}
