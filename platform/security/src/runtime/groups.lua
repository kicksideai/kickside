-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runtime composition uses IDs, never policy bodies or a copy of another owner's descriptor.
local registry = require("registry")
local store = require("scope_store")
local consts = require("security_consts")
local composition = require("policy_composition")
local M = {}
local function invalid(message: string): error
    return errors.new({kind = errors.INVALID, retryable = false, message = message})
end
local function list_error(values: any, field: string): error?
    if type(values) ~= "table" then return invalid(field .. " must be an array") end
    local count = 0
    for i, value in pairs(values) do
        if type(i) ~= "number" or i < 1 or math.floor(i) ~= i or type(value) ~= "string" or value == "" then
            return invalid(field .. " must contain non-empty ids in a dense array")
        end
        count = count + 1
    end
    if count ~= #values then return invalid(field .. " must be a dense array") end
    return nil
end
-- resolve(groups, options?) -> {groups = {}, policy_ids, unavailable}. Native group policies
-- are always inlined, so callers never expand a group through the Runtime's
-- group index. options.without_rows_of = <group> leaves out the stored rows that
-- add permissions to that group (a role's original permissions).
-- options.assigned lists the requested groups that are a person's stored roles:
-- such a role that is deleted or disabled grants nothing and is named in the
-- answer's unavailable list. Every other requested group must exist. Without
-- options.assigned every reached group must have a declaration, a policy or an
-- enabled row of its own, and one that is not available still grants nothing.
-- Which groups are available is decided once, before any policy is collected: a
-- custom role without an enabled stored row gives nothing, whatever names it.
function M.resolve(groups: any, options: any?): (any?, error?)
    local input_err = list_error(groups, "groups")
    if input_err then return nil, input_err end
    local excluded = type(options) == "table" and options.without_rows_of or nil
    local assigned = {}
    if type(options) == "table" and options.assigned ~= nil then
        local assigned_err = list_error(options.assigned, "assigned")
        if assigned_err then return nil, assigned_err end
        for _, group in ipairs(options.assigned) do assigned[group] = true end
    end
    local declarations, declaration_err = composition.composition_index(registry.find)
    if declaration_err then return nil, declaration_err end
    local function read(id)
        local entry, err = registry.get(id)
        if err and not errors.is(err, errors.NOT_FOUND) then return nil, err end
        return entry, nil
    end
    local reached, active = {}, {}
    local targets, custom_slugs = {}, {}
    local function reach(group, depth)
        if active[group] or depth > 128 then return invalid("cyclic or excessively nested scope groups at " .. group) end
        if reached[group] then return nil end
        active[group] = true
        local entry, read_err = read(group)
        if read_err then return read_err end
        local node = {declared = declarations[group] ~= nil, authored = {}, sources = {}}
        reached[group] = node
        for _, declaration in ipairs(declarations[group] or {}) do
            for _, source in ipairs(declaration.data.groups or {}) do node.sources[#node.sources + 1] = source end
        end
        if entry and entry.kind == consts.SCOPE_KIND and (entry.meta or {}).managed_by ~= consts.MANAGED_BY then
            local data = entry.data or {}
            local policies_err = list_error(data.policies or {}, "authored scope policies")
            if policies_err then return policies_err end
            local groups_err = list_error(data.groups or {}, "authored scope groups")
            if groups_err then return groups_err end
            if #(data.policies or {}) > 0 or data.groups ~= nil then node.declared = true end
            node.authored = data.policies or {}
            for _, source in ipairs(data.groups or {}) do node.sources[#node.sources + 1] = source end
        end
        for _, source in ipairs(node.sources) do
            local err = reach(source, depth + 1)
            if err then return err end
        end
        targets[#targets + 1] = group
        local namespace, slug = group:match("^([^:]+):(.+)$")
        if namespace == consts.CUSTOM_SCOPE_NS then custom_slugs[#custom_slugs + 1] = slug end
        active[group] = nil
        return nil
    end
    for _, group in ipairs(groups) do
        local err = reach(group, 1)
        if err then return nil, err end
    end
    local rows, rows_err = store.for_groups(targets, custom_slugs)
    if rows_err then return nil, rows_err end
    local available = composition.available_groups(rows)
    local function not_found(group)
        return errors.new({kind = errors.NOT_FOUND, retryable = false, message = "policy group not found",
            details = {code = "group_not_found", group_id = group}})
    end
    -- A native policy is checked after the group index read that names it, so an
    -- entry generated meanwhile is still excluded.
    local natives, checked = {}, {}
    local function native_policies(group)
        if natives[group] then return natives[group], nil end
        local sources, sources_err = composition.native_runtime_policies(group)
        if sources_err then return nil, sources_err end
        local own = {}
        for policy in pairs(sources) do
            if checked[policy] == nil then
                local source, source_err = read(policy)
                if source_err then return nil, source_err end
                checked[policy] = source ~= nil and not composition.is_derived(source)
            end
            if checked[policy] then own[#own + 1] = policy end
        end
        natives[group] = own
        return own, nil
    end
    local selections = {}
    for _, row in ipairs(rows) do
        local group = row.target ~= "" and row.target or consts.CUSTOM_SCOPE_NS .. ":" .. row.slug
        if row.enabled and group ~= excluded then
            selections[group] = selections[group] or {}
            for _, policy in ipairs(row.policies) do table.insert(selections[group], policy) end
        end
    end
    if type(options) ~= "table" or options.assigned == nil then
        for group, node in pairs(reached) do
            local own, own_err = native_policies(group)
            if own_err then return nil, own_err end
            if not node.declared and #own == 0 and not selections[group] then return nil, not_found(group) end
            if not available(group) then assigned[group] = true end
        end
    end

    local scope_targeted
    local policies, authored, granted, visited, live = {}, {}, {}, {}, {}
    local function visit(group)
        if visited[group] or not available(group) then return nil end
        visited[group] = true
        local node = reached[group]
        local own, own_err = native_policies(group)
        if own_err then return own_err end
        for _, policy in ipairs(own) do granted[policy] = true end
        for _, policy in ipairs(selections[group] or {}) do policies[policy] = true end
        if node.declared or #own > 0 or selections[group] then live[group] = true end
        if declarations[group] then
            if scope_targeted == nil then
                local targeted, targeted_err = composition.scope_targeted_policies(registry.find)
                if targeted_err then return targeted_err end
                scope_targeted = targeted
            end
            local _, composed_policies, expand_err = composition.expand_composition(
                declarations[group], registry.find, available, nil, group, scope_targeted, declarations)
            if expand_err then return expand_err end
            for _, policy in ipairs(composed_policies) do granted[policy] = true end
        end
        for _, policy in ipairs(node.authored) do authored[policy] = true end
        for _, source in ipairs(node.sources) do
            local err = visit(source)
            if err then return err end
        end
        return nil
    end
    local required = {}
    for _, group in ipairs(groups) do
        if not assigned[group] then
            required[group] = true
            local err = visit(group)
            if err then return nil, err end
        end
    end
    for group in pairs(visited) do required[group] = true end
    for _, group in ipairs(groups) do
        local err = visit(group)
        if err then return nil, err end
    end
    for group in pairs(required) do
        if not live[group] then return nil, not_found(group) end
    end
    local unavailable = {}
    for _, group in ipairs(groups) do
        if not live[group] then unavailable[group] = true end
    end
    local function ids(set)
        local out = {}
        for id in pairs(set) do out[#out + 1] = id end
        table.sort(out)
        return out
    end
    local expanded, expand_err = composition.expand_available(ids(policies))
    if expand_err then return nil, expand_err end
    local selected, selection_err = composition.expand(ids(authored))
    if selection_err then return nil, selection_err end
    for _, id in ipairs(expanded) do granted[id] = true end
    for _, id in ipairs(selected) do granted[id] = true end
    return {groups = {}, policy_ids = ids(granted), unavailable = ids(unavailable)}, nil
end
return M
