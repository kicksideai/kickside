local sql = require("sql")
local security = require("security")
local errors = errors
local ops = require("component_ops")
local component_command = require("component_command")
local envelope = require("envelope")
local share_subject = require("share_subject")

local function handle(request_dto)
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

    local site_admin, site_admin_err = ops.is_access_admin(user_id)
    if site_admin_err then
        return envelope.from_error(site_admin_err, "Failed to check site admin access")
    end

    -- External email alias resolution runs OUTSIDE any transaction or tree lock,
    -- gated by a lightweight pre-tx authorization check.
    local needs_directory_rpc = subject_type == "user" and raw_subject_id:find("@", 1, true) ~= nil
    if needs_directory_rpc and not site_admin then
        local pre_allowed, pre_err = ops.has_admin_access(user_id, root_id)
        if pre_err then
            return envelope.from_error(pre_err, "Failed to check subtree access")
        end
        if not pre_allowed then
            return envelope.fail("Insufficient access to revoke on this subtree (ADMIN required)", errors.PERMISSION_DENIED)
        end
    end

    local subject_id, resolve_err = share_subject.resolve_subject(raw_subject_id, subject_type, false)
    if resolve_err or not subject_id then
        if resolve_err ~= nil then return envelope.from_error(resolve_err) end
        return envelope.fail("subject identity is required", errors.INVALID)
    end

    local result, err = component_command.with_component_tx(function(tx: sql.Transaction, db: sql.DB): (any?, error?)
        local lock_err = ops.lock_tree(tx)
        if lock_err then return nil, lock_err end

        local has_access, access_err = ops.check_user_access(tx, user_id, root_id, ops.ACCESS.ADMIN)
        if access_err then return nil, errors.wrap(access_err, "Failed to check subtree access") end
        if not has_access and not site_admin then
            return nil, errors.new({kind = errors.PERMISSION_DENIED,
                message = "Insufficient access to revoke on this subtree (ADMIN required)"})
        end
        if site_admin then
            return ops.apply_subtree_access(tx, db, root_id, subject_id, 0, true, subject_type, { site_admin = true })
        end
        return ops.apply_subtree_access(tx, db, root_id, subject_id, 0, true, subject_type)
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
