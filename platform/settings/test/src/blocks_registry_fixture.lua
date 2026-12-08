-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function find(_, filter)
    if filter["meta.type"] == "kickside.settings:block" then
        return {
            {id = "app:blocked", data = {key = "blocked", title = "Blocked selector", namespace = "app.literal",
                select = {["meta.type"] = "test.restricted"}}},
            {id = "app:healthy", data = {key = "healthy", title = "Healthy block"}},
        }, nil
    end
    return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "Restricted registry query"})
end

return {snapshot = function() return {find = find}, nil end}
