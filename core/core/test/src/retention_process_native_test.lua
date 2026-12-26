local test = require("test")
local source = require("source")
local fixture = require("fixture")
local process = require("process")
local channel = require("channel")
local time = require("time")
local cases = {
    {stage = "claim", registers = 0, subscribes = 0, acquisitions = 0, recoveries = 0, unregisters = 0, unlistens = 1, closes = 0, releases = 0},
    {stage = "register", registers = 1, subscribes = 0, acquisitions = 0, recoveries = 0, unregisters = 2, unlistens = 2, closes = 0, releases = 0},
    {stage = "subscribe", registers = 1, subscribes = 1, acquisitions = 0, recoveries = 0, unregisters = 2, unlistens = 2, closes = 0, releases = 0},
    {stage = "migrations", registers = 1, subscribes = 1, acquisitions = 0, recoveries = 0, unregisters = 2, unlistens = 2, closes = 1, releases = 0},
    {stage = "acquire", registers = 1, subscribes = 1, acquisitions = 1, recoveries = 0, unregisters = 2, unlistens = 2, closes = 1, releases = 0},
    {stage = "recover", registers = 1, subscribes = 1, acquisitions = 1, recoveries = 1, unregisters = 2, unlistens = 2, closes = 1, releases = 1},
}
return {run = test.run_cases(function()
    test.describe("native retention process dependencies", function()
        test.it("stops after an in-flight pass even when another commit wake is ready", function()
            local events = process.events()
            local pid = assert(process.spawn_monitored("app:retention_shutdown_process", "app:processes"))
            local timeout = time.after("5s")
            while true do
                local selected = channel.select({events:case_receive(), timeout:case_receive()})
                if selected.channel == timeout then
                    process.terminate(pid)
                    error("busy retention process did not exit")
                end
                local event = selected.value
                if event.kind == process.event.EXIT and tostring(event.from) == tostring(pid) then
                    test.is_nil(event.result.error, tostring(event.result.error))
                    break
                end
            end
        end)
        test.it("releases resources and reports a closed lifecycle channel", function()
            fixture.reset("lifecycle_closed", nil)
            local result, err = source.main()
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE))
            test.eq(fixture.releases, 1)
            test.eq(fixture.wakes, 0)
        end)
        test.it("runs an elapsed deadline before a ready scoped wake", function()
            fixture.reset("scoped_wake", nil)
            fixture.responses.recover = {value = {deadline_ms = 1}}
            local result, err = source.main()
            test.is_nil(result)
            test.is_nil(err)
            test.eq(fixture.deadlines, 1)
            test.eq(fixture.wakes, 1)
            test.eq(fixture.deadlines_at_wake, 1)
        end)
        test.it("keeps a future deadline when a scoped wake has no deadline of its own", function()
            fixture.reset("scoped_wake", nil)
            fixture.responses.recover = {value = {deadline_ms = 4102444800000}}
            local result, err = source.main()
            test.is_nil(result)
            test.is_nil(err)
            test.eq(fixture.wakes, 1)
            test.eq(fixture.deadlines, 0)
            test.is_true(fixture.timer_retained)
        end)
        test.it("drains and coalesces a 1200-message same-owner lease_released burst with zero leftover messages", function()
            fixture.reset("burst_releases_same_owner", nil)
            fixture.release_burst_remaining = 1200
            local result, err = source.main()
            test.is_nil(result)
            test.is_nil(err)
            test.eq(fixture.release_burst_remaining, 0)
            test.eq(fixture.release_batches, 1)
            test.eq(fixture.release_batch_sizes[1], 1)
        end)
        test.it("drains and collapses a 1200-message multi-owner lease_released burst with zero leftover messages", function()
            fixture.reset("burst_releases_many_owners", nil)
            fixture.release_burst_remaining = 1200
            local result, err = source.main()
            test.is_nil(result)
            test.is_nil(err)
            test.eq(fixture.release_burst_remaining, 0)
            test.eq(fixture.release_batches, 1)
            test.eq(fixture.release_batch_sizes[1], 1)
        end)
        for _, case in ipairs(cases) do
            for _, kind in ipairs({errors.NOT_FOUND, errors.ALREADY_EXISTS, errors.INVALID,
                errors.PERMISSION_DENIED, errors.UNAVAILABLE, errors.INTERNAL, errors.CANCELED,
                errors.CONFLICT, errors.TIMEOUT, errors.RATE_LIMITED, errors.UNKNOWN}) do
                for _, options in ipairs({{}, {retryable = false}, {retryable = true}}) do
                    test.it(case.stage .. "/" .. kind .. "/" .. tostring(options.retryable), function()
                        local native = errors.new({kind = kind, message = "retention process refusal", retryable = options.retryable,
                            details = {code = "retention_process_dependency", nested = {stage = case.stage}}})
                        fixture.reset(case.stage, native)
                        local result, err = source.main()
                        test.is_nil(result)
                        test.eq(type(err), "userdata")
                        test.eq(err:kind(), native:kind())
                        test.eq(err:retryable(), native:retryable())
                        test.eq(err:details().code, "retention_process_dependency")
                        test.eq(err:details().nested.stage, case.stage)
                        test.eq(fixture.claims, 1)
                        for _, field in ipairs({"registers", "subscribes", "acquisitions", "recoveries", "unregisters", "unlistens", "closes", "releases"}) do
                            test.eq(fixture[field], case[field], field)
                        end
                        test.eq(fixture.selects, 0)
                    end)
                end
            end
        end
        test.it("waits for the Core migrations after claiming its name and before opening the database", function()
            fixture.reset("", nil)
            local result, err = source.main()
            test.is_nil(result)
            test.is_nil(err)
            test.eq(fixture.order, "claim,migrations,acquire,recover,")
        end)
        test.it("answers the migration error without a database read", function()
            fixture.reset("migrations", errors.new({kind = errors.TIMEOUT, message = "migrations pending"}))
            local result, err = source.main()
            test.is_nil(result)
            test.is_true(errors.is(err, errors.TIMEOUT))
            test.eq(fixture.order, "claim,migrations,")
            test.eq(fixture.acquisitions, 0)
        end)
        test.it("answers a cancelled migration wait without a database read", function()
            fixture.reset("migrations", errors.new({kind = errors.CANCELED, message = "migration wait cancelled"}))
            local result, err = source.main()
            test.is_nil(result)
            test.is_true(errors.is(err, errors.CANCELED))
            test.eq(fixture.order, "claim,migrations,")
        end)
        for _, stage in ipairs({"cancel", ""}) do
            test.it("retains cancellation and cleanup/" .. stage, function()
                fixture.reset(stage, nil)
                local result, err = source.main()
                test.is_nil(result)
                test.is_nil(err)
                test.eq(fixture.claims, 1)
                test.eq(fixture.selects, stage == "cancel" and 0 or 1)
                test.eq(fixture.recoveries, stage == "cancel" and 0 or 1)
                test.eq(fixture.releases, stage == "cancel" and 0 or 1)
                test.eq(fixture.closes, stage == "cancel" and 0 or 1)
                test.eq(fixture.unlistens, stage == "cancel" and 1 or 2)
                test.eq(fixture.unregisters, stage == "cancel" and 0 or 2)
            end)
        end
    end)
end)}
