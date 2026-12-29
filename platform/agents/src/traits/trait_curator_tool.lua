-- Trait curator tool. The master agent uses it to discover the traits available to
-- it and turn them on or off for the rest of the session.
--
--   list        enumerate the activatable traits (non-private agent.trait entries,
--               bounded by the configured namespace allow-list), marking which are
--               already on.
--   activate    add one (`trait_id`) or multiple (`trait_ids`) traits to the session's
--               trait set. Every requested trait is validated before any state change;
--               the new full set is emitted as a single `config.traits` control directive,
--               so the session recompiles once and all activated traits' TOOLS and prompts
--               go live this turn. Optional `context` is passed to a single activated trait.
--   deactivate  remove one (`trait_id`) or multiple (`trait_ids`) traits the curator
--               previously activated (base traits the agent was configured with cannot be
--               removed at runtime; batch deactivation is atomic and fails closed).
--
-- The full set is `base_traits` (the agent's configured set) unioned with the curator's
-- dynamic additions (`master_active`) and their optional contexts (`master_contexts`).
-- Both ride the curator's OWN context inside the
-- {id, context} specs emitted as config.traits -- the one canonical override
-- (set_active_traits, persisted to the session config, cleared on agent switch). So the
-- dynamic set survives a restart and resets per agent with no separate session key. The
-- tool reads its context back through ctx, which the compiler merges into its exec context.

local ctx = require("ctx")
local registry = require("registry")
local id_set = require("id_set")
local master_ns = require("master_ns")
local curator_specs = require("curator_specs")
local capability_context = require("capability_context")
local keyset = require("keyset")

local TRAIT_TYPE = "agent.trait"
local MAX_BATCH_TRAITS = 20

local function wants_description(args: any): (boolean?, error?)
    if args.fields == nil then return false, nil end
    if type(args.fields) ~= "table" then return nil, errors.new({ message = "fields must be an array", kind = errors.INVALID }) end
    for _, field in ipairs(args.fields) do
        if field ~= "description" then return nil, errors.new({ message = "unsupported field: " .. tostring(field), kind = errors.INVALID }) end
    end
    return #args.fields > 0, nil
end

-- The trait entry's public meta if id names an activatable trait under the
-- configured namespace scope; nil + reason otherwise (fail closed).
local function configured_traits(): { string }
    return id_set.parse(ctx.get("trait_ids"))
end

local function trait_id_allowed(trait_id: string, trait_ids: { string }): boolean
    if #trait_ids == 0 then return true end
    return id_set.has(trait_ids, trait_id)
end

local function scope_label(namespaces: any, trait_ids: { string }): string
    local base = master_ns.describe(namespaces)
    if #trait_ids == 0 then return base end
    return base .. "; selected capabilities: " .. table.concat(trait_ids, ", ")
end

local function trait_description(meta: any): string
    local desc = tostring(meta.comment or "")
    local schema_note = capability_context.summary(meta.context_schema)
    if schema_note ~= "" then
        if desc ~= "" then desc = desc .. " " .. schema_note else desc = schema_note end
    end
    return desc
end

local function trait_summary_row(id: string, meta: any): { [string]: any }
    local title = tostring((meta :: any).title or (meta :: any).name or id)
    local row: { [string]: any } = {
        id = id,
        title = title,
    }
    local desc = trait_description(meta)
    if desc ~= "" then row.description = desc end
    return row
end

local function activatable(trait_id: string, namespaces: any, trait_ids: { string }): (any?, error?)
    local entry, err = registry.get(trait_id)
    if err then return nil, err end
    if not entry then return nil, errors.new({ kind = errors.NOT_FOUND, message = "capability `" .. trait_id .. "` not found." }) end
    local meta = (entry :: any).meta or {}
    if meta.type ~= TRAIT_TYPE then return nil, errors.new({ kind = errors.INVALID, message = "`" .. trait_id .. "` is not a capability." }) end
    if meta.private or meta.public ~= true then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "capability `" .. trait_id .. "` is not public and cannot be activated." })
    end
    if not trait_id_allowed(trait_id, trait_ids) then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "capability `" .. trait_id .. "` is outside this agent's selected capability scope." })
    end
    if not master_ns.allowed(namespaces, trait_id) then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "capability `" .. trait_id .. "` is outside this agent's namespace scope ("
            .. master_ns.describe(namespaces) .. ")." })
    end
    return meta, nil
end

local function base_set(): { string }
    return id_set.parse(ctx.get("base_traits"))
end

