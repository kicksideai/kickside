local test = require("test")
local funcs = require("funcs")
local registry = require("registry")
local json = require("json")
local http_client = require("http_client")
local security = require("security")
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
        test.it("names the public callback address to an app opened under another one", function()
            local tokens = assert(security.token_store("app:tokens"))
            local token = assert(tokens:create(assert(security.new_actor("discovering-person", {})),
                assert(security.new_scope({ assert(security.policy("app:user")) }))))
            local response, err = http_client.get(registry.get("app:protocol_e2e_test").meta.discover_endpoint,
                { headers = { Authorization = "Bearer " .. token } })
            test.is_nil(err, tostring(err))
            test.eq(response.status_code, 200, tostring(response.body))
            test.eq(json.decode(response.body).callback_url, "https://public.example.test/api/public/oauth/callback")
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

        test.it("asks for reconnection when the person must act and keeps the grant when the application is refused", function()
            local probe = registry.get("app:protocol_e2e_test")
            local exec = funcs.new():with_context({oauth_token_endpoint = probe.meta.token_endpoint})
            local person, person_err = exec:call("app:protocol_refresh", {refresh_token = "reporter-interaction"})
            test.is_nil(person_err); test.is_false(person.success); test.is_true(person.requires_reauth)
            test.eq(person.reauth_reason, "The service asks you to sign in and confirm access again.")
            local application, application_err = exec:call("app:protocol_refresh", {refresh_token = "reporter-client"})
            test.is_nil(application_err); test.is_false(application.success); test.is_false(application.requires_reauth)
            test.contains(application.error, "HTTP 401 (invalid_client): FIXTURE7000222: The secret has expired.")
        end)

        test.it("answers with the text the provider declares for a code and keeps every other answer", function()
            local probe = registry.get("app:protocol_e2e_test")
            local texts = {FIXTURE7000222 = "The app's secret has expired. An administrator must enter a new one.",
                FIXTURE5007 = "A shorter code that is part of another one."}
            local exec = funcs.new():with_context({oauth_token_endpoint = probe.meta.token_endpoint, oauth_error_texts = texts})
            local declared, declared_err = exec:call("app:protocol_refresh", {refresh_token = "reporter-client"})
            test.is_nil(declared_err)
            test.eq(declared.error, "The app's secret has expired. An administrator must enter a new one (FIXTURE7000222).")
            local other, other_err = exec:call("app:protocol_refresh", {refresh_token = "reporter-interaction"})
            test.is_nil(other_err)
            test.eq(other.error, "Failed to refresh access token: HTTP 400 (interaction_required): FIXTURE50076: Sign in again.")
            local refused, refused_err = exec:call("app:protocol_callback", {state = "callback-state-fixture",
                error = "invalid_client", error_description = "FIXTURE7000222: refused"})
            test.is_nil(refused_err)
            test.eq(refused.error, "The app's secret has expired. An administrator must enter a new one (FIXTURE7000222).")
            local ended = assert(funcs.new():with_context({oauth_token_endpoint = probe.meta.token_endpoint,
                oauth_token_auth_method = "client_secret_basic", oauth_token_body_encoding = "form",
                oauth_error_texts = {invalid_grant = "The fixture ended this sign-in."}}):call("app:protocol_refresh", {refresh_token = "reporter-rejection"}))
            test.eq(ended.reauth_reason, "The fixture ended this sign-in (invalid_grant).")
        end)

        test.it("fills the tenant into every endpoint of the flow", function()
            local probe = registry.get("app:protocol_e2e_test")
            local template = probe.meta.token_endpoint:gsub("/public/", "/{tenant}/")
            local exec = funcs.new():with_context({oauth_token_endpoint = template,
                oauth_userinfo_endpoint = template:gsub("protocol%-token$", "protocol-userinfo"),
                oauth_client_id_env = "app:refresh_test_client", oauth_tenant_env = "app:protocol_tenant",
                oauth_use_pkce = true, oauth_authorization_endpoint = "https://login.example/{tenant}/authorize"})
            local started, start_err = exec:call("kickside.oauth.binding:init_oauth_func", {redirect_uri = "https://app.example/callback"})
            test.is_nil(start_err); test.eq(started.success, true)
            test.eq(started.authorization_url:sub(1, 39), "https://login.example/public/authorize?")
            local connected, connect_err = exec:call("app:protocol_callback", {state = "demo-state", code = "demo-code",
                stored_data = {redirect_uri = "https://app.example/callback"}})
            test.is_nil(connect_err); test.eq(connected.success, true)
            test.contains(connected.oauth_connection.userinfo_error, "HTTP 401")
            local refreshed, refresh_err = exec:call("app:protocol_refresh", {refresh_token = "protocol-refresh"})
            test.is_nil(refresh_err); test.eq(refreshed.success, true)
        end)

        test.it("refuses to start without a client id or a usable tenant", function()
            for _, case in ipairs({{"app:protocol_tenant", "This service is not set up yet. An administrator sets it up in Settings.", true}, {nil, "This service is not set up yet. An administrator sets it up in Settings."},
                {"app:protocol_bad_tenant", "The tenant of this provider is not a directory id or domain"}}) do
                local result, err = funcs.new():with_context({oauth_client_id_env = not case[3] and "app:refresh_test_client" or nil,
                    oauth_tenant_env = case[1], oauth_authorization_endpoint = "https://login.example/{tenant}/authorize"})
                    :call("kickside.oauth.binding:init_oauth_func", {redirect_uri = "https://app.example/callback"})
                test.is_nil(err); test.is_false(result.success)
                test.eq(result.error, case[2])
            end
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
