-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local funcs = require("funcs")
local http_address = require("http_address")
local json = require("json")
local llm = require("llm")
local models_repo = require("models_repo")
local providers = require("providers")
local registry = require("registry")
local security = require("security")
local test = require("test")

local ANSWER = "fixture-model-authenticated"
local PROVIDER_KEY = "fixture-provider-key"
local METHODS = {"status", "generate", "embed", "structured_output", "evaluate"}
local PROBE = "kickside.models.test.module_access:provider_access_probe"

local MESSAGES = {{role = "user", content = {{type = "text", text = "hello"}}}}
local REQUESTS: any = {
    generate = {messages = MESSAGES, options = {}},
    embed = {input = "hello"},
    structured_output = {messages = MESSAGES, options = {},
        schema = {type = "object", properties = {}, required = {}, additionalProperties = false}},
    evaluate = {state = "hello", questions = {ready = {type = "predicate", instructions = "Ready?"}}},
}

local KEY_VARIABLES = {
    "OPENAI_API_KEY", "OPENAI_COMPAT_API_KEY", "ANTHROPIC_API_KEY", "GEMINI_API_KEY", "GOOGLE_CREDENTIALS",
    "AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY", "AWS_SESSION_TOKEN",
    "AWS_CONTAINER_CREDENTIALS_FULL_URI", "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI",
    "AWS_CONTAINER_AUTHORIZATION_TOKEN",
}

local function private_url(): string
    return tostring(assert(http_address.url("app:gateway"))) .. "/fixture-model/v1"
end

local function member_scope()
    local scope = assert(security.named_scope("app:selected_model_members"))
    for _, id in ipairs({"member_llm_runtime", "member_contract_methods", "member_http_request",
        "member_provider_settings"}) do
        scope = scope:with(assert(security.policy("kickside.models.test.module_access:" .. id)))
    end
    return scope
end

local function call_as_member(profile: any, method: string): (any?, any?)
    local saved = assert(models_repo.create_profile(profile))
    assert(models_repo.upsert_card({name = "provider-access-model", provider_profile_id = saved.id,
        provider_id = saved.provider_id, provider_model = "fixture",
        capabilities = {"generate", "embed", "structured_output", "evaluate"},
        max_tokens = 8192, output_tokens = 1024, enabled = true}))
    local reply, err = funcs.new():with_actor(security.new_actor("provider-access-member", {}))
        :with_scope(member_scope()):call(PROBE, {model = "provider-access-model", method = method})
    local _, delete_err = models_repo.delete_profile(saved.id)
    assert(not delete_err, tostring(delete_err))
    return reply, err
end

local function define_tests()
    test.describe("Member access to configured providers", function()
        for _, method in ipairs({"chat", "generate", "embed", "structured_output", "evaluate"}) do
            test.it("reaches a model on a private address through " .. method, function()
                local reply, err = call_as_member({id = "private-address-profile", name = "Private address",
                    provider_id = method == "chat" and "wippy.llm.openai_compat:provider" or "wippy.llm.openai:provider",
                    api_key = PROVIDER_KEY,
                    config = {base_url = private_url()}}, method)
                test.is_nil(err, tostring(err))
                test.is_true(tostring(reply):find(ANSWER, 1, true) ~= nil, tostring(reply))
            end)
        end

        for _, case in ipairs({
            {provider = "wippy.llm.openai:provider", variables = {api_key_env = "OPENAI_API_KEY"}},
            {provider = "wippy.llm.openai_compat:provider", variables = {api_key_env = "OPENAI_COMPAT_API_KEY"}},
            {provider = "wippy.llm.claude:provider", variables = {api_key_env = "ANTHROPIC_API_KEY"}},
            {provider = "wippy.llm.google.generative_ai:provider", variables = {api_key_env = "GEMINI_API_KEY"}},
            {provider = "wippy.llm.bedrock:provider", variables = {
                access_key_env = "AWS_ACCESS_KEY_ID", secret_key_env = "AWS_SECRET_ACCESS_KEY"}},
        }) do
            test.it("authenticates " .. case.provider .. " with a key from the environment", function()
                local previous = {}
                local config: any = {base_url = private_url()}
                for field, name in pairs(case.variables) do
                    config[field] = name
                    previous[name] = env.get(name) or ""
                    assert(env.set(name, PROVIDER_KEY))
                end
                local reply, err = call_as_member({id = "environment-key-profile", name = "Environment key",
                    provider_id = case.provider, config = config}, "chat")
                for name, value in pairs(previous) do assert(env.set(name, value)) end
                test.is_nil(err, tostring(err))
                test.is_true(tostring(reply):find(ANSWER, 1, true) ~= nil, tostring(reply))
            end)
        end

        test.it("limits provider execution to the addresses and keys the native drivers use", function()
            local actor = security.new_actor("provider-access-member", {})
            for _, method in ipairs(METHODS) do
                local scope = member_scope()
                local entry = assert(registry.get("kickside.models.providers.profile:" .. method))
                for _, id in ipairs(entry.data.security.policies) do
                    scope = scope:with(assert(security.policy(tostring(id))))
                end
                test.eq(scope:evaluate(actor, "http_client.private_ip", "127.0.0.1"), "allow", method)
                for _, name in ipairs(KEY_VARIABLES) do
                    test.eq(scope:evaluate(actor, "env.get", name), "allow", method .. " " .. name)
                    test.eq(scope:evaluate(actor, "env.set", name), "undefined", method .. " " .. name)
                    test.eq(member_scope():evaluate(actor, "env.get", name), "undefined", name)
                end
                for _, name in ipairs({"ENCRYPTION_KEY", "OPENAI_API_KEY_UNLISTED"}) do
                    test.eq(scope:evaluate(actor, "env.get", name), "undefined", method .. " " .. name)
                end
            end
            test.eq(member_scope():evaluate(actor, "http_client.private_ip", "127.0.0.1"), "undefined")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

return {
    run = function(options) return run_cases(options) end,
    probe = function(input)
        local result: any, err: any
        if input.method == "chat" then
            result, err = llm.generate("hello", {model = input.model, max_tokens = 64})
        else
            local card, resolve_err = llm.resolve_model(input.model)
            if not card then return nil, resolve_err end
            local route = card.providers[1]
            local provider, open_err = providers.open(route.id, route.context)
            if not provider then return nil, open_err end
            local request = REQUESTS[input.method]
            request.model = route.provider_model
            result, err = provider[input.method](provider, request)
        end
        return (result and json.encode(result) or "") .. (err and tostring(err) or "")
    end,
}
