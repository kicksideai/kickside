-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local process = require("process")
local scope_loop = require("scope_loop")

local function make_driver(migrations_err: any): any
    local trace = {}
    local function mark(name: string): () trace[#trace + 1] = name end
    local events_ch = { case_receive = function(): any return "events" end }
    local subscription = {
        channel = function(): any return { case_receive = function(): any return "registry" end } end,
        close = function(): () mark("subscription_close") end,
    }
    local deps = {
        events = { subscribe = function(): (any, nil) mark("subscribe") return subscription, nil end },
        process = {
            event = process.event,
            pid = function(): string return "test-scope-loop" end,
            set_options = function(): (boolean, nil) return true, nil end,
            registry = {
                LOCAL = process.registry.LOCAL,
                register = function(): (boolean, nil) mark("register") return true, nil end,
            },
            events = function(): any return events_ch end,
            listen = function(): any return { case_receive = function(): any return "messages" end } end,
            unlisten = function(): () mark("unlisten") end,
        },
        channel = { select = function(): any
            mark("serve")
            return { channel = events_ch, value = { kind = process.event.CANCEL } }
        end },
        projection = { reconcile = function(): (nil, nil, nil) mark("reconcile") return nil, nil, nil end },
        migrations_ready = function(): (any, any)
            mark("migrations_ready")
            if migrations_err then return nil, migrations_err end
            return true, nil
        end,
    }
    return { deps = deps, trace = trace }
end

local function index_of(trace: {string}, name: string): number?
    for i, value in ipairs(trace) do
        if value == name then return i end
    end
    return nil
end

local function define_tests()
    test.describe("scope projection service start", function()
        test.it("registers its name, waits for migrations, then reconciles", function()
            local driver = make_driver(nil)
            scope_loop.run(driver.deps)
            local registered = index_of(driver.trace, "register")
            local ready = index_of(driver.trace, "migrations_ready")
            local reconciled = index_of(driver.trace, "reconcile")
            test.not_nil(ready, "start waits for migrations")
            test.is_true(registered < ready, "the name is registered before the wait")
            test.is_true(ready < reconciled, "the boot reconcile follows the wait")
        end)

        test.it("returns the cancelled wait as a start failure without reconciling", function()
            local driver = make_driver(errors.new({ kind = errors.CANCELED, message = "migration wait cancelled" }))
            local result, err = scope_loop.run(driver.deps)
            test.is_nil(result)
            test.not_nil(err)
            test.is_nil(index_of(driver.trace, "reconcile"))
        end)

        test.it("answers the wait error as a retryable start failure without reconciling", function()
            local failure = errors.new({ kind = errors.TIMEOUT, message = "migrations pending" })
            local driver = make_driver(failure)
            local result, err = scope_loop.run(driver.deps)
            test.is_nil(result)
            test.eq(err:kind(), errors.UNAVAILABLE)
            test.is_true(err:retryable())
            test.is_nil(index_of(driver.trace, "reconcile"))
            test.is_nil(index_of(driver.trace, "serve"))
            test.not_nil(index_of(driver.trace, "subscription_close"))
            test.not_nil(index_of(driver.trace, "unlisten"))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options)
    return run_cases(options)
end

return { run = run }
