local trim = require("text_trim").trim
local contract = require("contract")
local http = require("http")
local logger = require("logger")
local security = require("security")
local registry = require("registry")
local query_params = require("query_params")
local capability_context = require("capability_context")
local list_tools = require("list_tools")
local tool_visibility = require("tool_visibility")
local agent_types = require("agent_types")

local M = {}

function M.declared_tools(declarations)
    local details, seen = {}, {}
    for _, declaration in ipairs(declarations or {}) do
        local entries, err = registry.find({
            [".id"] = declaration,
            [".kind"] = "function.lua",
            ["meta.type"] = "tool",
        })
        if err then return nil, errors.wrap(err, "declared tool catalog read failed") end
        for _, entry in ipairs(entries) do
            if not seen[entry.id] and not tool_visibility.meta_is_private(entry.meta) then
                seen[entry.id] = true
                details[#details + 1] = list_tools.describe(entry)
            end
        end
    end
    table.sort(details, function(a, b) return a.id < b.id end)
    return details, nil
end

local TRAIT_TYPE = "agent.trait"
local MAX_PICKER_LIMIT = 100

-- What a trait contributes, so the UI can signal that it is more than a tool bundle:
--   tools     adds callable tools
--   behavior  injects context or instructions at runtime via a build/prompt func
--             (the dynamic traits -- roster, curator, time/user awareness -- not a
--             static usage prompt that merely documents a trait's own tools)
--   memory    affects memory recall or token checkpoints
local function tags_have(tags, name)
    if type(tags) ~= "table" then return false end
    for _, t in ipairs(tags) do
        if t == name then return true end
    end
    return false
end

local function trait_affects(meta, data)
    local opts = (type(data.options) == "table" and data.options) or {}
    local tags = meta.tags or {}
    return {
        tools = type(data.tools) == "table" and #data.tools > 0,
        behavior = (type(data.build_func_id) == "string" and data.build_func_id ~= "")
            or (type(data.prompt_func_id) == "string" and data.prompt_func_id ~= ""),
        memory = tags_have(tags, "memory") or tags_have(tags, "checkpoint")
            or opts.memory_scope ~= nil or opts.recall_window ~= nil or opts.checkpoint ~= nil,
    }
end

local function trait_description(meta)
    local desc = tostring(meta.comment or "")
    local schema_note = capability_context.summary(meta.context_schema)
    if schema_note ~= "" then
        if desc ~= "" then desc = desc .. " " .. schema_note else desc = schema_note end
    end
    return desc
end

local function is_default(id: string): boolean
    for _, default_id in ipairs(agent_types.default_traits()) do
        if default_id == id then return true end
    end
    return false
end

-- The provider a registry entry declares.
local function declared_provider(id: string): (string?, error?)
    local entry, err = registry.get(id)
    if err then return nil, err end
    local provider = entry and entry.meta and entry.meta.provider
    return type(provider) == "string" and provider ~= "" and provider or nil, nil
end

-- The connection providers a config picker of the trait offers, separated by
-- commas: the declared one, or every provider with a binding of the contract in
-- meta.provider_contract that the caller may use. A binding that cannot be read
-- is logged and offers nothing; the others stay.
local function trait_providers(id: string, meta: any): string?
    if type(meta.provider_contract) ~= "string" then return meta.provider end
    local function unreadable(subject: string, err: error)
        if errors.is(err, errors.PERMISSION_DENIED) then return end
        logger:warn("trait provider is not readable", {trait = id, subject = subject, error = tostring(err)})
    end
    local bindings, err = contract.find_implementations(meta.provider_contract)
    if err then
        unreadable(meta.provider_contract, err)
        return nil
    end
    local providers: {string} = {}
    local seen: {[string]: boolean} = {}
    for _, binding in ipairs(bindings or {}) do
        local provider, provider_err = declared_provider(binding)
        if provider_err then
            unreadable(binding, provider_err)
        elseif provider and not seen[provider] then
            seen[provider] = true
            providers[#providers + 1] = provider
        end
    end
    table.sort(providers)
    return #providers > 0 and table.concat(providers, ",") or nil
end

-- The catalog row of a trait. `default` marks the traits a new agent starts with.
function M.describe(entry: any): (any, error?)
    local entry_data = (type(entry.data) == "table" and entry.data) or {}
    local trait = {
        id = entry.id or "",
        title = entry.meta.title or "",
        description = trait_description(entry.meta),
        default = is_default(entry.id or ""),
        prompt = entry_data.prompt,
        tags = entry.meta.tags or {},
        tools = entry_data.tools or {},
        affects = trait_affects(entry.meta, entry_data),
        context_schema = entry.meta.context_schema,
        context_requirements = capability_context.summary(entry.meta.context_schema),
        icon = entry.meta.icon,
        web_component = entry.meta.web_component,
        provider = trait_providers(entry.id or "", entry.meta),
    }
    local details, details_err = M.declared_tools(trait.tools)
    if details_err then return nil, details_err end
    trait.tool_details = details
    return trait, nil
end

-- The public traits: the wanted ids, or those whose title or description holds q.
-- Only traits marked public are listed, and private overrides public.
function M.list(want_ids: {[string]: boolean}?, q: string?, limit: integer?): ({any}?, error?)
    local entries, err = registry.find({
        [".kind"] = "registry.entry",
        ["meta.type"] = TRAIT_TYPE,
    })
    if err then return nil, err end

    local function wanted(entry: any): boolean
        if not entry.meta or not entry.meta.public or entry.meta.private then return false end
        if want_ids then return want_ids[entry.id or ""] == true end
        return q == nil
            or string.find(string.lower(entry.meta.title or ""), q, 1, true) ~= nil
            or string.find(string.lower(trait_description(entry.meta)), q, 1, true) ~= nil
    end

    local traits: {any} = {}
    for _, entry in ipairs(entries or {}) do
        if wanted(entry) then
            local trait, trait_err = M.describe(entry)
            if trait_err then return nil, trait_err end
            traits[#traits + 1] = trait
            if limit and #traits >= limit then break end
        end
    end
    return traits, nil
end

local function handler()
    local res = http.response()
    local req = http.request()
    if not res or not req then
        return
    end

    res:set_content_type(http.CONTENT.JSON)

    local actor = security.actor()
    if not actor then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end

    -- Async multi-select params for the search-based picker: `ids` returns only
    -- the listed traits (resolves selected chips, ignores q/limit), `q` is a
    -- case-insensitive title/description substring filter, `limit` caps rows
    -- (defaults to 20 when q is present). With none present the full list is
    -- is returned unfiltered.
    local ids_param = req:query("ids")
    local want_ids = nil
    if type(ids_param) == "string" and ids_param ~= "" then
        want_ids = {}
        for id in string.gmatch(ids_param, "([^,]+)") do
            local trimmed = trim(id)
            if trimmed ~= "" then want_ids[trimmed] = true end
        end
    end
    local q = nil
    local limit = nil
    if not want_ids then
        local q_param = req:query("q")
        q = (type(q_param) == "string" and q_param ~= "") and string.lower(q_param) or nil
        local parsed_limit, limit_err = query_params.query_int(req, "limit", nil, { min = 1, max = MAX_PICKER_LIMIT })
        if limit_err then
            query_params.bad_request(res, limit_err)
            return
        end
        if parsed_limit ~= nil then
            limit = parsed_limit
        elseif q then
            limit = 20
        end
    end

    local traits, err = M.list(want_ids, q, limit)
    if not traits then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = "failed to list traits" })
        return
    end

    res:set_status(http.STATUS.OK)
    res:write_json({
        success = true,
        count = #traits,
        traits = traits,
    })
end

M.handler = handler
return M
