-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local trigger_reconcile = require("trigger_reconcile")

return {run = test.run_cases(function()
    test.describe("Users integration dependencies", function()
        test.it("brings the role entries up to date before exercising synchronous writes", function()
            -- The 00_ suite runs before Users cases, including focused harness runs.
            local ready, ready_err = trigger_reconcile.trigger()
            test.is_nil(ready_err, tostring(ready_err))
            test.not_nil(ready, "role entries are up to date")
        end)
    end)
end)}
