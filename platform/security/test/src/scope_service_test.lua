-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The service exits retryably when it cannot start serving or a pass fails, so
-- the supervisor shows and repeats it; it upgrades when outdated and stops when
-- cancelled.
local test = require("test")
local loop = require("scope_loop")
local channel = require("channel")
local registry = require("registry")
local time = require("time")
local consts = require("security_consts")

local function fake(...)
    local queue = channel.new(4)
    for _, kind in ipairs({...}) do queue:send({kind = kind}) end
    local calls = {passes = 0, upgraded = 0}
    local fake_process = {event = {CANCEL = "cancel", OUTDATED = "outdated"}}
    function fake_process.set_options(options) calls.options = options; return true, nil end
    function fake_process.events() return queue end
    calls.failures = channel.new(4)
    fake_process.registry = {LOCAL = 0, register = function(name) calls.name = name; return true, nil end}
    function fake_process.listen(topic) calls.topic = topic; return calls.failures, nil end
    function fake_process.unlisten() return true, nil end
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
        test.it("ends with a retryable error after a failed pass, so the supervisor shows it and starts the next one", function()
            local deps, calls = fake("outdated")
            deps.project = function()
                calls.passes = calls.passes + 1
                return nil, errors.new({kind = errors.INVALID, retryable = false, message = "group composition cycle at app:x"})
            end
            local result, err = loop.run(deps)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.is_true(err:retryable())
            test.contains(tostring(err), "group composition cycle at app:x")
            test.eq(calls.passes, 1)
            test.eq(calls.upgraded, 0)
        end)
        test.it("runs a pass after a write whose own pass failed", function()
            local deps, calls = fake()
            local ended = channel.new(1)
            local boot = deps.project
            deps.project = function()
                if calls.passes == 1 then deps.process.events():send({kind = "cancel"}) end
                return boot()
            end
            coroutine.spawn(function()
                loop.run(deps)
                ended:send(true)
            end)
            for _ = 1, 50 do
                if calls.passes > 0 then break end
                time.sleep("20ms")
            end
            test.eq(calls.name, consts.ROLE_ENTRIES_SERVICE)
            test.eq(calls.topic, consts.PASS_FAILED)
            calls.failures:send(true)
            local result = channel.select({ended:case_receive(), time.after("5s"):case_receive()})
            test.is_true(result.channel == ended, "the service ends after the repeated pass")
            test.eq(calls.passes, 2)
        end)
        test.it("keeps serving when another commit comes first", function()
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
