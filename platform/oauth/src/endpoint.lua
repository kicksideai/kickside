-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A provider whose endpoints differ per customer directory writes {tenant} in
-- them; the value comes from the provider's own setting or environment.

local M = {}

local PLACEHOLDER = "{tenant}"

function M.fill(template: any, read_tenant: () -> string?): (string?, string?)
    if type(template) ~= "string" or not template:find(PLACEHOLDER, 1, true) then return template, nil end
    local tenant = read_tenant()
    if not tenant then return nil, "This service is not set up yet. An administrator sets it up in Settings." end
    if #tenant > 253 or not tenant:match("^%w[%w%-%.]*$") then
        return nil, "The tenant of this provider is not a directory id or domain"
    end
    return (template:gsub(PLACEHOLDER, function(): string return tenant end)), nil
end

return M
