local test = require("test")
local runner = require("runner")
local fixture = require("fixture")
return {run = test.run_cases(function()
    test.describe("native retention pass failures", function()
        for _, stage in ipairs({"sweep", "owner", "send", "receipt"}) do
            for _, kind in ipairs({errors.NOT_FOUND, errors.ALREADY_EXISTS, errors.INVALID,
                errors.PERMISSION_DENIED, errors.UNAVAILABLE, errors.INTERNAL, errors.CANCELED,
                errors.CONFLICT, errors.TIMEOUT, errors.RATE_LIMITED, errors.UNKNOWN}) do
                for _, options in ipairs({{}, {retryable = false}, {retryable = true}}) do
                    test.it(stage .. "/" .. kind .. "/" .. tostring(options.retryable), function()
                        local source = errors.new({kind = kind, message = "retention pass dependency failure",
                            retryable = options.retryable, details = {code = "retention_pass_dependency", nested = {stage = stage}}})
                        fixture.reset(stage, source, false, nil)
                        local result, err = runner.recover({} :: any, "retention-pid")
                        test.is_nil(result)
                        test.eq(type(err), "userdata")
                        test.eq(err:kind(), source:kind())
                        test.eq(err:retryable(), source:retryable())
                        test.eq(err:details().code, "retention_pass_dependency")
                        test.eq(err:details().nested.stage, stage)
                        test.eq(fixture.sweeps, 1)
                        test.eq(fixture.owners, stage == "sweep" and 0 or 1)
                        test.eq(fixture.sends, stage == "send" and 1 or 0)
                    end)
                end
            end
        end
        for _, stage in ipairs({"sweep", "owner"}) do
            for _, input in ipairs({{name = "nil"}, {name = "false", value = false}}) do
                test.it(stage .. " missing response/" .. input.name, function()
                    fixture.reset(stage, nil, true, input.value)
                    local result, err = runner.recover({} :: any, "retention-pid")
                    test.is_nil(result)
                    test.is_true(errors.is(err, errors.INTERNAL))
                    test.eq(err:retryable(), false)
                    test.eq(err:details().code, "retention_pass_response")
                    test.eq(err:details().field, stage == "sweep" and "sweeper.run" or "owner_hooks.run")
                    test.eq(fixture.sweeps, 1)
                    test.eq(fixture.owners, stage == "sweep" and 0 or 1)
                    test.eq(fixture.sends, 0)
                end)
            end
        end
        for _, method in ipairs({"recover", "on_deadline", "on_wake", "on_wakes"}) do
            test.it("retains healthy pass/" .. method, function()
                fixture.reset("", nil, false, nil)
                local change: any = method == "on_wakes" and {{kind = "changed"}, {kind = "other"}} or {kind = "changed"}
                local result, err = (runner :: any)[method]({} :: any, "retention-pid", change)
                test.is_nil(err)
                test.eq(result.stats.events, 0)
                test.eq(result.stats.write_receipts, 0)
                test.eq(result.deadline_ms, 12345)
                test.eq(#result.owner_failures, 0)
                test.eq(#result.owner_blocked, 0)
                test.eq(fixture.sweeps, 1)
                test.eq(fixture.owners, 1)
                test.eq(fixture.sends, 0)
            end)
        end
        test.it("retains successful continuation topic and owner locator", function()
            fixture.reset("send", nil, false, nil)
            local result, err = runner.on_wake({} :: any, "retention-pid", {kind = "changed", owner_locator = {id = "owner"}})
            test.is_nil(err)
            test.eq(result.stats.needs_continue, true)
            test.eq(result.deadline_ms, 12345)
            test.eq(fixture.sends, 1)
            test.eq(fixture.sent_topic, "kickside.core.retention.changed")
            test.eq(fixture.sent_change.kind, "continue")
            test.eq(fixture.sent_change.owner_locator.id, "owner")
        end)
        test.it("continues owner work after releases through one release wake", function()
            fixture.reset("", nil, false, nil)
            fixture.owner_continues = true
            local result, err = runner.on_releases({} :: any, "retention-pid", {
                {kind = "lease_released", job_id = "first", owner_locator = {id = "first"}},
                {kind = "lease_released", job_id = "second", owner_locator = {id = "second"}}})
            test.is_nil(err)
            test.eq(fixture.sweeps, 0)
            test.eq(fixture.owners, 2)
            test.eq(result.stats.needs_continue, true)
            test.eq(fixture.sends, 1)
            test.eq(fixture.sent_topic, "kickside.jobs.lease_released")
            test.eq(fixture.sent_change.kind, "continue")
        end)
        test.it("deduplicates repeated lease_released wakes for the same owner locator", function()
            fixture.reset("", nil, false, nil)
            local burst: table[] = {}
            for i = 1, 1000 do
                burst[i] = {
                    kind = "lease_released",
                    job_id = "job-" .. tostring(i),
                    owner_locator = { kind = "component", id = "shared-project" },
                }
            end
            local result, err = runner.on_releases({} :: any, "retention-pid", burst)
            test.is_nil(err)
            test.is_true(result ~= nil)
            test.eq(fixture.sweeps, 0)
            test.eq(fixture.owners, 1)
        end)
        test.it("preserves distinct user upload job releases below the burst cap", function()
            fixture.reset("", nil, false, nil)
            local result, err = runner.on_releases({} :: any, "retention-pid", {
                { kind = "lease_released", job_id = "upload-1", owner_locator = { kind = "user", id = "u1" } },
                { kind = "lease_released", job_id = "upload-2", owner_locator = { kind = "user", id = "u1" } },
                { kind = "lease_released", job_id = "upload-1", owner_locator = { kind = "user", id = "u1" } },
            })
            test.is_nil(err)
            test.is_true(result ~= nil)
            test.eq(fixture.sweeps, 0)
            test.eq(fixture.owners, 2)
        end)
        test.it("collapses a 1000-owner release burst into one unscoped owner recovery pass", function()
            fixture.reset("", nil, false, nil)
            local burst: table[] = {}
            for i = 1, 1000 do
                burst[i] = {
                    kind = "lease_released",
                    job_id = "job-" .. tostring(i),
                    owner_locator = { kind = "component", id = "owner-" .. tostring(i) },
                }
            end
            local result, err = runner.on_releases({} :: any, "retention-pid", burst)
            test.is_nil(err)
            test.is_true(result ~= nil)
            test.eq(fixture.sweeps, 0)
            test.eq(fixture.owners, 1)
        end)
        for _, case in ipairs({{name = "owner before Core", core = 9000, owner = 3000, expected = 3000},
            {name = "Core before owner", core = 3000, owner = 9000, expected = 3000},
            {name = "owner only", owner = 3000, expected = 3000},
            {name = "neither"}, {name = "already due", core = 9000, owner = 0, expected = 0}}) do
            for _, method in ipairs({"recover", "on_deadline", "on_wake", "on_wakes"}) do
                test.it("selects the effective deadline/" .. method .. "/" .. case.name, function()
                    fixture.reset("", nil, false, nil)
                    fixture.core_deadline, fixture.owner_deadline = case.core, case.owner
                    local changes = method == "on_wakes" and {{kind = "changed", owner_locator = {id = "first"}},
                        {kind = "changed", owner_locator = {id = "second"}}} or {kind = "changed"}
                    local result, err = (runner :: any)[method]({} :: any, "retention-pid", changes)
                    test.is_nil(err); test.eq(result.deadline_ms, case.expected)
                    local passes = method == "on_wakes" and 2 or 1
                    test.eq(fixture.sweeps, passes); test.eq(fixture.owners, passes)
                    test.eq(fixture.sends, 0)
                    test.is_true(result.stats.needs_continue ~= true)
                end)
            end
        end
        test.it("runs owner hooks once per multi-page rotation and preserves the owner deadline", function()
            fixture.reset("", nil, false, nil)
            fixture.owner_deadline = 5000
            fixture.final_core_deadline = 9000
            fixture.sweep_cursor = function(pass: integer): string?
                return pass < 3 and ("cursor-" .. tostring(pass)) or nil
            end
            local traversal = {}
            local first, e1 = runner.on_deadline({} :: any, "retention-pid", traversal)
            test.is_nil(e1)
            test.eq(fixture.owners, 1)
            test.eq(first.deadline_ms, 0)
            local second, e2 = runner.on_deadline({} :: any, "retention-pid", traversal)
            test.is_nil(e2)
            test.eq(fixture.owners, 1, "intermediate rotation page skips owner hooks")
            test.eq(second.deadline_ms, 0)
            local third, e3 = runner.on_deadline({} :: any, "retention-pid", traversal)
            test.is_nil(e3)
            test.eq(fixture.owners, 1, "final page of rotation reuses page-1 owner deadline")
            test.eq(third.deadline_ms, 5000)
        end)

        test.it("continues owner hooks mid-rotation while owners request continuation", function()
            fixture.reset("", nil, false, nil)
            fixture.owner_continues = true
            fixture.final_core_deadline = 9000
            fixture.sweep_cursor = function(pass: integer): string?
                return pass < 4 and ("cursor-" .. tostring(pass)) or nil
            end
            local traversal = {}
            local _, e1 = runner.on_deadline({} :: any, "retention-pid", traversal)
            test.is_nil(e1)
            test.eq(fixture.owners, 1)
            fixture.owner_continues = false
            local _, e2 = runner.on_deadline({} :: any, "retention-pid", traversal)
            test.is_nil(e2)
            test.eq(fixture.owners, 2, "owner runs again to clear pending continuation")
            local _, e3 = runner.on_deadline({} :: any, "retention-pid", traversal)
            test.is_nil(e3)
            test.eq(fixture.owners, 2, "owner rests once continuation is cleared")
        end)

        test.it("skips owner hooks for mid-rotation core wakes and runs them for scoped or owner wakes", function()
            fixture.reset("", nil, false, nil)
            fixture.owner_deadline = 7000
            fixture.final_core_deadline = 9000
            fixture.sweep_cursor = function(_: integer): string? return "cursor-1" end
            local traversal = {}
            local _, e1 = runner.on_deadline({} :: any, "retention-pid", traversal)
            test.is_nil(e1)
            test.eq(fixture.owners, 1)
            local _, e2 = runner.on_wake({} :: any, "retention-pid", {kind = "events_appended"}, traversal)
            test.is_nil(e2)
            test.eq(fixture.owners, 1, "events_appended mid-rotation skips owner hooks")
            local _, e3 = runner.on_wake({} :: any, "retention-pid",
                {kind = "owner_eligibility_changed"}, traversal)
            test.is_nil(e3)
            test.eq(fixture.owners, 2, "owner wake runs immediately even mid-rotation")
            local _, e4 = runner.on_wake({} :: any, "retention-pid",
                {kind = "continue", owner_locator = {id = "owner"}}, traversal)
            test.is_nil(e4)
            test.eq(fixture.owners, 3, "scoped wake runs immediately even mid-rotation")
        end)
    end)
end)}
