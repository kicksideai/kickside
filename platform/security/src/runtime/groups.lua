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
-- answer's unavailable list. Every other group must exist.
-- A custom role stands on its enabled stored row: without one, no policy or
-- composition that names the role gives anything.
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
    local scope_targeted
    local grants, natives, visited, active, live = {}, {}, {}, {}, {}
    local targets, custom_slugs, custom, stored = {}, {}, {}, {}
    local function read(id)
        local entry, err = registry.get(id)
        if err and not errors.is(err, errors.NOT_FOUND) then return nil, err end
        return entry, nil
    end
    local function visit(group, depth)
        if active[group] or depth > 128 then return invalid("cyclic or excessively nested scope groups at " .. group) end
        if visited[group] then return nil end
        active[group] = true
        local own = {policies = {}, authored = {}, granted = {}, sources = {}}
        grants[group] = own
        local entry, read_err = read(group)
        if read_err then return read_err end
        local native_sources, native_err = composition.native_runtime_policies(group)
        if native_err then return native_err end
        natives[group] = native_sources
        if declarations[group] then
            live[group] = true
            if scope_targeted == nil then
                local targeted, targeted_err = composition.scope_targeted_policies(registry.find)
                if targeted_err then return targeted_err end
                scope_targeted = targeted
            end
            local sources, composed_policies, expand_err = composition.expand_composition(
                declarations[group], registry.find, nil, group, scope_targeted, declarations)
            if expand_err then return expand_err end
            for _, policy in ipairs(composed_policies) do own.granted[policy] = true end
            for _, source in ipairs(sources) do
                own.sources[#own.sources + 1] = source
                local err = visit(source, depth + 1)
                if err then return err end
            end
        end
        if entry and entry.kind == consts.SCOPE_KIND and (entry.meta or {}).managed_by ~= consts.MANAGED_BY then
            local data = entry.data or {}
            local policies_err = list_error(data.policies or {}, "authored scope policies")
            if policies_err then return policies_err end
            if #(data.policies or {}) > 0 or data.groups ~= nil then live[group] = true end
            for _, policy in ipairs(data.policies or {}) do own.authored[policy] = true end
            if data.groups ~= nil then
                local groups_err = list_error(data.groups, "authored scope groups")
                if groups_err then return groups_err end
                for _, source in ipairs(data.groups) do
                    own.sources[#own.sources + 1] = source
                    local err = visit(source, depth + 1)
                    if err then return err end
                end
            end
        end
        targets[#targets + 1] = group
        local namespace, slug = group:match("^([^:]+):(.+)$")
        if namespace == consts.CUSTOM_SCOPE_NS then
            custom[group] = true
            custom_slugs[#custom_slugs + 1] = slug
        end
        active[group], visited[group] = nil, true
        return nil
    end
    local required = {}
    for _, group in ipairs(groups) do
        if not assigned[group] then
            local err = visit(group, 1)
            if err then return nil, err end
        end
    end
    for group in pairs(visited) do required[group] = true end
    for _, group in ipairs(groups) do
        local err = visit(group, 1)
        if err then return nil, err end
    end
    -- Each native policy is checked after its group index read, so an entry
    -- generated meanwhile is still excluded.
    local checked = {}
    for group, sources in pairs(natives) do
        for policy in pairs(sources) do
            if checked[policy] == nil then
                local source, source_err = read(policy)
                if source_err then return nil, source_err end
                checked[policy] = source ~= nil and not composition.is_derived(source)
            end
            if checked[policy] then
                grants[group].granted[policy] = true
                live[group] = true
            end
        end
    end
    if #targets > 0 then
        local rows, rows_err = store.for_groups(targets, custom_slugs)
        if rows_err then return nil, rows_err end
        for _, row in ipairs(rows) do
            local group = row.target ~= "" and row.target or consts.CUSTOM_SCOPE_NS .. ":" .. row.slug
            if row.enabled and row.target == "" then stored[group] = true end
            if row.enabled and visited[group] and group ~= excluded then
                live[group] = true
                for _, policy in ipairs(row.policies) do grants[group].policies[policy] = true end
            end
        end
    end
    for group in pairs(custom) do
        if not stored[group] then live[group] = nil end
    end
    local unavailable = {}
    for group in pairs(visited) do
        if not live[group] and not required[group] then
            unavailable[group] = true
        elseif not live[group] then
            return nil, errors.new({kind = errors.NOT_FOUND, retryable = false, message = "policy group not found",
                details = {code = "group_not_found", group_id = group}})
        end
    end
    local policies, authored, granted, collected = {}, {}, {}, {}
    local function collect(group)
        if collected[group] or not live[group] then return end
        collected[group] = true
        local own = grants[group]
        for id in pairs(own.policies) do policies[id] = true end
        for id in pairs(own.authored) do authored[id] = true end
        for id in pairs(own.granted) do granted[id] = true end
        for _, source in ipairs(own.sources) do collect(source) end
    end
    for _, group in ipairs(groups) do collect(group) end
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
