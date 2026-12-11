-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local bootstrap = require("bootstrap")

-- run reports whether the instance still waits for its first administrator and,
-- once sealed, the owner Users recorded.
local function run()
    local service, open_err = bootstrap.open()
    if open_err then return nil, open_err end
    local state, state_err = service:state()
    if state_err then return nil, state_err end
    return {pending = state.state ~= "sealed", owner_id = state.owner_id}
end

return {run = run}
