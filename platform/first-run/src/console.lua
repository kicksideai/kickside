-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local local_request = require("local_request")

local M = {}

M.EXPOSED = "Browser setup requires a direct connection from this machine. Restart with the same data, "
    .. "a loopback-only bind and a loopback PUBLIC_API_URL. Open /setup on the host, then restore the original settings."

M.NO_URL = "KickSide has no administrator yet. Set PUBLIC_API_URL to this machine's loopback address "
    .. "(for example http://localhost:8085) and open /setup there to create the administrator account."

-- lines returns the boot lines for a bootstrap state; public_url is nil when the
-- host does not configure it. Lua print in a function writes through the
-- runtime logger, so no line carries a secret.
function M.lines(state, public_url)
    if state.state == "sealed" then return {} end
    if state.loopback_setup and not public_url then return {M.NO_URL} end
    local origin = state.loopback_setup and local_request.loopback_origin(public_url, state.setup_scheme) or nil
    if origin then
        return {"KickSide is ready: open " .. origin .. "/setup to create the administrator account"}
    end
    return {M.EXPOSED}
end

return M
