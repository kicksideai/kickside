-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local stub = require("stub")
local delete_custody = require("delete_custody")

local function run_with_admission_error(err_spec: { kind: string, message: string, retryable: boolean? }): any
    stub.reset(err_spec)
    local err = delete_custody.validate({ { component_id = "child-1", impl_id = "impl:a", deleting = false } }, "root-1", nil)
    return {
        kind = err and err:kind() or nil,
        message = err and err:message() or nil,
        retryable = err and err:retryable() or nil,
        details = err and err:details() or nil,
        blocked_calls = stub.blocked_calls,
    }
end

local function define_tests()
    test.describe("delete_custody.validate ternary :retryable() handling", function()
        test.it("returns explicit retryable=true conflict refusal directly without wrapping as blocked_by_child", function()
            local res = run_with_admission_error({ kind = errors.CONFLICT, message = "busy", retryable = true })
            test.eq(res.blocked_calls, 0)
            test.eq(res.kind, errors.CONFLICT)
            test.eq(res.message, "busy")
            test.eq(res.retryable, true)
        end)

        test.it("wraps unset retryable=nil conflict refusal as blocked_by_child", function()
            local res = run_with_admission_error({ kind = errors.CONFLICT, message = "in use", retryable = nil })
            test.eq(res.blocked_calls, 1)
            test.eq(res.kind, errors.CONFLICT)
            test.eq(res.details.code, "child_refused")
        end)

        test.it("wraps explicit retryable=false conflict refusal as blocked_by_child", function()
            local res = run_with_admission_error({ kind = errors.CONFLICT, message = "locked", retryable = false })
            test.eq(res.blocked_calls, 1)
            test.eq(res.kind, errors.CONFLICT)
            test.eq(res.details.code, "child_refused")
        end)

        test.it("returns INTERNAL and UNAVAILABLE errors directly even when retryable is nil", function()
            for _, kind in ipairs({ errors.INTERNAL, errors.UNAVAILABLE }) do
                local res = run_with_admission_error({ kind = kind, message = "store down", retryable = nil })
                test.eq(res.blocked_calls, 0)
                test.eq(res.kind, kind)
                test.eq(res.message, "store down")
            end
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options: any): any return run_cases(options) end }
