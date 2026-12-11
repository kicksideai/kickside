-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local console = require("console")

local PUBLIC_URL = "http://localhost:8085"

return {run = test.run_cases(function()
    test.describe("console lines", function()
        test.it("prints only the reconstructed origin", function()
            local lines = console.lines({state = "pending", loopback_setup = true}, "http://LocalHost:8085/some/path")
            test.eq(lines[1], "KickSide is ready: open http://localhost:8085/setup to create the administrator account")
        end)

        test.it("names the setup page on a loopback-bound pending instance", function()
            local lines = console.lines({state = "pending", loopback_setup = true}, PUBLIC_URL)
            test.eq(#lines, 1)
            test.eq(lines[1], "KickSide is ready: open http://localhost:8085/setup to create the administrator account")
        end)

        test.it("guides an exposed pending instance to local browser setup", function()
            for _, case in ipairs({
                {state = {state = "pending", loopback_setup = false}, url = "http://10.0.0.5:8085"},
                {state = {state = "pending", loopback_setup = false}, url = PUBLIC_URL},
                {state = {state = "pending", loopback_setup = true}, url = "https://ks.example.com"},
            }) do
                local lines = console.lines(case.state, case.url)
                test.eq(#lines, 1)
                test.eq(lines[1], "Browser setup requires a direct connection from this machine. Restart with the same data, "
                    .. "a loopback-only bind and a loopback PUBLIC_API_URL. Open /setup on the host, then restore the original settings.")
            end
        end)

        test.it("explains a missing PUBLIC_API_URL on a loopback-bound instance", function()
            local lines = console.lines({state = "pending", loopback_setup = true}, nil)
            test.eq(#lines, 1)
            test.eq(lines[1], console.NO_URL)
        end)

        test.it("prints nothing on a sealed instance", function()
            test.eq(#console.lines({state = "sealed", loopback_setup = true}, PUBLIC_URL), 0)
            test.eq(#console.lines({state = "sealed", loopback_setup = false}, PUBLIC_URL), 0)
        end)
    end)
end)}
