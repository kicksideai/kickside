-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The setup wizard continues only for the administrator Users recorded when it
-- sealed the instance, while that account keeps administrator access.
local funcs = require("funcs")
local security = require("security")

local M = {}

M.STATUS = "kickside.first-run:status"
M._funcs = nil
M._security = nil

type Refusal = {status: integer, code: string, error: string}

local function refusal(status: integer, code: string, message: string): Refusal
    return {status = status, code = code, error = message}
end

-- check returns nil when the caller may continue setup through endpoint, or the
-- refusal to answer with.
function M.check(endpoint: string): (Refusal?, string?)
    local sec = M._security or security
    local actor = sec.actor()
    if not actor then return refusal(401, "UNAUTHORIZED", "authentication required"), nil end
    if sec.can("access", endpoint) ~= true then
        return refusal(403, "FORBIDDEN", "administrator access required"), nil
    end
    local state, err = (M._funcs or funcs).call(M.STATUS)
    if err or type(state) ~= "table" then
        return refusal(503, "STATE_UNAVAILABLE", "setup state is unavailable"), nil
    end
    if state.pending then return refusal(409, "PENDING", "the administrator account does not exist yet"), nil end
    local owner_id = state.owner_id
    if type(owner_id) ~= "string" or owner_id == "" or owner_id ~= actor:id() then
        return refusal(403, "NOT_OWNER", "only the workspace owner continues setup"), nil
    end
    return nil, owner_id
end

return M
