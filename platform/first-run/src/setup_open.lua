-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Setup continues on an instance that sets up its own administrator: while
-- Users' bootstrap is pending, and after Users created that administrator
-- through local setup or first-boot provisioning. An established instance
-- keeps no claim, so first-run stays inert there.
local funcs = require("funcs")

local function open(): (boolean?, error?)
    local status, err = funcs.call("kickside.users:bootstrap_status")
    if err then return nil, err end
    return status.state == "pending" or status.claim ~= nil, nil
end

return {open = open}
