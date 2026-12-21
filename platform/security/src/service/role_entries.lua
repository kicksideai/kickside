-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Registry entries that express roles for published modules which read the
-- runtime's policy group index: one binding per granted policy and one
-- metadata policy per role. They are computed from the same declarations and
-- stored rows the resolver reads; no access decision of Security reads them.

local registry = require("registry")
local consts = require("security_consts")
local store = require("scope_store")
local group_sets = require("group_sets")
local composition = require("policy_composition")

local M = {}

local READERS = "Read through the policy group index by Mail up to 0.1.9, Work up to 0.1.73, Users 0.2.8, "
    .. "saved dataflow runs and Keeper's role picker; retire it when no published version reads it."

local function generated_id(kind: string, id: string): string
    return consts.CUSTOM_SCOPE_NS .. "." .. kind .. ":" .. id:gsub(".", function(c)
        return string.format("%02x", string.byte(c))
    end)
end

local function equal(left: any, right: any): boolean
    if type(left) ~= "table" or type(right) ~= "table" then return left == right end
    for key, value in pairs(left) do if not equal(value, right[key]) then return false end end
    for key in pairs(right) do if left[key] == nil then return false end end
    return true
end

-- An empty list keeps its list type through the registry encoder.
local function list(values: any): any
    local out = table.create(1, 0)
    for _, value in ipairs(values) do out[#out + 1] = value end
    return out
end

-- roles(view) -> group id -> {policies = set, sources = group ids}: composed
-- groups, stored roles and permissions, and registered group sets.
local function roles(view: any): (any?, error?)
    local out = {}
    local function role(id: string): any
        out[id] = out[id] or {policies = {}, sources = {}}
        return out[id]
    end
    local function find(filter: any): (any?, any?) return view:find(filter) end
    local function get(id: string): (any?, any?) return view:get(id) end
    local index, index_err = composition.composition_index(find)
    if not index then return nil, index_err end
    for group, declarations in pairs(index) do
        local sources, policies, expand_err = composition.expand_composition(declarations, find, get)
        if expand_err then return nil, expand_err end
        role(group).sources = sources
        for _, id in ipairs(policies) do role(group).policies[id] = true end
    end
    local rows, rows_err = store.list_enabled()
    if not rows then return nil, rows_err end
    for _, row in ipairs(rows) do
        local policies, policies_err = composition.expand_available(row.policies, get)
        if not policies then return nil, policies_err end
        local target = role(row.target ~= "" and row.target or consts.CUSTOM_SCOPE_NS .. ":" .. row.slug)
        for _, id in ipairs(policies) do target.policies[id] = true end
    end
    local sets, sets_err = group_sets.list()
    if not sets then return nil, sets_err end
    for _, set in ipairs(sets) do role(set.scope_name).sources = set.groups end
    return out, nil
end

-- grants(all, native) -> group id -> set of policy ids, with the policies of
-- every source group.
local function grants(all: any, native: any): (any?, error?)
    local own = {}
    for id, entry in pairs(native) do
        local namespace = registry.parse_id(id).ns
        for _, name in ipairs(entry.data.groups or {}) do
            local parsed = registry.parse_id(name)
            local group = (parsed.ns ~= "" and parsed.ns or namespace) .. ":" .. parsed.name
            own[group] = own[group] or {}
            own[group][id] = true
        end
    end
    local out, visiting = {}, {}
    local function visit(group: string): (any?, error?)
        if out[group] then return out[group], nil end
        if visiting[group] then
            return nil, (errors.new({kind = errors.INVALID, retryable = false,
                message = "group composition cycle at " .. group}) :: error)
        end
        visiting[group] = true
        local set = {}
        local role = all[group] or {policies = {}, sources = {}}
        for id in pairs(own[group] or {}) do set[id] = true end
        for id in pairs(role.policies) do set[id] = true end
        for _, source in ipairs(role.sources) do
            local included, include_err = visit(source)
            if not included then return nil, include_err end
            for id in pairs(included) do set[id] = true end
        end
        visiting[group], out[group] = nil, set
        return set, nil
    end
    local selected = {}
    for group in pairs(all) do
        local set, err = visit(group)
        if not set then return nil, err end
        selected[group] = set
    end
    return selected, nil
end

-- read(view) -> the source policies and the present generated entries, by id.
local function read(view: any): (any?, any?, error?)
    local entries, entries_err = view:find({[".kind"] = consts.POLICY_KIND})
    if not entries then return nil, nil, entries_err end
    local native, present = {}, {}
    for _, entry in ipairs(entries) do
        if composition.is_derived(entry) then present[tostring(entry.id)] = entry
        else native[tostring(entry.id)] = entry end
    end
    -- Routes and role descriptors of older versions have no reader.
    for _, filter in ipairs({
        {[".kind"] = "registry.entry", ["meta.type"] = consts.PROJECTION_META_TYPE, ["meta.managed_by"] = consts.MANAGED_BY},
        {[".kind"] = consts.SCOPE_KIND, ["meta.managed_by"] = consts.MANAGED_BY},
    }) do
        local found, found_err = view:find(filter)
        if not found then return nil, nil, found_err end
        for _, entry in ipairs(found) do present[tostring(entry.id)] = entry end
    end
    return native, present, nil
end

local function metadata(group: string): any
    return {id = generated_id("metadata", group), kind = consts.POLICY_KIND,
        meta = {private = true, managed_by = consts.MANAGED_BY, scope_metadata = true, comment = READERS},
        data = {groups = {group}, policy = {actions = "registry.get", resources = group, effect = "allow"}}}
end

local function binding(source: string, groups: any, policy: any): any
    table.sort(groups)
    return {id = generated_id("bindings", source), kind = consts.POLICY_KIND,
        meta = {private = true, managed_by = consts.MANAGED_BY, scope_projection_policy = source, comment = READERS},
        data = {groups = list(groups), policy = policy}}
end

-- holders(granted, native, present) -> policy id -> the groups granting it. A
-- saved run names its binding ids, so a binding stays while its policy exists.
local function holders(granted: any, native: any, present: any): any
    local out = {}
    for _, entry in pairs(present) do
        local source = entry.meta.scope_projection_policy
        if source and native[source] then out[source] = {} end
    end
    for group, policies in pairs(granted) do
        for id in pairs(policies) do
            if native[id] then
                out[id] = out[id] or {}
                out[id][#out[id] + 1] = group
            end
        end
    end
    return out
end

local function difference(wanted: any, present: any): any
    local ops = {}
    for id, want in pairs(wanted) do
        local have = present[id]
        if not have then
            ops[#ops + 1] = {kind = "entry.create", entry = want}
        elseif not (equal(have.meta, want.meta) and equal(have.data, want.data)) then
            ops[#ops + 1] = {kind = "entry.update", entry = want}
        end
    end
    for id in pairs(present) do
        if not wanted[id] then ops[#ops + 1] = {kind = "entry.delete", entry = {id = id}} end
    end
    return ops
end

-- plan(view) returns the registry operations that make the generated entries
-- match the roles view declares and the database stores. view is a registry
-- snapshot or a preview of one.
function M.plan(view: any): (any?, error?)
    local native, present, read_err = read(view)
    if not native then return nil, read_err end
    local all, roles_err = roles(view)
    if not all then return nil, roles_err end
    local granted, granted_err = grants(all, native)
    if not granted then return nil, granted_err end
    local wanted = {}
    for group in pairs(granted) do
        local entry = metadata(group)
        wanted[entry.id] = entry
    end
    for source, groups in pairs(holders(granted, native, present)) do
        local entry = binding(source, groups, native[source].data.policy)
        wanted[entry.id] = entry
    end
    return difference(wanted, present), nil
end

-- project() applies the plan in one registry version and returns the version
-- it leaves and the number of changed entries.
function M.project(): (any?, error?, integer?)
    local snap, snap_err = registry.snapshot()
    if not snap then return nil, snap_err end
    local ops, plan_err = M.plan(snap)
    if not ops then return nil, plan_err end
    if #ops == 0 then return snap:version(), nil, 0 end
    local changes = snap:changes()
    for _, op in ipairs(ops) do
        if op.kind == "entry.create" then changes:create(op.entry)
        elseif op.kind == "entry.update" then changes:update(op.entry)
        else changes:delete(op.entry.id) end
    end
    local version, apply_err = changes:apply()
    if not version then return nil, apply_err end
    return version, nil, #ops
end

return M
