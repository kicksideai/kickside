-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

-- Administrator protection for person-driven account changes. Only an administrator
-- gives or takes away the administrator role, or changes, deactivates or deletes an
-- account that holds it. The administrator role is the group the host names in
-- kickside.users.env:admin_group_id, the same role get_me reports as is_admin. The
-- caller is an administrator while that role gives rights.
-- Service paths (sign-in mapping, bootstrap, provisioning) do not pass through here.

local security = require("security")
local consts = require("consts")
local user_groups_repo = require("user_groups_repo")

local M = {}

local function administrator_group(): string?
    local id = consts.get_config().admin_group_id
    if type(id) == "string" and id ~= "" then return id end
    return nil
end

local function contains(list: { string }?, value: string): boolean
    for _, item in ipairs(list or {}) do
        if item == value then return true end
    end
    return false
end

local function caller_is_administrator(group: string): (boolean, any?)
    local actor = security.actor()
    if not actor then return false, nil end
    local caller, err = user_groups_repo.account_standing(actor:id(), group)
    if err or not caller or not caller.member then return false, err end
    local membership, membership_err = user_groups_repo.get_user_groups(caller.user_id)
    if membership_err then
        return false, consts.propagate_error(membership_err, consts.ERROR_CODE.DB_OPERATION_FAILED, consts.ERROR.DB_OPERATION_FAILED)
    end
    local _, administrator, _, resolve_err = consts.resolve_scope(consts.get_config(), membership.groups, true)
    if resolve_err then return false, resolve_err end
    return administrator == true, nil
end

-- describe tells the Users screen which role is the administrator role and whether
-- the caller may manage it.
function M.describe(): ({ administrator_role: string?, can_manage_administrators: boolean }?, any?)
    local group = administrator_group()
    if not group then return { administrator_role = nil, can_manage_administrators = true }, nil end
    local administrator, err = caller_is_administrator(group)
    if err then return nil, err end
    return { administrator_role = group, can_manage_administrators = administrator }, nil
end

-- authorize decides one account change. The change names the target account by id
-- or e-mail (absent for a new account), the complete group set it applies, the
-- status it sets, or that it deletes the account. It answers (true, nil) or a typed
-- refusal.
function M.authorize(change: { target: string?, groups: { string }?, status: string?, delete: boolean? }): (boolean?, any?)
    local group = administrator_group()
    if not group then return true, nil end

    local target, target_err = nil, nil
    if change.target then
        target, target_err = user_groups_repo.account_standing(change.target, group)
        if target_err then return nil, target_err end
    end
    local holds = target ~= nil and target.member
    local assigns = contains(change.groups, group)
    if holds or assigns then
        local administrator, caller_err = caller_is_administrator(group)
        if caller_err then return nil, caller_err end
        if not administrator then return nil, consts.new_error(consts.ERROR_CODE.ADMINISTRATOR_REQUIRED) end
    end

    local leaves = holds and (change.delete == true or (change.groups ~= nil and not assigns)
        or (change.status ~= nil and change.status ~= consts.USER_STATUS.ACTIVE))
    if leaves and target.active and not target.bot then
        local others, count_err = user_groups_repo.count_active_members(group, target.user_id)
        if count_err then return nil, count_err end
        if others == 0 then return nil, consts.new_error(consts.ERROR_CODE.LAST_ADMINISTRATOR) end
    end
    return true, nil
end

return M
