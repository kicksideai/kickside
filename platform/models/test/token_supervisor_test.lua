-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local time = require("time")
local test = require("test")
local token_supervisor_loop = require("token_supervisor_loop")

local function make_driver(): any
    local trace: { string } = {}
    local events = { case_receive = function(): any return {} end }
    local messages = { case_receive = function(): any return {} end }
    local deps = {
        process = {
            event = { CANCEL = "cancel" },
            registry = {
                LOCAL = "local",
                register = function(_name: string, _pid: any, _scope: any): (boolean, nil)
                    trace[#trace + 1] = "register"
                    return true, nil
                end,
            },
            events = function(): any return events end,
            listen = function(_topic: string, _options: any): any return messages end,
            unlisten = function(_channel: any): () end,
        },
        channel = { select = function(_cases: any): any
            return { channel = events, value = { kind = "cancel" } }
        end },
        engine = { refresh_once = function(): (any, nil)
            trace[#trace + 1] = "refresh_once"
            return { deadlines = {} }, nil
        end },
        migrations_ready = function(): (boolean, nil)
            trace[#trace + 1] = "migrations_ready"
            return true, nil
        end,
    }
    return { deps = deps, trace = trace }
end

local function define_tests()
    test.describe("Vertex token supervisor start", function()
        test.it("registers its name, waits for its migrations, then reads the first profile snapshot", function()
            local driver = make_driver()
            local result, err = token_supervisor_loop.run(driver.deps)
            test.is_nil(err, tostring(err))
            test.not_nil(result)
            test.eq(driver.trace[1], "register")
            test.eq(driver.trace[2], "migrations_ready")
            test.eq(driver.trace[3], "refresh_once")
        end)
        test.it("refreshes a token whose refresh time has passed", function()
            local driver = make_driver()
            local events, messages, limit = channel.new(1), channel.new(1), time.after("5s")
            driver.deps.process.events = function(): any return events end
            driver.deps.process.listen = function(): any return messages end
            driver.deps.channel.select = function(cases: any): any
                cases[#cases + 1] = limit:case_receive()
                local selected = channel.select(cases)
                if selected.channel == limit then return { channel = events, value = { kind = "cancel" } } end
                return selected
            end
            local overdue = time.now():unix() - 60
            local refreshed: { string } = {}
            driver.deps.engine.refresh_once = function(): (any, nil)
                return { deadlines = { ["profile-1"] = overdue } }, nil
            end
            driver.deps.engine.refresh_due = function(profile_ids: { string }): (any, boolean)
                for _, id in ipairs(profile_ids) do refreshed[#refreshed + 1] = id end
                events:send({ kind = "cancel" })
                return { ["profile-1"] = time.now():unix() + 3600 }, true
            end
            local _, err = token_supervisor_loop.run(driver.deps)
            test.is_nil(err, tostring(err))
            test.eq(#refreshed, 1)
            test.eq(refreshed[1], "profile-1")
        end)
        test.it("answers the migration error without reading profiles when its migrations are not applied", function()
            local driver = make_driver()
            driver.deps.migrations_ready = function(): (nil, any)
                return nil, errors.new({ kind = errors.TIMEOUT, message = "migrations pending" })
            end
            local result, err = token_supervisor_loop.run(driver.deps)
            test.is_nil(result)
            test.not_nil(err)
            test.is_true(errors.is(err, errors.TIMEOUT))
            test.eq(#driver.trace, 1)
            test.eq(driver.trace[1], "register")
        end)
        test.it("answers a cancelled wait without reading profiles", function()
            local driver = make_driver()
            driver.deps.migrations_ready = function(): (nil, any)
                return nil, errors.new({ kind = errors.CANCELED, message = "migration wait cancelled" })
            end
            local result, err = token_supervisor_loop.run(driver.deps)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.CANCELED))
            test.eq(#driver.trace, 1)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
