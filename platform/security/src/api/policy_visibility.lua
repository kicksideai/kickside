-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local M = {}
local ASSIGNABLE_INTENTS = {module_access = true, module_management = true, tool_access = true}

function M.meta_of(entry)
    return (type(entry) == "table" and type(entry.meta) == "table") and entry.meta or {}
end

function M.is_restricted(entry)
    local meta = M.meta_of(entry)
    return meta.internal == true or meta.private == true or meta.service_only == true
end

local function is_titled_public(entry, meta)
    return not M.is_restricted(entry)
        and type(meta.title) == "string" and meta.title:find("%S") ~= nil and meta.title ~= tostring(entry.id)
end

function M.is_assignable(entry)
    local meta = M.meta_of(entry)
    return ASSIGNABLE_INTENTS[meta.intent] == true and meta.assignable ~= false and is_titled_public(entry, meta)
end

-- A root_admin policy appears as a permission on roles that already have it.
function M.is_permission(entry)
    local meta = M.meta_of(entry)
    return M.is_assignable(entry) or (meta.intent == "root_admin" and is_titled_public(entry, meta))
end

return M
