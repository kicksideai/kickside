-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The one decision of who continues setup: the administrator Users recorded
-- when it sealed the instance, while that account still holds the administrator
-- group. The setup endpoints, the Finish setup prompt and the splash hold all
-- answer through it.
local funcs = require("funcs")
local security = require("security")
local types = require("first_run_types")

local M = {}

-- The endpoint whose access marks the administrators setup is offered to.
M.STATE_ENDPOINT = "kickside.first-run.api:state.endpoint"

local function refusal(status: integer, code: string, message: string): types.Refusal
    return {status = status, code = code, error = message}
end

-- decide returns nil when the signed-in administrator actor_id may continue
-- setup in state, or the refusal.
function M.decide(state: types.OwnerState, actor_id: string): types.Refusal?
    if state.pending then return refusal(409, "PENDING", "the administrator account does not exist yet") end
    if state.owner_id == nil or state.owner_id ~= actor_id or not state.owner_admin then
        return refusal(403, "NOT_OWNER", "only the workspace owner continues setup")
    end
    return nil
end

-- state reads the bootstrap state through the status function.
function M.state(): (types.OwnerState?, error?)
    local value, err = funcs.call(types.STATUS)
    if err then return nil, err end
    if type(value) ~= "table" or type(value.pending) ~= "boolean" or type(value.owner_admin) ~= "boolean" then
        return nil, errors.new({kind = errors.INTERNAL, message = "setup state has an unexpected shape"})
    end
    return value :: types.OwnerState, nil
end

-- check returns (nil, owner_id) when the caller may continue setup through
-- endpoint, the refusal otherwise, or an error when the state is unreadable.
function M.check(endpoint: string): (types.Refusal?, string?, error?)
    local actor = security.actor()
    if not actor then return refusal(401, "UNAUTHORIZED", "authentication required"), nil, nil end
    if security.can("access", endpoint) ~= true then
        return refusal(403, "FORBIDDEN", "administrator access required"), nil, nil
    end
    local state, err = M.state()
    if err then return nil, nil, err end
    local actor_id = actor:id()
    local refused = M.decide(state :: types.OwnerState, actor_id)
    if refused then return refused, nil, nil end
    return nil, actor_id, nil
end

-- resumable is the eligibility the Finish setup prompt declares: true only for
-- the caller who may continue setup.
function M.resumable(): (boolean?, error?)
    local refused, owner_id, err = M.check(M.STATE_ENDPOINT)
    if err then return nil, err end
    return refused == nil and owner_id ~= nil, nil
end

return M
