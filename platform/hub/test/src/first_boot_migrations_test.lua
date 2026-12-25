-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local channel = require("channel")
local process = require("process")
local time = require("time")

local OBSERVER = "app:first_boot_migrations_observer"

-- Notices and the exit arrive on separate channels, in either order: takes the notices sent before the exit.
local function take_remaining(notices: any, trace: { string }): ()
    local settle = time.after("200ms")
    while true do
        local selected = channel.select({ notices:case_receive(), settle:case_receive() })
        if selected.channel ~= notices then break end
        trace[#trace + 1] = tostring(selected.value)
    end
end

local function run_process(entry: string): ({ string }, any)
    local lifecycle = process.events()
    assert(process.registry.register(OBSERVER, nil, process.registry.CONSISTENT))
    local notices = assert(process.listen("trace"))
    local pid = assert(process.spawn_monitored(entry, "app:processes"))
    local deadline = time.after("10s")
    local trace: { string } = {}
    local result: any = nil
    while true do
        local selected = channel.select({ lifecycle:case_receive(), notices:case_receive(), deadline:case_receive() })
        test.neq(selected.channel, deadline, "the process exits before the deadline")
        if selected.channel == notices then
            trace[#trace + 1] = tostring(selected.value)
        elseif selected.value.kind == process.event.EXIT and selected.value.from == pid then
            result = selected.value.result
            break
        end
    end
    take_remaining(notices, trace)
    process.unlisten(notices)
    process.registry.unregister(OBSERVER, process.registry.CONSISTENT)
    return trace, result
end

local function define_tests()
    test.describe("first boot migrations wait", function()
        local active_pid: string? = nil
        local active_notices: any = nil
        local observer_registered = false

        test.after_each(function()
            if active_pid then
                process.terminate(active_pid)
                active_pid = nil
            end
            if active_notices then
                process.unlisten(active_notices)
                active_notices = nil
            end
            if observer_registered then
                process.registry.unregister(OBSERVER, process.registry.CONSISTENT)
                observer_registered = false
            end
        end)

        local function cancel_when(entry: string, trigger: string, exit_limit: string): ({ string }, any)
            local lifecycle = process.events()
            assert(process.registry.register(OBSERVER, nil, process.registry.CONSISTENT))
            observer_registered = true
            local notices = assert(process.listen("trace"))
            active_notices = notices
            local pid = assert(process.spawn_monitored(entry, "app:processes"))
            active_pid = pid
            local trace: { string } = {}
            local result: any = nil
            local ready_deadline = time.after("5s")
            local triggered = false
            while not triggered do
                local selected = channel.select({ lifecycle:case_receive(), notices:case_receive(), ready_deadline:case_receive() })
                test.neq(selected.channel, ready_deadline, "the process reaches " .. trigger .. " before the deadline")
                if selected.channel == notices then
                    local step = tostring(selected.value)
                    trace[#trace + 1] = step
                    if step == trigger then triggered = true end
                elseif selected.value.kind == process.event.EXIT and selected.value.from == pid then
                    active_pid = nil
                    result = selected.value.result
                    take_remaining(notices, trace)
                    return trace, result
                end
            end
            assert(process.cancel(pid, "service stopping"))
            local deadline = time.after(exit_limit)
            while true do
                local selected = channel.select({ lifecycle:case_receive(), notices:case_receive(), deadline:case_receive() })
                test.neq(selected.channel, deadline, "the process exits promptly after cancel")
                if selected.channel == notices then
                    trace[#trace + 1] = tostring(selected.value)
                elseif selected.value.kind == process.event.EXIT and selected.value.from == pid then
                    active_pid = nil
                    result = selected.value.result
                    break
                end
            end
            take_remaining(notices, trace)
            return trace, result
        end

        test.it("waits for its migrations before the workspace setup and the installer run", function()
            local trace, result = run_process("app:first_boot_migrations_ok_process")
            test.is_nil(result.error)
            test.eq(table.concat(trace, ","), "migrations,ensure,installer")
        end)
        test.it("exits with the migration error and reads nothing when its migrations are not applied", function()
            local trace, result = run_process("app:first_boot_migrations_failing_process")
            test.not_nil(result.error)
            test.eq(table.concat(trace, ","), "migrations")
        end)
        test.it("installs the chosen modules when the ended setup cannot be removed, and exits with that error", function()
            local trace, result = run_process("app:first_boot_unremovable_process")
            test.not_nil(result.error)
            test.eq(table.concat(trace, ","), "migrations,remove,installer")
        end)
        test.it("exits with the cancellation and reads nothing when the wait is cancelled", function()
            local trace, result = run_process("app:first_boot_migrations_canceled_process")
            test.not_nil(result.error)
            test.eq(table.concat(trace, ","), "migrations")
        end)
        test.it("delivers cancel to the migration wait instead of stealing it in a competing events reader", function()
            local trace, result = cancel_when("app:first_boot_migrations_waiting_process", "waiting", "2s")
            test.not_nil(result)
            test.not_nil(result.error)
            test.eq(table.concat(trace, ","), "waiting,canceled")
        end)
        test.it("cancels an in-flight workspace setup step and exits cleanly when stopped", function()
            local trace, result = cancel_when("app:first_boot_slow_workspace_process", "step:plan", "3s")
            test.not_nil(result)
            test.is_nil(result.error)
            test.eq(result.value, 0)
            test.eq(table.concat(trace, ","), "step:plan")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
