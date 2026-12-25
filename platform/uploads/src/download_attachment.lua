-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local http_client = require("http_client")

local TIMEOUT = "30s"
local MAX_BYTES = 50 * 1024 * 1024

local function download(url: string): (string?, error?)
    local response, err = http_client.get(url, {
        timeout = TIMEOUT,
        max_response_body = MAX_BYTES,
    })
    if err then return nil, err end
    if not response or response.status_code ~= 200 or type(response.body) ~= "string" or response.body == "" then
        return nil, errors.new({kind = errors.UNAVAILABLE, message = "download status " .. tostring(response and response.status_code)})
    end
    if (response :: any).truncated == true or #response.body > MAX_BYTES then
        return nil, errors.new({kind = errors.INVALID, message = "download exceeds size limit"})
    end
    return response.body, nil
end

return { download = download, TIMEOUT = TIMEOUT, MAX_BYTES = MAX_BYTES }
