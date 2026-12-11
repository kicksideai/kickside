-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local http_client = require("http_client")

local function fetch(url: string)
    return http_client.get(url, {timeout = "30s"})
end

return { fetch = fetch }
