local consts = require("security_consts")
local canonical_json = require("canonical_json")
local coverage = require("policy_coverage")

local M = {}

local function projected_id(kind, id)
    return consts.CUSTOM_SCOPE_NS .. "." .. kind .. ":" .. id:gsub(".", function(c)
        return string.format("%02x", string.byte(c))
    end)
end

-- Return the canonical JSON shape of a table, or nil when canonical_json would
-- reject its keys. Empty tables need their encoded form checked: Wippy retains
-- an explicit empty-object marker which ordinary table iteration cannot see.
local function table_shape(value: any): string?
    local count, highest, dense = 0, 0, true
    for key in pairs(value) do
        count = count + 1
        if type(key) ~= "number" or key < 1 or math.floor(key) ~= key then
            dense = false
        elseif key > highest then
            highest = key
        end
    end
    if count == 0 then
        local encoded, encode_err = canonical_json.encode(value)
        if encode_err then return nil end
        if encoded == "[]" then return "array" end
        if encoded == "{}" then return "object" end
        return nil
    end
    if dense and count == highest then return "array" end
    for key in pairs(value) do
        if type(key) ~= "string" then return nil end
    end
    return "object"
end

-- A true result is stronger than Lua equality: it means canonical_json would
-- encode both values identically. Anything ambiguous deliberately returns
-- false so the canonical hash remains the authority for the diff.
local function same_value(left: any, right: any, depth: integer, active_left: any?, active_right: any?): boolean
    local left_type, right_type = type(left), type(right)
    if left_type ~= right_type then return false end
    if left_type ~= "table" then
        if left_type == "nil" or left_type == "boolean" or left_type == "string" then return left == right end
        local left_encoded, left_err = canonical_json.encode(left)
        if left_err then return false end
        local right_encoded, right_err = canonical_json.encode(right)
        return not right_err and left_encoded == right_encoded
    end

    active_left, active_right = active_left or {}, active_right or {}
    -- The hash wraps meta/data in an outer object, so their table roots begin
    -- at depth two. Never suppress a canonical depth or metamethod error.
    if depth > canonical_json.MAX_DEPTH or getmetatable(left) ~= nil or getmetatable(right) ~= nil then return false end
    if active_left[left] or active_right[right] then return false end
    local left_shape, right_shape = table_shape(left), table_shape(right)
    if not left_shape or left_shape ~= right_shape then return false end
    active_left[left], active_right[right] = true, true

    local equal = true
    if left_shape == "array" then
        if #left ~= #right then
            equal = false
        else
            for index = 1, #left do
                if not same_value(left[index], right[index], depth + 1, active_left, active_right) then
                    equal = false
                    break
                end
            end
        end
    else
        for key, value in pairs(left) do
            if not same_value(value, right[key], depth + 1, active_left, active_right) then
                equal = false
                break
            end
        end
        if equal then
            for key in pairs(right) do
                if left[key] == nil then
                    equal = false
                    break
                end
            end
        end
    end
    active_left[left], active_right[right] = nil, nil
    return equal
end

-- plan(scopes, snap) plans native group bindings against the
-- projection pass's registry snapshot.
function M.plan(scopes: any, snap: any): (any?, error?)
    local entries, read_err = snap:find({ [".kind"] = consts.POLICY_KIND })
    if read_err then return nil, read_err end
    local native, projected = {}, {}
    for _, entry in ipairs(entries or {}) do
        local meta = entry.meta or {}
        if meta.managed_by == consts.MANAGED_BY and
            (meta.scope_metadata == true or meta.scope_projection_policy ~= nil) then
            projected[tostring(entry.id)] = entry
        else
            native[tostring(entry.id)] = entry
        end
    end
    local desired, by_policy = {}, {}
    -- Durable execution frames retain binding ids after group assignments change.
    -- Keep those identities under their current source rules without old memberships.
    for _, binding in pairs(projected) do
        local source = binding.meta.scope_projection_policy
        if source ~= nil and native[source] then by_policy[source] = {} end
    end
    for group, policies in pairs(scopes) do
        for _, id in ipairs(policies) do
            if not native[id] then return nil, (errors.new({kind = errors.NOT_FOUND, retryable = false, message = "policy unavailable: " .. tostring(id)}) :: error) end
            by_policy[id] = by_policy[id] or {}
            by_policy[id][group] = true
        end
        local id = projected_id("metadata", group)
        desired[id] = {
            id = id, kind = consts.POLICY_KIND,
            meta = {private = true, managed_by = consts.MANAGED_BY, scope_metadata = true},
            data = {groups = {group}, policy = {actions = "registry.get", resources = group, effect = "allow"}},
        }
    end
    for source, assigned in pairs(by_policy) do
        local groups: {string} = table.create(1, 0)
        for group in pairs(assigned) do groups[#groups + 1] = group end
        table.sort(groups)
        local id = projected_id("bindings", source)
        desired[id] = {
            id = id, kind = consts.POLICY_KIND,
            meta = {private = true, managed_by = consts.MANAGED_BY, scope_projection_policy = source},
            data = {groups = groups, policy = coverage.normalize(native[source].data.policy)},
        }
    end
    local plan = {creates = {}, updates = {}, deletes = {}}
    for id, want in pairs(desired) do
        local have = projected[id]
        if not have then
            plan.creates[#plan.creates + 1] = want
        elseif not (same_value(have.meta, want.meta, 2) and same_value(have.data, want.data, 2)) then
            local old_hash, old_err = canonical_json.hash({meta = have.meta, data = have.data})
            if old_err then return nil, old_err end
            local new_hash, new_err = canonical_json.hash({meta = want.meta, data = want.data})
            if new_err then return nil, new_err end
            if old_hash ~= new_hash then plan.updates[#plan.updates + 1] = want end
        end
    end
    for id in pairs(projected) do
        if not desired[id] then plan.deletes[#plan.deletes + 1] = id end
    end
    return plan, nil
end

return M
