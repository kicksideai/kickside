-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local repo = require("repo")
local discovery = require("discovery")
local reference_registry = require("reference_registry")
local provider_read_model = require("provider_read_model")
local discover_handler = require("discover_handler")
local fake_http = require("fake_http")

local listed = "app:listed_provider"
local unlisted = "app:unlisted_provider"

local function with_profile(id, provider_id, check)
    local profile = assert(repo.create_profile({ id = id, name = id, provider_id = provider_id, config = {} }))
    local original_adapter, original_lookup = discovery.adapter_for, reference_registry.lookup
    reference_registry.lookup = function(provider, model)
        test.eq(provider, provider_id)
        if model == "listed-model" then
            return { context_length = 8192, output_tokens = 1024, pricing = { prompt = "0.5" } }
        end
        return nil
    end
    local ok, err = pcall(check, profile)
    discovery.adapter_for, reference_registry.lookup = original_adapter, original_lookup
    assert(repo.delete_profile(profile.id))
    if not ok then error(err, 0) end
end

local function check_no_cards(profile_id)
    for _, card in ipairs(assert(repo.list_card_overlays())) do
        test.neq(card.provider_profile_id, profile_id)
    end
end

local function card_overlay(name)
    for _, card in ipairs(assert(repo.list_card_overlays())) do
        if card.name == name then return card end
    end
    return nil
end

return { run = test.run_cases(function()
    test.describe("Sync from a provider-declared model list", function()
        test.it("projects discoverability from the provider declaration", function()
            local providers = {}
            for _, provider in ipairs(provider_read_model.adapters()) do
                providers[provider.id] = provider
            end
            test.is_true(providers[listed].discoverable)
            test.is_false(providers[unlisted].discoverable)
        end)

        test.it("records and enriches discovered cards and preserves assigned classes on Sync", function()
            with_profile("fixture-sync-listed", listed, function(profile)
                fake_http.prepare("{}", { id = profile.id })
                discover_handler.handler()
                test.eq(fake_http.status(), 200)
                local result = fake_http.payload()
                test.is_true(result.success)
                test.eq(result.profile_id, profile.id)
                test.eq(result.count, 2)
                local card = assert(card_overlay(profile.id .. "/listed-model"))
                test.eq(card.title, "Listed Model")
                test.eq(card.providers[1].id, listed)
                test.eq(card.provider_profile_id, profile.id)
                test.eq(card.providers[1].provider_model, "listed-model")
                test.eq(card.source, "discovered")
                test.eq(table.concat(card.capabilities, ","), "generate")
                test.eq(card.metadata.discovery_provider, listed)
                test.eq(card.metadata.discovery_profile_id, profile.id)
                test.eq(card.metadata.discovered.id, "listed-model")
                test.eq(card.metadata.discovered.context_length, 8192)
                test.eq(card.metadata.discovered.max_output_tokens, 1024)
                test.eq(card.pricing.prompt, "0.5")

                local embedding = assert(card_overlay(profile.id .. "/vendor/listed-embed"))
                test.eq(table.concat(embedding.capabilities, ","), "embed")
                test.eq(table.concat(embedding.class, ","), "embed")
                assert(repo.upsert_card({ name = embedding.name, classes = { "fast" } }, embedding))
                local synced = assert(discovery.discover(profile.id))
                test.eq(table.concat(synced.models[2].class, ","), "fast")

                local updated = assert(repo.get_profile(profile.id))
                test.eq(updated.status, "healthy")
                test.eq(updated.message, "discovered 2 model(s)")
                test.not_nil(updated.last_discovered_at)
            end)
        end)

        test.it("classifies a provider error without exposing its details", function()
            with_profile("fixture-sync-failed", listed, function(profile)
                local result, err, diagnostics = discovery.discover(profile.id)
                test.is_nil(result)
                test.eq(err, "model discovery failed (" .. errors.UNAVAILABLE .. ", retryable=true)")
                test.eq(diagnostics.kind, errors.UNAVAILABLE)
                local updated = assert(repo.get_profile(profile.id))
                test.eq(updated.status, "unhealthy")
                test.eq(updated.message, err)
                test.is_nil(updated.last_discovered_at)
                check_no_cards(profile.id)
            end)
        end)

        test.it("rejects a malformed list before recording any cards", function()
            with_profile("fixture-sync-invalid", listed, function(profile)
                local result, err, diagnostics = discovery.discover(profile.id)
                test.is_nil(result)
                test.eq(err, "model discovery failed (" .. errors.INVALID .. ", retryable=false)")
                test.eq(diagnostics.kind, errors.INVALID)
                local updated = assert(repo.get_profile(profile.id))
                test.eq(updated.status, "unhealthy")
                test.eq(updated.message, err)
                test.is_nil(updated.last_discovered_at)
                check_no_cards(profile.id)
            end)
        end)

        test.it("keeps Sync unavailable when the provider has no model list or adapter", function()
            with_profile("fixture-sync-unlisted", unlisted, function(profile)
                local result, err = discovery.discover(profile.id)
                test.is_nil(result)
                test.eq(err, "provider does not support model discovery yet")
                test.eq(assert(repo.get_profile(profile.id)).status, profile.status)
                check_no_cards(profile.id)
            end)
        end)

        test.it("uses the adapter when the same provider also declares a list", function()
            with_profile("fixture-sync-adapter", listed, function(profile)
                discovery.adapter_for = function(id)
                    test.eq(id, listed)
                    return { fetch = function() return { { id = "adapter-model" } } end }
                end
                local result = assert(discovery.discover(profile.id))
                test.eq(result.count, 1)
                test.eq(result.models[1].name, profile.id .. "/adapter-model")
                test.is_nil(card_overlay(profile.id .. "/listed-model"))
            end)
        end)
    end)
end) }
