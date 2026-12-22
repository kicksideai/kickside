-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

M.calls = {}

function M.reset()
    M.calls = {}
end

function M.discover(meta_type)
    M.calls[#M.calls + 1] = meta_type
    if meta_type == "ui.nav_item" then
        return {
            {id = "fixture:private", meta = {type = meta_type, private = true, path = "/private", title = "Private", visible_when_any = "ui.private_target"}},
            {id = "fixture:public", meta = {type = meta_type, path = "/public", title = "Public", visible_when_any = "ui.shared_target"}},
        }, nil
    end
    if meta_type == "ui.nav_category" then
        return {
            {id = "fixture:cat", meta = {type = meta_type, key = "shared", title = "Shared", visible_when_any = "ui.shared_target"}},
        }, nil
    end
    if meta_type == "ui.private_target" then
        return nil, "private target must not be discovered"
    end
    if meta_type == "ui.shared_target" then
        return {{id = "fixture:target", meta = {type = meta_type}}}, nil
    end
    return {}, nil
end

return M
