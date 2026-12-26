local http = require("http")
local security = require("security")
local user_groups_repo = require("user_groups_repo")

local function handler()
    local req = http.request()
    local res = http.response()

    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() or not security.can("access", "kickside.users.api:get_user_groups.endpoint") then
        res:set_status(http.STATUS.FORBIDDEN)
        res:write_json({ success = false, error = "access denied" })
        return
    end

    local user_id = req:param("id")
    if not user_id or user_id == "" then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "User ID is required" })
        return
    end

    local result, err = user_groups_repo.get_user_groups(user_id)
    if err then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = "failed to load user groups" })
        return
    end

    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, groups = result.groups })
end

return { handler = handler }
