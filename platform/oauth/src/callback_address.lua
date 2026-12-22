-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

-- The address a provider sends the person back to. The administrator registers
-- it at the provider, and every authorization request carries the same one.
function M.url(env: any): (string?, string?)
    local base_url, err = env.get("PUBLIC_API_URL")
    if err or type(base_url) ~= "string" or base_url == "" then
        return nil, "PUBLIC_API_URL environment variable not set"
    end
    return (base_url:gsub("/$", "")) .. "/api/public/oauth/callback", nil
end

return M
