-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local bootstrap = require("bootstrap")

local function run()
    local service, open_err = bootstrap.open()
    if open_err then return nil, open_err end
    local state, state_err = service:state()
    if state_err then return nil, state_err end
    return {pending = state.state ~= "sealed"}
end

return {run = run}