-- The dynamic set rides the curator's own trait context (carried in active_traits),
-- so it persists with the session config and resets on an agent switch -- no separate
-- session-context key.
local function active_set(): { string }
    return id_set.parse(ctx.get("master_active"))
end

local function active_contexts(): { [string]: any }
    return curator_specs.copy_trait_contexts(ctx.get("master_contexts"))
end

-- Emit the recompile directive. config.traits is sent as {id, context} specs (not a
-- plain id list) so the per-trait context -- including the curator's own base + the
-- dynamic set -- survives the recompile. That single override is the persistence.
local function apply(new_active: { string }, new_contexts: any, message: string, extra: { [string]: any }?): any
    local specs = curator_specs.build(base_set(), new_active, ctx.get("trait_contexts"),
        tostring(ctx.get("self_id") or ""), new_contexts)
    local out: { [string]: any } = {
        message = message,
        _control = { config = { traits = specs } },
    }
    if extra then
        for k, v in pairs(extra) do
            out[k] = v
        end
    end
    return out
end

local function parse_target_ids(args: any, action: string): ({ string }?, boolean, integer, error?)
    local raw_single = args.trait_id
    local raw_batch = args.trait_ids

    if raw_single ~= nil and raw_batch ~= nil then
        return nil, false, 0, errors.new({ message = "Specify either trait_id or trait_ids, not both.", kind = errors.INVALID })
    end

    if raw_single ~= nil then
        if type(raw_single) ~= "string" then
            return nil, false, 0, errors.new({ message = "trait_id must be a string.", kind = errors.INVALID })
        end
        local single_id = raw_single :: string
        if single_id == "" then
            return nil, false, 0, errors.new({ message = tostring("trait_id or trait_ids is required to " .. action .. " a capability. Use list to see available capabilities."), kind = errors.INVALID })
        end
        return { single_id }, false, 1, nil
    end

    if raw_batch ~= nil then
        if type(raw_batch) ~= "table" then
            return nil, false, 0, errors.new({ message = "trait_ids must be an array of capability ids.", kind = errors.INVALID })
        end
        local raw_list = raw_batch :: any
        local raw_count = 0
        local max_index = 0
        for k, _ in pairs(raw_list) do
            if type(k) ~= "number" or k < 1 or k ~= math.floor(k) or k == math.huge then
                return nil, false, 0, errors.new({ message = "trait_ids must be an array of capability ids.", kind = errors.INVALID })
            end
            local idx = k :: number
            if idx > max_index then max_index = idx end
            raw_count = raw_count + 1
        end
        if raw_count ~= max_index then
            return nil, false, 0, errors.new({ message = "trait_ids must be an array of capability ids.", kind = errors.INVALID })
        end
        if raw_count == 0 then
            return nil, false, 0, errors.new({ message = "trait_ids must contain at least one capability id.", kind = errors.INVALID })
        end
        if raw_count > MAX_BATCH_TRAITS then
            return nil, false, 0, errors.new({ message = "At most " .. tostring(MAX_BATCH_TRAITS) .. " capabilities may be specified in trait_ids.", kind = errors.INVALID })
        end
        local out: { string } = {}
        local seen: { [string]: boolean } = {}
        for i = 1, raw_count do
            local item = raw_list[i]
            if type(item) ~= "string" or (item :: string) == "" then
                return nil, false, 0, errors.new({ message = "trait_ids must contain non-empty capability id strings.", kind = errors.INVALID })
            end
            local id = item :: string
            if not seen[id] then
                seen[id] = true
                out[#out + 1] = id
            end
        end
        return out, true, raw_count, nil
    end

    return nil, false, 0, errors.new({ message = tostring("trait_id or trait_ids is required to " .. action .. " a capability. Use list to see available capabilities."), kind = errors.INVALID })
end

local function matches_terms(searchable: string, terms: { string }): boolean
    if #terms < 2 then return false end
    for _, term in ipairs(terms) do
        if not searchable:find(term, 1, true) then return false end
    end
    return true
end

-- Select matches before paging so a cursor never switches from literal to term matching.
local function list_traits(args: any, namespaces: any, query: string): (any, error?)
    local limit, cursor, page_err = keyset.args(args)
    if page_err then return nil, page_err end
    local include_description, fields_err = wants_description(args)
    if fields_err then return nil, fields_err end
    local entries, err = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = TRAIT_TYPE })
    if err then return nil, errors.new({ message = tostring("Error listing capabilities: " .. tostring(err)), kind = errors.INTERNAL }) end
    local base = base_set()
    local active = active_set()
    local trait_ids = configured_traits()
    local terms: { string } = {}
    for term in query:gmatch("%S+") do terms[#terms + 1] = term end
    local literal_matches: { any } = {}
    local term_matches: { any } = {}
    for _, entry in ipairs((entries or {}) :: { any }) do
        local meta = (entry :: any).meta or {}
        local id = (entry :: any).id or ""
        if meta.public == true and not meta.private and id ~= "" and master_ns.allowed(namespaces, id)
            and trait_id_allowed(id, trait_ids) then
            local tags = id_set.parse(meta.tags)
            local description = trait_description(meta)
            local searchable = string.lower(id .. " " .. tostring(meta.title or "") .. " " ..
                description .. " " .. table.concat(tags, " "))
            local literal = query == "" or searchable:find(query, 1, true) ~= nil
            if literal or matches_terms(searchable, terms) then
                local state = "available"
                if id_set.has(base, id) then state = "base"
                elseif id_set.has(active, id) then state = "active" end
                local row = {
                    id = id,
                    title = meta.title or id,
                    tags = tags,
                    state = state,
                    context_configurable = meta.web_component ~= nil,
                }
                if include_description then row.description = description end
                local matches = literal and literal_matches or term_matches
                matches[#matches + 1] = row
            end
        end
    end
    local rows = #literal_matches > 0 and literal_matches or term_matches
    local page, next_cursor = keyset.page(rows, keyset.field("id"), limit :: integer, cursor)
    return { success = true, scope = scope_label(namespaces, trait_ids), capabilities = page, count = #page, next_cursor = next_cursor }, nil
end

local function activate_traits(args: any, target_ids: { string }, is_batch: boolean, raw_batch_count: integer, namespaces: any, trait_ids: { string }): (any, error?)
    local base = base_set()
    local active = active_set()
    local supplied_context = (args :: any).context

    if not is_batch then
        local trait_id = target_ids[1]
        local meta, reason = activatable(trait_id, namespaces, trait_ids)
        if not meta then return nil, reason end
        if id_set.has(base, trait_id) then
            return { message = "Capability `" .. trait_id .. "` is part of this agent's base configuration and is already active." }
        end
        if id_set.has(active, trait_id) then
            return { message = "Capability `" .. trait_id .. "` is already active." }
        end
        local contexts = active_contexts()
        if supplied_context ~= nil then
            local validation = capability_context.validate((meta :: any).context_schema, supplied_context)
            if validation.ok ~= true then
                return nil, errors.new({ message = "capability context invalid for `" .. trait_id .. "`: " ..
                    capability_context.error_message(validation), kind = errors.INVALID })
            end
            contexts[trait_id] = curator_specs.copy_trait_context(trait_id, supplied_context)
        else
            local validation = capability_context.validate((meta :: any).context_schema, {})
            if validation.ok ~= true then
                return nil, errors.new({ message = "capability context required for `" .. trait_id .. "`: " ..
                    capability_context.error_message(validation), kind = errors.INVALID })
            end
        end
        local title = (meta :: any).title or (meta :: any).name or trait_id
        return apply(id_set.add(active, trait_id), contexts,
            "Activated **" .. tostring(title) .. "** `" .. trait_id ..
            "`. Its tools and guidance are now available; deactivate it when you no longer need it.")
    end

    if raw_batch_count > 1 and supplied_context ~= nil then
        return nil, errors.new({ message = "context cannot be combined with multiple trait_ids; activate capabilities that require context individually.", kind = errors.INVALID })
    end

    -- Atomic fail-closed validation: validate EVERY trait before mutating state or emitting _control.
    local validated: { any } = {}
    for _, trait_id in ipairs(target_ids) do
        local meta, reason = activatable(trait_id, namespaces, trait_ids)
        if not meta then return nil, reason end
        local is_already = id_set.has(base, trait_id) or id_set.has(active, trait_id)
        if not is_already then
            if supplied_context ~= nil then
                local validation = capability_context.validate((meta :: any).context_schema, supplied_context)
                if validation.ok ~= true then
                    return nil, errors.new({ message = "capability context invalid for `" .. trait_id .. "`: " ..
                        capability_context.error_message(validation), kind = errors.INVALID })
                end
            else
                local validation = capability_context.validate((meta :: any).context_schema, {})
                if validation.ok ~= true then
                    return nil, errors.new({ message = "capability context required for `" .. trait_id .. "`: " ..
                        capability_context.error_message(validation), kind = errors.INVALID })
                end
            end
        end
        validated[#validated + 1] = {
            id = trait_id,
            meta = meta,
            already_active = is_already,
        }
    end

    local new_active = active
    local contexts = active_contexts()
    local activated_rows: { any } = {}
    local activated_labels: { string } = {}
    local already_active_ids: { string } = {}
    for _, item in ipairs(validated) do
        local row = item :: any
        if row.already_active then
            already_active_ids[#already_active_ids + 1] = row.id
        else
            new_active = id_set.add(new_active, row.id)
            if supplied_context ~= nil then
                contexts[row.id] = curator_specs.copy_trait_context(row.id, supplied_context)
            end
            local summary = trait_summary_row(row.id, row.meta)
            activated_rows[#activated_rows + 1] = summary
            activated_labels[#activated_labels + 1] = "**" .. tostring(summary.title) .. "** `" .. tostring(row.id) .. "`"
        end
    end

    if #activated_rows == 0 then
        return {
            message = "Capabilities already active: `" .. table.concat(already_active_ids, "`, `") .. "`.",
            activated = {},
            already_active = already_active_ids,
        }
    end

    local msg = "Activated " .. table.concat(activated_labels, ", ") ..
        ". Their tools and guidance are now available; deactivate them when you no longer need them."
    if #already_active_ids > 0 then
        msg = msg .. " Already active: `" .. table.concat(already_active_ids, "`, `") .. "`."
    end
    local extra: { [string]: any } = { activated = activated_rows }
    if #already_active_ids > 0 then extra.already_active = already_active_ids end
    return apply(new_active, contexts, msg, extra)
end

local function deactivate_traits(target_ids: { string }, is_batch: boolean): (any, error?)
    local base = base_set()
    local active = active_set()

    if not is_batch then
        local trait_id = target_ids[1]
        if id_set.has(base, trait_id) then
            return nil, errors.new({ message = tostring("`" .. trait_id .. "` is a base capability of this agent and cannot be deactivated at runtime."), kind = errors.PERMISSION_DENIED })
        end
        if not id_set.has(active, trait_id) then
            return { message = "Capability `" .. trait_id .. "` is not active." }
        end
        local contexts = active_contexts()
        contexts[trait_id] = nil
        return apply(id_set.remove(active, trait_id), contexts,
            "Deactivated capability `" .. trait_id .. "`. Its tools and guidance are no longer available.")
    end

    -- Atomic fail-closed validation: reject before mutating if ANY requested id is a base capability.
    for _, trait_id in ipairs(target_ids) do
        if id_set.has(base, trait_id) then
            return nil, errors.new({ message = tostring("`" .. trait_id .. "` is a base capability of this agent and cannot be deactivated at runtime."), kind = errors.PERMISSION_DENIED })
        end
    end

    local new_active = active
    local contexts = active_contexts()
    local deactivated_ids: { string } = {}
    local not_active_ids: { string } = {}
    for _, trait_id in ipairs(target_ids) do
        if id_set.has(active, trait_id) then
            new_active = id_set.remove(new_active, trait_id)
            contexts[trait_id] = nil
            deactivated_ids[#deactivated_ids + 1] = trait_id
        else
            not_active_ids[#not_active_ids + 1] = trait_id
        end
    end

    if #deactivated_ids == 0 then
        return {
            message = "Capabilities not active: `" .. table.concat(not_active_ids, "`, `") .. "`.",
            deactivated = {},
            not_active = not_active_ids,
        }
    end

    local msg = "Deactivated capabilities: `" .. table.concat(deactivated_ids, "`, `") ..
        "`. Their tools and guidance are no longer available."
    if #not_active_ids > 0 then
        msg = msg .. " Not active: `" .. table.concat(not_active_ids, "`, `") .. "`."
    end
    local extra: { [string]: any } = { deactivated = deactivated_ids }
    if #not_active_ids > 0 then extra.not_active = not_active_ids end
    return apply(new_active, contexts, msg, extra)
end

local function handler(args: any): (any, error?)
    args = (type(args) == "table") and args or {}
    local action = tostring(args.action or "")
    local namespaces = ctx.get("namespaces")
    local trait_ids = configured_traits()

    if action == "list" then
        return list_traits(args, namespaces, string.lower(tostring(args.q or "")))
    end

    if action ~= "activate" and action ~= "deactivate" then
        return nil, errors.new({ message = "Unknown action. Use list, activate, or deactivate.", kind = errors.INVALID })
    end

    local target_ids, is_batch, raw_batch_count, id_err = parse_target_ids(args, action)
    if not target_ids then return nil, id_err end

    if action == "activate" then
        return activate_traits(args, target_ids, is_batch, raw_batch_count, namespaces, trait_ids)
    end

    return deactivate_traits(target_ids, is_batch)
end

return { handler = handler }
