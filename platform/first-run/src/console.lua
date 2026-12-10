-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local local_request = require("local_request")

local M = {}

M.EXPOSED = "This KickSide is reachable from other machines. Restart it with an administrator email "
    .. "and password (KICKSIDE_USERS_DEFAULT_ADMIN_EMAIL / _PASSWORD) to set it up."

M.NO_URL = "KickSide has no administrator yet. Set PUBLIC_API_URL to this machine's loopback address "
    .. "(for example http://localhost:8085) and open /setup there to create the administrator account."

-- lines returns the boot lines for a bootstrap state; public_url is nil when the
-- host does not configure it. Lua print in a function writes through the
-- runtime logger, so no line carries a secret.
function M.lines(state, public_url)
    if state.state == "sealed" then return {} end
    if state.loopback_setup and not public_url then return {M.NO_URL} end
    if state.loopback_setup and local_request.is_loopback_url(public_url) then
        return {"KickSide is ready: open " .. public_url .. "/setup to create the administrator account"}
    end
    return {M.EXPOSED}
end

return M
