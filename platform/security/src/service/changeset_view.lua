-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reads a registry snapshot as if a planned changeset were applied.

local M = {}

local PREVIEW_KEYS = {[".kind"] = "kind", [".id"] = "id"}

local function preview_value(entry: any, key: string): (any, boolean)
    local field = PREVIEW_KEYS[key]
    if field then return entry[field], true end
    local root, path = key:match("^(%a+)%.(.+)$")
    if root ~= "meta" and root ~= "data" then return nil, false end
    local value = entry[root]
    for part in path:gmatch("[^%.]+") do
        if type(value) ~= "table" then return nil, true end
        value = value[part]
    end
    return value, true
end

local function preview_matches(entry: any, filter: any): (boolean, error?)
    for key, want in pairs(filter) do
        local have, known = preview_value(entry, tostring(key))
        if not known then
            return false, (errors.new({kind = errors.INVALID, retryable = false,
                message = "preview filter key is not supported: " .. tostring(key)}) :: error)
        end
        if type(have) == "table" then
            local found = false
            for _, item in ipairs(have) do if item == want then found = true; break end end
            if not found then return false, nil end
        elseif have ~= want then
            return false, nil
        end
    end
    return true, nil
end

-- of(snap, planned) -> a view with get and find: planned creates and updates
-- replace their entries, planned deletes remove them.
function M.of(snap: any, planned: any): any
    local changed = {}
    for _, op in ipairs(planned or {}) do
        local entry = type(op) == "table" and op.entry or nil
        if type(entry) == "table" and type(entry.id) == "string" then
            if op.op == "delete" then
                changed[entry.id] = false
            else
                changed[entry.id] = entry
            end
        end
    end
    local view = {}
    function view:get(id: string): (any?, any?)
        local entry = changed[id]
        if entry == false then
            return nil, (errors.new({kind = errors.NOT_FOUND, retryable = false,
                message = "entry not found: " .. tostring(id)}) :: error)
        end
        if entry ~= nil then return entry, nil end
        return snap:get(id)
    end
    function view:find(filter: any): (any?, error?)
        local base, base_err = snap:find(filter)
        if base_err then return nil, base_err end
        local out = {}
        for _, entry in ipairs(base or {}) do
            if changed[tostring(entry.id)] == nil then out[#out + 1] = entry end
        end
        for _, entry in pairs(changed) do
            if entry then
                local matched, match_err = preview_matches(entry, filter)
                if match_err then return nil, match_err end
                if matched then out[#out + 1] = entry end
            end
        end
        return out, nil
    end
    return view
end

return M
