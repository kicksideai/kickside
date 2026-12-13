-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Setup continues while Users is waiting for the first administrator, or
-- while the administrator created through local setup has a claim to finish.
local funcs = require("funcs")

local function open(): (boolean?, error?)
    local status, err = funcs.call("kickside.users:bootstrap_status")
    if err then return nil, err end
    return status.state == "pending" or (status.state == "sealed" and status.claim == "local"), nil
end

return {open = open}
