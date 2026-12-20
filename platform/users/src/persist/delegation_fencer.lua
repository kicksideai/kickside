local user_groups_repo = require("user_groups_repo")
local consts = require("user_consts")
local log = require("logger"):named("delegation_fencer")
local M = {}
function M.run(request)
    if type(request) ~= "table" then
        return nil, consts.new_error(consts.ERROR_CODE.MISSING_REQUIRED_FIELD, {details = {field = "request"}})
    end
    if type(request.deleted_group_ids) ~= "table" then
        return nil, consts.new_error(consts.ERROR_CODE.MISSING_REQUIRED_FIELD, {details = {field = "deleted_group_ids"}})
    end
    local _, err = user_groups_repo.remove_deleted_groups(request.deleted_group_ids)
    if err then return nil, err end
    log:info("deleted group assignments removed", {groups = #request.deleted_group_ids,
        reason = tostring(request.reason or "unspecified")})
    return {success = true, revoked = 0, users_invalidated = 0}
end
return M
