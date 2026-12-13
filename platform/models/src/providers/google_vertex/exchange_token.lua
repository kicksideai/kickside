-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local http_client = require("http_client")

local function exchange(request: {url: string, body: string})
    return http_client.post(request.url, {
        headers = { ["Content-Type"] = "application/json" },
        body = request.body,
        timeout = 300,
    })
end

return { exchange = exchange }
