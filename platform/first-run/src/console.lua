-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

-- lines returns the boot lines for a bootstrap state. Lua print in a function
-- writes through the runtime logger, so only lines without secrets exist here.
function M.lines(state, public_url)
    if state.state ~= "sealed" and state.loopback_setup then
        return {"KickSide is ready: open " .. public_url .. "/setup to create the administrator account"}
    end
    return {}
end

return M
