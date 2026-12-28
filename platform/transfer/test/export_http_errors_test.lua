local test = require("test")
local state = require("state")
local fixture = require("fixture")
local subject = require("subject")

return test.run_cases(function()
    test.describe("transfer download errors", function()
        test.before_each(function()
            state.reset()
            state.allow_mkdir()
            fixture.body = nil
            fixture.status = nil
        end)
        for _, stage in ipairs({ "open", "read", "close", "remove" }) do
            test.it("returns the native bundle " .. stage .. " failure and removes staging", function()
                local source = errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                    message = "bundle storage unavailable", details = { marker = stage } })
                if stage == "remove" then state.reject_remove(source)
                else state.reject(stage, source) end
                local result, err = subject.handler()
                test.is_nil(result)
                test.eq(err, source)
                test.eq(state.counters().closed, stage == "open" and 0 or 1)
                test.is_true(state.counters().removed > 0)
            end)
        end
        test.it("streams the bundle and treats native EOF as completion", function()
            local _, err = subject.handler()
            test.is_nil(err)
            test.eq(fixture.status, 200)
            test.eq(fixture.body, "bundle bytes")
            test.eq(state.counters().closed, 1)
            test.is_true(state.counters().removed > 0)
        end)

        for _, row in ipairs({
            { errors.INVALID, 400, "component impl is not exportable" },
            { errors.PERMISSION_DENIED, 403, "Component not found or insufficient access (ADMIN required)" },
            { errors.NOT_FOUND, 404, "component impl not installed" },
            { errors.CONFLICT, 409, "component deletion is in progress" },
        }) do
            test.it("classifies export service " .. row[1] .. " envelope as HTTP " .. tostring(row[2]), function()
                state.reject_envelope("export", { success = false, kind = row[1], error = row[3] })
                local _, err = subject.handler()
                test.is_nil(err)
                test.eq(fixture.status, row[2])
                test.is_false(fixture.body.success)
                test.eq(fixture.body.kind, row[1])
                test.eq(fixture.body.error, row[3])
            end)
        end

        for _, row in ipairs({
            { errors.INTERNAL, 500 },
            { errors.UNAVAILABLE, 503 },
        }) do
            test.it("redacts internal details on export " .. row[1] .. " (" .. tostring(row[2]) .. ")", function()
                state.reject("export", errors.new({
                    kind = row[1],
                    message = "secret db dsn /var/lib/internal.sqlite failed",
                    details = { sql = "SELECT * FROM secrets" },
                }))
                local _, err = subject.handler()
                test.is_nil(err)
                test.eq(fixture.status, row[2])
                test.is_false(fixture.body.success)
                test.eq(fixture.body.error, "failed to export transfer package")
                test.is_nil((string.find(tostring(fixture.body.error), "internal.sqlite", 1, true)))
                test.is_nil(fixture.body.details)
            end)
        end
    end)
end)
