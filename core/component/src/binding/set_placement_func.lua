local sql = require("sql")
local security = require("security")
local ops = require("component_ops")
local envelope = require("envelope")
local component_command = require("component_command")
local committed_error = require("committed_error")
local component_lifecycle = require("component_lifecycle")

local function is_stale_check_conflict(err: error?): boolean
    if not err or not errors.is(err, errors.CONFLICT) then return false end
    local details = err:details()
    return type(details) == "table" and (details :: any).code == "component_access_check_stale"
end

local function norm_parent(id: any): string?
    if type(id) ~= "string" or id == "" then return nil end
    return string.lower(id)
end

local function handle(request_dto: any): any
    if not request_dto or type(request_dto) ~= "table" then
        return envelope.fail("Invalid request: must be a table", errors.INVALID)
    end

    if not request_dto.component_id or type(request_dto.component_id) ~= "string" or request_dto.component_id == "" then
        return envelope.fail("component_id is required and must be a non-empty string", errors.INVALID)
    end

    -- parent_id is optional; an explicit nil/false moves the component to root.
    local has_parent_arg = request_dto.parent_id ~= nil
    local parent_id = request_dto.parent_id
    if parent_id ~= nil and parent_id ~= false and (type(parent_id) ~= "string" or parent_id == "") then
        return envelope.fail("parent_id must be a non-empty string, false, or null", errors.INVALID)
    end
    if parent_id == false then
        parent_id = nil
    end

    local position = request_dto.position
    if position ~= nil and (type(position) ~= "string" or position == "") then
        return envelope.fail("position must be a non-empty string if provided", errors.INVALID)
    end

    local actor, actor_err = security.actor()
    if actor_err then return envelope.from_error(actor_err, "Failed to resolve placement actor") end
    if not actor then
        return envelope.fail("No authenticated actor found", errors.PERMISSION_DENIED)
    end
    local user_id, actor_id_err = actor:id()
    if actor_id_err then return envelope.from_error(actor_id_err, "Failed to resolve placement actor ID") end
    if not user_id or user_id == "" then
        return envelope.fail("Invalid actor ID", errors.PERMISSION_DENIED)
    end

    local site_admin, site_admin_err = ops.is_access_admin(user_id)
    if site_admin_err then
        return envelope.from_error(site_admin_err, "Failed to check site admin access")
    end

    local target_parent_norm = norm_parent(parent_id)
    local result: any = nil
    local transaction_err: error? = nil
    for attempt = 1, 3 do
        -- Prepare any group-deny / owner / admin snapshot OUTSIDE lock_tree(tx),
        -- gated by lightweight pre-tx authorization and skipping no-op
        -- same-parent reorders so unauthorized callers cannot probe target
        -- parent denies and sibling reorders do zero extra work.
        local reparent_snapshot: any = nil
        if has_parent_arg then
            local pre_admin, pre_admin_err = ops.has_admin_access(user_id, request_dto.component_id)
            if pre_admin_err then
                return envelope.from_error(pre_admin_err, "Failed to check component access")
            end
            local pre_parent_ok = true
            if pre_admin and parent_id ~= nil then
                local has_pwrite, pre_parent_err = ops.has_write_access(user_id, parent_id :: string)
                if pre_parent_err then
                    return envelope.from_error(pre_parent_err, "Failed to check target parent access")
                end
                pre_parent_ok = has_pwrite
            end
            if pre_admin and pre_parent_ok then
                local pre_cur_parent, pre_cur_err = ops.component_parent(request_dto.component_id)
                if pre_cur_err then
                    return envelope.from_error(pre_cur_err, "Failed to read component parent")
                end
                if norm_parent(pre_cur_parent) ~= target_parent_norm then
                    local snap, prep_err = ops.prepare_reparent_check(request_dto.component_id, parent_id :: string?, site_admin)
                    if prep_err then return envelope.from_error(prep_err) end
                    reparent_snapshot = snap
                end
            end
        end

        _, transaction_err = component_command.with_component_tx(function(tx: sql.Transaction, db: sql.DB): (any?, error?)
            -- Acquire the structural tree lock BEFORE checking access so concurrent
            -- reparents or denies under READ COMMITTED cannot race this gate.
            local lock_err = ops.lock_tree(tx)
            if lock_err then return nil, lock_err end

            -- Reordering within the same parent requires WRITE; reparenting to a
            -- different parent changes the component's ancestor ACL chain and
            -- requires ADMIN on the moved component as well as WRITE.
            local required_access = has_parent_arg and (ops.ACCESS.WRITE + ops.ACCESS.ADMIN) or ops.ACCESS.WRITE
            local has_access, access_err = ops.check_user_access(tx, user_id, request_dto.component_id, required_access)
            if access_err then
                return nil, errors.wrap(access_err, "Failed to check component access")
            end

            local same_parent = false
            if has_parent_arg then
                if not has_access then
                    local has_write, write_err = ops.check_user_access(tx, user_id, request_dto.component_id, ops.ACCESS.WRITE)
                    if write_err then
                        return nil, errors.wrap(write_err, "Failed to check component access")
                    end
                    if not has_write then
                        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "Insufficient access to place this component"})
                    end
                end
                local cur_parent, cur_err = ops.component_parent_tx(tx, request_dto.component_id)
                if cur_err then
                    return nil, errors.wrap(cur_err, "Failed to read component parent")
                end
                same_parent = norm_parent(cur_parent) == target_parent_norm
                if not has_access and not same_parent then
                    return nil, errors.new({kind = errors.PERMISSION_DENIED,
                        message = "Reparenting a component requires ADMIN access on the moved component"})
                end
            elseif not has_access then
                return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "Insufficient access to place this component"})
            end

            -- Moving a component into a parent mutates that parent's child set. Require
            -- WRITE on the target parent as well as WRITE on the moved component.
            if parent_id ~= nil then
                local has_parent_access, parent_access_err = ops.check_user_access(tx, user_id, parent_id :: string, ops.ACCESS.WRITE)
                if parent_access_err then
                    return nil, errors.wrap(parent_access_err, "Failed to check target parent access")
                end
                if not has_parent_access then
                    return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "Insufficient access to place under the target parent"})
                end
            end

            -- Enforce site-admin deny preservation, owner-deny protection, and
            -- post-move subtree effective-admin preservation on every actual
            -- parent change (including moves to nil/root), skipping no-op
            -- same-parent reorders for both admin and writer callers.
            if has_parent_arg and not same_parent then
                local reparent_err = ops.check_reparent_access_tx(tx, request_dto.component_id, parent_id :: string?, site_admin, reparent_snapshot)
                if reparent_err then return nil, reparent_err end
            end

            local err
            result, err = ops.dispatch(tx, db, {
                type = ops.COMMAND_TYPES.SET_PLACEMENT,
                payload = {
                    component_id = request_dto.component_id,
                    has_parent_arg = has_parent_arg,
                    parent_id = parent_id,
                    position = position
                }
            })

            if err then
                return nil, err
            end

            if not result then return nil, component_command.response_error("command") end
            if result.changes_made then
                local dbtype_raw, dbtype_err = db:type()
                if dbtype_err then
                    return nil, errors.wrap(dbtype_err, "Failed to resolve database type")
                end

                if dbtype_raw == nil then return nil, component_command.response_error("dbtype") end
                local summary, summary_err = ops.component_summary_tx(tx, request_dto.component_id)
                if summary_err then return nil, errors.wrap(summary_err, "Failed to read component summary") end
                if not summary then return nil, component_command.response_error("summary") end

                local parent_impl_id: string? = nil
                if result.parent_id ~= nil then
                    local parent_summary, parent_summary_err = ops.component_summary_tx(tx, result.parent_id :: string?)
                    if parent_summary_err then
                        return nil, errors.wrap(parent_summary_err, "Failed to read parent component")
                    end
                    if parent_summary then parent_impl_id = tostring((parent_summary :: any).impl_id) end
                end

                local previous_parent_impl_id: string? = nil
                if result.previous_parent_id ~= nil then
                    local previous_summary, previous_summary_err = ops.component_summary_tx(tx, result.previous_parent_id :: string?)
                    if previous_summary_err then
                        return nil, errors.wrap(previous_summary_err, "Failed to read previous parent component")
                    end
                    if previous_summary then previous_parent_impl_id = tostring((previous_summary :: any).impl_id) end
                end

                local lifecycle_err = component_lifecycle.updated({
                    tx = tx,
                    dbtype = tostring(dbtype_raw),
                    component_id = request_dto.component_id,
                    impl_id = tostring((summary :: any).impl_id),
                    lifecycle_incarnation = (summary :: any).lifecycle_incarnation,
                    component_incarnation = (summary :: any).secrets_incarnation,
                    parent_id = result.parent_id,
                    parent_impl_id = parent_impl_id,
                    previous_parent_id = result.previous_parent_id,
                    previous_parent_impl_id = previous_parent_impl_id,
                    position = result.position,
                    previous_position = result.previous_position,
                    command_types = { ops.COMMAND_TYPES.SET_PLACEMENT },
                })
                if lifecycle_err then
                    return nil, errors.wrap(lifecycle_err, "Failed to record component lifecycle")
                end
            end

            return true, nil
        end)
        if not transaction_err or not is_stale_check_conflict(transaction_err) or attempt == 3 then
            break
        end
    end
    if transaction_err then return envelope.from_error(transaction_err) end

    if result.changes_made then
        local committed_err = component_lifecycle.committed()
        if committed_err then
            return envelope.from_error(committed_error.new(committed_err), "Failed to notify committed component lifecycle")
        end
    end

    return {
        component_id = result.component_id,
        parent_id = result.parent_id,
        position = result.position,
        changes_made = result.changes_made,
        success = true
    }
end

return { handle = handle }
