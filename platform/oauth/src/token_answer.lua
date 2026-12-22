-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What a provider declares about its token answers, beyond the OAuth fields.
local M = {}

-- The declared fields (oauth_token_fields) the answer carries.
function M.kept(token_data: any, declared: any): ({ [string]: any }?, string?)
    if declared == nil then return nil, nil end
    if type(declared) ~= "table" then return nil, "oauth_token_fields must be a list of field names" end
    local kept: { [string]: any } = {}
    for _, field in ipairs(declared) do
        if type(field) ~= "string" then return nil, "oauth_token_fields must be a list of field names" end
        kept[field] = token_data[field]
    end
    return kept, nil
end

-- Seconds an unused refresh token lives (oauth_idle_lifetime_seconds).
function M.idle_lifetime(declared: any): (number?, string?)
    if declared == nil then return nil, nil end
    if type(declared) ~= "number" or declared <= 0 then
        return nil, "oauth_idle_lifetime_seconds must be a positive number"
    end
    return declared, nil
end

return M
