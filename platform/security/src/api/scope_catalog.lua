-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The read model for the scopes admin. Merges the three authorization
-- surfaces into one catalog:
--   * policies  — policy inventory and declared module permissions
--   * scopes    — built-in implicit groups (app.security:*), registry-shipped
--                 security.scope entries, and DB-backed custom scopes
-- Private, service-only, and internal scopes are reserved for diagnostics.
-- DB custom scopes are the source of truth for their own rows. A role's
-- permissions come from the Security resolver, the same one requests use.

local registry = require("registry")
local funcs = require("funcs")
local consts = require("security_consts")
local store = require("scope_store")
local stypes = require("security_types")
local composition = require("policy_composition")
local grants = require("policy_grants")
local visibility = require("policy_visibility")

local M = {}
local RESOLVER = "kickside.security.runtime:resolve_groups"
local meta_of = visibility.meta_of

M.is_restricted = visibility.is_restricted

local function description(meta: any): string?
    for _, field in ipairs({"comment", "description"}) do
        local value = meta[field]
        if type(value) == "string" and value:find("%S") then return value end
    end
    return nil
end

local function policy_summary(entry: any): stypes.PolicySummary
    local meta = meta_of(entry)
    local policy = (type(entry.data.policy) == "table") and entry.data.policy or {}
    return {
        id = tostring(entry.id),
        title = (meta.title and tostring(meta.title)) or tostring(entry.id),
        surface = meta.surface and tostring(meta.surface) or nil,
        intent = meta.intent and tostring(meta.intent) or nil,
        comment = description(meta),
        effect = policy.effect and tostring(policy.effect) or nil,
        actions = policy.actions,
        resources = policy.resources,
        private = meta.private == true,
    }
end

local function by_policy_id(a: stypes.PolicySummary, b: stypes.PolicySummary): boolean
    return a.id < b.id
end

local function by_label(a: stypes.CatalogScope, b: stypes.CatalogScope): boolean
    local left, right = string.lower(a.label or ""), string.lower(b.label or "")
    if left ~= right then return left < right end
    return a.id < b.id
end

