-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local json = require("json")
local sql = require("sql")
local llm = require("llm")
local discovery_providers = require("discovery_providers")
local models_repo = require("models_repo")
local driver = require("driver")
local fixture = require("fixture")
local context = require("context")
local resolver = require("resolver")
local claude_generate = require("claude_generate")
local model_discovery = require("model_discovery")
local reference_registry = require("reference_registry")
local catalog_policy = require("catalog_policy")

local CLAUDE = "wippy.llm.claude:provider"
local OPENAI = "wippy.llm.openai:provider"
local GEMINI = "wippy.llm.google.generative_ai:provider"
local PROFILE = "extended-thinking-profile"
local OTHER_PROFILE = "extended-thinking-other-profile"
local CARD = "extended-thinking-model"

local function listed(types: any): any
    return {
        id = "wire-model",
        display_name = "Wire Model",
        capabilities = {
            image_input = {supported = true},
            thinking = {supported = true, types = types},
        },
    }
end

local ADAPTIVE_ONLY = listed({
    adaptive = {supported = true}, disabled = {supported = true}, enabled = {supported = false},
})
local ADAPTIVE_AND_BUDGET = listed({
    adaptive = {supported = true}, disabled = {supported = true}, enabled = {supported = true},
})
local BUDGET_ONLY = listed({
    adaptive = {supported = false}, disabled = {supported = true}, enabled = {supported = true},
})

-- The metadata discovery stores with a card.
local function stored(discovered: any, provider_id: string): any
    return {discovered = discovered, discovery_provider = provider_id, discovery_profile_id = PROFILE}
end

local function with_card(provider_id: string, discovered: any, options: any, run: () -> ())
    assert(models_repo.create_profile({id = PROFILE, name = "Extended thinking", provider_id = provider_id,
        api_key = "fixture-cache-secret"}))
    local ok, err = pcall(function()
        assert(models_repo.upsert_card({name = CARD, provider_profile_id = PROFILE, provider_id = provider_id,
            provider_model = "wire-model", capabilities = {"generate"}, options = options, source = "discovered",
            metadata = stored(discovered, provider_id), enabled = true}))
        run()
    end)
    local _, delete_err = models_repo.delete_profile(PROFILE)
    test.is_nil(delete_err, tostring(delete_err))
    assert(ok, tostring(err))
end

-- The body the vendor receives for a call of the saved card, through the resolver,
-- the llm library, the managed driver and the vendor driver, the caller's response, and
-- the provider the managed driver opens.
local function send(call_options: any): (any, any, any)
    local client = claude_generate._client
    local saved_open, saved_context = fixture.open, context.context
    local saved_ctx, saved_env, saved_http = client._ctx, client._env, client._http_client
    local saved_providers = llm._providers
    local sent, answered, opened = nil, nil, nil
    local ok, err = pcall(function()
        llm._providers = setmetatable({
            open = function(_, route_context)
                context.context = route_context
                return {generate = function(_, request) return driver.generate(request) end}
            end,
        }, {__index = discovery_providers})
        fixture.open = function(provider_id, driver_context)
            opened = provider_id
            return {generate = function(_, request)
                client._ctx = {all = function() return driver_context end}
                client._env = {get = function() return nil end}
                client._http_client = {post = function(_, request_options)
                    sent = json.decode(request_options.body)
                    return {status_code = 200, headers = {}, body = json.encode({
                        id = "msg", type = "message", role = "assistant", model = "wire-model",
                        content = {{type = "text", text = "ok"}}, stop_reason = "end_turn",
                        usage = {input_tokens = 1, output_tokens = 1},
                    })}
                end}
                return claude_generate.handler(request)
            end}
        end
        local options = {model = CARD}
        for key, value in pairs(call_options) do options[key] = value end
        local response, call_err = llm.generate("hello", options)
        test.is_nil(call_err, tostring(call_err))
        test.not_nil(response)
        answered = response
    end)
    fixture.open, context.context = saved_open, saved_context
    client._ctx, client._env, client._http_client = saved_ctx, saved_env, saved_http
    llm._providers = saved_providers
    assert(ok, tostring(err))
    return assert(sent, "no request was sent"), answered, opened
