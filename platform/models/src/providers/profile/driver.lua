-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local base64 = require("base64")
local ctx = require("ctx")
local canonical = require("canonical")
local redaction = require("credential_redaction")
local crypto = require("crypto")
local registry = require("registry")
local model_catalog = require("model_catalog")
local models_repo = require("models_repo")
local policy = require("catalog_policy")
local providers = require("providers")

local M = {}

local DEFAULT_RETRY = {attempts = 2, backoff_ms = 500}

-- Explicit unset values retain driver default resolution without inheriting caller
-- configuration. These keys supplement the bindings' declared context schemas.
local STRING_CONTEXT = {
    "api_key", "base_url", "organization", "api_version", "region", "aws_region",
    "access_key", "secret_key", "session_token", "google_credentials", "access_token",
    "project", "location", "client_id", "timeout",
}

local function resolved_retry(value: any): any
    if value == false then return false end
    if type(value) ~= "table" then
        return {attempts = DEFAULT_RETRY.attempts, backoff_ms = DEFAULT_RETRY.backoff_ms}
    end
    local attempts = value.attempts
    if attempts == nil then attempts = DEFAULT_RETRY.attempts end
    local backoff_ms = value.backoff_ms
    if backoff_ms == nil then backoff_ms = DEFAULT_RETRY.backoff_ms end
    return {attempts = attempts, backoff_ms = backoff_ms}
end

local function driver_context(provider_id: string, profile: any, options: any): (any?, any?, any?)
    local entry, entry_err = registry.get(provider_id)
    if not entry then return nil, entry_err or "Provider not found: " .. provider_id end
    local driver = entry.data and entry.data.driver
    if not driver or not driver.id then return nil, "Provider missing driver configuration: " .. provider_id end
    local binding, binding_err = registry.get(tostring(driver.id))
    if not binding then return nil, binding_err or "Driver binding not found: " .. tostring(driver.id) end
    local context: any = {headers = {}, beta_features = {}, retry = {}}
    for _, key in ipairs(STRING_CONTEXT) do
        context[key], context[key .. "_env"] = false, false
    end
    for _, schema in ipairs({binding.data.required_context or {}, binding.data.optional_context or {}}) do
        for key, field in pairs(schema) do
            if field.type == "object" or field.type == "array" then context[key] = {}
            else context[key] = false end
            context[key .. "_env"] = false
        end
    end
    for key, value in pairs(driver.options or {}) do context[key] = value end
    for key, value in pairs(policy.provider_context(profile)) do context[key] = value end
    for key, value in pairs(options or {}) do
        if key ~= "timeout" or value ~= "" then context[key] = value end
    end
    context.retry = resolved_retry(context.retry)
    local execution = ctx.all() or {}
    for _, key in ipairs({"deadline_at", "timeout", "cancel"}) do
        if execution[key] ~= nil then context[key] = execution[key] end
    end
    return context, nil, driver
end

local function credential_values(context: any): {string}
    local secrets: {string} = {}
    local function collect(value: any)
        if type(value) == "string" and value ~= "" then
            secrets[#secrets + 1] = value
            secrets[#secrets + 1] = base64.encode(value)
        elseif type(value) == "table" then
            for _, child in pairs(value) do collect(child) end
        end
    end
    for key in pairs(policy.secret_keys) do collect(context[key]) end
    collect(context.headers)
    return secrets
end

-- The route the resolved call pinned: the card's route its context names by provider,
-- provider model and profile, or the card's first route when the context names none.
local function pinned_route(card: any, context: any): any
    local routes = card.providers or {}
    if context.provider_id == nil then return routes[1] end
    if context.provider_route_index ~= nil then
        local route = routes[context.provider_route_index]
        if route and route.id == context.provider_id and route.provider_model == context.provider_model
            and route.provider_profile_id == context.provider_profile_id then
            return route
        end
        return nil
    end
    for _, route in ipairs(routes) do
        if route.id == context.provider_id and route.provider_model == context.provider_model
            and route.provider_profile_id == context.provider_profile_id then
            return route
        end
    end
    return nil
end

local function call(method: string, input: any): (any?, any?)
    local context = ctx.all() or {}
    local card, read_err = model_catalog.get_by_name(context.card)
    if not card then return nil, read_err end
    if card.enabled == false then return nil, "Model route is unavailable" end
    local route = pinned_route(card, context)
    local profile, profile_err = models_repo.get_profile(route and route.provider_profile_id or card.provider_profile_id)
    if profile_err then return nil, profile_err end
    if not route or not profile or profile.enabled == false then return nil, "Provider profile is unavailable" end
    if profile.error then return nil, profile.error end
    local real_context, context_err, driver = driver_context(route.id, profile, route.options)
    if not real_context then return nil, context_err end
    local redact = redaction.new(table.unpack(credential_values(real_context)))
    local provider, err = providers.open(route.id, real_context)
    if not provider then return nil, err and redact.failure(err) end
    local request = {}
    for key, value in pairs(input or {}) do request[key] = value end
    request.model = route.provider_model
    local result, call_err = provider[method](provider, request)
    result = redact.value(result, true)
    if (method == "generate" or method == "embed") and type(result) == "table" then
        local metadata = result.metadata
        local dispatch
        if not call_err and result.success ~= false and profile.dispatch_seed
            and (metadata == nil or type(metadata) == "table") then
            local configuration = {"kickside.models/dispatch/v1", method, card.name,
                route.id, route.provider_model, tostring(driver.id), driver.options or {}, route.options or {}}
            if context.declared_thinking then table.insert(configuration, context.declared_thinking) end
            local encoded = canonical.encode(configuration)
            if encoded then
                dispatch = redact.value({model = card.name, provider_id = route.id, provider_model = route.provider_model})
                dispatch.revision = crypto.hmac.sha256(profile.dispatch_seed, encoded)
            end
        end
        -- Only this wrapper can report a managed dispatch. Copy the tables
        -- this wrapper owns before changing any provider metadata.
        if dispatch or (type(metadata) == "table" and metadata.managed_dispatch ~= nil) then
            local reply = {}
            local managed_metadata = {}
            for key, value in pairs(result) do reply[key] = value end
            for key, value in pairs(metadata or {}) do managed_metadata[key] = value end
            managed_metadata.managed_dispatch = dispatch
            reply.metadata = managed_metadata
            result = reply
        end
    end
    return result, call_err and redact.failure(call_err)
end

function M.status(input: any): (any?, any?) return call("status", input) end
function M.generate(input: any): (any?, any?) return call("generate", input) end
function M.embed(input: any): (any?, any?) return call("embed", input) end
function M.structured_output(input: any): (any?, any?) return call("structured_output", input) end
function M.evaluate(input: any): (any?, any?) return call("evaluate", input) end

return M
