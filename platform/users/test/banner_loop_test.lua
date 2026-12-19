-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local banner_loop = require("banner_loop")

local function make_driver(migrations_err: any): any
    local calls = {}
    local logged = {}
    local lifecycle = {case_receive = function(): any return "lifecycle" end}
    local deps = {
        migrations_ready = function(): (any, any)
            calls[#calls + 1] = "migrations_ready"
            if migrations_err then return nil, migrations_err end
            return true, nil
        end,
        funcs = {call = function(id: string): (any, any)
            calls[#calls + 1] = id
            return {text = "KickSide is ready", ready = true, failed = false}, nil
        end},
        logger = {named = function(): any return {
            warn = function(_, _message: string): () logged[#logged + 1] = "warn" end,
            error = function(_, _message: string): () logged[#logged + 1] = "error" end,
        } end},
        process = {events = function(): any return lifecycle end},
        channel = {select = function(): any return {channel = lifecycle} end},
        time = {after = function(): any return {case_receive = function(): any return "timer" end} end},
        system = {exit = function(): () end},
    }
    return {deps = deps, calls = calls, logged = logged}
end

return {run = test.run_cases(function()
    test.describe("startup banner process start", function()
        test.it("waits for the users migrations before it reads any state", function()
            local driver = make_driver(nil)
            test.eq(banner_loop.run(driver.deps), 0)
            test.eq(driver.calls[1], "migrations_ready")
            test.eq(driver.calls[2], "kickside.users:startup_banner")
        end)

        test.it("returns from start without reading state when the wait is cancelled", function()
            local driver = make_driver(errors.new({kind = errors.CANCELED, message = "migration wait cancelled"}))
            test.eq(banner_loop.run(driver.deps), 0)
            test.eq(driver.calls[1], "migrations_ready")
            test.eq(#driver.calls, 1)
        end)

        test.it("reports the wait error and reads no state", function()
            local driver = make_driver(errors.new({kind = errors.TIMEOUT, message = "migrations pending"}))
            test.eq(banner_loop.run(driver.deps), 0)
            test.eq(#driver.calls, 1)
            test.eq(driver.logged[1], "error")
        end)
    end)
end)}