end

local function request_body(call_options: any): any
    local body = send(call_options)
    return body
end

local function revision(): string
    local _, response = send({})
    return assert(response.metadata.managed_dispatch, "the call reports no managed dispatch").revision
end

-- Runs discovery on the profile while its provider lists these models.
local function discover(profile_id: string, models: { any })
    local adapter_for, lookup = model_discovery.adapter_for, reference_registry.lookup
    model_discovery.adapter_for = function() return {fetch = function() return models end} end
    reference_registry.lookup = function() return nil end
    local result, err = model_discovery.discover(profile_id)
    model_discovery.adapter_for, reference_registry.lookup = adapter_for, lookup
    test.is_nil(err, tostring(err))
    test.eq(result.count, #models)
end

-- Runs `run` while a second Anthropic profile exists.
local function with_other_profile(run: () -> ())
    assert(models_repo.create_profile({id = OTHER_PROFILE, name = "Other profile", provider_id = CLAUDE,
        api_key = "fixture-cache-secret"}))
    local ok, err = pcall(run)
    local _, delete_err = models_repo.delete_profile(OTHER_PROFILE)
    test.is_nil(delete_err, tostring(delete_err))
    assert(ok, tostring(err))
end

local function saved_card(name: string?): any
    for _, card in ipairs(assert(models_repo.list_card_overlays())) do
        if card.name == (name or CARD) then return card end
    end
    error("the card is not stored")
end

local function assert_adaptive()
    local thinking = request_body({thinking_effort = 50}).thinking
    test.eq(thinking.type, "adaptive")
    test.is_nil(thinking.budget_tokens)
    test.eq(thinking.display, "summarized")
end

local function define_tests()
    test.describe("Extended thinking on discovered models", function()
        test.it("asks a model that takes no budget to think adaptively and return the text", function()
            with_card(CLAUDE, ADAPTIVE_ONLY, {}, function()
                local body = request_body({thinking_effort = 50})
                test.eq(body.thinking.type, "adaptive")
                test.is_nil(body.thinking.budget_tokens)
                test.eq(body.thinking.display, "summarized")
                test.eq(body.output_config.effort, "medium")
            end)
        end)

        test.it("sends the same request without thinking whatever the model declares", function()
            local bodies = {}
            for index, discovered in ipairs({{id = "wire-model"}, ADAPTIVE_ONLY, BUDGET_ONLY}) do
                with_card(CLAUDE, discovered, {}, function()
                    bodies[index] = json.encode(request_body({}))
                end)
            end
            test.is_nil(json.decode(bodies[1]).thinking)
            test.eq(bodies[2], bodies[1])
            test.eq(bodies[3], bodies[1])
        end)

        for name, discovered in pairs({
            ["takes a budget only"] = BUDGET_ONLY,
            ["takes a budget and adaptive thinking"] = ADAPTIVE_AND_BUDGET,
            ["declares no thinking types"] = {id = "wire-model"},
        }) do
            test.it("keeps budget thinking for a model that " .. name, function()
                with_card(CLAUDE, discovered, {}, function()
                    local body = request_body({thinking_effort = 50})
                    test.eq(body.thinking.type, "enabled")
                    test.eq(type(body.thinking.budget_tokens), "number")
                    test.is_nil(body.thinking.display)
                    test.is_nil(body.output_config)
                end)
            end)
        end

        test.it("keeps the display the card or the call sets", function()
            with_card(CLAUDE, ADAPTIVE_ONLY, {thinking_display = "omitted"}, function()
                test.eq(request_body({thinking_effort = 50}).thinking.display, "omitted")
            end)
            with_card(CLAUDE, ADAPTIVE_ONLY, {}, function()
                test.eq(request_body({thinking_effort = 50, thinking_display = "omitted"}).thinking.display, "omitted")
            end)
        end)

        test.it("ignores what discovery declared for another model than the card calls", function()
            local other = listed(ADAPTIVE_ONLY.capabilities.thinking.types)
            other.id = "other-model"
            with_card(CLAUDE, other, {}, function()
                test.eq(request_body({thinking_effort = 50}).thinking.type, "enabled")
            end)
        end)

        test.it("ignores what discovery declared for the profile the card used before", function()
            with_card(CLAUDE, ADAPTIVE_ONLY, {}, function()
                assert(models_repo.create_profile({id = OTHER_PROFILE, name = "Other profile", provider_id = CLAUDE,
                    api_key = "fixture-cache-secret"}))
                assert(models_repo.upsert_card({name = CARD, provider_profile_id = OTHER_PROFILE}))
                local body = request_body({thinking_effort = 50})
                local _, delete_err = models_repo.delete_profile(OTHER_PROFILE)
                test.is_nil(delete_err, tostring(delete_err))
                test.eq(body.thinking.type, "enabled")
                test.is_nil(body.thinking.display)
            end)
        end)

        test.it("asks a moved card's model to think as its new profile's discovery declares", function()
            with_card(CLAUDE, BUDGET_ONLY, {}, function()
                with_other_profile(function()
                    assert(models_repo.upsert_card({name = CARD, provider_profile_id = OTHER_PROFILE}))
                    test.eq(request_body({thinking_effort = 50}).thinking.type, "enabled")
                    discover(OTHER_PROFILE, {ADAPTIVE_ONLY})
                    assert_adaptive()
                    discover(OTHER_PROFILE, {BUDGET_ONLY})
                    test.eq(request_body({thinking_effort = 50}).thinking.type, "enabled")
                end)
            end)
        end)

        test.it("uses what the new profile's discovery declared before the card moved, and the old one's after it moves back", function()
            with_card(CLAUDE, BUDGET_ONLY, {}, function()
                with_other_profile(function()
                    discover(OTHER_PROFILE, {ADAPTIVE_ONLY})
                    test.eq(request_body({thinking_effort = 50}).thinking.type, "enabled")
                    assert(models_repo.upsert_card({name = CARD, provider_profile_id = OTHER_PROFILE}))
                    assert_adaptive()
                    assert(models_repo.upsert_card({name = CARD, title = "Renamed"}))
                    discover(OTHER_PROFILE, {ADAPTIVE_AND_BUDGET})
                    test.eq(request_body({thinking_effort = 50}).thinking.type, "enabled")
                    discover(PROFILE, {ADAPTIVE_ONLY})
                    assert(models_repo.upsert_card({name = CARD, provider_profile_id = PROFILE}))
                    assert_adaptive()
                end)
            end)
        end)

        test.it("uses what discovery declared for the model the card is changed to", function()
            local other = listed(ADAPTIVE_ONLY.capabilities.thinking.types)
            other.id = "other-model"
            with_card(CLAUDE, BUDGET_ONLY, {}, function()
                discover(PROFILE, {BUDGET_ONLY, other})
                test.eq(request_body({thinking_effort = 50}).thinking.type, "enabled")
                assert(models_repo.upsert_card({name = CARD, provider_model = "other-model"}))
                assert_adaptive()
            end)
        end)

        test.it("keeps the values saved on a moved card and reads the unset limits of its new model", function()
            with_card(CLAUDE, BUDGET_ONLY, {temperature = 1, thinking_display = "omitted"}, function()
                with_other_profile(function()
                    local metadata = stored(BUDGET_ONLY, CLAUDE)
                    metadata.note = "kept"
                    assert(models_repo.upsert_card({name = CARD, provider_profile_id = OTHER_PROFILE, title = "Mine",
                        classes = {"fast"}, priority = 7, output_tokens = 1000, pricing = {prompt = "3"},
                        capabilities = {"generate", "vision"}, metadata = metadata}))
                    local item = listed(ADAPTIVE_ONLY.capabilities.thinking.types)
                    item.context_length, item.max_output_tokens, item.pricing = 200000, 64000, {prompt = "9"}
                    discover(OTHER_PROFILE, {item})
                    local card = saved_card()
                    test.eq(card.title, "Mine")
                    test.eq(card.class[1], "fast")
                    test.eq(card.priority, 7)
                    test.eq(card.output_tokens, 1000)
                    test.eq(card.max_tokens, 200000)
                    test.eq(card.pricing.prompt, "3")
                    test.eq(table.concat(card.capabilities, ","), "generate,vision")
                    test.eq(card.providers[1].options.temperature, 1)
                    test.eq(card.metadata.note, "kept")
                    test.eq(card.metadata.discovery_profile_id, PROFILE)
                    local thinking = request_body({thinking_effort = 50}).thinking
                    test.eq(thinking.type, "adaptive")
                    test.eq(thinking.display, "omitted")
                end)
            end)
        end)

        -- Two discovered models of one profile with different thinking and limits.
        local function with_discovered_pair(run: (string) -> ())
            with_card(CLAUDE, BUDGET_ONLY, {}, function()
                local adaptive = listed(ADAPTIVE_ONLY.capabilities.thinking.types)
                adaptive.context_length = 200000
                local budget = listed(BUDGET_ONLY.capabilities.thinking.types)
                budget.id, budget.context_length = "other-model", 100000
                discover(PROFILE, {adaptive, budget})
                run(PROFILE .. "/wire-model")
            end)
        end

        test.it("returns to the first model's thinking and limits when a discovered card is changed back", function()
            with_discovered_pair(function(name)
                local call = {model = name, thinking_effort = 50}
                test.eq(request_body(call).thinking.type, "adaptive")
                assert(models_repo.upsert_card({name = name, provider_model = "other-model"}))
                test.eq(request_body(call).thinking.type, "enabled")
                test.eq(saved_card(name).max_tokens, 100000)
                assert(models_repo.upsert_card({name = name, title = "Renamed"}))
                assert(models_repo.upsert_card({name = name, provider_model = "wire-model"}))
                test.eq(request_body(call).thinking.type, "adaptive")
                test.eq(saved_card(name).max_tokens, 200000)
            end)
        end)

        test.it("writes nothing when an unchanged document with a moved card is imported", function()
            with_discovered_pair(function(name)
                local metadata = saved_card(name).metadata
                assert(models_repo.upsert_card({name = name, provider_model = "other-model"}))
                local document = assert(models_repo.export())
                local exported = nil
                for _, card in ipairs(document.cards) do
                    if card.name == name then exported = card.metadata end
                end
                test.is_true(catalog_policy.same_value(exported, metadata), "the export carries the stored metadata")
                local before = assert(models_repo.stored_revision())
                local report = assert(models_repo.import(document))
                test.eq(#report.cards.updated, 0)
                test.eq(#report.cards.created, 0)
                test.eq(#report.profiles.updated, 0)
                test.eq(assert(models_repo.stored_revision()), before)
            end)
        end)

        test.it("takes no limit of the former model for a model discovery has not described", function()
            with_discovered_pair(function(name)
                assert(models_repo.upsert_card({name = name, provider_model = "unlisted-model"}))
                test.is_nil(saved_card(name).max_tokens)
                assert(models_repo.upsert_card({name = name, max_tokens = 5000}))
                test.eq(saved_card(name).max_tokens, 5000)
            end)
        end)

        local function assert_calls(provider_id: string)
            local _, _, opened = send({})
            test.eq(opened, provider_id)
            test.eq(saved_card().providers[1].id, provider_id)
        end

        local function assert_imports_unchanged()
            local before = assert(models_repo.stored_revision())
            local report = assert(models_repo.import(assert(models_repo.export())))
            test.eq(#report.cards.updated, 0)
            test.eq(assert(models_repo.stored_revision()), before)
        end

        test.it("calls the provider of the profile a card is moved to", function()
            with_card(OPENAI, {id = "wire-model"}, {}, function()
                assert_calls(OPENAI)
                with_other_profile(function()
                    assert(models_repo.upsert_card({name = CARD, provider_id = OPENAI,
                        provider_profile_id = OTHER_PROFILE}))
                    assert_calls(CLAUDE)
                    assert_imports_unchanged()
                    discover(OTHER_PROFILE, {ADAPTIVE_ONLY})
                    assert_adaptive()
                end)
            end)
        end)

        test.it("calls the profile's provider for a stored card that names another one", function()
            with_card(CLAUDE, {id = "wire-model"}, {}, function()
                local db = assert(sql.get("app:db"))
                local _, write_err = db:execute(
                    "UPDATE kickside_model_cards SET provider_id = $1 WHERE name = $2", {OPENAI, CARD})
                db:release()
                test.is_nil(write_err, tostring(write_err))
                assert(models_repo.reload(true))
                assert_calls(CLAUDE)
                assert_imports_unchanged()
            end)
        end)

        test.it("imports a card without a provider under the provider of its profile", function()
            with_card(OPENAI, {id = "wire-model"}, {}, function()
                with_other_profile(function()
                    local report = assert(models_repo.import({version = 1, profiles = {},
                        cards = {{name = CARD, provider_profile_id = OTHER_PROFILE}}}))
                    test.eq(#report.cards.updated, 1)
                    assert_calls(CLAUDE)
                end)
            end)
        end)

        test.it("takes no facts about another model from the card named after the called one", function()
            with_discovered_pair(function(name)
                local other = saved_card(PROFILE .. "/other-model").metadata
                assert(models_repo.upsert_card({name = name, metadata = other}))
                test.is_nil(saved_card(name).max_tokens)
                assert(models_repo.upsert_card({name = CARD, metadata = stored(ADAPTIVE_ONLY, CLAUDE)}))
                assert_adaptive()
            end)
        end)

        test.it("keeps the advertised limits of a Gemini card under a name of its own", function()
            with_card(GEMINI, {name = "models/wire-model", inputTokenLimit = 1048576, outputTokenLimit = 65536}, {}, function()
                local card = saved_card()
                test.eq(card.max_tokens, 1048576)
                test.eq(card.output_tokens, 65536)
            end)
        end)

        test.it("ignores what discovery declared for another provider", function()
            with_card(CLAUDE, ADAPTIVE_ONLY, {}, function()
                assert(models_repo.upsert_card({name = CARD, metadata = stored(ADAPTIVE_ONLY, OPENAI)}))
                test.eq(request_body({thinking_effort = 50}).thinking.type, "enabled")
            end)
        end)

        test.it("reports another dispatch revision when discovery changes the thinking a call uses", function()
            with_card(CLAUDE, ADAPTIVE_AND_BUDGET, {}, function()
                local budget = revision()
                assert(models_repo.upsert_card({name = CARD, metadata = stored(BUDGET_ONLY, CLAUDE)}))
                test.eq(revision(), budget)
                assert(models_repo.upsert_card({name = CARD, metadata = stored(ADAPTIVE_ONLY, CLAUDE)}))
                local adaptive = revision()
                test.is_true(adaptive ~= budget)
                test.eq(revision(), adaptive)
            end)
        end)

        test.it("leaves the saved card and other providers' routes as they are", function()
            with_card(CLAUDE, ADAPTIVE_ONLY, {temperature = 1}, function()
                assert(resolver.resolve({model = CARD}))
                local saved = assert(models_repo.list_card_overlays())
                for _, card in ipairs(saved) do
                    if card.name == CARD then
                        test.eq(card.providers[1].options.temperature, 1)
                        test.is_nil(card.providers[1].options.thinking_display)
                        test.is_nil(card.providers[1].thinking)
                    end
                end
            end)
            with_card(OPENAI, ADAPTIVE_ONLY, {}, function()
                local route = assert(resolver.resolve({model = CARD})).providers[1]
                test.is_nil(route.thinking)
                test.is_nil(route.options.thinking_display)
            end)
        end)
    end)
end

return {run = test.run_cases(define_tests)}
