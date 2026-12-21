-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local channel = require("channel")
local process = require("process")
local time = require("time")

local OBSERVER = "app:first_boot_migrations_observer"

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
    local settle = time.after("200ms")
    while true do
        local selected = channel.select({ notices:case_receive(), settle:case_receive() })
        if selected.channel ~= notices then break end
        trace[#trace + 1] = tostring(selected.value)
    end
    process.unlisten(notices)
    process.registry.unregister(OBSERVER, process.registry.CONSISTENT)
    return trace, result
end

local function define_tests()
    test.describe("first boot migrations wait", function()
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
    end)
end

return { run = test.run_cases(define_tests) }
