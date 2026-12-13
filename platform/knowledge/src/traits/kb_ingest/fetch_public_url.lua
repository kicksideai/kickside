-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local http_client = require("http_client")
local net_safety = require("net_safety")

local function fetch(url: string)
    local response, err = http_client.get(url, {timeout = "30s"})
    if not err then return response, nil end
    return nil, net_safety.fetch_error(err)
end

return { fetch = fetch }
