-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local refresh_bootstrap_loop = require("refresh_bootstrap_loop")

local function make_driver(): any
    local trace: { string } = {}
    local cancel = { kind = "cancel" }
    local deps = {
        refresh_schedule = { bootstrap = function(): (any, nil)
            trace[#trace + 1] = "bootstrap"
            return {}, nil
        end },
        migrations_ready = function(): (boolean, nil)
            trace[#trace + 1] = "migrations_ready"
            return true, nil
        end,
        process = {
            event = { CANCEL = "cancel", OUTDATED = "outdated" },
            events = function(): any return { case_receive = function(): any return {} end } end,
            upgrade = function(): () end,
        },
        channel = { select = function(_cases: any): any return { ok = true, value = cancel } end },
    }
    return { deps = deps, trace = trace }
end

local function define_tests()
    test.describe("OAuth refresh bootstrap service", function()
        test.it("waits for its migrations before bootstrapping refresh deadlines", function()
            local driver = make_driver()
            refresh_bootstrap_loop.run(driver.deps)
            test.eq(driver.trace[1], "migrations_ready")
            test.eq(driver.trace[2], "bootstrap")
        end)
        test.it("fails the start without reading deadlines when its migrations are not applied", function()
            local driver = make_driver()
            driver.deps.migrations_ready = function(): (nil, any)
                return nil, errors.new({ kind = errors.TIMEOUT, message = "migrations pending" })
            end
            local ok = pcall(refresh_bootstrap_loop.run, driver.deps)
            test.is_false(ok)
            test.eq(#driver.trace, 0)
        end)
        test.it("fails the start without reading deadlines when the wait is cancelled", function()
            local driver = make_driver()
            driver.deps.migrations_ready = function(): (nil, any)
                return nil, errors.new({ kind = errors.CANCELED, message = "migration wait cancelled" })
            end
            local ok = pcall(refresh_bootstrap_loop.run, driver.deps)
            test.is_false(ok)
            test.eq(#driver.trace, 0)
        end)
    end)
end

return test.run_cases(define_tests)
