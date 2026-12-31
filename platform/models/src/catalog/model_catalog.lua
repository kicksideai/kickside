local registry_models = require("registry_models")
local models_repo = require("models_repo")
local catalog_card_policy = require("catalog_card_policy")

local M = {}

local function non_empty_list(value: any): boolean
    return type(value) == "table" and #value > 0
end

-- The saved provider entry carries only what the DB row stores. When it names the
-- same provider and provider model as a registry entry, that entry's other fields
-- (route facts such as `sampling`) and options stay, with the saved values on top.
-- A changed provider id or provider model replaces the entry as saved.
local function merge_overlay_providers(base_providers: any, overlay_providers: any): any
    if overlay_providers == nil then return base_providers end
    local saved = type(overlay_providers) == "table" and overlay_providers[1] or nil
    if type(base_providers) ~= "table" or type(saved) ~= "table" then return overlay_providers end
    for _, registry_provider in ipairs(base_providers) do
        if type(registry_provider) == "table"
            and registry_provider.id == saved.id
            and registry_provider.provider_model == saved.provider_model then
            local entry = {}
            for k, v in pairs(registry_provider) do entry[k] = v end
            for k, v in pairs(saved) do entry[k] = v end
            local options = {}
            for k, v in pairs(type(registry_provider.options) == "table" and registry_provider.options or {}) do options[k] = v end
            for k, v in pairs(type(saved.options) == "table" and saved.options or {}) do options[k] = v end
            entry.options = options
            return { entry }
        end
    end
    return overlay_providers
end

local function merge_registry_overlay(base: any, overlay: any): any
    if type(base) ~= "table" or type(overlay) ~= "table" then return overlay end
    local merged = {}
    for k, v in pairs(base) do merged[k] = v end
    for k, v in pairs(overlay) do merged[k] = v end
    merged.providers = merge_overlay_providers(base.providers, overlay.providers)

    -- Inherit the registry base list only when the overlay does not carry the
    -- field at all. An overlay that provides an explicit (even empty) list is the
    -- user's saved intent -- so clearing every class/capability sticks instead of
    -- the base list being merged back.
    if overlay.class == nil and non_empty_list(base.class) then
        merged.class = base.class
    end
    if overlay.capabilities == nil and non_empty_list(base.capabilities) then
        merged.capabilities = base.capabilities
    end
    return merged
end

local function build_by_name_map(snapshot: any): { [string]: any }
    if snapshot.catalog_by_name then return snapshot.catalog_by_name end
    local map = {}
    local registry_cards = registry_models.get_all() or {}
    for _, card in ipairs(registry_cards) do
        card.source = "registry"
        card.enabled = true
        map[card.name] = card
    end
    for _, card in ipairs(snapshot.cards or {}) do
        map[card.name] = merge_registry_overlay(map[card.name], card)
    end
    for _, card in ipairs(snapshot.cards or {}) do
        map[card.name].route_facts = catalog_card_policy.route_facts(map[card.name], map)
    end
    snapshot.catalog_by_name = map
    return map
end

local function by_name_map(): ({ [string]: any }?, any?)
    local snapshot, err = models_repo.snapshot()
    if err then return nil, err end
    return build_by_name_map(snapshot)
end

local function refreshed_map_on_miss(): ({ [string]: any }?, any?)
    local fresh, err, reloaded = models_repo.sync_if_stale()
    if err then return nil, err end
    if not reloaded or not fresh then return nil, nil end
    return build_by_name_map(fresh), nil
end

local function sorted_values(map: any): { any }
    local out = {}
    for _, card in pairs(map) do
        if card.enabled ~= false then table.insert(out, card) end
    end
    table.sort(out, function(a, b) return tostring(a.name) < tostring(b.name) end)
    return out
end

-- Every card including disabled ones, for the admin surface (so a disabled model
-- stays listed and can be re-enabled). Runtime resolution uses sorted_values.
local function sorted_all(map: any): { any }
    local out = {}
    for _, card in pairs(map) do table.insert(out, card) end
    table.sort(out, function(a, b) return tostring(a.name) < tostring(b.name) end)
    return out
end

function M.get_all(): ({ any }?, any?)
    local map, err = by_name_map()
    if err then return nil, err end
    return sorted_values(map)
end

function M.get_all_public(): ({ any }?, any?)
    local out = {}
    -- Admin surface lists every model, disabled included, so a disabled one stays
    -- visible and can be toggled back on.
    local map, err = by_name_map()
    if err then return nil, err end
    for _, card in ipairs(sorted_all(map)) do
        table.insert(out, catalog_card_policy.public_card(card))
    end
    return out
end

