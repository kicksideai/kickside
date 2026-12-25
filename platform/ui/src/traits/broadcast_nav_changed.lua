-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Private broadcaster for the empty nav.changed UI invalidation signal.
-- Enforces the canonical administrator gate on the caller before building a
-- minimal security scope containing only the nav.changed broadcast policy so
-- authorized appearance mutations invoked over MCP (whose session scope carries
-- effect: deny on realtime.broadcast) still notify connected browsers without
-- weakening MCP's session-level broadcast denial.

local contract = require("contract")
local security = require("security")
local ui_types = require("ui_types")

local CONFIG_GATE = "kickside.ui.api:set_config.endpoint"
local REALTIME_CONTRACT = ui_types.CONTRACT.REALTIME
local SCOPE_POLICIES = {
    "kickside.ui.api:nav_changed_broadcast",
    "kickside.ui.traits:broadcast_nav_changed_contract",
    "kickside.ui.traits:broadcast_nav_changed_open",
}

local function handler(): (any?, error?)
    if not security.actor() or not security.scope() or not security.can("access", CONFIG_GATE) then
        return nil, errors.new({
            kind = errors.PERMISSION_DENIED,
            message = "administrator access required to broadcast nav.changed",
        })
    end
    local def = contract.get(REALTIME_CONTRACT)
    if not def then
        return { success = true }, nil
    end
    local policies = {}
    for _, id in ipairs(SCOPE_POLICIES) do
        local policy, perr = security.policy(id)
        if perr or not policy then
            return { success = false, error = "broadcast policy " .. id .. ": " .. tostring(perr) }, nil
        end
        policies[#policies + 1] = policy
    end
    local scope, serr = security.new_scope(policies)
    if serr or not scope then
        return { success = false, error = "broadcast scope: " .. tostring(serr) }, nil
    end
    local inst, open_err = (def :: any):with_scope(scope):open()
    if open_err or not inst then
        return { success = false, error = "realtime open: " .. tostring(open_err) }, nil
    end
    local result, broadcast_err = inst:broadcast({ topic = "nav.changed", data = {} })
    if broadcast_err then
        return { success = false, error = tostring(broadcast_err) }, nil
    end
    if type(result) ~= "table" or result.success ~= true then
        return { success = false, error = tostring(type(result) == "table" and result.error or "no broadcast result") }, nil
    end
    return { success = true }, nil
end

return { handler = handler }
