-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Whether the fast model class is backed: `class:fast` resolves, through the
-- runtime's own resolution, to a generation model whose provider profile is
-- enabled and healthy.
local model_catalog = require("model_catalog")
local models_repo = require("models_repo")

local M = {}

-- The model `class:fast` resolves to, when it can run.
type FastModel = {class: string, model: string, title: string, provider_id: string}
M.FastModel = FastModel

local EMBEDDING = {embed = true, embedding = true, embeddings = true}

local function lowered(values: unknown): {string}
    local out: {string} = {}
    if type(values) ~= "table" then return out end
    for _, value in ipairs(values) do
        if type(value) == "string" then out[#out + 1] = value:lower() end
    end
    return out
end

-- generates reports whether a model card can serve generation.
local function generates(card): boolean
    if card.enabled == false then return false end
    local capabilities = lowered(card.capabilities)
    local embedding, generate, tool_use = false, false, false
    for _, capability in ipairs(capabilities) do
        if EMBEDDING[capability] then embedding = true end
        if capability == "generate" then generate = true end
        if capability == "tool_use" then tool_use = true end
    end
    if card.source ~= "discovered" then
        if #capabilities == 0 then return true end
        for _, capability in ipairs(capabilities) do
            if not EMBEDDING[capability] then return true end
        end
        return false
    end
    return generate or (tool_use and not embedding)
end

-- fast_model applies the rule to the given profiles, public model cards and the
-- name `class:fast` resolves to.
function M.fast_model(profiles: {unknown}, cards: {unknown}, fast_name: string?): FastModel?
    if not fast_name then return nil end
    local enabled = {}
    for _, profile in ipairs(profiles) do
        if profile.enabled ~= false and profile.status ~= "unhealthy" then enabled[#enabled + 1] = profile end
    end
    if #enabled == 0 then return nil end
    local card = nil
    for _, row in ipairs(cards) do
        if row.name == fast_name and generates(row) then
            card = row
            break
        end
    end
    if not card then return nil end
    local profile = nil
    for _, row in ipairs(enabled) do
        local matches = card.provider_profile_id and row.id == card.provider_profile_id
            or (not card.provider_profile_id and card.provider_id and row.provider_id == card.provider_id)
        if matches then
            profile = row
            break
        end
    end
    if not profile then return nil end
    -- A stale cross-provider binding is not the runtime configuration.
    if card.provider_id and card.provider_id ~= profile.provider_id then return nil end
    return {
        class = "fast",
        model = card.name,
        title = card.title or card.name,
        provider_id = card.provider_id or profile.provider_id,
    }
end

-- read answers the fast model from the current profiles and catalog. A class
-- with no member or no available profile is not ready; any other failure is an
-- error.
function M.read(): (FastModel?, error?)
    local _, reload_err = models_repo.reload()
    if reload_err then return nil, reload_err end
    local profiles, profile_err = models_repo.list_profiles_public()
    if profile_err then return nil, profile_err end
    local cards, card_err = model_catalog.get_all_public()
    if card_err then return nil, card_err end
    local resolved, resolve_err = model_catalog.resolve("class:fast")
    if resolve_err then
        if errors.is(resolve_err, errors.NOT_FOUND) or errors.is(resolve_err, errors.UNAVAILABLE) then return nil, nil end
        if type(resolve_err) ~= "userdata" then return nil, errors.new({kind = errors.INTERNAL, message = tostring(resolve_err)}) end
        return nil, resolve_err
    end
    return M.fast_model(profiles, cards, resolved and resolved.name or nil), nil
end

return M
