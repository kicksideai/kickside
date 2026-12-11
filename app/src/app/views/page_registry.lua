-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local security = require("security")
local framework_pages = require("framework_pages")

local function find_all()
    local pages, err = framework_pages.find_all()
    if err then return nil, err end

    local visible = {}
    for _, page in ipairs(pages) do
        local entry = registry.get(page.id)
        if entry then
            -- Match nav and settings tabs: a declaration can require access to
            -- an endpoint in addition to registry visibility.
            local access = (entry.data or entry).access
            if access == nil or (type(access) == "string" and access ~= "" and security.can("access", access)) then
                visible[#visible + 1] = page
            end
        end
    end
    return visible
end

return {
    find_all = find_all,
    can_access = framework_pages.can_access,
}