function M.get_public_card_summaries(): ({ any }?, any?)
    local map, err = by_name_map()
    if err then return nil, err end
    local out = {}
    for _, card in pairs(map) do
        out[#out + 1] = catalog_card_policy.public_card_summary(card)
    end
    return out
end

function M.get_public_by_name(name: string): (any?, any?)
    local map, err = by_name_map()
    if err then return nil, err end
    local card = (map :: { [string]: any })[name]
    if not card then
        local fresh_map, sync_err = refreshed_map_on_miss()
        if sync_err then return nil, sync_err end
        if fresh_map then card = fresh_map[name] end
    end
    if not card then return nil, "No model card named: " .. name end
    return catalog_card_policy.public_card(card)
end

function M.get_by_name(name: string): (any?, any?)
    if not name or name == "" then return nil, "Model name is required" end
    local map, err = by_name_map()
    if err then return nil, err end
    local card = (map :: { [string]: any })[name]
    if card and card.error then return nil, card.error end
    if not card or card.enabled == false then
        local fresh_map, sync_err = refreshed_map_on_miss()
        if sync_err then return nil, sync_err end
        if fresh_map then
            card = fresh_map[name]
            if card and card.error then return nil, card.error end
        end
    end
    if not card or card.enabled == false then return nil, "No model found with name: " .. name end
    return card
end

local function class_cards(map: { [string]: any }, class_name: string): ({ any }, boolean)
    local out = {}
    local unavailable = false
    for _, card in pairs(map) do
        for _, cls in ipairs(card.class or {}) do
            if cls == class_name then
                if card.enabled ~= false then
                    table.insert(out, card)
                elseif card.class_load_failed then
                    unavailable = true
                end
                break
            end
        end
    end
    table.sort(out, function(a, b)
        local a_priority, b_priority = tonumber(a.priority) or 0, tonumber(b.priority) or 0
        if a_priority == b_priority then return tostring(a.name) < tostring(b.name) end
        return a_priority > b_priority
    end)
    return out, unavailable
end

function M.get_by_class(class_name: string): ({ any }?, any?)
    if not class_name or class_name == "" then return {}, "Class name is required" end
    local map, err = by_name_map()
    if err then return nil, err end
    local cards = class_cards(map :: { [string]: any }, class_name)
    return cards
end

local function resolve_in_map(map: { [string]: any }, model_identifier: string): (any?, any?, boolean)
    local class_name = model_identifier:match("^class:(.+)")
    if not class_name then
        local card = map[model_identifier]
        if card and card.error then return nil, card.error, false end
        if card and card.enabled ~= false then return card, nil, false end
    end
    local requested_class = class_name or model_identifier
    local class_models, unavailable = class_cards(map, requested_class)
    if #class_models > 0 then
        local selected = {}
        for key, value in pairs(class_models[1]) do selected[key] = value end
        selected.candidates = class_models
        return selected, nil, false
    end
    if unavailable then
        return nil, errors.new({ kind = errors.UNAVAILABLE,
            message = 'The provider behind the "' .. requested_class .. '" model class is unavailable. Check its connection in System > Models.',
            details = { code = "model_class_unavailable", class = requested_class } }), false
    end
    if class_name then
        return nil, errors.new({ kind = errors.NOT_FOUND,
            message = 'No model is set up for the "' .. class_name .. '" class. Add a model provider in System > Models.',
            details = { code = "model_class_empty", class = class_name } }), true
    end
    return nil, errors.new({ kind = errors.NOT_FOUND,
        message = "Model or class not found: " .. model_identifier,
        details = { code = "model_not_found", model = model_identifier } }), true
end

function M.resolve(model_identifier: string): (any?, any?)
    if not model_identifier or model_identifier == "" then return nil, "Model is required" end
    local map, err = by_name_map()
    if err then return nil, err end
    local card, resolve_err, miss = resolve_in_map(map :: { [string]: any }, model_identifier)
    if miss then
        local fresh_map, sync_err = refreshed_map_on_miss()
        if sync_err then return nil, sync_err end
        if fresh_map then
            card, resolve_err = resolve_in_map(fresh_map, model_identifier)
        end
    end
    return card, resolve_err
end

function M.get_all_classes(): ({ any }?, any?)
    local map = {}
    local cards, err = M.get_all()
    if err then return nil, err end
    for _, card in ipairs(cards) do
        for _, class_name in ipairs(card.class or {}) do
            map[class_name] = map[class_name] or { name = class_name, title = class_name, description = "" }
        end
    end
    local out = {}
    for _, row in pairs(map) do table.insert(out, row) end
    table.sort(out, function(a, b) return tostring(a.name) < tostring(b.name) end)
    return out
end

return M
