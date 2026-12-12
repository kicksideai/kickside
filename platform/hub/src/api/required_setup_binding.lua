-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- How a module's `required_setup` requirement selects its setup descriptor: the
-- bound value, else the declared default, in the form registry:v1:<entry id>.
-- The installer and the installed-setup read select through this one rule.
local M = {}

M.REQUIREMENT = "required_setup"
M.PREFIX = "registry:v1:"

local function trim(value: unknown): string
    if type(value) ~= "string" then return "" end
    return value:match("^%s*(.-)%s*$") or ""
end

function M.valid(id: unknown): boolean
    return type(id) == "string" and id:match("^[%w_.%-]+:[%w_.%-]+$") ~= nil
end

-- descriptor returns the descriptor entry id the requirement binds, or nil and
-- INVALID_SETUP_DESCRIPTOR when the bound value is not a descriptor reference.
function M.descriptor(value: unknown, default: unknown): (string?, string?)
    local bound = trim(value)
    if bound == "" then bound = trim(default) end
    local id = bound:sub(#M.PREFIX + 1)
    if bound:sub(1, #M.PREFIX) ~= M.PREFIX or not M.valid(id) then
        return nil, "INVALID_SETUP_DESCRIPTOR"
    end
    return id, nil
end

return M
