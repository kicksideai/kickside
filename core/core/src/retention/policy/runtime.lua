-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Committed Core retention policy: the registry/host policy with admin
-- overrides saved in Settings. Settings is optional; without it the
-- registry/host policy applies.
local funcs = require("funcs")
local retention_policy = require("retention_policy")

local M = {}

function M.overrides(): (table?, error?)
    local result, err = funcs.call("kickside.core.retention.policy:settings_overrides")
    if err then return nil, errors.wrap(err, "Core retention policy settings read failed") end
    if type(result) ~= "table" then
        return nil, errors.new({kind = errors.INTERNAL, retryable = false, message = "Core retention policy settings response is invalid"})
    end
    return result, nil
end

function M.resolve(): (table?, error?)
    local values, err = M.overrides()
    if err then return nil, err end
    if next(values :: table) == nil then return retention_policy.policy() end
    return retention_policy.runtime(values :: table)
end

M.policy = M.resolve

return M
