local test = require("test")
local state = require("state")
local fixture = require("fixture")
local subject = require("subject")

return test.run_cases(function()
    test.describe("transfer upload staging errors", function()
        test.before_each(function()
            state.reset()
            fixture.body = nil
            fixture.status = nil
            fixture.memory_bytes = nil
            fixture.settings_memory_bytes = nil
            fixture.settings_error = nil
            fixture.use_orchestrator = false
        end)
        test.it("passes the default or configured memory buffer to multipart parsing", function()
            subject.handler()
            test.eq(fixture.settings_contract, "kickside.settings:settings")
            test.eq(fixture.settings_namespace, "kickside.transfer")
            test.eq(fixture.memory_bytes, 2147483648)
            fixture.settings_memory_bytes = 33554432
            subject.handler()
            test.eq(fixture.memory_bytes, 33554432)
        end)
        test.it("reports settings read errors before parsing multipart data without leaking internal details", function()
            fixture.settings_error = "Settings cache unavailable"
            subject.handler()
            test.eq(fixture.status, 500)
            test.eq(fixture.body.error, "Failed to read transfer settings")
            test.is_nil(fixture.body.details)
            test.is_nil(fixture.memory_bytes)
        end)
        test.it("stops before writing when parent creation fails", function()
            subject.handler()
            test.eq(state.counters().written, 0)
            test.eq(fixture.status, 500)
        end)
        test.it("returns a native cleanup error after import", function()
            state.allow_mkdir()
            local source = errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                message = "upload cleanup unavailable", details = { marker = "remove" } })
            state.reject_remove(source)
            local result, err = subject.handler()
            test.is_nil(result)
            test.eq(err, source)
            test.is_nil(fixture.body)
        end)
        test.it("returns a native cleanup error after a write failure", function()
            state.allow_mkdir()
            state.reject("write", errors.new({ kind = errors.UNAVAILABLE, message = "write unavailable" }))
            local source = errors.new({ kind = errors.PERMISSION_DENIED, retryable = false,
                message = "upload cleanup refused", details = { marker = "remove" } })
            state.reject_remove(source)
            local result, err = subject.handler()
            test.is_nil(result)
            test.eq(err, source)
            test.is_nil(fixture.body)
        end)
        test.it("retains a write failure when no upload file exists", function()
            state.allow_mkdir()
            state.absent_staging()
            state.reject("write", errors.new({ kind = errors.UNAVAILABLE, message = "upload write unavailable" }))
            subject.handler()
            test.eq(fixture.status, 500)
            test.contains(fixture.body.error, "upload write unavailable")
            test.eq(state.counters().removed, 0)
        end)
        test.it("imports and removes the staged upload before reporting success", function()
            state.allow_mkdir()
            subject.handler()
            test.eq(fixture.status, 200)
            test.is_true(fixture.body.success)
            test.eq(state.counters().written, 1)
            test.eq(state.counters().removed, 1)
        end)

        for _, row in ipairs({
            { errors.INVALID, 400, "bad magic" },
            { errors.PERMISSION_DENIED, 403, "insufficient access to parent" },
            { errors.NOT_FOUND, 404, "impl not installed" },
            { errors.CONFLICT, 409, "component conflict" },
        }) do
            test.it("classifies import " .. row[1] .. " error as HTTP " .. tostring(row[2]), function()
                state.allow_mkdir()
                state.reject("import", errors.new({ kind = row[1], message = row[3] }))
                subject.handler()
                test.eq(fixture.status, row[2])
                test.is_false(fixture.body.success)
                test.eq(fixture.body.kind, row[1])
                test.eq(fixture.body.error, row[3])
            end)
        end

        test.it("returns HTTP 400 and creates zero components for a truncated KXB1 bundle", function()
            state.allow_mkdir()
            fixture.use_orchestrator = true
            state.data_offset(32)
            state.part_lens({ 128 })
            state.bundle_size(64)
            subject.handler()
            test.eq(fixture.status, 400)
            test.is_false(fixture.body.success)
            test.eq(fixture.body.kind, errors.INVALID)
            test.eq(state.counters().created, 0)
            test.eq(state.counters().deleted, 0)
        end)

        test.it("redacts internal details on import 500 errors", function()
            state.allow_mkdir()
            state.reject("import", errors.new({
                kind = errors.INTERNAL,
                message = "secret db error at /internal/path",
                details = { query = "INSERT INTO private" },
            }))
            subject.handler()
            test.eq(fixture.status, 500)
            test.is_false(fixture.body.success)
            test.eq(fixture.body.error, "failed to import transfer package")
            test.is_nil(fixture.body.details)
        end)
    end)
end)
