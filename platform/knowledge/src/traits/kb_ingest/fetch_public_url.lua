-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local http_client = require("http_client")

local function fetch(url: string)
    local response, err = http_client.get(url, {timeout = "30s"})
    if not err then return response, nil end
    if errors.is(err, errors.PERMISSION_DENIED) or tostring(err):find("not allowed: private IP", 1, true) then
        return nil, errors.new({message = "URL and redirects must use public addresses", kind = errors.PERMISSION_DENIED})
    end
    return nil, errors.new({message = "fetch failed: " .. tostring(err), kind = errors.INTERNAL})
end

return { fetch = fetch }
