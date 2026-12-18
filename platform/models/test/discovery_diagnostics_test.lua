-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local json = require("json")
local repo = require("repo")
local discovery = require("discovery")
local http_fixture = require("http_fixture")
local fake_http = require("fake_http")
local discover_handler = require("discover_handler")
local test_handler = require("test_handler")
local openai = require("openai")
local bedrock = require("bedrock")
local bedrock_credentials = require("bedrock_credentials")
local adapters = {openai, require("anthropic"), require("google"), bedrock}
local sentinel = "provider-body-credential-sentinel"

local function profile()
    return {provider_id = "wippy.llm.openai_compat:provider", config = {base_url = "https://example.invalid"},
        secret_config = {api_key = "test-key", access_key = "test-access", secret_key = "test-secret"}}
end

local function check(message, diagnostics, kind, retryable, status)
    test.eq(type(message), "string")
    test.not_nil(diagnostics)
    test.eq(diagnostics.kind, kind)
    test.eq(diagnostics.retryable, retryable)
    test.eq(diagnostics.status_code, status)
    test.is_nil(diagnostics.message)
    test.is_nil(diagnostics.details)
    test.contains(message, kind)
    if status then test.contains(message, "HTTP " .. tostring(status)) end
    test.is_nil((assert(json.encode({message, diagnostics})):find(sentinel, 1, true)))
end

