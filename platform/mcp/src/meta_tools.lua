-- The meta-tools: the always-present surface that drives discovery + runtime trait
-- activation. session_info / list_traits / find_traits / describe_trait orient the
-- agent; use_trait / drop_trait / set_traits / reset_traits / use_profile mutate the
-- credential's active trait set (persisted, so the surface change survives the next
-- stateless request); list_tools / find_tools / call_tool work the resulting tool
-- surface. Trait activation NEVER grants capability beyond the credential's
-- allowed-trait ceiling; it only reveals already-allowed packs.

local consts = require("mcp_consts")
local traits = require("mcp_traits")
local surface = require("mcp_surface")
local repo = require("mcp_repo")
local canonical_json = require("canonical_json")
local keyset = require("keyset")

local M = {}

M.DEFS = consts.META_TOOL_DEFS

local META_SET: { [string]: any } = {}
for _, t in ipairs(M.DEFS) do META_SET[t.name] = t end

function M.definition(name: string): any return META_SET[name] end

function M.is_meta(name: any): boolean
    return type(name) == "string" and META_SET[name :: string] ~= nil
end

function M.definitions(principal: any): { any }
    local out: { any } = {}
    for _, definition in ipairs(M.DEFS) do
        out[#out + 1] = definition
    end
    return out
end

-- Collect trait ids from the declared ids / id arguments, then keep only ids
-- the credential is allowed to activate and that
-- resolve to a real trait.
local function collect_ids(args: any): { string }
    local out: { string } = {}
    local seen: { [string]: boolean } = {}
    local function add(v: any)
        if type(v) == "string" and v ~= "" and not seen[v] then seen[v] = true; out[#out + 1] = v end
    end
    if type(args) == "table" then
        add((args :: any).id)
        for _, v in ipairs(((args :: any).ids or {}) :: { any }) do add(v) end
    end
    return out
end

local TRAIT_LIST_FIELDS: { [string]: boolean } = {
    description = true,
}

local TOOL_LIST_FIELDS: { [string]: boolean } = {
    description = true,
    active = true,
    trait_ids = true,
}

local function is_plain_array(value: any): boolean
    if type(value) ~= "table" then return false end
    local count = 0
    for _ in pairs(value :: { [any]: any }) do count = count + 1 end
    return count == #(value :: { any })
end

local function selected_fields(args: any, allowed: { [string]: boolean }): ({ [string]: boolean }?, any?)
    local requested = type(args) == "table" and (args :: any).fields or nil
    if requested == nil then return {}, nil end
    if not is_plain_array(requested) then
        return nil, errors.new({ kind = errors.INVALID, message = "fields must be an array" })
    end
    local selected: { [string]: boolean } = {}
    for _, field in ipairs(requested :: { any }) do
        if type(field) ~= "string" or allowed[field] ~= true then
            return nil, errors.new({ kind = errors.INVALID, message = "unsupported field: " .. tostring(field) })
        end
        selected[field] = true
    end
    return selected, nil
end

local function dedupe(list: { string }): { string }
    local seen: { [string]: boolean } = {}
    local out: { string } = {}
    for _, id in ipairs(list) do if not seen[id] then seen[id] = true; out[#out + 1] = id end end
    return out
end

-- Persist + reflect a new active set on the principal so this request's surface
-- (and the report it returns) is consistent with what the next request will see.
local function apply_active(principal: any, new_active: { string }): ({ string }?, any?, { any }?)
    local cleaned: { string } = {}
    local resolved_traits: { any } = {}
    for _, id in ipairs(dedupe(new_active)) do
        if traits.is_allowed(id, principal.allowed_trait_ids, principal.restrict_traits) then
            local trait, err = traits.get(id)
            if err then return nil, err end
            if trait ~= nil then
                cleaned[#cleaned + 1] = id
                resolved_traits[#resolved_traits + 1] = trait
            end
        end
    end
    local stored, err = repo.persist_active_traits((principal :: any).credential_id, cleaned)
    if err or not stored then return nil, err or errors.new({ kind = errors.INTERNAL, message = "trait persistence failed" }) end
    (principal :: any).active_trait_ids = cleaned
    return cleaned, nil, resolved_traits
end

local function active_prompts(resolved_traits: { any }): { any }
    local out: { any } = {}
    for _, t in ipairs(resolved_traits) do
        local prompt = (t :: any).prompt
        if type(prompt) == "string" and prompt ~= "" then
            out[#out + 1] = {
                trait_id = (t :: any).id,
                name = (t :: any).name,
                prompt = prompt,
            }
        end
    end
    return out
end

local function activation_result(active: { string }, visible: { string }, resolved_traits: { any }): any
    local res: any = { active_traits = active, visible_tools = visible }
    local prompts = active_prompts(resolved_traits)
    if #prompts > 0 then res.prompts = prompts end
    return res
end

local function visible_tool_names(principal: any): ({ string }?, any?)
    local summaries, _, err = surface.build_summaries(principal)
    if err then return nil, err end
    local names: { string } = {}
    for _, s in ipairs((summaries or {}) :: { any }) do names[#names + 1] = (s :: any).name end
    return names
end

local function allowed_trait_list(principal: any): ({ any }?, any?)
    return traits.list_allowed(principal.allowed_trait_ids, principal.restrict_traits)
end

local function trait_summary(t: any, fields: { [string]: boolean }?): any
    local row: any = {
        id = (t :: any).id,
        name = (t :: any).name,
        tags = (t :: any).tags,
        tool_count = #((t :: any).tool_ids or {}),
    }
    if fields and fields.description then row.description = (t :: any).description or "" end
    return row
end

local function trait_tool_names_map(trait_list: { any }): ({ [string]: { string } }?, any?)
    local summary_cache: { [string]: any } = {}
    local by_trait: { [string]: { string } } = {}
    for _, t in ipairs(trait_list) do
        local names: { string } = {}
        local seen: { [string]: boolean } = {}
        for _, tid in ipairs(((t :: any).tool_ids or {}) :: { string }) do
            local cached = summary_cache[tid]
            if cached == nil then
                local resolved, err = surface.summary_for(tid)
                if err then return nil, err end
                cached = resolved or false
                summary_cache[tid] = cached
            end
            if cached ~= false and not seen[(cached :: any).name] then
                seen[(cached :: any).name] = true
                names[#names + 1] = (cached :: any).name
            end
        end
        by_trait[(t :: any).id] = names
    end
    return by_trait, nil
end

local function build_trait_ids_by_tool_id(allowed_traits: { any }): { [string]: { string } }
    local sets: { [string]: { [string]: boolean } } = {}
    local lists: { [string]: { string } } = {}
    for _, t in ipairs(allowed_traits) do
        local tid = (t :: any).id
        for _, tool_id in ipairs(((t :: any).tool_ids or {}) :: { string }) do
            local seen = sets[tool_id]
            if not seen then
                seen = {}
                sets[tool_id] = seen
                lists[tool_id] = {}
            end
            if not seen[tid] then
                seen[tid] = true
                lists[tool_id][#lists[tool_id] + 1] = tid
            end
        end
    end
    for _, list in pairs(lists) do table.sort(list) end
    return lists
end

-- Resolve sorted allowed trait ids providing a tool by canonical registry id
-- (when allow_canonical_id is true, taking precedence over public alias) or by
-- public tool name. Only inspects traits permitted under the credential's
-- authenticated scope (zero existence oracle).
local function allowed_traits_for_tool_ref(principal: any, tool_ref: string, allow_canonical_id: boolean): ({ string }, any?)
    if type(tool_ref) ~= "string" or tool_ref == "" then return {}, nil end
    local allowed, allowed_err = allowed_trait_list(principal)
    if allowed_err then return {}, allowed_err end
    local allowed_list = (allowed or {}) :: { any }
    local summary_cache: { [string]: any } = {}
    local function get_summary(tid: string): (any?, any?)
        local cached = summary_cache[tid]
        if cached == nil then
            local resolved, err = surface.summary_for(tid)
            if err then return nil, err end
            cached = resolved or false
            summary_cache[tid] = cached
        end
        return cached ~= false and cached or nil, nil
    end

    if allow_canonical_id then
        local by_rid: { string } = {}
        local seen_rid_trait: { [string]: boolean } = {}
        for _, t in ipairs(allowed_list) do
            local trait_id = (t :: any).id
            if not seen_rid_trait[trait_id] then
                for _, tid in ipairs(((t :: any).tool_ids or {}) :: { string }) do
                    if tid == tool_ref then
                        local summary, err = get_summary(tid)
                        if err then return {}, err end
                        if summary then
                            seen_rid_trait[trait_id] = true
                            by_rid[#by_rid + 1] = trait_id
                        end
                        break
                    end
                end
            end
        end
        if #by_rid > 0 then
            table.sort(by_rid)
            return by_rid, nil
        end
    end

    local providing: { string } = {}
    local seen_trait: { [string]: boolean } = {}
    for _, t in ipairs(allowed_list) do
        local trait_id = (t :: any).id
        if not seen_trait[trait_id] then
            for _, tid in ipairs(((t :: any).tool_ids or {}) :: { string }) do
                local summary, err = get_summary(tid)
                if err then return {}, err end
                if summary and (summary :: any).name == tool_ref then
                    seen_trait[trait_id] = true
                    providing[#providing + 1] = trait_id
                    break
                end
            end
        end
    end
    table.sort(providing)
    return providing, nil
end

-- allowed_traits_for_tool_name: return sorted allowed trait ids that provide a
-- tool with the given public name. Only inspects traits permitted under the
-- credential's authenticated scope (zero existence oracle).
function M.allowed_traits_for_tool_name(principal: any, tool_public_name: string): ({ string }, any?)
    return allowed_traits_for_tool_ref(principal, tool_public_name, false)
end

local function tool_summary(
    summary: any,
    fields: { [string]: boolean }?,
    active_ids: { [string]: boolean }?,
    trait_ids_by_tool_id: { [string]: { string } }?,
    bucket: { any }?
): any
    local row: any = { name = (summary :: any).name }
    if fields then
        if fields.description then row.description = (summary :: any).description or "" end
        if fields.active then
            if bucket and #bucket > 1 then
                local is_active = false
                for _, item in ipairs(bucket) do
                    if active_ids ~= nil and active_ids[(item :: any).id] == true then
                        is_active = true
                        break
                    end
                end
                row.active = is_active
            else
                row.active = (active_ids ~= nil and active_ids[(summary :: any).id] == true)
            end
        end
        if fields.trait_ids then
            if bucket and #bucket > 1 then
                local seen: { [string]: boolean } = {}
                local merged: { string } = {}
                for _, item in ipairs(bucket) do
                    local list = trait_ids_by_tool_id and trait_ids_by_tool_id[(item :: any).id] or {}
                    for _, tid in ipairs(list) do
                        if not seen[tid] then
                            seen[tid] = true
                            merged[#merged + 1] = tid
                        end
                    end
                end
                table.sort(merged)
                row.trait_ids = merged
            else
                local providing = trait_ids_by_tool_id and trait_ids_by_tool_id[(summary :: any).id] or {}
                row.trait_ids = providing
            end
        end
    end
    return row
end

local function matches_tool_query(summary: any, q: string): boolean
    local trimmed = q:match("^%s*(.-)%s*$") or ""
    if trimmed == "" then return true end
    local hay = ((summary :: any).name .. " " .. ((summary :: any).description or "")):lower()
    if hay:find(trimmed, 1, true) then return true end
    local has_token = false
    for token in trimmed:gmatch("%S+") do
        has_token = true
        if not hay:find(token, 1, true) then return false end
    end
    return has_token
end

local function tool_summary_catalog(
    principal: any,
    available: boolean,
    need_active: boolean,
    need_traits: boolean
): ({ any }?, { [string]: any }?, { [string]: { any } }?, { [string]: boolean }?, { [string]: { string } }?, any?)
    local summaries: { any } = {}
    local by_id: { [string]: any } = {}
    local by_name: { [string]: { any } } = {}
    local active_ids: { [string]: boolean }? = nil
    local trait_ids_by_tool_id: { [string]: { string } }? = nil
    local function index_summary(summary: any)
        summaries[#summaries + 1] = summary
        local rid = (summary :: any).id
        if type(rid) == "string" and rid ~= "" then
            by_id[rid] = summary
        end
        local dname = (summary :: any).name
        if type(dname) == "string" and dname ~= "" then
            local bucket = by_name[dname]
            if not bucket then
                bucket = {}
                by_name[dname] = bucket
            end
            bucket[#bucket + 1] = summary
        end
    end
    if available then
        local id_set: { [string]: boolean } = {}
        local direct, direct_err = surface.direct_tool_ids(principal)
        if direct_err then return nil, nil, nil, nil, nil, direct_err end
        for _, id in ipairs((direct or {}) :: { string }) do id_set[id] = true end
        local allowed, allowed_err = allowed_trait_list(principal)
        if allowed_err then return nil, nil, nil, nil, nil, allowed_err end
        local allowed_list = (allowed or {}) :: { any }
        for _, t in ipairs(allowed_list) do
            for _, tid in ipairs(((t :: any).tool_ids or {}) :: { string }) do id_set[tid] = true end
        end
        if need_traits then
            trait_ids_by_tool_id = build_trait_ids_by_tool_id(allowed_list)
        end
        if need_active then
            local resolved_active, active_err = surface.active_tool_ids(principal)
            if active_err then return nil, nil, nil, nil, nil, active_err end
            active_ids = (resolved_active or {}) :: { [string]: boolean }
        end
        local sorted_ids: { string } = {}
        for id, ok in pairs(id_set) do
            if ok then sorted_ids[#sorted_ids + 1] = id end
        end
        table.sort(sorted_ids)
        for _, id in ipairs(sorted_ids) do
            local summary, err = surface.summary_for(id)
            if err then return nil, nil, nil, nil, nil, err end
            if summary then index_summary(summary) end
        end
    else
        local built, _names, err = surface.build_summaries(principal)
        if err then return nil, nil, nil, nil, nil, err end
        for _, summary in ipairs((built or {}) :: { any }) do
            index_summary(summary)
        end
        if need_active then
            local set: { [string]: boolean } = {}
            for _, s in ipairs(summaries) do set[(s :: any).id] = true end
            active_ids = set
        end
        if need_traits then
            local allowed, allowed_err = allowed_trait_list(principal)
            if allowed_err then return nil, nil, nil, nil, nil, allowed_err end
            trait_ids_by_tool_id = build_trait_ids_by_tool_id((allowed or {}) :: { any })
        end
    end
    return summaries, by_id, by_name, active_ids, trait_ids_by_tool_id, nil
end

local function resolve_describe_target(
    target: string,
    by_id: { [string]: any },
    by_name: { [string]: { any } }
): (any?, any?)
    local by_registry_id = by_id[target]
    if by_registry_id ~= nil then return by_registry_id, nil end
    local matches = by_name[target]
    if matches ~= nil then
        if #matches == 1 then return matches[1], nil end
        local colliding_ids: { string } = {}
        for _, item in ipairs(matches) do colliding_ids[#colliding_ids + 1] = (item :: any).id end
        table.sort(colliding_ids)
        return nil, errors.new({ kind = errors.CONFLICT,
            message = "MCP tool name collision: " .. target, retryable = false,
            details = { code = "TOOL_NAME_COLLISION", name = target, tool_ids = colliding_ids } })
    end
    return nil, nil
end

-- The dispatcher supplies call_tool's invoker and wraps the returned value for
-- transport. A proxied result carries its target id and output schema presence.
function M.handle(name: string, args: any, principal: any, invoke_fn: any): (any?, any?, string?, boolean?)
    args = args or {}

    if name == "session_info" then
        local allowed_ids: { string } = {}
        local visible_traits: { [string]: boolean } = {}
        local allowed, allowed_err = allowed_trait_list(principal)
        if allowed_err then return nil, allowed_err end
        for _, t in ipairs((allowed or {}) :: { any }) do
            allowed_ids[#allowed_ids + 1] = (t :: any).id
            visible_traits[(t :: any).id] = true
        end
        local active_ids: { string } = {}
        for _, id in ipairs((principal :: any).active_trait_ids or {}) do
            if visible_traits[id] then active_ids[#active_ids + 1] = id end
        end
        local visible, visible_err = visible_tool_names(principal)
        if visible_err then return nil, visible_err end
        local meta_names: { string } = {}
        for _, definition in ipairs(M.definitions(principal)) do meta_names[#meta_names + 1] = definition.name end
        return {
            identity = (principal :: any).actor_id,
            actor = (principal :: any).actor_id,
            whitelist_component_ids = (principal :: any).whitelist_component_ids,
            scoped = ((principal :: any).whitelist_prefixes ~= nil),
            active_traits = active_ids,
            allowed_traits = allowed_ids,
            visible_tools = visible,
            meta_tools = meta_names,
            agent_profile = (principal :: any).agent_profile,
        }, nil
    end

    if name == "list_traits" then
        local limit, cursor, page_err = keyset.args(args)
        if page_err then return nil, page_err end
        local fields, fields_err = selected_fields(args, TRAIT_LIST_FIELDS)
        if fields_err then return nil, fields_err end
        local allowed, allowed_err = allowed_trait_list(principal)
        if allowed_err then return nil, allowed_err end
        local rows: { any } = {}
        for _, t in ipairs((allowed or {}) :: { any }) do rows[#rows + 1] = trait_summary(t, fields) end
        local page, next_cursor = keyset.page(rows, keyset.field("id"), limit :: integer, cursor)
        return { traits = page, next_cursor = next_cursor }, nil
    end

    if name == "find_traits" then
        local limit, cursor, page_err = keyset.args(args)
        if page_err then return nil, page_err end
        local fields, fields_err = selected_fields(args, TRAIT_LIST_FIELDS)
        if fields_err then return nil, fields_err end
        local allowed, allowed_err = allowed_trait_list(principal)
        if allowed_err then return nil, allowed_err end
        local allowed_list = (allowed or {}) :: { any }
        local tool_names_by_trait: { [string]: { string } }? = nil
        local query = (args :: any).query
        if type(query) == "string" and query:match("[%w_]") ~= nil then
            local resolved, resolve_err = trait_tool_names_map(allowed_list)
            if resolve_err then return nil, resolve_err end
            tool_names_by_trait = resolved
        end
        local matched, next_cursor = traits.find(allowed_list, query, (args :: any).tags,
            limit :: integer, cursor, tool_names_by_trait)
        local rows: { any } = {}
        for _, t in ipairs(matched) do rows[#rows + 1] = trait_summary(t, fields) end
        return { traits = rows, next_cursor = next_cursor }, nil
    end

    if name == "describe_trait" then
        local id = (args :: any).id
        if type(id) ~= "string" or not traits.is_allowed(id :: string, principal.allowed_trait_ids, principal.restrict_traits) then
            return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "unknown or disallowed trait" })
        end
        local trait, err = traits.get(id)
        if err then return nil, err end
        if not trait then return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "unknown or disallowed trait" }) end
        local names: { string } = {}
        local seen: { [string]: boolean } = {}
        for _, tid in ipairs(((trait :: any).tool_ids or {}) :: { string }) do
            local summary, sum_err = surface.summary_for(tid)
            if sum_err then return nil, sum_err end
            if summary and not seen[(summary :: any).name] then
                seen[(summary :: any).name] = true
                names[#names + 1] = (summary :: any).name
            end
        end
        table.sort(names)
        local described: any = trait
        described.tool_names = names
        return described, nil
    end

    if name == "use_trait" then
        local add = collect_ids(args)
        local next_active: { string } = {}
        for _, id in ipairs((principal :: any).active_trait_ids :: { string }) do next_active[#next_active + 1] = id end
        for _, id in ipairs(add) do next_active[#next_active + 1] = id end
        local active, active_err, resolved_traits = apply_active(principal, next_active)
        if active_err then return nil, active_err end
        local visible, visible_err = visible_tool_names(principal)
        if visible_err then return nil, visible_err end
        return activation_result(active :: { string }, visible :: { string }, (resolved_traits or {}) :: { any }), nil
    end

    if name == "drop_trait" then
        local rm: { [string]: boolean } = {}
        for _, id in ipairs(collect_ids(args)) do rm[id] = true end
        local next_active: { string } = {}
        for _, id in ipairs((principal :: any).active_trait_ids :: { string }) do
            if not rm[id] then next_active[#next_active + 1] = id end
        end
        local active, active_err = apply_active(principal, next_active)
        if active_err then return nil, active_err end
        local visible, visible_err = visible_tool_names(principal)
        if visible_err then return nil, visible_err end
        return { active_traits = active, visible_tools = visible }, nil
    end

    if name == "set_traits" then
        local active, active_err, resolved_traits = apply_active(principal, collect_ids(args))
        if active_err then return nil, active_err end
        local visible, visible_err = visible_tool_names(principal)
        if visible_err then return nil, visible_err end
        return activation_result(active :: { string }, visible :: { string }, (resolved_traits or {}) :: { any }), nil
    end

    if name == "reset_traits" then
        local active, active_err, resolved_traits = apply_active(principal, (principal :: any).default_active_trait_ids :: { string })
        if active_err then return nil, active_err end
        local visible, visible_err = visible_tool_names(principal)
        if visible_err then return nil, visible_err end
        return activation_result(active :: { string }, visible :: { string }, (resolved_traits or {}) :: { any }), nil
    end

    if name == "use_profile" then
        local profile: any = (principal :: any).agent_profile or {}
        local preferred: { string } = {}
        if type(profile.preferred_trait_ids) == "table" then
            for _, id in ipairs(profile.preferred_trait_ids :: { any }) do
                if type(id) == "string" then preferred[#preferred + 1] = id :: string end
            end
        end
        if (args :: any).dry_run == true then
            return { preferred_traits = preferred, active_traits = (principal :: any).active_trait_ids }, nil
        end
        local next_active: { string } = {}
        for _, id in ipairs((principal :: any).active_trait_ids :: { string }) do next_active[#next_active + 1] = id end
        for _, id in ipairs(preferred) do next_active[#next_active + 1] = id end
        local active, active_err, resolved_traits = apply_active(principal, next_active)
        if active_err then return nil, active_err end
        local visible, visible_err = visible_tool_names(principal)
        if visible_err then return nil, visible_err end
        return activation_result(active :: { string }, visible :: { string }, (resolved_traits or {}) :: { any }), nil
    end

    if name == "describe_tool" then
        local single_id = (args :: any).id
        local batch_ids = (args :: any).ids
        if single_id ~= nil and batch_ids ~= nil then
            return nil, errors.new({ kind = errors.INVALID, message = "describe_tool accepts either id or ids, not both" })
        end
        local is_batch = batch_ids ~= nil
        local requested_ids: { string } = {}
        if is_batch then
            if not is_plain_array(batch_ids) then
                return nil, errors.new({ kind = errors.INVALID, message = "describe_tool ids must be an array" })
            end
            if #(batch_ids :: { any }) == 0 then
                return nil, errors.new({ kind = errors.INVALID, message = "describe_tool ids must not be empty" })
            end
            if #(batch_ids :: { any }) > consts.DEFAULTS.DESCRIBE_TOOL_MAX_IDS then
                return nil, errors.new({ kind = errors.INVALID,
                    message = "describe_tool ids exceeds maximum of " .. tostring(consts.DEFAULTS.DESCRIBE_TOOL_MAX_IDS) })
            end
            local seen: { [string]: boolean } = {}
            for _, v in ipairs(batch_ids :: { any }) do
                if type(v) ~= "string" or (v :: string):match("^%s*$") ~= nil then
                    return nil, errors.new({ kind = errors.INVALID, message = "describe_tool ids entries must be non-empty strings" })
                end
                local entry = v :: string
                if not seen[entry] then
                    seen[entry] = true
                    requested_ids[#requested_ids + 1] = entry
                end
            end
        else
            if type(single_id) ~= "string" or (single_id :: string):match("^%s*$") ~= nil then
                return nil, errors.new({ kind = errors.INVALID, message = "describe_tool requires an id" })
            end
            requested_ids[1] = single_id
        end

        local available = (args :: any).available == true
        local _summaries, by_id, by_name, active_ids, trait_ids_by_tool_id, catalog_err = tool_summary_catalog(principal, available, true, true)
        if catalog_err then return nil, catalog_err end

        if not is_batch then
            local target = requested_ids[1]
            local match, resolve_err = resolve_describe_target(target, by_id :: { [string]: any }, by_name :: { [string]: { any } })
            if resolve_err then return nil, resolve_err end
            if not match then
                return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "unknown or unavailable tool: " .. target })
            end
            local descriptor, desc_err = surface.descriptor_for((match :: any).id)
            if desc_err then return nil, desc_err end
            if not descriptor then
                return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "unknown or unavailable tool: " .. target })
            end
            return {
                tool = descriptor,
                active = (active_ids ~= nil and active_ids[(match :: any).id] == true),
                trait_ids = trait_ids_by_tool_id and trait_ids_by_tool_id[(match :: any).id] or {},
            }, nil
        end

        local entries: { any } = {}
        local seen_resolved_ids: { [string]: boolean } = {}
        for _, req_id in ipairs(requested_ids) do
            local match, resolve_err = resolve_describe_target(req_id, by_id :: { [string]: any }, by_name :: { [string]: { any } })
            if resolve_err then return nil, resolve_err end
            if match then
                local resolved_id = (match :: any).id
                if not seen_resolved_ids[resolved_id] then
                    seen_resolved_ids[resolved_id] = true
                    local descriptor, desc_err = surface.descriptor_for(resolved_id)
                    if desc_err then return nil, desc_err end
                    if descriptor then
                        entries[#entries + 1] = {
                            tool = descriptor,
                            active = (active_ids ~= nil and active_ids[resolved_id] == true),
                            trait_ids = trait_ids_by_tool_id and trait_ids_by_tool_id[resolved_id] or {},
                        }
                    end
                end
            end
        end
        return { tools = entries }, nil
    end

    if name == "list_tools" or name == "find_tools" then
        local limit, cursor, page_err = keyset.args(args)
        if page_err then return nil, page_err end
        local fields, fields_err = selected_fields(args, TOOL_LIST_FIELDS)
        if fields_err then return nil, fields_err end
        local selected = (fields or {}) :: { [string]: boolean }
        local available = (args :: any).available == true
        local summaries, _by_id, by_name, active_ids, trait_ids_by_tool_id, catalog_err = tool_summary_catalog(
            principal, available, selected.active == true, selected.trait_ids == true)
        if catalog_err then return nil, catalog_err end
        local rows = (summaries or {}) :: { any }
        if name == "find_tools" then
            local q = type((args :: any).query) == "string" and ((args :: any).query :: string):lower() or ""
            local matched: { any } = {}
            for _, s in ipairs(rows) do
                if matches_tool_query(s, q) then matched[#matched + 1] = s end
            end
            rows = matched
        end
        -- keyset.page requires unique keys; deduplicate by tool name so available=true
        -- catalogs with colliding aliases paginate deterministically without skipping.
        local unique_rows: { any } = {}
        local seen_names: { [string]: boolean } = {}
        for _, s in ipairs(rows) do
            local dname = (s :: any).name
            if type(dname) == "string" and dname ~= "" and not seen_names[dname] then
                seen_names[dname] = true
                unique_rows[#unique_rows + 1] = s
            end
        end
        local page, next_cursor = keyset.page(unique_rows, keyset.field("name"), limit :: integer, cursor)
        local full_by_name = (by_name or {}) :: { [string]: { any } }
        local out: { any } = {}
        for _, summary in ipairs(page) do
            out[#out + 1] = tool_summary(summary, selected, active_ids, trait_ids_by_tool_id, full_by_name[(summary :: any).name])
        end
        return { tools = out, next_cursor = next_cursor }, nil
    end

    if name == "call_tool" then
        local inner = (args :: any).id
        if type(inner) ~= "string" or inner == "" then return nil, errors.new({ kind = errors.INVALID, message = "call_tool requires an id" }) end
        local _, name_to_id, err, by_name = surface.build(principal)
        if err then return nil, err end
        -- Resolve canonical registry IDs before aliases to match describe_tool.
        local tool_id: string? = nil
        local descriptor: any = nil
        for dname, rid in pairs(name_to_id :: { [string]: string }) do
            if rid == inner then
                tool_id = rid
                descriptor = type(by_name) == "table" and (by_name :: { [string]: any })[dname] or nil
                break
            end
        end
        if tool_id == nil then
            tool_id = (name_to_id :: { [string]: string })[inner]
            if type(tool_id) == "string" and tool_id ~= "" then
                descriptor = type(by_name) == "table" and (by_name :: { [string]: any })[inner] or nil
            end
        end
        if type(tool_id) ~= "string" or tool_id == "" then
            local providing, hint_err = allowed_traits_for_tool_ref(principal, inner, true)
            if hint_err then return nil, hint_err end
            local message = "tool not active: " .. inner
            if #providing > 0 then
                message = message .. ". Activate an allowed trait via use_trait: " .. table.concat(providing, ", ")
            end
            return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = message })
        end
        if type(invoke_fn) ~= "function" then return nil, errors.new({ kind = errors.INTERNAL, message = "no invoker" }) end
        local result, invoke_err, has_output_schema = invoke_fn(tool_id, (args :: any).arguments or canonical_json.object({}), { "params", "arguments", "arguments" }, descriptor)
        return result, invoke_err, tool_id, has_output_schema
    end

    return nil, errors.new({ kind = errors.NOT_FOUND, message = "unknown meta tool: " .. tostring(name) })
end

return M
