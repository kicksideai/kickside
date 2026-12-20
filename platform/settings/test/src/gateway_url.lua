-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local system = require("system")

local function url()
    local gateway = assert(system.supervisor.state("app:gateway"))
    local port = gateway.details and gateway.details:match(":(%d+)$")
    assert(port, "test gateway does not report a listening address")
    return "http://127.0.0.1:" .. port
end

return {url = url}
