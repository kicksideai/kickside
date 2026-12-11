-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Declarative eligibility shared by splashes and contributed prompts: an entry's
-- meta.eligibility names a function that answers, as the caller, whether the
-- entry applies to them. An entry without one always applies.
local funcs = require("funcs")

local M = {}

-- evaluate calls the eligibility function ref and returns its boolean answer.
-- A ref that is not a function reference, or an answer that is not a boolean,
-- is a declaration error.
function M.evaluate(ref: unknown): (boolean, error?)
    if ref == nil then return true, nil end
    if type(ref) ~= "string" or ref == "" then
        return false, errors.new({ message = "eligibility must be a function reference", kind = errors.INVALID })
    end
    local value, err = funcs.call(ref)
    if err then return false, errors.wrap(err, "eligibility " .. ref) end
    if type(value) ~= "boolean" then
        return false, errors.new({ message = "eligibility " .. ref .. " must return a boolean", kind = errors.INVALID })
    end
    return value, nil
end

return M
