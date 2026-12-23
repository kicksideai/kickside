-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A wait that ends without an answer is closed where its arm opened it. The arm
-- names the function in meta.close_ref; it runs under the current identity and is
-- idempotent.
local registry = require("registry")
local funcs = require("funcs")

local M = {}
type Map = { [string]: any }

M.TIMED_OUT = "timed_out"

-- close(arm_id, wait) -> whether the arm declares a close function that accepted
-- the wait { dataflow_id, signal_id, reason }.
function M.close(arm_id: string, wait: Map): (boolean, error?)
    if arm_id == "" then return false, nil end
    local arm, arm_err = registry.get(arm_id)
    if arm_err then
        if errors.is(arm_err, errors.NOT_FOUND) then return false, nil end
        return false, arm_err
    end
    local meta = type(arm) == "table" and type((arm :: Map).meta) == "table" and ((arm :: Map).meta :: Map) or {}
    local target = meta.close_ref
    if type(target) ~= "string" or target == "" then return false, nil end
    local _, close_err = funcs.call(target, wait)
    if close_err then return false, close_err end
    return true, nil
end

return M
