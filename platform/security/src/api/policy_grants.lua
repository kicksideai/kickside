-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local composition = require("policy_composition")

local M = {}
local VIEW_METHODS = {GET = true, HEAD = true, OPTIONS = true, TRACE = true}

local function values(value: any): { string }
    if type(value) == "string" then return {value} end
    if type(value) == "table" then return value :: { string } end
    return {}
end

-- Rule filters support exact matches and trailing * or .* prefixes.
local function matches(pattern: string, value: string): boolean
    if pattern == value or pattern == "*" then return true end
    if pattern:sub(-1) ~= "*" then return false end
    local prefix = pattern:sub(1, pattern:sub(-2) == ".*" and #pattern > 2 and -3 or -2)
    return value:sub(1, #prefix) == prefix
end

local function sorted_keys(items: any): { string }
    local keys: { string } = {}
    for key in pairs(items) do keys[#keys + 1] = key end
    table.sort(keys)
    return keys
end

local function mark(items: any, key: string, conditional: boolean)
    if items[key] ~= false then items[key] = conditional end
end

local function administrative(meta: any): boolean
    return meta.intent == "module_management" or meta.intent == "root_admin" or meta.administrative == true
end

function M.expand(id: string, policy_entries: any, endpoints: any): any
    local ids = composition.expand({id}, function(included) return policy_entries[included], nil end)
    local view, change, restricted, other, included = {}, {}, {}, {}, {}
    local endpoint_allows, endpoint_denies = {}, {}
    local admin = false
    for _, source in ipairs(ids or {id}) do
        local entry = policy_entries[source]
        if source ~= id then included[#included + 1] = source end
        if administrative(entry.meta or {}) then admin = true end
        local rule = entry.data.policy or {}
        local conditional = type(rule.conditions) == "table" and next(rule.conditions) ~= nil
        if rule.effect == "allow" or rule.effect == "deny" then
            for _, action in ipairs(values(rule.actions)) do
                local kind = action:match("^([^.]+)%.") or action
                for _, resource in ipairs(values(rule.resources)) do
                    local exact_endpoint = endpoints[resource]
                    if matches(action, "access") then
                        local matched = rule.effect == "allow" and endpoint_allows or endpoint_denies
                        if exact_endpoint then
                            mark(matched, resource, conditional)
                        elseif resource:sub(-1) == "*" then
                            for endpoint_id in pairs(endpoints) do
                                if matches(resource, endpoint_id) then mark(matched, endpoint_id, conditional) end
                            end
                        end
                    end
                    if action ~= "access" or not exact_endpoint then
                        local key = action .. ":" .. rule.effect
                        local group = other[key] or {kind = kind, action = action, effect = rule.effect, resources = {}}
                        mark(group.resources, resource, conditional)
                        other[key] = group
                    end
                end
            end
        end
    end

    local function endpoint_detail(endpoint_id: string, conditional: boolean): any
        local endpoint = endpoints[endpoint_id]
        return {id = endpoint_id, title = endpoint.title, comment = endpoint.comment, method = endpoint.method,
            path = endpoint.path, conditional = conditional}
    end

    for _, endpoint_id in ipairs(sorted_keys(endpoint_allows)) do
        if endpoint_denies[endpoint_id] ~= false then
            local endpoint = endpoint_detail(endpoint_id, endpoint_allows[endpoint_id] or endpoint_denies[endpoint_id] == true)
            local list = VIEW_METHODS[endpoint.method] and view or change
            list[#list + 1] = endpoint
        end
    end
    for _, endpoint_id in ipairs(sorted_keys(endpoint_denies)) do
        restricted[#restricted + 1] = endpoint_detail(endpoint_id, endpoint_denies[endpoint_id] == true)
    end

    local actions, allowed_actions, denied_actions = {}, 0, 0
    for _, key in ipairs(sorted_keys(other)) do
        local group = other[key]
        local resources = group.resources
        group.resources = {}
        for _, resource in ipairs(sorted_keys(resources)) do
            group.resources[#group.resources + 1] = {id = resource, conditional = resources[resource]}
        end
        actions[#actions + 1] = group
        if group.effect == "allow" then allowed_actions = allowed_actions + 1 else denied_actions = denied_actions + 1 end
    end

    return {
        view = view, change = change, restricted = restricted, other = actions, included = included,
        administrative = admin, incomplete = ids == nil,
        counts = {endpoints = #view + #change, view = #view, change = #change, other = allowed_actions,
            restricted = #restricted, other_restricted = denied_actions},
    }
end

return M
