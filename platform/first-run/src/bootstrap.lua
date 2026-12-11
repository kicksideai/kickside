-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local env = require("env")

local M = {}

M.COMPONENT = "kickside/first-run"
local CONTRACT = "kickside.users:first_admin"

function M.open()
    local definition, get_err = contract.get(CONTRACT)
    if get_err then return nil, get_err end
    return definition:open()
end

-- public_url returns the configured public base URL without a trailing slash,
-- or nil when the host leaves PUBLIC_API_URL unset: the runtime answers an unset
-- variable with NOT_FOUND.
function M.public_url(): (string?, error?)
    local value, err = env.get("PUBLIC_API_URL")
    if err then
        if errors.is(err, errors.NOT_FOUND) then return nil, nil end
        return nil, err
    end
    if type(value) ~= "string" or value == "" then return nil, nil end
    return (value:gsub("/+$", "")), nil
end

return M
