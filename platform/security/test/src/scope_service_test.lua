-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The scope service sweeps once at start, exits retryably when the sweep
-- fails, upgrades when outdated and stops when cancelled.
local test = require("test")
local loop = require("scope_loop")

local EVENT = {CANCEL = "cancel", OUTDATED = "outdated"}

local function fake(events)
    local calls = {upgraded = 0}
    local process = {event = EVENT}
    function process.set_options(options) calls.options = options; return true, nil end
    function process.events()
        return {receive = function() return table.remove(events, 1) end}
    end
    function process.upgrade() calls.upgraded = calls.upgraded + 1; return "upgraded" end
    return process, calls
end

return {run = test.run_cases(function()
    test.describe("scope service", function()
        test.it("sweeps once and stops when cancelled", function()
            local process, calls = fake({{kind = EVENT.CANCEL}})
            local swept = 0
            local result, err = loop.run({process = process, sweep = function() swept = swept + 1; return 0, nil end})
            test.is_nil(result)
            test.is_nil(err)
            test.eq(swept, 1)
            test.is_true(calls.options.upgradable)
        end)
        test.it("upgrades into new code when outdated", function()
            local process, calls = fake({{kind = EVENT.OUTDATED}})
            local result = loop.run({process = process, sweep = function() return 3, nil end})
            test.eq(result, "upgraded")
            test.eq(calls.upgraded, 1)
        end)
        test.it("exits retryably when the sweep fails, so the supervisor starts it again", function()
            local process = fake({})
            local result, err = loop.run({process = process, sweep = function()
                return nil, errors.new({kind = errors.CONFLICT, retryable = true, message = "registry moved"})
            end})
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true(err:retryable())
        end)
    end)
end)}