return {run = test.run_cases(function()
    test.describe("Bedrock discovery credentials", function()
        local function prepare()
            bedrock_credentials.prepare({
                access_key = "role-access", secret_key = "role-secret", session_token = "role-session",
            })
            http_fixture.prepare({ status_code = 200, body = '{"modelSummaries":[]}' }, nil)
        end

        test.it("signs the discovery request with temporary credentials for a role-only profile", function()
            prepare()
            assert(bedrock.fetch({ config = { region = "us-west-2" } }))
            local request = assert(http_fixture.last_get())
            test.eq(request.url, "https://bedrock.us-west-2.amazonaws.com/foundation-models")
            test.eq(request.headers["x-amz-security-token"], "role-session")
            test.contains(request.headers.Authorization, "Credential=role-access/")
            test.contains(request.headers.Authorization, "/us-west-2/bedrock/aws4_request")
            test.eq(bedrock_credentials.calls(), 1)
        end)

        test.it("keeps explicit credentials and the configured endpoint", function()
            prepare()
            local configured = profile()
            configured.secret_config.session_token = "profile-session"
            assert(bedrock.fetch(configured))
            local request = assert(http_fixture.last_get())
            test.eq(request.url, "https://example.invalid/foundation-models")
            test.eq(request.headers["x-amz-security-token"], "profile-session")
            test.contains(request.headers.Authorization, "Credential=test-access/")
            test.eq(bedrock_credentials.calls(), 0)
        end)

        test.it("reports incomplete and unavailable credentials without contacting Bedrock", function()
            prepare()
            local rows, _, diagnostics = bedrock.fetch({ config = {}, secret_config = { access_key = "profile-access" } })
            test.is_nil(rows)
            test.eq(diagnostics.code, "aws_credentials_incomplete")
            test.eq(bedrock_credentials.calls(), 0)
            test.is_nil(http_fixture.last_get())

            bedrock_credentials.prepare(nil)
            rows, _, diagnostics = bedrock.fetch({ config = {} })
            test.is_nil(rows)
            test.eq(diagnostics.code, "aws_credentials_unavailable")
            test.eq(bedrock_credentials.calls(), 1)
            test.is_nil(http_fixture.last_get())
        end)

        test.it("does not sign a custom destination with the host role", function()
            prepare()
            local rows, _, diagnostics = bedrock.fetch({ config = { base_url = "https://example.invalid" } })
            test.is_nil(rows)
            test.eq(diagnostics.code, "aws_role_endpoint_required")
            test.eq(bedrock_credentials.calls(), 0)
            test.is_nil(http_fixture.last_get())
        end)
    end)

    test.describe("provider discovery references", function()
        test.it("fails a discovery whose api_key_env names a variable that does not resolve, naming the reference", function()
            local saved = assert(repo.create_profile({name = "Provider discovery unresolved key",
                provider_id = "wippy.llm.openai_compat:provider",
                config = {base_url = "https://example.invalid", api_key_env = "MODELS_UNDECLARED_KEY"}}))
            local original = discovery.adapter_for
            discovery.adapter_for = function() return openai end
            local ok, err = pcall(function()
                http_fixture.prepare({status_code = 200, body = '{"data":[]}'}, nil)
                local result, failure = discovery.discover(saved.id)
                test.is_nil(result)
                test.contains(tostring(failure), "model discovery failed: The API key is missing. Enter a key, or set the environment variable MODELS_UNDECLARED_KEY on the server.")
                test.eq(assert(repo.get_profile(saved.id)).status, "unhealthy")
            end)
            discovery.adapter_for = original
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)

        test.it("uses the key a profile stores over an api_key_env that does not resolve", function()
            local saved = assert(repo.create_profile({name = "Provider typed key over unset reference",
                provider_id = "wippy.llm.openai_compat:provider", api_key = "typed-key",
                config = {base_url = "https://example.invalid", api_key_env = "MODELS_UNDECLARED_KEY"}}))
            local original = discovery.adapter_for
            discovery.adapter_for = function() return openai end
            local ok, err = pcall(function()
                http_fixture.prepare({status_code = 200, body = '{"data":[{"id":"typed-a"}]}'}, nil)
                local models, failure = discovery.discover(saved.id)
                test.is_nil(failure)
                test.not_nil(models)
                test.eq(http_fixture.last_get().headers.Authorization, "Bearer typed-key")
                test.eq(assert(repo.get_profile(saved.id)).status, "healthy")

                http_fixture.prepare({status_code = 200, body = '{"data":[{"id":"typed-a"}]}'}, nil)
                local result, test_failure = discovery.test(saved.id, {})
                test.is_nil(test_failure)
                test.not_nil(result)
            end)
            discovery.adapter_for = original
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)

        test.it("tests the typed key of a draft over the saved profile and records no status", function()
            local saved = assert(repo.create_profile({name = "Provider draft test",
                provider_id = "wippy.llm.openai_compat:provider",
                config = {base_url = "https://example.invalid", api_key_env = "MODELS_UNDECLARED_KEY"}}))
            local original = discovery.adapter_for
            discovery.adapter_for = function() return openai end
            local ok, err = pcall(function()
                local refused, refusal = discovery.test(saved.id, {})
                test.is_nil(refused)
                test.contains(tostring(refusal), "The API key is missing")
                local recorded = assert(repo.get_profile(saved.id))

                http_fixture.prepare({status_code = 200, body = '{"data":[{"id":"draft-a"}]}'}, nil)
                local result, failure = discovery.test(saved.id, {profile = {api_key = "typed-draft-key"}})
                test.is_nil(failure)
                test.not_nil(result)
                test.eq(http_fixture.last_get().headers.Authorization, "Bearer typed-draft-key")

                local after = assert(repo.get_profile(saved.id))
                test.eq(after.status, "unhealthy", "the draft test leaves the recorded status")
                test.eq(after.message, recorded.message)
                test.eq(after.updated_at, recorded.updated_at)
                test.is_nil(after.secret_config.api_key, "the typed key is not saved")
            end)
            discovery.adapter_for = original
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)

        test.it("keeps the stored key of a profile when a draft names only a reference", function()
            local saved = assert(repo.create_profile({name = "Provider draft without key",
                provider_id = "wippy.llm.openai_compat:provider", api_key = "stored-key",
                config = {base_url = "https://example.invalid"}}))
            local original = discovery.adapter_for
            discovery.adapter_for = function() return openai end
            local ok, err = pcall(function()
                http_fixture.prepare({status_code = 200, body = '{"data":[]}'}, nil)
                local result = discovery.test(saved.id, {profile = {api_key_env = "MODELS_UNDECLARED_KEY"}})
                test.not_nil(result, "the stored key still counts")
            end)
            discovery.adapter_for = original
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)

        test.it("still names another reference that does not resolve when the key is stored", function()
            local saved = assert(repo.create_profile({name = "Provider typed key with unset organization reference",
                provider_id = "wippy.llm.openai_compat:provider", api_key = "typed-key",
                config = {base_url = "https://example.invalid", api_key_env = "MODELS_UNDECLARED_KEY",
                    organization_env = "MODELS_UNDECLARED_ORGANIZATION"}}))
            local ok, err = pcall(function()
                local result, failure = discovery.test(saved.id, {})
                test.is_nil(result)
                test.contains(tostring(failure), "connection test failed: The environment variable MODELS_UNDECLARED_ORGANIZATION (organization) is not set on the server.")
            end)
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)
    end)

    test.describe("correcting a saved profile", function()
        test.it("replaces the key, clears the fields the correction empties and keeps the rest", function()
            local saved = assert(repo.create_profile({name = "Provider corrected after a failed check",
                provider_id = "wippy.llm.openai:provider", api_key = "wrong-key",
                config = {base_url = "https://wrong.example.invalid/v1", organization = "org-a", api_key_env = "MODELS_UNDECLARED_KEY", timeout = 600}}))
            local ok, err = pcall(function()
                assert(repo.update_profile(saved.id, {api_key = "right-key", base_url = "", api_key_env = ""}))
                local stored = assert(repo.get_profile(saved.id))
                test.eq(stored.secret_config.api_key, "right-key")
                test.is_nil(stored.config.base_url)
                test.is_nil(stored.config.api_key_env)
                test.eq(stored.config.organization, "org-a")
                test.eq(stored.config.timeout, 600)

                assert(repo.update_profile(saved.id, {name = "Renamed"}))
                test.eq(assert(repo.get_profile(saved.id)).secret_config.api_key, "right-key")
            end)
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)
    end)

    test.describe("served models", function()
        test.it("answers the provider models a profile serves from the provider's model list, recording nothing", function()
            local saved = assert(repo.create_profile({name = "Provider served models",
                provider_id = "wippy.llm.openai_compat:provider", api_key = "test-key",
                config = {base_url = "https://example.invalid"}}))
            local original = discovery.adapter_for
            discovery.adapter_for = function() return openai end
            local ok, err = pcall(function()
                local before = assert(repo.get_profile(saved.id))
                http_fixture.prepare({status_code = 200, body = '{"data":[{"id":"served-a"},{"id":"served-b"}]}'}, nil)
                local models = assert(discovery.served(saved.id))
                test.eq(#models, 2)
                test.eq(models[1], "served-a")
                test.eq(models[2], "served-b")
                for _, body in ipairs({ "{}", '{"data":{}}', '{"data":[{}]}', '{"data":[false]}',
                        '{"data":[],"has_more":true}', '{"models":[],"nextPageToken":"page-2"}' }) do
                    http_fixture.prepare({status_code = 200, body = body}, nil)
                    local rejected, rejection = discovery.served(saved.id)
                    test.is_nil(rejected)
                    test.not_nil(rejection)
                end
                http_fixture.prepare({status_code = 200, body = '{"data":[]}'}, nil)
                test.eq(#assert(discovery.served(saved.id)), 0)
                local after = assert(repo.get_profile(saved.id))
                test.eq(after.status, before.status)
                for _, card in ipairs(assert(repo.list_card_overlays())) do
                    test.neq(card.provider_profile_id, saved.id)
                end
                http_fixture.prepare({status_code = 500, body = "{}"}, nil)
                local none, failure = discovery.served(saved.id)
                test.is_nil(none)
                test.contains(tostring(failure), "model list failed")
                test.eq(assert(repo.get_profile(saved.id)).status, before.status)
            end)
            discovery.adapter_for = original
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)
    end)

    test.describe("declared model list", function()
        test.it("keeps provider exception details out of the public error", function()
            local profile = assert(repo.create_profile({id = "fixture-failing-list", name = "Failure",
                provider_id = "app:listed_provider", config = {}}))
            local models, failure = discovery.served(profile.id)
            assert(repo.delete_profile(profile.id))
            test.is_nil(models)
            test.contains(tostring(failure), "model list failed")
            local private_detail = tostring(failure):find("private provider detail", 1, true)
            test.is_nil(private_detail)
        end)

        test.it("distinguishes an empty model list from invalid provider replies", function()
            for _, id in ipairs({"fixture-empty-list", "fixture-missing-list", "fixture-map-list", "fixture-invalid-id"}) do
                local profile = assert(repo.create_profile({id = id, name = id, provider_id = "app:listed_provider", config = {}}))
                local models, failure = discovery.served(profile.id)
                assert(repo.delete_profile(profile.id))
                if id == "fixture-empty-list" then
                    test.is_nil(failure)
                    test.eq(#assert(models), 0)
                else
                    test.is_nil(models)
                    test.contains(tostring(failure), "invalid model list")
                end
            end
        end)

        test.it("answers the model list a provider without a discovery adapter declares, and refuses a provider declaring none", function()
            local listed = assert(repo.create_profile({name = "Declared model list", provider_id = "app:listed_provider", config = {}}))
            local bare = assert(repo.create_profile({name = "No model list", provider_id = "app:unlisted_provider", config = {}}))
            local ok, err = pcall(function()
                local models = assert(discovery.served(listed.id))
                test.eq(#models, 1)
                test.eq(models[1], "listed-model")
                local none, failure = discovery.served(bare.id)
                test.is_nil(none)
                test.contains(tostring(failure), "provider has no model list")
            end)
            assert(repo.delete_profile(listed.id))
            assert(repo.delete_profile(bare.id))
            if not ok then error(err, 0) end
        end)
    end)

    test.describe("provider discovery timeout", function()
        test.it("uses saved timeout strings and environment durations for discovery and connection probes", function()
            local saved = assert(repo.create_profile({name = "Provider discovery timeout",
                provider_id = "wippy.llm.openai_compat:provider", api_key = "test-key",
                config = {timeout = "60.25", timeout_env = "MODELS_DISCOVERY_TIMEOUT"}}))
            local original = discovery.adapter_for
            discovery.adapter_for = function() return openai end
            local ok, err = pcall(function()
                local function check_requests(expected)
                    http_fixture.prepare({status_code = 200, body = '{"data":[]}'}, nil)
                    assert(discovery.discover(saved.id))
                    test.eq(http_fixture.timeout(), expected)
                    http_fixture.prepare({status_code = 200, body = "{}"}, nil)
                    assert(discovery.test(saved.id, {model = "test-model"}))
                    test.eq(http_fixture.timeout(), expected)
                end

                check_requests("60250ms")
                assert(repo.update_profile(saved.id, {timeout = ""}))
                check_requests("1500ms")
                assert(repo.update_profile(saved.id, {config = {timeout_env = "MODELS_VERTEX_CREDS_A"}}))
                check_requests("30000ms")
            end)
            discovery.adapter_for = original
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)
    end)

    test.describe("OpenAI profile generation probe", function()
        local function prepare_models(ids)
            local items = {}
            for _, id in ipairs(ids) do table.insert(items, { id = id }) end
            http_fixture.prepare_probe(assert(json.encode({ data = items })))
        end

        local function first_party()
            local value = profile()
            value.provider_id = "wippy.llm.openai:provider"
            return value
        end

        local function assert_openai_chat_probe(configured, model)
            local result = assert(openai.test(configured, {}))
            test.eq(result.mode, "chat_completions")
            test.eq(result.model, model)
            local request = assert(http_fixture.probe())
            test.eq(request.url, "https://api.openai.com/v1/chat/completions")
            local body = assert(json.decode(request.body))
            test.eq(body.model, model)
            test.eq(body.max_completion_tokens, 16)
            test.is_nil(body.max_tokens)
        end

        test.it("selects a model for Responses past completions-only, embedding, and image entries", function()
            prepare_models({ "babbage-002", "gpt-3.5-turbo-instruct", "text-embedding-3-small", "gpt-image-2", "gpt-4o-mini" })
            local result = assert(openai.test(first_party(), {}))
            test.eq(result.model, "gpt-4o-mini")
            test.eq(result.mode, "responses")
            local request = assert(http_fixture.probe())
            test.eq(request.url, "https://example.invalid/responses")
            local body = assert(json.decode(request.body))
            test.eq(body.model, "gpt-4o-mini")
        end)

        test.it("reports the authenticated model list when no generation model is available", function()
            prepare_models({ "text-embedding-3-small", "davinci-002", "gpt-4o-search-preview",
                "gpt-4o-mini-search-preview-2025-03-11" })
            local result = assert(openai.test(first_party(), {}))
            test.eq(result.mode, "models")
            test.eq(result.count, 4)
            test.is_nil(http_fixture.probe())
        end)

        test.it("can probe a reasoning model that is only available through Responses", function()
            prepare_models({ "text-embedding-3-small", "o3-pro" })
            local result = assert(openai.test(first_party(), {}))
            test.eq(result.model, "o3-pro")
            local request = assert(http_fixture.probe())
            test.eq(request.url, "https://example.invalid/responses")
            local body = assert(json.decode(request.body))
            test.eq(body.input, "ping")
            test.eq(body.max_output_tokens, 16)
            test.eq(body.store, false)
            test.is_nil(body.temperature)
        end)

        test.it("keeps configured overrides and does not apply OpenAI naming rules to compatible providers", function()
            prepare_models({ "babbage-002" })
            local result = assert(openai.test(profile(), {}))
            test.eq(result.model, "babbage-002")
            test.eq(result.mode, "chat_completions")
            local request = assert(http_fixture.probe())
            test.eq(request.url, "https://example.invalid/chat/completions")
            local body = assert(json.decode(request.body))
            test.eq(body.max_tokens, 1)
            test.is_nil(body.temperature)

            local explicit = first_party()
            explicit.config.test_model = "configured-chat-model"
            result = assert(openai.test(explicit, {}))
            test.eq(result.model, "configured-chat-model")
            result = assert(openai.test(explicit, { model = "requested-chat-model" }))
            test.eq(result.model, "requested-chat-model")
        end)

        test.it("probes a Chat Completions model when the compatible profile targets OpenAI", function()
            prepare_models({ "gpt-realtime-2.1-mini", "tts-1", "text-embedding-3-small", "o3-pro", "gpt-4.1-mini" })
            local configured = profile()
            configured.config.base_url = "https://api.openai.com/v1/"
            assert_openai_chat_probe(configured, "gpt-4.1-mini")
        end)

        for _, model in ipairs({ "o3", "gpt-5-mini", "gpt-4o-search-preview", "gpt-audio-mini" }) do
            test.it("probes " .. model .. " in a singleton catalog on the default OpenAI endpoint", function()
                prepare_models({ model })
                local configured = profile()
                configured.config.base_url = nil
                assert_openai_chat_probe(configured, model)
            end)
        end

        test.it("reports only model-list success when the official catalog has no Chat Completions model", function()
            prepare_models({ "text-embedding-3-small", "o3-pro-2025-06-10", "o4-mini-deep-research", "gpt-5-codex" })
            local configured = profile()
            configured.config.base_url = "https://api.openai.com/v1"
            local result = assert(openai.test(configured, {}))
            test.eq(result.mode, "models")
            test.eq(result.count, 4)
            test.contains(result.message, "Generation remains unverified")
            test.is_nil(http_fixture.probe())
        end)

        test.it("discovers an official compatible catalog with capabilities for its Chat Completions endpoint", function()
            local saved, save_err = repo.create_profile({ name = "OpenAI compatible discovery",
                provider_id = "wippy.llm.openai_compat:provider", api_key = "test-key",
                config = { base_url = "https://api.openai.com/v1" } })
            test.is_nil(save_err)
            local profile_id = assert(saved).id
            if type(profile_id) ~= "string" then error("Expected a saved profile id", 0) end
            local original = discovery.adapter_for
            discovery.adapter_for = function() return openai end
            local ok, err = pcall(function()
                http_fixture.prepare_probe(assert(json.encode({ data = {
                    { id = "o3-pro", context_length = 200000, pricing = { output = 80 } },
                    { id = "gpt-realtime-2.1-mini", context_length = 16000, pricing = { output = 1 } },
                    { id = "text-embedding-3-small", context_length = 8192, pricing = { input = 1 } },
                } })))
                local check, probe_err = discovery.test(profile_id, {})
                test.is_nil(probe_err)
                assert(check)
                test.eq(check.mode, "models")
                test.is_nil(http_fixture.probe())
                local catalog, discovery_err = discovery.discover(profile_id)
                test.is_nil(discovery_err)
                assert(catalog)
                test.eq(catalog.count, 3)
                test.eq(#catalog.models[1].capabilities, 0)
                test.eq(#catalog.models[2].capabilities, 0)
                test.eq(catalog.models[3].capabilities[1], "embed")

                http_fixture.prepare_probe(assert(json.encode({ data = {
                    { id = "o3", context_length = 200000, max_output_tokens = 100000, pricing = { output = 8 } },
                } })))
                catalog, discovery_err = discovery.discover(profile_id)
                test.is_nil(discovery_err)
                assert(catalog)
                test.eq(catalog.count, 1)
                test.eq(catalog.models[1].capabilities[1], "generate")
            end)
            discovery.adapter_for = original
            local deleted, delete_err = repo.delete_profile(profile_id)
            test.is_nil(delete_err)
            test.is_true(deleted)
            if not ok then error(err, 0) end
        end)

        test.it("requires a generation result when onboarding explicitly requests one", function()
            local service = require("profile_service")
            local original = discovery.adapter_for
            discovery.adapter_for = function() return openai end
            local ids: { string } = {}
            local ok, err = pcall(function()
                local function create(generation: boolean, model: string)
                    prepare_models({ model })
                    local saved, save_err, check = service.create({ name = "OpenAI onboarding probe",
                        provider_id = "wippy.llm.openai_compat:provider", api_key = "test-key",
                        config = { base_url = "https://api.openai.com/v1" } }, generation)
                    test.is_nil(save_err)
                    saved = assert(saved)
                    local profile_id = saved.id
                    if type(profile_id) ~= "string" then error("Expected a saved profile id", 0) end
                    local connection = assert(check)
                    ids[#ids + 1] = profile_id
                    return { success = connection.success, status = saved.status, message = saved.message }
                end

                local result = create(false, "o3-pro")
                test.is_true(result.success)
                test.eq(result.status, "healthy")
                test.contains(result.message, "Generation remains unverified")
                test.is_nil(http_fixture.probe())

                result = create(true, "o3-pro")
                test.is_false(result.success)
                test.eq(result.status, "unhealthy")
                test.contains(result.message, "generation_unavailable")
                test.is_nil(http_fixture.probe())

                result = create(true, "o3")
                test.is_true(result.success)
                test.eq(result.status, "healthy")
                test.not_nil(http_fixture.probe())
            end)
            discovery.adapter_for = original
            for _, id in ipairs(ids) do
                local deleted, delete_err = repo.delete_profile(id)
                test.is_nil(delete_err)
                test.is_true(deleted)
            end
            if not ok then error(err, 0) end
        end)
    end)

    test.describe("provider error classification", function()
        local anthropic, google = adapters[2], adapters[3]
        local cases = {
            {"HTTP 401", openai, 401, "{}", "invalid_key"},
            {"HTTP 403", openai, 403, "{}", "invalid_key"},
            {"HTTP 402", openai, 402, "{}", "insufficient_credits"},
            {"Anthropic 400 low credit balance", anthropic, 400,
                '{"type":"error","error":{"type":"invalid_request_error","message":"Your credit balance is too low to access the Anthropic API."}}',
                "insufficient_credits"},
            {"OpenAI 429 insufficient_quota", openai, 429,
                '{"error":{"message":"You exceeded your current quota.","type":"insufficient_quota","code":"insufficient_quota"}}',
                "insufficient_credits"},
            {"plain 429", openai, 429, '{"error":{"message":"Rate limit reached","type":"requests"}}', "rate_limited"},
            {"429 linking to billing help", openai, 429,
                '{"error":{"code":"rate_limit_exceeded","message":"Rate limit reached. See the billing page for limits."}}',
                "rate_limited"},
            {"400 mentioning a billing field", openai, 400,
                '{"error":{"code":"invalid_request_error","message":"Invalid billing address field"}}', nil},
            {"403 invalid key linking to billing help", openai, 403,
                '{"error":{"code":"invalid_api_key","message":"Check your project key and billing settings."}}',
                "invalid_key"},
            {"Google 400 invalid key", google, 400,
                '{"error":{"code":400,"message":"API key not valid.","status":"INVALID_ARGUMENT","details":[{"reason":"API_KEY_INVALID"}]}}',
                "invalid_key"},
            {"other 400", anthropic, 400, '{"error":{"type":"invalid_request_error","message":"max_tokens"}}', nil},
        }
        for _, row in ipairs(cases) do
            test.it("classifies " .. row[1], function()
                http_fixture.prepare({status_code = row[3], body = row[4]}, nil)
                local probe = row[2].test_generation or row[2].test
                local result, message, diagnostics = probe(profile(), {model = "probe-model"})
                test.is_nil(result)
                test.not_nil(diagnostics)
                test.eq(diagnostics.status_code, row[3])
                test.eq(diagnostics.error_type, row[5])
                test.is_nil((assert(json.encode({message, diagnostics})):find("credit balance is too low", 1, true)))
            end)
        end

        test.it("runs exactly the requested check when creating an enabled profile", function()
            local service = require("profile_service")
            local calls = {}
            local original = discovery.adapter_for
            discovery.adapter_for = function()
                return {
                    test = function()
                        calls[#calls + 1] = "connection"
                        return {success = true}
                    end,
                    test_generation = function()
                        calls[#calls + 1] = "generation"
                        return nil, "fixture", {status_code = 429, error_type = "rate_limited"}
                    end,
                }
            end
            local ids = {}
            local ok, err = pcall(function()
                for _, generation in ipairs({false, true}) do
                    local saved, save_err, check = service.create({name = "Onboarding check",
                        provider_id = "wippy.llm.openai_compat:provider", api_key = "test-key"}, generation)
                    test.is_nil(save_err)
                    ids[#ids + 1] = saved.id
                    test.eq(check.success, not generation)
                    test.eq(check.error_type, generation and "rate_limited" or nil)
                    test.eq(saved.status, generation and "unhealthy" or "healthy")
                end
                test.eq(table.concat(calls, ","), "connection,generation")
            end)
            discovery.adapter_for = original
            for _, id in ipairs(ids) do assert(repo.delete_profile(id)) end
            if not ok then error(err) end
        end)

        test.it("does not return the provider body", function()
            http_fixture.prepare({status_code = 402, body = sentinel}, nil)
            local _, message, diagnostics = openai.test(profile(), {model = "probe-model"})
            test.eq(diagnostics.error_type, "insufficient_credits")
            test.is_nil((assert(json.encode({message, diagnostics})):find(sentinel, 1, true)))
        end)

        test.it("keeps ordinary connection checks list-only for Anthropic and Google", function()
            local saved = assert(repo.create_profile({name = "List-only connection check",
                provider_id = "wippy.llm.openai_compat:provider", api_key = "test-key",
                config = {base_url = "https://example.invalid"}}))
            local original = discovery.adapter_for
            local ok, err = pcall(function()
                for _, adapter in ipairs({anthropic, google}) do
                    discovery.adapter_for = function() return adapter end
                    http_fixture.prepare_probe('{"models":[{"id":"sample","supportedActions":["generateContent"]}]}')
                    test.eq(assert(discovery.test(saved.id, {})).mode, "models")
                    test.is_nil(http_fixture.probe())
                    assert(discovery.test(saved.id, {generation = true}))
                    test.not_nil(http_fixture.probe())
                end
            end)
            discovery.adapter_for = original
            assert(repo.delete_profile(saved.id))
            if not ok then error(err, 0) end
        end)

        test.it("probes Anthropic and Google with one generated token", function()
            http_fixture.prepare_probe('{"data":[{"id":"claude-opus-x"},{"id":"claude-haiku-x"}]}')
            local result = assert(anthropic.test_generation(profile(), {}))
            test.eq(result.model, "claude-haiku-x")
            local request = assert(http_fixture.probe())
            test.eq(request.url, "https://example.invalid/v1/messages")
            test.eq(assert(json.decode(request.body)).max_tokens, 1)

            http_fixture.prepare_probe('{"models":[{"name":"models/text-embedding-004","supportedGenerationMethods":["embedContent"]},'
                .. '{"name":"models/gemini-pro-x","supportedGenerationMethods":["generateContent"]},'
                .. '{"name":"models/gemini-flash-x","supportedGenerationMethods":["generateContent"]}]}')
            result = assert(google.test_generation(profile(), {}))
            test.eq(result.model, "gemini-flash-x")
            request = assert(http_fixture.probe())
            test.eq(request.url, "https://example.invalid/models/gemini-flash-x:generateContent")
            test.eq(assert(json.decode(request.body)).generationConfig.maxOutputTokens, 1)
        end)
    end)

    test.describe("safe discovery diagnostics", function()
        for _, row in ipairs({{401, errors.PERMISSION_DENIED, false}, {429, errors.RATE_LIMITED, true},
            {503, errors.UNAVAILABLE, true}}) do
            test.it("preserves typed HTTP " .. tostring(row[1]) .. " diagnostics across adapters and HTTP handlers", function()
                http_fixture.prepare({status_code = row[1], body = sentinel}, nil)
                for _, adapter in ipairs(adapters) do
                    local result, message, diagnostics = adapter.fetch(profile())
                    test.is_nil(result)
                    check(message, diagnostics, row[2], row[3], row[1])
                end
                local result, message, diagnostics = openai.test(profile(), {model = "test-model"})
                test.is_nil(result)
                check(message, diagnostics, row[2], row[3], row[1])

                local saved = assert(repo.create_profile({name = "Diagnostic profile",
                    provider_id = "wippy.llm.openai_compat:provider", api_key = "test-key"}))
                local original = discovery.adapter_for
                discovery.adapter_for = function() return openai end
                local ok, err = pcall(function()
                    for _, operation in ipairs({
                        function() return discovery.discover(saved.id) end,
                        function() return discovery.test(saved.id, {}) end,
                        function() return discovery.test(saved.id, {model = "test-model"}) end,
                    }) do
                        local value, failure, diagnostic = operation()
                        test.is_nil(value)
                        check(failure, diagnostic, row[2], row[3], row[1])
                        local public = assert(repo.get_profile_public(saved.id))
                        test.eq(public.status, "unhealthy")
                        test.contains(public.message, "HTTP " .. tostring(row[1]))
                    end
                    for _, handler in ipairs({discover_handler, test_handler}) do
                        fake_http.prepare("{}", {id = saved.id})
                        handler.handler()
                        local payload = fake_http.payload()
                        test.eq(fake_http.status(), 400)
                        test.eq(payload.success, false)
                        check(payload.error, payload.diagnostics, row[2], row[3], row[1])
                    end
                    repo.set_profile_status(saved.id, "healthy", "prior state", nil)
                    discovery.test(saved.id, {model = "test-model"})
                    test.eq(assert(repo.get_profile_public(saved.id)).message, "prior state")
                end)
                discovery.adapter_for = original
                assert(repo.delete_profile(saved.id))
                if not ok then error(err, 0) end
            end)
        end

        test.it("projects native error kinds and retryability without exposing messages or details", function()
            for _, row in ipairs({{errors.INTERNAL, true}, {errors.TIMEOUT, false}, {errors.UNAVAILABLE, true}}) do
                http_fixture.prepare(nil, errors.new({kind = row[1], retryable = row[2], message = sentinel,
                    details = {credential = sentinel, status_code = 401}}))
                for _, adapter in ipairs(adapters) do
                    local value, message, diagnostics = adapter.fetch(profile())
                    test.is_nil(value)
                    check(message, diagnostics, row[1], row[2], nil)
                end
                local value, message, diagnostics = openai.test(profile(), {model = "test-model"})
                test.is_nil(value)
                check(message, diagnostics, row[1], row[2], nil)
            end
        end)

        test.it("does not infer transport categories from untyped message text", function()
            http_fixture.prepare(nil, "timeout connection refused " .. sentinel)
            for _, adapter in ipairs(adapters) do
                local value, message, diagnostics = adapter.fetch(profile())
                test.is_nil(value)
                test.is_nil(diagnostics)
                test.eq(message, "provider request failed")
            end
        end)

        test.it("retains response status for invalid model-list JSON without exposing its body", function()
            http_fixture.prepare({status_code = 200, body = sentinel}, nil)
            local value, message, diagnostics = openai.fetch(profile())
            test.is_nil(value)
            test.not_nil(diagnostics)
            test.eq(diagnostics.status_code, 200)
            test.is_nil((assert(json.encode({message, diagnostics})):find(sentinel, 1, true)))
        end)
    end)
end)}
