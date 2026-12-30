local user_groups_repo = require("user_groups_repo")
local consts = require("user_consts")
local M = {}
-- run removes the memberships of deleted roles. Every other authority change
-- applies through live role resolution and needs no work here.
function M.run(request)
    if type(request) ~= "table" then
        return nil, consts.new_error(consts.ERROR_CODE.MISSING_REQUIRED_FIELD, {details = {field = "request"}})
    end
    if request.deleted_group_ids then
        local _, err = user_groups_repo.remove_deleted_groups(request.deleted_group_ids)
        if err then return nil, err end
    end
    return {success = true, revoked = 0, users_invalidated = 0}
end
return M
