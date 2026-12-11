-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local bootstrap = require("bootstrap")
local types = require("first_run_types")

-- run reports whether the instance still waits for its first administrator,
-- the owner Users recorded at seal, and whether that owner holds the
-- administrator group now.
local function run(): (types.OwnerState?, error?)
    local service, open_err = bootstrap.open()
    if open_err then return nil, open_err end
    local state, state_err = service:state()
    if state_err then return nil, state_err end
    local owner_id = type(state.owner_id) == "string" and state.owner_id ~= "" and state.owner_id or nil
    return {pending = state.state ~= "sealed", owner_id = owner_id, owner_admin = owner_id ~= nil and state.owner_admin == true}, nil
end

return {run = run}
