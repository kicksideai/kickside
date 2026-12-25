-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local api_errors = require("api_errors")
local delegation = require("delegation")
local subject = require("subject")

local function invoke_list_with(result_val: any, err_val: any): { status: number?, body: any }
    local captured: { status: number?, body: any } = {}
    local res = {
        set_content_type = function() return nil end,
        set_status = function(_, status) captured.status = status; return nil end,
        write_json = function(_, body) captured.body = body; return nil end,
    }
    local req = {
        body = function() return "{}", nil end,
        query = function() return nil end,
    }
    local orig_ctx = api_errors.context
    local orig_list = subject.list
    local orig_del_list = delegation.list
    api_errors.context = function() return res, req, nil end
    subject.list = function() return result_val, err_val end
    delegation.list = function() return result_val, err_val end
    local ok, run_err = pcall(subject.handler_list)
    api_errors.context = orig_ctx
    subject.list = orig_list
    delegation.list = orig_del_list
    test.is_true(ok, tostring(run_err))
    return captured
end

local function define_tests()
    test.describe("delegation HTTP error classification", function()
        test.it("maps nil-retryable INTERNAL and UNAVAILABLE errors to HTTP 500 instead of 400", function()
            for _, kind in ipairs({ errors.INTERNAL, errors.UNAVAILABLE, errors.UNKNOWN }) do
                local err = errors.new({ kind = kind, message = "backend failure" })
                test.is_nil(err:retryable())
                local resp = invoke_list_with(nil, err)
                test.eq(resp.status, 500, "expected 500 for " .. tostring(kind))
                test.eq(resp.body.success, false)
            end
        end)

        test.it("handles non-userdata string errors safely without crashing on :retryable()", function()
            local resp = invoke_list_with(nil, "raw string error")
            test.eq(resp.status, 500)
            test.eq(resp.body.success, false)
            test.contains(tostring(resp.body.error), "raw string error")
        end)

        test.it("maps client error kinds to exact HTTP statuses", function()
            local cases = {
                { kind = errors.PERMISSION_DENIED, status = 403 },
                { kind = errors.INVALID, status = 400 },
                { kind = errors.NOT_FOUND, status = 404 },
                { kind = errors.CONFLICT, status = 409 },
                { kind = errors.ALREADY_EXISTS, status = 409 },
            }
            for _, item in ipairs(cases) do
                local resp = invoke_list_with(nil, errors.new({ kind = item.kind, retryable = false, message = "client error" }))
                test.eq(resp.status, item.status, "expected " .. tostring(item.status) .. " for " .. tostring(item.kind))
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
