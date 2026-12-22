local test = require("test")
local api_errors = require("api_errors")

local function define_tests()
    test.describe("native Security HTTP output failures", function()
        for _, kind in ipairs({errors.NOT_FOUND, errors.ALREADY_EXISTS, errors.INVALID,
            errors.PERMISSION_DENIED, errors.UNAVAILABLE, errors.INTERNAL, errors.CANCELED,
            errors.CONFLICT, errors.TIMEOUT, errors.RATE_LIMITED, errors.UNKNOWN}) do
            for _, policy in ipairs({{}, {retryable = false}, {retryable = true}}) do
                for _, stage in ipairs({"status", "json"}) do
                    test.it("retains " .. kind .. " HTTP " .. stage .. " failure with retryability " .. tostring(policy.retryable), function()
                        local source = errors.new({kind = kind, message = "output dependency",
                            retryable = policy.retryable, details = {code = "output_dependency", nested = {marker = "retained"}}})
                        local writes = 0
                        local output = {
                            set_status = function(_, status)
                                test.eq(status, 400)
                                if stage == "status" then return source end
                            end,
                            write_json = function(_, payload)
                                writes = writes + 1
                                test.is_false(payload.success)
                                test.eq(payload.kind, errors.INVALID)
                                test.eq(payload.retryable, false)
                                test.eq(payload.details.field, "field")
                                return source
                            end,
                        }
                        local result, err = api_errors.write(output, 400, api_errors.invalid("invalid input", "field"))
                        test.is_nil(result)
                        test.is_true(errors.is(err, kind))
                        test.eq(err:retryable(), policy.retryable)
                        test.eq(err:details().code, "output_dependency")
                        test.eq(err:details().nested.marker, "retained")
                        test.eq(writes, stage == "json" and 1 or 0)
                    end)
                end
            end
        end

        local function answer(err, stored)
            local seen: any = {}
            local _, write_err = api_errors.write_failure({
                set_status = function(_, status) seen.status = status end,
                write_json = function(_, payload) seen.payload = payload end,
            }, err, stored)
            test.is_nil(write_err, tostring(write_err))
            test.is_false(seen.payload.success)
            test.eq(seen.payload.message, seen.payload.error)
            return seen.status :: integer, seen.payload :: any
        end

        test.it("tells a person that a refused role change is not stored, with the reason", function()
            local status, payload = answer(api_errors.invalid("slug is required", "slug"))
            test.eq(status, 400)
            test.eq(payload.error, "The role was not changed: slug is required")
            test.eq(payload.details.field, "slug")
        end)

        test.it("names no internal service when a role change cannot be stored", function()
            for _, kind in ipairs({errors.UNAVAILABLE, errors.TIMEOUT, errors.INTERNAL, errors.CONFLICT}) do
                local status, payload = answer(errors.new({kind = kind, retryable = true,
                    message = "timed out waiting for kickside.security.service:scope_projection.service"}))
                test.eq(status, 400)
                test.contains(payload.error, "The role was not changed")
                test.is_nil(payload.error:find("kickside.", 1, true), payload.error)
                test.eq(payload.kind, kind)
                test.is_true(payload.retryable)
            end
        end)

        test.it("says that the change is stored when only the answer fails", function()
            local status, payload = answer(errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "reader away"}), "The role is saved.")
            test.eq(status, 500)
            test.eq(payload.error, "The role is saved.")
            test.is_false(payload.retryable)
        end)
    end)
end
return {run = test.run_cases(define_tests)}
