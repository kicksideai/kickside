local test = require("test")
local funcs = require("funcs")
local registry = require("registry")
local json = require("json")
local function cases()
    test.describe("native provider OAuth protocols", function()
        test.it("exchanges and refreshes grants over HTTP for Notion, Airtable, and form providers", function()
            local probe = registry.get("app:protocol_e2e_test")
            for _, pair in ipairs({{"client_secret_basic", "json"}, {"client_secret_basic", "form"}, {"client_secret_post", "form"}}) do
                local exec = funcs.new():with_context({oauth_token_endpoint = probe.meta.token_endpoint,
                    oauth_token_auth_method = pair[1], oauth_token_body_encoding = pair[2]})
                local result, err = exec:call("app:protocol_callback", {state = "demo-state", code = "demo-code",
                    stored_data = {redirect_uri = "https://app.example/callback", code_verifier = "demo-verifier"}})
                test.is_nil(err); test.eq(result.success, true); test.eq(result.oauth_connection.access_token, "protocol-access")
                if pair[2] == "form" then
                    local refreshed, refresh_err = exec:call("app:protocol_refresh", {refresh_token = "protocol-refresh"})
                    test.is_nil(refresh_err); test.eq(refreshed.success, true)
                end
            end
        end)
        test.it("keeps callback state and UserInfo credentials out of reports", function()
            local probe = registry.get("app:protocol_e2e_test")
            local result, err = funcs.new():with_context({
                oauth_token_endpoint = probe.meta.token_endpoint,
                oauth_userinfo_endpoint = probe.meta.token_endpoint:gsub("protocol%-token$", "protocol-userinfo"),
                oauth_token_auth_method = "client_secret_post",
                oauth_token_body_encoding = "form",
            }):call("app:protocol_callback", {
                state = "callback-state-fixture", code = "demo-code",
                stored_data = {redirect_uri = "https://app.example/callback"},
            })
            test.is_nil(err)
            test.is_true(result.success)
            local logs, log_err = funcs.call("app:protocol_logs", {
                "OAuth callback processing started", "User info request failed",
            })
            test.is_nil(log_err)
            test.not_nil(logs["User info request failed"])
            local report = json.encode({logs = logs, userinfo_error = result.oauth_connection.userinfo_error})
            test.is_nil(report:find("protocol-access", 1, true), "UserInfo report contained the bearer")
            test.is_nil(report:find("callback-state-fixture", 1, true), "callback log contained the state")
            test.contains(result.oauth_connection.userinfo_error, "401")
            test.contains(result.oauth_connection.userinfo_error, "invalid_token")
            test.contains(result.oauth_connection.userinfo_error, "UserInfo scope is required for Bearer [redacted]")
        end)

        test.it("keeps callback and refresh rejection diagnostics while redacting Basic auth and grants", function()
            local probe = registry.get("app:protocol_e2e_test")
            local exec = funcs.new():with_context({oauth_token_endpoint = probe.meta.token_endpoint,
                oauth_token_auth_method = "client_secret_basic", oauth_token_body_encoding = "form"})
            local callback, callback_err = exec:call("app:protocol_callback", {state = "callback-state-fixture", code = "reporter-rejection",
                stored_data = {redirect_uri = "https://app.example/callback"}})
            local refreshed, refresh_err = exec:call("app:protocol_refresh", {refresh_token = "reporter-rejection"})
            test.is_nil(callback_err)
            test.is_nil(refresh_err)
            for _, result in ipairs({callback, refreshed}) do
                test.is_false(result.success)
                test.contains(result.error, "HTTP 400 (invalid_grant): Grant expired for Basic [redacted] and [redacted]")
                test.is_nil((result.error:find("cHJvdG9jb2wtY2xpZW50", 1, true)))
                test.is_nil((result.error:find("reporter-rejection", 1, true)))
            end
            test.is_true(refreshed.response_received)
            test.is_true(refreshed.requires_reauth)
        end)

        test.it("keeps callback rejection detail without exposing state", function()
            local result, err = funcs.call("app:protocol_callback", {state = "callback-state-fixture",
                error = "access_denied", error_description = "Consent was declined for callback-state-fixture"})
            test.is_nil(err)
            test.is_false(result.success)
            test.eq(result.error, "OAuth provider returned an error: access_denied: Consent was declined for [redacted]")
        end)

        test.it("retains UserInfo transport errors without the token in the request URL", function()
            local probe = registry.get("app:protocol_e2e_test")
            local endpoint = probe.meta.token_endpoint:gsub("^http:", "https:"):gsub("protocol%-token$", "protocol-userinfo")
            local result, err = funcs.new():with_context({oauth_token_endpoint = probe.meta.token_endpoint,
                oauth_userinfo_endpoint = endpoint, oauth_userinfo_auth_header = false}):call("app:protocol_callback", {
                state = "callback-state-fixture", code = "demo-code",
                stored_data = {redirect_uri = "https://app.example/callback"},
            })
            test.is_nil(err)
            test.is_true(result.success)
            local diagnostic = tostring(result.oauth_connection.userinfo_error)
            test.contains(diagnostic, "HTTP response to HTTPS client")
            test.is_nil((diagnostic:find("protocol-access", 1, true)))
        end)

        test.it("uses Linear's comma-separated scopes and S256 PKCE", function()
            local result, err = funcs.new():with_context({oauth_authorization_endpoint = "https://linear.app/oauth/authorize",
                oauth_scope_separator = ",", oauth_use_pkce = true, oauth_pkce_method = "S256"}):call("app:protocol_init", {
                redirect_uri = "https://app.example/callback", scopes = {"read", "write"},
            })
            test.is_nil(err); test.eq(result.success, true)
            test.ok(result.authorization_url:find("scope=read%2Cwrite", 1, true) ~= nil)
            test.ok(result.authorization_url:find("code_challenge_method=S256", 1, true) ~= nil)
            test.not_nil(result.storage_payload.code_verifier)
            local logs, log_err = funcs.call("app:protocol_logs", {"OAuth initialization completed"})
            test.is_nil(log_err)
            test.not_nil(logs["OAuth initialization completed"])
            local report = json.encode(logs)
            test.is_nil(report:find(result.state_token, 1, true), "initialization log contained the state")
        end)
    end)
end
return {run = test.run_cases(cases)}
