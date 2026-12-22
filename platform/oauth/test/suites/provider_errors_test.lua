local test = require("test")
local provider_errors = require("provider_errors")
local redaction = require("credential_redaction")

local function define_tests()
    test.describe("OAuth provider error redaction", function()
        test.it("keeps compact OAuth error codes", function()
            test.eq(provider_errors.safe_code("invalid_grant"), "invalid_grant")
            test.eq(provider_errors.safe_code("temporarily-unavailable"), "temporarily-unavailable")
        end)

        test.it("rejects long or structured provider error values", function()
            test.is_nil(provider_errors.safe_code(string.rep("a", 129)))
            test.eq(provider_errors.safe_code("custom-provider-code"), "custom-provider-code")
            test.is_nil(provider_errors.safe_code("invalid grant: account alice@example.com"))
            test.is_nil(provider_errors.safe_code({ code = "invalid_grant" }))
        end)

        test.it("extracts only the safe provider code from a JSON body", function()
            local code = provider_errors.from_body('{"error":"invalid_grant","error_description":"refresh token for alice@example.com expired"}')
            test.eq(code, "invalid_grant")
        end)

        test.it("requires reconnect only for a rejected grant, never a temporary HTTP failure", function()
            test.is_true(provider_errors.requires_reauth(400, "invalid_grant"))
            test.is_false(provider_errors.requires_reauth(503, "temporarily_unavailable"))
            test.is_false(provider_errors.requires_reauth(503, "invalid_grant"))
            test.is_false(provider_errors.requires_reauth(429, "invalid_grant"))
            test.is_false(provider_errors.requires_reauth(401, "invalid_client"))
            test.is_false(provider_errors.requires_reauth(400, nil))
        end)

        test.it("requires reconnect when the provider asks for the person's interaction or consent", function()
            for _, code in ipairs({"interaction_required", "login_required", "consent_required", "account_selection_required"}) do
                test.is_true(provider_errors.requires_reauth(400, code), code)
                test.is_false(provider_errors.requires_reauth(503, code), code)
                test.is_false(provider_errors.requires_reauth(429, code), code)
                test.eq(provider_errors.reconnect_reason(code), "The service asks you to sign in and confirm access again.", code)
            end
        end)

        test.it("keeps the connection when the application itself is refused", function()
            for _, code in ipairs({"invalid_client", "unauthorized_client", "invalid_scope", "invalid_request", "server_error"}) do
                test.is_false(provider_errors.requires_reauth(400, code), code)
                test.is_false(provider_errors.requires_reauth(401, code), code)
            end
        end)

        test.it("formats HTTP failures without raw provider body text", function()
            local msg = provider_errors.http_failure("Failed", 400, "invalid_grant")
            test.eq(msg, "Failed: HTTP 400 (invalid_grant)")
            test.is_true(string.find(msg, "alice@example.com", 1, true) == nil)
        end)

        test.it("uses the typed permission denial for the public HTTPS refusal", function()
            local denied = errors.new({kind = errors.PERMISSION_DENIED, message = "egress denied"})
            local message, cause = provider_errors.request_failure("Failed", denied, redaction.new())
            test.eq(message, "Failed: OAuth provider must use a public HTTPS endpoint")
            test.is_nil(cause)
        end)

        test.it("keeps the native transport failure behind the safe request message", function()
            local token = "oauth-token-fixture"
            local failure = errors.new({kind = errors.TIMEOUT, message = "timed out",
                retryable = true, details = {operation = "token exchange", endpoint = {query = token}}})
            local wrapped = errors.wrap(failure, "sending " .. token)
            local message, cause = provider_errors.request_failure("Failed", wrapped, redaction.new(token))
            test.eq(message, "Failed: request failed: sending [redacted]: timed out")
            test.is_true(errors.is(cause, errors.TIMEOUT))
            test.is_true(cause:retryable())
            test.eq(cause:message(), "sending [redacted]: timed out")
            test.eq(cause:details().operation, "token exchange")
            test.eq(cause:details().endpoint.query, "[redacted]")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options: any): any
    return run_cases(options)
end

return { run = run }
