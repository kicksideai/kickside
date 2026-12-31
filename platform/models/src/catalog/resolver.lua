local model_catalog = require("model_catalog")
local provider_registry = require("provider_registry")
local providers = require("providers")
local route_policy = require("route_policy")

local M = {}

-- Fills in what discovery stored about the model's thinking through this route's provider and
-- profile; a value the route sets itself stays. Returns the thinking the route then uses.
local function apply_declared_thinking(provider: any, route: any, metadata: any): { mode: any, display: any }?
    if type(metadata) ~= "table" or metadata.discovery_provider ~= route.id
        or metadata.discovery_profile_id ~= route.provider_profile_id then return nil end
    local adapter = provider_registry.adapter_for(tostring(route.id))
    if not adapter or not adapter.declared_thinking then return nil end
    local declared = adapter.declared_thinking(route.provider_model, metadata.discovered)
    if not declared then return nil end
    if provider.thinking == nil then provider.thinking = declared.mode end
    local options = {thinking_display = declared.display}
    for key, value in pairs(route.options or {}) do options[key] = value end
    provider.options = options
    return {mode = provider.thinking, display = options.thinking_display}
end

local function resolved_card(card: any): any
    local resolved = {}
    for key, value in pairs(card) do resolved[key] = value end
    resolved.providers, resolved.route_facts = {}, nil
    for index, route in ipairs(card.providers or {}) do
        local provider = {}
        for key, value in pairs(route) do provider[key] = value end
        if route.provider_profile_id then
            -- Resolve the native driver's legacy option before the credential
            -- wrapper hides the binding from the LLM route normalizer.
            if route.options and route.options.reasoning_model_request == true
                and providers.driver_declares_legacy_reasoning_flag(route.id) then
                -- Wippy reports invalid fields when it tries this particular route.
                local accepts = route_policy.accepts(route, {}, "resolved", true)
                for key, value in pairs(accepts or {}) do provider[key] = value end
            end
            -- The context names the route this entry stands for, so the managed
            -- driver calls it among the card's routes, and the thinking its revision covers.
            provider.context = { card = card.name, provider_route_index = index, provider_id = route.id,
                provider_model = route.provider_model, provider_profile_id = route.provider_profile_id,
                declared_thinking = apply_declared_thinking(provider, route, card.route_facts) }
            provider.id = "kickside.models:provider"
        end
        table.insert(resolved.providers, provider)
    end
    if card.candidates then
        resolved.candidates = {}
        for _, candidate in ipairs(card.candidates) do
            table.insert(resolved.candidates, resolved_card(candidate))
        end
    end
    return resolved
end

function M.resolve(input: any): (any?, any?)
    local model = input and input.model
    if type(model) ~= "string" or model == "" then return nil end
    local card, err = model_catalog.resolve(model)
    if not card then return nil, err end
    return resolved_card(card)
end

return M
