local test = require("test")
local connector = require("connector")
local http = require("http_fixture")
local function define_tests()
    test.describe("OAuth generic refresh transport classification", function()
        test.it("keeps rate limits and service failures retriable even when an HTTP response arrived", function()
            for _, status in ipairs({ 429, 503 }) do
                http.response = { status_code = status, body = '{"error":"temporarily_unavailable"}' }
                local result = connector.handle({ refresh_token = "adapter-refresh" })
                test.is_false(result.success)
                test.is_true(result.response_received)
                test.is_false(result.requires_reauth)
            end
        end)
        test.it("retains the grant rejection and removes the reflected refresh token", function()
            http.response = { status_code = 400, body = '{"error":"invalid_grant","error_description":"Expired grant for adapter-refresh"}' }
            local result = connector.handle({ refresh_token = "adapter-refresh" })
            test.is_true(result.requires_reauth)
            test.contains(result.error, "HTTP 400 (invalid_grant): Expired grant for [redacted]")
            test.eq(result.reauth_reason, "Access was withdrawn or has expired.")
            test.is_nil((result.error:find("adapter-refresh", 1, true)))
        end)
        test.it("keeps the transport diagnostic and removes the URL-encoded grant", function()
            http.failure = errors.new({kind = errors.TIMEOUT, retryable = true,
                message = "dial https://oauth.invalid/test-token?key=adapter%2Brefresh%26%3D: timeout"})
            local result = connector.handle({refresh_token = "adapter+refresh&="})
            http.failure = nil
            test.is_false(result.response_received)
            test.contains(result.error, "dial https://oauth.invalid/test-token?key=[redacted]: timeout")
            test.is_nil((result.error:find("adapter%2Brefresh%26%3D", 1, true)))
            test.is_true(errors.is(result.request_error, errors.TIMEOUT))
            test.is_true(result.request_error:retryable())
            test.contains(result.request_error:message(), "key=[redacted]: timeout")
        end)
        test.it("does not request reconnection for invalid JSON or a malformed success response", function()
            for _, body in ipairs({ "not json", "{}" }) do
                http.response = { status_code = 200, body = body }
                local result = connector.handle({ refresh_token = "adapter-refresh" })
                test.is_false(result.success)
                test.is_true(result.requires_reauth ~= true)
            end
        end)
        test.it("accepts Google-style responses without a rotated refresh token and encodes reserved token characters", function()
            http.response = { status_code = 200, body = '{"access_token":"adapter-access","expires_in":3600}' }
            local result = connector.handle({ refresh_token = "adapter+refresh&=" })
            test.is_true(result.success)
            test.eq(result.access_token, "adapter-access")
            test.is_nil(result.refresh_token)
            test.not_nil(http.request.body:find("refresh_token=adapter%%2Brefresh%%26%%3D"))
        end)
    end)
end
return { run = test.run_cases(define_tests) }
