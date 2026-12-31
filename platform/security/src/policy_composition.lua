local registry = require("registry")
local security = require("security")
local consts = require("security_consts")

local M = {}

local function failure(message: string, kind: string, code: string): error
    return (errors.new({message = message, kind = kind, retryable = false, details = {code = code}}) :: error)
end

local function normalize_id(id: string, namespace: string?): string
    local parsed = registry.parse_id(id)
    local ns = parsed.ns ~= "" and parsed.ns or (namespace or "")
    return ns ~= "" and (ns .. ":" .. parsed.name) or parsed.name
end

local function targets_policy_groups(path: any): boolean
    if type(path) ~= "string" then return false end
    local trimmed = path:match("^%s*(.-)%s*$")
    if trimmed == ".groups" then return true end
    if trimmed:sub(1, 7) ~= ".groups" then return false end
    local next_char = trimmed:sub(8, 8)
    return next_char:match("[%s%+%[=]") ~= nil
end

local function inherited_groups(target_group: string, available: (string) -> boolean, index: any?, declarations: any?): { [string]: boolean }
    local allowed = { [target_group] = true }
    local stack = { target_group }
    while #stack > 0 do
        local current = stack[#stack]
        stack[#stack] = nil
        local list = type(index) == "table" and index[current] or (current == target_group and declarations or nil)
        for _, declaration in ipairs(list or {}) do
            local data = type(declaration.data) == "table" and declaration.data or {}
            local decl_ns = registry.parse_id(tostring(declaration.id)).ns
            for _, source in ipairs(data.groups or {}) do
                if type(source) == "string" and source ~= "" then
                    local resolved = normalize_id(source, decl_ns)
                    if not allowed[resolved] and available(resolved) then
                        allowed[resolved] = true
                        stack[#stack + 1] = resolved
                    end
                end
            end
        end
    end
    return allowed
end

local function policy_matches_groups(entry: any, allowed_groups: { [string]: boolean }): boolean
    local namespace = registry.parse_id(tostring(entry.id)).ns
    for _, group in ipairs((entry.data or {}).groups or {}) do
        if type(group) == "string" and group ~= "" then
            if allowed_groups[normalize_id(group, namespace)] then return true end
        end
    end
    return false
end

local function walk(ids, read, authorize, retained, allow_missing_root, allow_entry)
    local out, seen, visiting = {}, {}, {}
    local function visit(id, root)
        if visiting[id] then return failure("policy composition cycle at " .. tostring(id), errors.INVALID, "policy_composition_cycle") end
        if seen[id] then return nil end
        local entry, err = read(id)
        local missing_allowed = root and allow_missing_root and allow_missing_root(id)
        if err then
            if missing_allowed and errors.is(err, errors.NOT_FOUND) then return nil end
            return (errors.wrap(err, "policy unavailable " .. tostring(id)) :: error)
        end
        if not entry then
            if retained or missing_allowed then return nil end
            return failure("policy unavailable " .. tostring(id) .. ": nil", errors.NOT_FOUND, "policy_not_found")
        end
        if tostring(entry.kind) ~= "security.policy" then return failure("not a security policy: " .. tostring(id), errors.INVALID, "policy_kind_invalid") end
        if not retained and type(entry.meta) == "table" and entry.meta.service_only == true then
            return failure("service-only policy cannot be composed into a member group: " .. tostring(id), errors.PERMISSION_DENIED, "policy_service_only")
        end
        if authorize then
            local authorization_err = authorize(entry)
            if authorization_err then return authorization_err end
        end
        if allow_entry and not allow_entry(entry) then
            seen[id] = true
            return nil
        end
        visiting[id] = true
        seen[id] = true
        out[#out + 1] = id
        local includes = type(entry.meta) == "table" and entry.meta.includes or nil
        if includes ~= nil then
            if type(includes) ~= "table" then return failure("policy includes must be an array: " .. tostring(id), errors.INVALID, "policy_includes_invalid") end
            for _, included in ipairs(includes) do
                if type(included) ~= "string" or included == "" then
                    return failure("policy include must be a non-empty id: " .. tostring(id), errors.INVALID, "policy_include_invalid")
                end
                local include_err = visit(included, false)
                if include_err then return include_err end
            end
        end
        visiting[id] = nil
        return nil
    end
    for _, id in ipairs(ids or {}) do
        local err = visit(id, true)
        if err then return nil, err end
    end
    return out, nil
end

function M.group_ids(data: any, declaration_id: string): (any?, error?)
    if data.group_ids == nil then
        if type(data.group_id) ~= "string" or data.group_id == "" then
            return nil, failure("group composition requires group_id: " .. declaration_id,
                errors.INVALID, "group_composition_group_invalid")
        end
        return {data.group_id}, nil
    end
    if type(data.group_ids) ~= "table" then
        return nil, failure("group composition group_ids must be an array: " .. declaration_id,
            errors.INVALID, "group_composition_group_invalid")
    end
    local groups, seen = {}, {}
    local namespace = declaration_id:match("^([^:]+):")
    for _, group in ipairs(data.group_ids) do
        if type(group) ~= "string" then
            return nil, failure("group composition group must be a string: " .. declaration_id,
                errors.INVALID, "group_composition_group_invalid")
        end
        if group ~= "" then
            if not group:find(":", 1, true) then group = namespace .. ":" .. group end
            if not seen[group] then groups[#groups + 1] = group; seen[group] = true end
        end
    end
    return groups, nil
end

-- expand(ids, get?) resolves policy includes; get defaults to the live registry.
function M.expand(ids: any, get: ((string) -> (any?, any?))?): (any?, error?)
    return walk(ids, get or registry.get, nil, false)
end

-- expand_available resolves the currently installed top-level contributors of a
-- registry-owned group composition or a stored group selection. A policy that a
-- module or application update removed is absent from the next projection pass;
-- invalid present entries and missing transitive includes remain errors.
function M.expand_available(ids: any, get: ((string) -> (any?, any?))?, allow_entry: ((any) -> boolean)?): (any?, error?)
    return walk(ids, get or registry.get, nil, false, function() return true end, allow_entry)
end

function M.authorize_mutation(ids: any, gate: string, retained: boolean?, saved: { [string]: boolean }?): (any?, error?)
    local read = registry.get
    if retained then
        local snapshot, snapshot_err = registry.snapshot()
        if snapshot_err then return nil, (errors.wrap(snapshot_err, "prior scope authority snapshot failed") :: error) end
        if not snapshot then return nil, failure("prior scope authority snapshot unavailable", errors.UNAVAILABLE, "scope_snapshot_unavailable") end
        local entries, find_err = snapshot:find({[".kind"] = "security.policy"})
        if find_err then return nil, (errors.wrap(find_err, "prior scope policy read failed") :: error) end
        local by_id = {}
        for _, entry in ipairs(entries or {}) do by_id[tostring(entry.id)] = entry end
        read = function(id) return by_id[id], nil end
    end
    return walk(ids, read, function(entry)
        local meta = entry.meta or {}
        if meta.managed_by == "kickside.security" and meta.intent == "execution_delegation" then
            if not security.actor() or not security.can("access", gate) or not security.can("registry.apply", tostring(entry.id)) then
                return failure("managed delegation requires Security administration and policy-write authority",
                    errors.PERMISSION_DENIED, "delegation_policy_write_denied")
            end
        end
        return nil
    end, retained, saved and function(id) return saved[id] == true end)
end

-- Plain rule policies are the only source kind whose bodies flow into
-- policy_groups and scope_projection. Security's delegation declarations are
-- source grants too, so only derived entries are excluded.
function M.is_derived(policy: any): boolean
    local meta = policy.meta or {}
    return meta.managed_by == consts.MANAGED_BY
        and (meta.scope_metadata == true or meta.scope_projection_policy ~= nil)
end

function M.native_group_policies(snap)
    local effective = {}
    local native, read_err = snap:find({[".kind"] = consts.POLICY_KIND})
    if read_err then return nil, read_err end
    for _, policy in ipairs(native) do
        if not M.is_derived(policy) then
            local namespace = registry.parse_id(tostring(policy.id)).ns
            for _, group in ipairs((policy.data or {}).groups or {}) do
                local id = registry.parse_id(group)
                group = (id.ns ~= "" and id.ns or namespace) .. ":" .. id.name
                effective[group] = effective[group] or {}
                effective[group][tostring(policy.id)] = true
            end
        end
    end
    return effective, nil
end

-- native_runtime_policies(group) -> the policy IDs of both native kinds naming
-- the group in the Runtime's own group index, or an empty set for a group no
-- policy names.
function M.native_runtime_policies(group: string): (any?, error?)
    local scope, scope_err = security.named_scope(group)
    if scope_err then
        if errors.is(scope_err, errors.NOT_FOUND) then return {}, nil end
        return nil, scope_err
    end
    local ids = {}
    for _, policy in ipairs(scope:policies()) do ids[policy:id()] = true end
    return ids, nil
end

-- available_groups(rows) -> whether a group can give anything. A custom role
-- stands on its enabled stored row; every other group stands on its declarations.
function M.available_groups(rows: any): (string) -> boolean
    local stored: { [string]: boolean } = {}
    for _, row in ipairs(rows) do
        if row.enabled and row.target == "" then stored[row.slug] = true end
    end
    return function(group: string): boolean
        local id = registry.parse_id(group)
        return id.ns ~= consts.CUSTOM_SCOPE_NS or stored[id.name] == true
    end
end

-- composition_index(find) -> group -> the declarations composing it, unexpanded.
function M.composition_index(find: (any) -> (any?, any?)): (any?, error?)
    local index = {}
    local declarations, declarations_err = find({
        [".kind"] = "registry.entry", ["meta.type"] = "kickside.security.group_composition",
    })
    if declarations_err then return nil, declarations_err end
    for _, declaration in ipairs(declarations or {}) do
        local targets, target_err = M.group_ids(declaration.data, tostring(declaration.id))
        if target_err then return nil, target_err end
        for _, group in ipairs(targets) do
            index[group] = index[group] or {}
            index[group][#index[group] + 1] = declaration
        end
    end
    return index, nil
end

-- scope_targeted_policies(find) -> set of security.policy IDs whose .groups
-- field is bound by a security.scope ns.requirement. Dynamic group selectors
-- only include those policies when the target group (or a group it inherits)
-- is named in the policy's resolved .groups.
function M.scope_targeted_policies(find: (any) -> (any?, any?)): ({ [string]: boolean }?, error?)
    local targeted = {}
    local requirements, req_err = find({
        [".kind"] = "ns.requirement",
        ["meta.value_kind"] = consts.SCOPE_KIND,
    })
    if req_err then return nil, req_err end
    for _, requirement in ipairs(requirements or {}) do
        local req_ns = registry.parse_id(tostring(requirement.id)).ns
        local data = type(requirement.data) == "table" and requirement.data or {}
        for _, target in ipairs(data.targets or {}) do
            if type(target) == "table" and type(target.entry) == "string" and target.entry ~= ""
                and targets_policy_groups(target.path) then
                targeted[normalize_id(target.entry, req_ns)] = true
            end
        end
    end
    return targeted, nil
end

-- expand_composition(declarations, find, available, get?, target_group?, scope_targeted?, index?) ->
-- the available source groups and the policies one group's declarations compose; get defaults to the live registry.
function M.expand_composition(
    declarations: any,
    find: (any) -> (any?, any?),
    available: (string) -> boolean,
    get: ((string) -> (any?, any?))?,
    target_group: string?,
    scope_targeted: { [string]: boolean }?,
    index: any?
): (any?, any?, error?)
    local sources, included, policies, seen_policy = {}, {}, {}, {}
    local allowed_groups = target_group and inherited_groups(target_group, available, index, declarations) or nil
    local function append_policies(expanded: any)
        for _, id in ipairs(expanded or {}) do
            if not seen_policy[id] then
                seen_policy[id] = true
                policies[#policies + 1] = id
            end
        end
    end
    for _, declaration in ipairs(declarations) do
        local data = declaration.data
        local explicit = {}
        for _, id in ipairs(data.policies or {}) do explicit[#explicit + 1] = id end
        if #explicit > 0 then
            local expanded, policy_err = M.expand_available(explicit, get)
            if policy_err then return nil, nil, policy_err end
            append_policies(expanded)
        end
        if data.select ~= nil then
            if type(data.select) ~= "table" then
                return nil, nil, (errors.new({kind = errors.INVALID, retryable = false, message = "group composition select must be a registry filter: " .. tostring(declaration.id)}) :: error)
            end
            local filter = {}
            for key, value in pairs(data.select) do filter[key] = value end
            filter[".kind"] = consts.POLICY_KIND
            local matches, matches_err = find(filter)
            if matches_err then return nil, nil, matches_err end
            local selected = {}
            for _, policy in ipairs(matches or {}) do selected[#selected + 1] = tostring(policy.id) end
            if #selected > 0 then
                local allow_entry: ((any) -> boolean)? = nil
                if allowed_groups then
                    if scope_targeted == nil then
                        local targeted, targeted_err = M.scope_targeted_policies(find)
                        if targeted_err then return nil, nil, targeted_err end
                        scope_targeted = targeted
                    end
                    local targeted_set = scope_targeted
                    allow_entry = function(entry)
                        if not targeted_set or not targeted_set[tostring(entry.id)] then return true end
                        return policy_matches_groups(entry, allowed_groups)
                    end
                end
                local expanded, policy_err = M.expand_available(selected, get, allow_entry)
                if policy_err then return nil, nil, policy_err end
                append_policies(expanded)
            end
        end
        for _, source in ipairs(data.groups or {}) do
            if not included[source] and available(source) then
                sources[#sources + 1] = source
                included[source] = true
            end
        end
    end
    return sources, policies, nil
end

function M.group_compositions(snap: any, available: (string) -> boolean): (any?, error?)
    local function find(filter: any): (any?, any?) return snap:find(filter) end
    local function get(id: string): (any?, any?) return snap:get(id) end
    local index, index_err = M.composition_index(find)
    if index_err then return nil, index_err end
    local scope_targeted, targeted_err = M.scope_targeted_policies(find)
    if targeted_err then return nil, targeted_err end
    local sources, policies_by_group = {}, {}
    for group, declarations in pairs(index) do
        if available(group) then
            local groups, policies, expand_err = M.expand_composition(
                declarations, find, available, get, group, scope_targeted, index)
            if expand_err then return nil, expand_err end
            sources[group], policies_by_group[group] = groups, policies
        end
    end
    return {groups = sources, policies = policies_by_group}, nil
end

return M
