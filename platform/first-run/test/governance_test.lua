-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local governance = require("governance")

return {run = test.run_cases(function()
    test.describe("workspace setup completion", function()
        test.it("waits until Keeper releases the apply that published First Run", function()
            local reads, waits = 0, 0
            local err = governance.await_idle(function()
                reads = reads + 1
                return {governance = {operation_in_progress = reads < 3}}
            end, function()
                waits = waits + 1
                return true
            end)
            test.is_nil(err)
            test.eq(reads, 3)
            test.eq(waits, 2)
        end)

        test.it("reports unavailable if Keeper stays busy or its status cannot be read", function()
            local function expired() return false end
            local busy = governance.await_idle(function()
                return {governance = {operation_in_progress = true}}
            end, expired)
            test.is_true(errors.is(busy, errors.UNAVAILABLE))
            local unknown = governance.await_idle(function() return nil, "unavailable" end, expired)
            test.is_true(errors.is(unknown, errors.UNAVAILABLE))
        end)
    end)
end)}
