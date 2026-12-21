local registry = require("registry")
local security = require("security")
local groups_resolver = require("groups")
local store = require("scope_store")
local consts = require("security_consts")
local scope_catalog = require("scope_catalog")

local function invalid(message, field)
    return nil, errors.new({kind = errors.INVALID, message = message, retryable = false,
        details = {code = "membership_change_invalid", field = field}})
end

local function groups(value, field)
    if type(value) ~= "table" then return invalid("groups must be an array", field) end
    local selected = {}
    for _, id in ipairs(value) do
        if type(id) ~= "string" or id == "" then return invalid("group id is required", field) end
        selected[id] = true
    end
    return selected, nil
end

local function restricted()
    return errors.new({kind = errors.PERMISSION_DENIED, retryable = false,
        message = "scope is reserved for internal use", details = {code = "scope_not_assignable"}})
end

-- assignable(snapshot, added) refuses a group that is reserved for internal use
-- or that resolves to nothing.
local function assignable(snapshot, added): error?
    local ids, custom_slugs = {}, {}
    for id in pairs(added) do
        ids[#ids + 1] = id
        local namespace, slug = id:match("^([^:]+):(.+)$")
        if namespace == consts.CUSTOM_SCOPE_NS then custom_slugs[#custom_slugs + 1] = slug end
    end
    table.sort(ids)
    local descriptors, descriptor_err = scope_catalog.role_descriptors(function(pattern)
        return snapshot:find(pattern)
    end)
    if descriptor_err then return descriptor_err end
    for _, id in ipairs(ids) do
        if descriptors[id] and descriptors[id].internal then return restricted() end
        local entry, entry_err = snapshot:get(id)
        if entry_err and not errors.is(entry_err, errors.NOT_FOUND) then return entry_err end
        if entry and tostring(entry.kind) == consts.SCOPE_KIND and (entry.meta or {}).managed_by ~= consts.MANAGED_BY
            and scope_catalog.is_restricted(entry) then
            return restricted()
        end
    end
    local policies, policies_err = snapshot:find({[".kind"] = consts.POLICY_KIND})
    if policies_err then return policies_err end
    for _, entry in ipairs(policies or {}) do
        if (entry.meta or {}).internal == true then
            for _, id in ipairs(entry.data.groups or {}) do
                if added[id] then return restricted() end
            end
        end
    end
    local rows, rows_err = store.for_groups(ids, custom_slugs)
    if rows_err then return rows_err end
    for _, row in ipairs(rows) do
        if row.target == "" and row.internal then return restricted() end
    end
    local _, resolve_err = groups_resolver.resolve(ids)
    if not resolve_err then return nil end
    local details = resolve_err:details()
    if type(details) == "table" and details.code == "group_not_found" then
        return errors.new({kind = errors.NOT_FOUND, retryable = false, details = details,
            message = "role " .. tostring(details.group_id) .. " does not exist in this workspace; "
                .. "choose a role listed in System, Security, or install the module that provides it"})
    end
    return resolve_err
end

-- A membership change is a removal (any group removed: the person's sessions
-- and delegations end) or an addition (new access applies on the next request).
local function classify(args)
    if not security.can("funcs.call", "kickside.security.binding:classify_membership_effect") then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "membership classification requires runtime authority"})
    end
    if type(args) ~= "table" then return invalid("membership change is required", "change") end
    local before, before_err = groups(args.before_groups, "before_groups")
    if before_err then return nil, before_err end
    local after, after_err = groups(args.after_groups, "after_groups")
    if after_err then return nil, after_err end
    local snapshot, snapshot_err = registry.snapshot()
    if snapshot_err or not snapshot then
        return nil, errors.new({kind = errors.UNAVAILABLE, message = tostring(snapshot_err or "registry snapshot unavailable")})
    end
    local added, removed = {}, false
    for id in pairs(after) do
        if not before[id] then added[id] = true end
    end
    for id in pairs(before) do
        if not after[id] then removed = true end
    end
    if next(added) then
        local refused = assignable(snapshot, added)
        if refused then return nil, refused end
    end
    return {effect = removed and "reduction" or "unchanged", revision = tostring(snapshot:version():id())}, nil
end

return {classify = classify}
