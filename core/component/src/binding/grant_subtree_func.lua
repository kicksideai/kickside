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

    local subject_id, subject_type, subject_err = share_subject.normalize(request_dto.subject)
    if subject_err or not subject_id then
        if subject_err ~= nil then return envelope.from_error(subject_err) end
        return envelope.fail("subject identity is required", errors.INVALID)
    end

    local deny_mask, deny_err = access_policy.normalize_deny_mask(request_dto.deny_mask, 0)
    if deny_err then
        return envelope.from_error(deny_err)
    end

    local default_access = ((deny_mask :: integer) > 0) and 0 or nil
    local access_mask, mask_err = access_policy.normalize_access_mask(request_dto.access_mask, default_access)
    if mask_err then
        return envelope.from_error(mask_err)
    end

    local actor = security.actor()
    if not actor then
        return envelope.fail("No authenticated actor found", errors.PERMISSION_DENIED)
    end
    local user_id = actor:id()
    if not user_id or user_id == "" then
        return envelope.fail("Invalid actor ID", errors.PERMISSION_DENIED)
    end

    -- Verify subject existence for non-maintenance callers (system boot provisioning
    -- runs under declared framework maintenance actors before user/group tables exist).
    local is_maintenance = ops.is_maintenance_key and ops.is_maintenance_key(user_id) == true
    if not is_maintenance then
        local exists_err = share_subject.verify_exists(subject_id :: string, subject_type :: string)
        if exists_err then
            return envelope.from_error(exists_err)
        end
    end

    local result, err = component_command.with_component_tx(function(tx: sql.Transaction, db: sql.DB): (any?, error?)
        local has_access, access_err = ops.check_user_access(tx, user_id, root_id, ops.ACCESS.ADMIN)
        if access_err then return nil, errors.wrap(access_err, "Failed to check subtree access") end
        local site_admin = false
        if (not has_access or (deny_mask :: integer) > 0) and ops.is_access_admin then
            local site_admin_err: error?
            site_admin, site_admin_err = ops.is_access_admin(user_id)
            if site_admin_err then return nil, errors.wrap(site_admin_err, "Failed to check site admin access") end
        end
        if not has_access and not site_admin then
            return nil, errors.new({kind = errors.PERMISSION_DENIED,
                message = "Insufficient access to grant on this subtree (ADMIN required)"})
        end
        if (deny_mask :: integer) > 0 or site_admin then
            return ops.apply_subtree_access(tx, db, root_id, subject_id :: string, access_mask :: integer, false, subject_type,
                { deny_mask = deny_mask :: integer, site_admin = site_admin })
        end
        return ops.apply_subtree_access(tx, db, root_id, subject_id :: string, access_mask :: integer, false, subject_type)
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