local function policy_index(): (any?, error?)
    local entries, read_err = registry.find({ [".kind"] = consts.POLICY_KIND })
    if read_err then return nil, read_err end
    local by_id: { [string]: stypes.PolicySummary } = {}
    local native, permissions = {}, {}
    for _, entry in ipairs(entries :: { any }) do
        local summary = policy_summary(entry)
        if not composition.is_derived(entry) then native[#native + 1] = entry end
        if visibility.is_permission(entry) then permissions[summary.id] = true end
        by_id[summary.id] = summary
    end
    return {by_id = by_id, entries = native, permissions = permissions}, nil
end

function M.policies(opts: any?): ({ stypes.PolicySummary }?, error?)
    opts = opts or {}
    local entries, read_err = registry.find({[".kind"] = consts.POLICY_KIND})
    if read_err then return nil, read_err end

    local by_id, assignable = {}, {}
    for _, entry in ipairs(entries or {}) do
        by_id[tostring(entry.id)] = entry
        if visibility.is_assignable(entry) then assignable[#assignable + 1] = policy_summary(entry) end
    end
    table.sort(assignable, by_policy_id)

    local titles, member_titles = {}, {}
    for _, policy in ipairs(assignable) do
        local surface = policy.surface
        if surface then
            titles[surface] = titles[surface] or policy.title
            if policy.intent == "module_access" then member_titles[surface] = member_titles[surface] or policy.title end
        end
    end

    local endpoint_entries, endpoint_err = registry.find({[".kind"] = "http.endpoint"})
    if endpoint_err then return nil, endpoint_err end
    local endpoints = {}
    for _, entry in ipairs(endpoint_entries or {}) do
        local data = entry.data
        if type(data.method) == "string" and type(data.path) == "string" then
            local meta = meta_of(entry)
            endpoints[tostring(entry.id)] = {method = data.method:upper(), path = data.path, title = meta.title,
                comment = description(meta)}
        end
    end

    local expanded = {}
    for _, policy in ipairs(assignable) do
        local surface = policy.surface
        policy.module = (surface and (member_titles[surface] or titles[surface])) or policy.title
        policy.grants = grants.expand(policy.id, by_id, endpoints)
        expanded[policy.id] = policy
    end
    if opts.assignable == true then return assignable, nil end

    local out: { stypes.PolicySummary } = {}
    for id, entry in pairs(by_id) do
        if opts.include_private == true or meta_of(entry).private ~= true then
            out[#out + 1] = expanded[id] or policy_summary(entry)
        end
    end
    table.sort(out, by_policy_id)
    return out, nil
end

function M.role_descriptors(find): (any?, error?)
    local entries, read_err = find({ [".kind"] = "registry.entry", ["meta.type"] = consts.ROLE_META_TYPE })
    if read_err then return nil, read_err end
    local by_id: { [string]: any } = {}
    for _, entry in ipairs(entries :: { any }) do
        local data = entry.data
        local meta = meta_of(entry)
        if type(data.role_id) == "string" then
            by_id[data.role_id] = {
                label = meta.title,
                description = meta.comment,
                protected = data.protected == true,
                internal = M.is_restricted(entry),
            }
        end
    end
    return by_id
end

local function resolve_policies(ids: any, by_id: { [string]: stypes.PolicySummary }, stored: boolean,
    include_unavailable: boolean): ({ stypes.PolicySummary }?, error?)
    local out: { stypes.PolicySummary } = {}
    if type(ids) ~= "table" then return out end
    for _, pid in ipairs(ids) do
        local id = tostring(pid)
        local s = by_id[id]
        if s then
            out[#out + 1] = s
        elseif not stored then
            return nil, (errors.new({kind = errors.NOT_FOUND, retryable = false,
                message = "policy unavailable: " .. id}) :: error)
        elseif include_unavailable then
            out[#out + 1] = {id = id, available = false}
        end
    end
    return out
end

local function default_label(id: string): string
    return id:match("([^:%.]+)$") or id
end

-- granted(id, original) lists the security.policy IDs the resolver grants a
-- role's holders; original leaves out the permissions stored rows add to this
-- role itself. A role no declaration or enabled row feeds grants nothing.
local function granted(id: string, original: boolean, by_id: { [string]: stypes.PolicySummary }): ({ string }?, error?)
    local resolved, err = funcs.call(RESOLVER, {groups = {id}, without_rows_of = original and id or nil})
    if err then
        local details = errors.is(err, errors.NOT_FOUND) and err:details() or nil
        if type(details) == "table" and details.code == "group_not_found" then return {}, nil end
        return nil, err
    end
    local out = {}
    for _, policy_id in ipairs(resolved.policy_ids) do
        if by_id[policy_id] then out[#out + 1] = policy_id end
    end
    return out, nil
end

-- scopes returns the merged scope/role catalog. include_internal defaults false.
function M.scopes(opts: any?): ({ stypes.CatalogScope }?, error?)
    opts = opts or {}
    local permissions_only = opts.permissions_only == true
    local include_internal = opts.include_internal == true
    local include_unavailable = opts.include_unavailable == true
    local index, policies_err = policy_index()
    if policies_err then return nil, policies_err end
    local descriptors, roles_err = M.role_descriptors(registry.find)
    if roles_err then return nil, roles_err end
    local scope_entries, scopes_err = registry.find({ [".kind"] = consts.SCOPE_KIND })
    if scopes_err then return nil, scopes_err end
    local declared_by_id = {}
    for _, entry in ipairs(scope_entries or {}) do declared_by_id[tostring(entry.id)] = entry end
    local by_id = index.by_id
    local out: { stypes.CatalogScope } = {}
    local seen: { [string]: boolean } = {}

    local overlays_by_target: { [string]: any } = {}
    local function emit(scope: any): (boolean?, error?)
        local declared = declared_by_id[scope.id]
        local descriptor = descriptors[scope.id]
        scope.internal = scope.internal == true or M.is_restricted(declared)
            or (descriptor ~= nil and descriptor.internal == true)
        if scope.internal and not include_internal then return true, nil end
        if seen[scope.id] or (opts.id and scope.id ~= opts.id) then return true, nil end

        local overlay = overlays_by_target[scope.id]
        local stored = scope.source == consts.SOURCE.CUSTOM
        local ids, original_ids = scope.policies, nil
        if overlay then
            local original_err
            original_ids, original_err = granted(scope.id, true, by_id)
            if original_err then return nil, original_err end
        end
        if stored then
            ids = scope.policies
        elseif overlay and permissions_only then
            ids = original_ids
        else
            local granted_err
            ids, granted_err = granted(scope.id, false, by_id)
            if granted_err then return nil, granted_err end
        end
        local policies, policy_err = resolve_policies(ids, by_id, stored, include_unavailable)
        if policy_err then return nil, policy_err end
        if permissions_only and not stored then
            local permissions = {}
            for _, policy in ipairs(policies or {}) do
                if index.permissions[policy.id] then permissions[#permissions + 1] = policy end
            end
            scope.policies = permissions
        else
            scope.policies = policies
        end

        if overlay then
            if not permissions_only then
                local base_policies, base_err = resolve_policies(original_ids, by_id, false, include_unavailable)
                if base_err then return nil, base_err end
                scope.base_policies = base_policies
            end
            local overlay_policies, overlay_err = resolve_policies(overlay.policies, by_id, true, include_unavailable)
            if overlay_err then return nil, overlay_err end
            scope.overlay_policies = overlay_policies
            scope.overlay_slug = overlay.slug
        end
        seen[scope.id] = true
        out[#out + 1] = scope
        return true, nil
    end

    local rows, rows_err = store.list()
    if rows_err then return nil, rows_err end
    for _, row in ipairs(rows :: { stypes.ScopeRow }) do
        local r = row :: stypes.ScopeRow
        if r.target ~= "" then overlays_by_target[r.target] = r end
    end
    for _, row in ipairs(rows :: { stypes.ScopeRow }) do
        local r = row :: stypes.ScopeRow
        if r.target == "" then
            local _, emit_err = emit({
                id = consts.CUSTOM_SCOPE_NS .. ":" .. r.slug,
                slug = r.slug,
                label = (r.label ~= "" and r.label) or default_label(r.slug),
                description = r.description,
                source = consts.SOURCE.CUSTOM,
                internal = r.internal == true,
                built_in = false,
                enabled = r.enabled,
                policies = r.policies,
            })
            if emit_err then return nil, emit_err end
        end
    end

    -- 2. Host-declared roles: role descriptors named by a security.scope, a
    -- policy, a composition or an overlay. Role descriptors are the ownership
    -- boundary; package code never assumes the host's namespace.
    local roles: { [string]: boolean } = {}
    local group_internal: { [string]: boolean } = {}
    for _, entry in ipairs(scope_entries or {}) do
        if descriptors[tostring(entry.id)] then roles[tostring(entry.id)] = true end
    end
    for _, entry in ipairs(index.entries :: { any }) do
        local entry_internal = meta_of(entry).internal == true
        for _, g in ipairs(entry.data.groups or {}) do
            if type(g) == "string" and descriptors[g] then
                roles[g] = true
                -- A group is internal when any policy carrying it is marked
                -- meta.internal in the registry (the canonical signal).
                if entry_internal then group_internal[g] = true end
            end
        end
    end
    local compositions, composition_err = composition.composition_index(registry.find)
    if composition_err then return nil, composition_err end
    for g in pairs(compositions) do
        if descriptors[g] then roles[g] = true end
    end
    for target, overlay in pairs(overlays_by_target) do
        if overlay.enabled and descriptors[target] then roles[target] = true end
    end
    local group_order: { string } = {}
    for g in pairs(roles) do group_order[#group_order + 1] = g end
    table.sort(group_order)
    for _, g in ipairs(group_order) do
        local desc = descriptors[g] or {}
        local _, emit_err = emit({
            id = g,
            label = desc.label or default_label(g),
            description = desc.description or "",
            source = consts.SOURCE.BUILTIN,
            internal = group_internal[g] == true,
            built_in = desc.protected == true,
            enabled = true,
        })
        if emit_err then return nil, emit_err end
    end

    -- 3. Registry-shipped security.scope entries. Skip the ones THIS service
    -- projects (managed_by) — those are represented as custom scopes or as
    -- overlays on their base scope, not as separate registry scopes.
    for _, entry in ipairs(scope_entries :: { any }) do
        local id = tostring(entry.id)
        local meta = meta_of(entry)
        if meta.managed_by ~= consts.MANAGED_BY then
            local _, emit_err = emit({
                id = id,
                label = meta.title or id,
                description = meta.comment or "",
                source = consts.SOURCE.REGISTRY,
                built_in = false,
                enabled = true,
            })
            if emit_err then return nil, emit_err end
        end
    end

    table.sort(out, by_label)
    return out
end

return M
