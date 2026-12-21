-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The service stays up when a pass fails, exits retryably when it cannot
-- start serving, upgrades when outdated and stops when cancelled.
local test = require("test")
local loop = require("scope_loop")
local channel = require("channel")
local registry = require("registry")

local function fake(...)
    local queue = channel.new(4)
    for _, kind in ipairs({...}) do queue:send({kind = kind}) end
    local calls = {passes = 0, upgraded = 0}
    local fake_process = {event = {CANCEL = "cancel", OUTDATED = "outdated"},
        registry = {LOCAL = "local", register = function() return true, nil end}}
    function fake_process.set_options(options) calls.options = options; return true, nil end
    function fake_process.events() return queue end
    function fake_process.listen() return channel.new(1) end
    function fake_process.unlisten() end
    function fake_process.upgrade() calls.upgraded = calls.upgraded + 1; return "upgraded" end
    return {process = fake_process, migrations_ready = function() return true, nil end, project = function()
        calls.passes = calls.passes + 1
        return registry.current_version(), nil, 0
    end}, calls
end

return {run = test.run_cases(function()
    test.describe("scope service", function()
        test.it("runs a pass at start and stops when cancelled", function()
            local deps, calls = fake("cancel")
            local result, err = loop.run(deps)
            test.is_nil(result)
            test.is_nil(err)
            test.eq(calls.passes, 1)
            test.is_true(calls.options.upgradable)
        end)
        test.it("upgrades into new code when outdated", function()
            local deps, calls = fake("outdated")
            test.eq((loop.run(deps)), "upgraded")
            test.eq(calls.upgraded, 1)
        end)
        test.it("keeps serving after a failed pass", function()
            local deps, calls = fake("outdated")
            deps.project = function()
                calls.passes = calls.passes + 1
                return nil, errors.new({kind = errors.CONFLICT, retryable = true, message = "registry moved"})
            end
            test.eq((loop.run(deps)), "upgraded")
            test.eq(calls.passes, 1)
        end)
        test.it("exits retryably while the migrations are not applied, so the supervisor starts it again", function()
            local deps, calls = fake()
            deps.migrations_ready = function()
                return nil, errors.new({kind = errors.TIMEOUT, retryable = true, message = "migrations pending"})
            end
            local result, err = loop.run(deps)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true(err:retryable())
            test.eq(calls.passes, 0)
        end)
    end)
end)}
