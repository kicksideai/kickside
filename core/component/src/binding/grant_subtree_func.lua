local sql = require("sql")
local security = require("security")
local errors = errors
local ops = require("component_ops")
local component_command = require("component_command")
local envelope = require("envelope")
local access_policy = require("access_policy")
local share_subject = require("share_subject")

local function handle(request_dto: any): any
    if not request_dto or type(request_dto) ~= "table" then
        return envelope.fail("Invalid request: must be a table", errors.INVALID)
    end

    local root_id = request_dto.root_component_id
    if not root_id or type(root_id) ~= "string" or root_id == "" then
        return envelope.fail("root_component_id is required and must be a non-empty string", errors.INVALID)
    end

    local raw_subject_id, subject_type, subject_err = share_subject.validate_shape(request_dto.subject)
    if subject_err or not raw_subject_id or not subject_type then
        if subject_err ~= nil then return envelope.from_error(subject_err) end
        return envelope.fail("subject identity is required", errors.INVALID)
    end

    local has_access_mask = request_dto.access_mask ~= nil
    local has_deny_mask = request_dto.deny_mask ~= nil
    local deny_mask, deny_err = access_policy.normalize_deny_mask(request_dto.deny_mask, 0)
    if deny_err then
        return envelope.from_error(deny_err)
    end

    local preserve_access_mask = (not has_access_mask) and has_deny_mask
    local access_mask: integer = 0
    if has_access_mask then
        local normalized_mask, mask_err = access_policy.normalize_access_mask(request_dto.access_mask)
        if mask_err then
            return envelope.from_error(mask_err)
        end
        access_mask = normalized_mask :: integer
    elseif not has_deny_mask then
        local _, mask_err = access_policy.normalize_access_mask(nil)
        if mask_err then
            return envelope.from_error(mask_err)
        end
    end

    local actor, actor_err = security.actor()
    if actor_err then return envelope.from_error(actor_err, "Failed to resolve actor") end
    if not actor then
        return envelope.fail("No authenticated actor found", errors.PERMISSION_DENIED)
    end
    local user_id, actor_id_err = actor:id()
    if actor_id_err then return envelope.from_error(actor_id_err, "Failed to resolve actor ID") end
    if not user_id or user_id == "" then
        return envelope.fail("Invalid actor ID", errors.PERMISSION_DENIED)
    end

    local is_maintenance = ops.is_maintenance_key(user_id) == true
    local site_admin, site_admin_err = ops.is_access_admin(user_id)
    if site_admin_err then
        return envelope.from_error(site_admin_err, "Failed to check site admin access")
    end

    local preserve_deny_mask = not has_deny_mask

    -- External directory resolution/existence check runs OUTSIDE any transaction
    -- or tree lock, but AFTER a lightweight pre-tx authorization check so
    -- unauthorized callers cannot probe whether arbitrary principals exist.
    local needs_group_deny_check = subject_type == "group" and not site_admin and not preserve_deny_mask and (deny_mask :: integer) > 0
    local needs_directory_rpc = (subject_type == "user" and raw_subject_id:find("@", 1, true) ~= nil)
        or (not is_maintenance and (subject_type == "user" or subject_type == "group"))
        or needs_group_deny_check
    if needs_directory_rpc and not site_admin then
        local pre_allowed, pre_err = ops.has_admin_access(user_id, root_id)
        if pre_err then
            return envelope.from_error(pre_err, "Failed to check subtree access")
        end
        if not pre_allowed then
            return envelope.fail("Insufficient access to grant on this subtree (ADMIN required)", errors.PERMISSION_DENIED)
        end
    end

    local subject_id, resolve_err = share_subject.resolve_subject(raw_subject_id, subject_type, not is_maintenance)
    if resolve_err or not subject_id then
        if resolve_err ~= nil then return envelope.from_error(resolve_err) end
        return envelope.fail("subject identity is required", errors.INVALID)
    end

    local group_check: { denied_group_users: { [string]: boolean }, checked_owners: { [string]: boolean } }? = nil
    if needs_group_deny_check then
        local pre_group_check, group_err = ops.prepare_group_deny_check(root_id, subject_id :: string, deny_mask :: integer, user_id)
        if group_err then return envelope.from_error(group_err) end
        group_check = pre_group_check
    end

    local result, err = component_command.with_component_tx(function(tx: sql.Transaction, db: sql.DB): (any?, error?)
        local lock_err = ops.lock_tree(tx)
        if lock_err then return nil, lock_err end

        local has_access, access_err = ops.check_user_access(tx, user_id, root_id, ops.ACCESS.ADMIN)
        if access_err then return nil, errors.wrap(access_err, "Failed to check subtree access") end
        if not has_access and not site_admin then
            return nil, errors.new({kind = errors.PERMISSION_DENIED,
                message = "Insufficient access to grant on this subtree (ADMIN required)"})
        end

        return ops.apply_subtree_access(tx, db, root_id, subject_id :: string, access_mask, false, subject_type,
            {
                deny_mask = deny_mask :: integer,
                site_admin = site_admin,
                preserve_access_mask = preserve_access_mask,
                preserve_deny_mask = preserve_deny_mask,
                actor_id = user_id,
                denied_group_users = group_check and group_check.denied_group_users or nil,
                checked_owners = group_check and group_check.checked_owners or nil,
            })
    end)
    if err then return envelope.from_error(err) end

    return {
        root_component_id = root_id,
        affected = result.affected,
        changes_made = result.changes_made,
        success = true
    }
end

return { handle = handle }
