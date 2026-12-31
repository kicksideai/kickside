-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Component deletion intent, provider cleanup and final unregister.

local sql = require("sql")
local contract = require("contract")
local registry = require("registry")
local security = require("security")
local time = require("time")
local persisted_json = require("persisted_json")
local committed_error = require("committed_error")
local meta_service = require("meta_service")
local ops = require("component_ops")
local placement = require("placement")
local component_lifecycle = require("component_lifecycle")
local delete_admission = require("delete_admission")
local delete_custody = require("delete_custody")
local job_listing = require("job_listing")
local error_envelope = require("error_envelope")

local M = {}

local DELETABLE_CONTRACT = "kickside.contract:deletable"
local THREADS_CONTRACT = "kickside.core:threads"
local REAP_TABLE = "kickside_component_thread_reap"

local function internal(message: string, cause: any): error
    if type(cause) == "userdata" then return errors.wrap(cause :: error, message) end
    return errors.new({message = message .. ": " .. tostring(cause), kind = errors.INTERNAL, retryable = false,
        details = {code = "component_teardown_response"}})
end


local function declares_deletable(impl_id: string): (boolean, error?)
    local permitted = security.can("registry.get", impl_id)
    if permitted == false then
        return false, errors.new({kind = errors.PERMISSION_DENIED, retryable = false,
            message = "component cleanup declaration lookup denied", details = {code = "component_cleanup_declaration_access"}})
    end
    if permitted ~= true then return false, internal("component cleanup declaration permission is invalid", "permission") end
    local entries, err = registry.find({[".id"] = impl_id})
    if err then return false, internal("component cleanup declaration lookup failed", err) end
    if type(entries) ~= "table" then return false, internal("component cleanup declaration response is invalid", "entries") end
    for index, value in pairs(entries) do
        if index ~= 1 or type(value) ~= "table" or value.id ~= impl_id then
            return false, internal("component cleanup declaration response is invalid", "entries.identity")
        end
    end
    local entry = entries[1]
    if entry == nil then return false end
    local data = (entry :: any).data
    if type(data) ~= "table" then return false end
    local contracts = (data :: { [string]: any }).contracts
    if type(contracts) ~= "table" then return false end
    for _, raw in ipairs(contracts :: { any }) do
        local declared = type(raw) == "table" and (raw :: { [string]: any }) or {}
        if declared.contract == DELETABLE_CONTRACT then return true end
    end
    return false
end

-- purge_primary_thread reaps a component's own event-log thread (thread_id ==
-- component_id) through the threads contract: its events, projections, cursors,
-- retention. This is the component-driven delete cascade -- deleting a component reaps
-- its thread instead of orphaning it. Idempotent (a never-emitted component has no
-- thread) and a no-op when no threads contract is wired. Runs AFTER the component row
-- is released; a durable reap pointer survives any failure. Opened on the
-- cleanup worker or retention frame after deletion has been authorized.
local function purge_primary_thread(component_id: string): (any?, error?)
    if type(component_id) ~= "string" or component_id == "" then return nil, nil end
    local def, contract_err = contract.get(THREADS_CONTRACT)
    if contract_err then return nil, internal("thread purge contract unavailable", contract_err) end
    if not def then return nil, nil end
    local inst, open_err = (def :: any):open()
    inst, open_err = error_envelope.binding(inst, open_err, "purge", "thread purge contract could not be opened", "component_teardown_response")
    if open_err then return nil, open_err end
    local result, purge_err = (inst :: any):purge({ component_id = component_id })
    if purge_err then return nil, purge_err end
    if type(result) ~= "table" or result.purged ~= true then
        return nil, internal("thread purge returned no deletion proof", component_id)
    end
    return result, nil
end

local function remove_reap_pointer(component_id: string): error?
    local db, db_err = sql.get(ops.db_id())
    if db_err or not db then return internal("thread reap database unavailable", db_err) end
    local result, delete_err = db:execute("DELETE FROM " .. REAP_TABLE .. " WHERE component_id=$1", { component_id })
    local operation_err = delete_err and internal("thread reap pointer delete failed", delete_err) or nil
    if not operation_err and (not result or tonumber(result.rows_affected) == nil) then
        operation_err = internal("thread reap pointer delete returned no affected-row count", component_id)
    end
    return error_envelope.cleanup(function(): (any, error?) return db:release() end,
        operation_err, "thread reap pointer database release failed")
end

-- The component row and this pointer commit together. A failed post-commit
-- purge, or a crash before it, therefore leaves an address for the existing
-- retention tick to retry. Core's purge is idempotent after a prior success.
function M.reap_pending(limit: integer, owner_id: string?): (integer?, error?, boolean?, table[]?)
    if type(limit) ~= "number" or limit ~= math.floor(limit) or limit < 1 or limit > 50 then
        return nil, (errors.new({ message = "thread reap limit must be in [1,50]", kind = errors.INVALID }) :: error)
    end
    local db, db_err = sql.get(ops.db_id())
    if db_err or not db then return nil, internal("thread reap database unavailable", db_err) end
    local owned, params, limit_arg = "", { limit } :: { any }, "$1"
    if owner_id ~= nil then owned, params, limit_arg = " WHERE component_id=$1", { owner_id, limit }, "$2" end
    local rows, read_err = db:query("SELECT component_id FROM " .. REAP_TABLE .. owned
        .. " ORDER BY last_attempt_at,created_at,component_id LIMIT " .. limit_arg, params)
    local scan_err = read_err and internal("thread reap scan failed", read_err) or nil
    if not scan_err and type(rows) ~= "table" then
        scan_err = internal("thread reap scan returned no rows result", "missing result")
    end
    scan_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
        scan_err, "thread reap scan database release failed")
    if scan_err then return nil, scan_err end
    local count = 0
    local first_error: error? = nil
    local needs_continue = false
    local blocked: table[] = {}
    for _, row in ipairs(rows) do
        local id = tostring(row.component_id)
        local _, purge_err = purge_primary_thread(id)
        if purge_err then
            local attempt_db, open_err = sql.get(ops.db_id())
            if open_err or not attempt_db then return nil, internal("thread reap retry database unavailable", open_err) end
            local _, attempt_err = attempt_db:execute("UPDATE " .. REAP_TABLE
                .. " SET last_attempt_at=$1 WHERE component_id=$2",
                { time.now():utc():format_rfc3339(), id })
            local stamp_err = attempt_err and error_envelope.wrap_secondary(
                internal("thread reap retry stamp failed", attempt_err), purge_err, "thread reap retry stamp failed") or nil
            local cleanup_err = error_envelope.cleanup(function(): (any, error?) return attempt_db:release() end,
                stamp_err, "thread reap retry database release failed")
            if cleanup_err then
                if not stamp_err then cleanup_err = error_envelope.wrap_secondary(cleanup_err, purge_err, "thread reap retry database release failed") end
                return nil, cleanup_err
            end
            local pending, continuation = M.cleanup_pending(purge_err)
            if continuation then needs_continue = true
            elseif pending then blocked[#blocked + 1] = { component_id = id, error = purge_err }
            elseif first_error == nil then first_error = purge_err end
        else
            local remove_err = remove_reap_pointer(id)
            if remove_err then return nil, remove_err end
            count = count + 1
        end
    end
    if first_error then return nil, first_error end
    return count, nil, needs_continue or (#rows == limit and count > 0), blocked
end

-- run_deletable invokes the impl's deletable.delete (its own backing-data teardown)
-- when the component kind declares the contract. A declared contract that cannot be
-- opened is a cleanup failure, so callers retain the component row for a safe retry.
function M.run_deletable(component: any, actor: any, scope: any, component_id: string, delete_options: any?): (boolean, boolean, any, any)
    local impl_id = type(component) == "table" and (component :: any).impl_id or nil
    if type(impl_id) ~= "string" or impl_id == "" then
        return false, false, nil
    end
    local deletable_contract, contract_err = contract.get(DELETABLE_CONTRACT)
    if contract_err then return true, false, internal("component cleanup contract unavailable", contract_err) end
    if not deletable_contract then return false, false, nil end
    local declared, declaration_err = declares_deletable(impl_id :: string)
    if declaration_err then return true, false, declaration_err end
    if not declared then return false, false, nil end

    local ctx: { [string]: any } = {}
    if type((component :: any).private_context) == "table" then
        for k, v in pairs((component :: any).private_context :: { [string]: any }) do ctx[k] = v end
    end
    ctx.component_id = component_id

    -- Chain actor/scope only when present: the gated delete always has both; the
    -- trusted system delete may run with no ambient actor, in which case the deletable
    -- is opened bare (the canonical "opened without an actor" trusted idiom).
    local method = actor ~= nil and "with_actor" or (scope ~= nil and "with_scope" or "open")
    local opener, bind_err = error_envelope.binding(deletable_contract, nil, method, "component cleanup contract is invalid", "component_teardown_response")
    if bind_err then return true, false, bind_err end
    if actor ~= nil then
        local bound, actor_err = (opener :: any):with_actor(actor)
        opener, bind_err = error_envelope.binding(bound, actor_err, scope ~= nil and "with_scope" or "open", "component cleanup actor binding failed", "component_teardown_response")
        if bind_err then return true, false, bind_err end
    end
    if scope ~= nil then
        local bound, scope_err = (opener :: any):with_scope(scope)
        opener, bind_err = error_envelope.binding(bound, scope_err, "open", "component cleanup scope binding failed", "component_teardown_response")
        if bind_err then return true, false, bind_err end
    end
    local instance, open_err = (opener :: any):open(impl_id :: string, ctx)
    instance, open_err = error_envelope.binding(instance, open_err, "delete", "component cleanup contract could not be opened", "component_teardown_response")
    if open_err then return true, false, open_err end
    local request: { [string]: any } = {}
    if delete_options ~= nil then request.options = delete_options end
    local cleanup_result, cleanup_err = (instance :: any):delete(request)
    local cleanup_success = (not cleanup_err and cleanup_result and (cleanup_result :: any).success) and true or false
    local reported_error = type(cleanup_result) == "table" and (cleanup_result :: any).error or nil
    return true, cleanup_success, cleanup_err or reported_error, cleanup_result
end

-- A committed cleanup page continues under the deletion fence. Dependency
-- waits and blocked cleanup do not count as successful page progress.
function M.cleanup_pending(err: any): (boolean, boolean)
    if type(err) ~= "userdata" then return false, false end
    local details = (err :: any):details()
    local pending = type(details) == "table" and details.cleanup_pending == true
    return pending, pending and details.needs_continue == true
        and details.wait_for == nil and details.blocked_operation == nil
end

local function abort_transaction(db: any, tx: any, primary: error?): error?
    local err = error_envelope.cleanup(function(): (any, error?) return tx:rollback() end,
        primary, "rollback component teardown")
    return error_envelope.cleanup(function(): (any, error?) return db:release() end,
        err, "release component teardown database")
end


local function assigned_delete_error(tx: any, component_id: string, job_id: any): error?
    local job, read_err
    if type(job_id) == "string" and job_id ~= "" then
        job, read_err = job_listing.get_job(tx, job_id)
        if read_err then return errors.wrap(read_err, "read assigned component deletion") end
    end
    local status = "missing"
    if type(job_id) ~= "string" or job_id == "" then
        status = "inconsistent"
    elseif job then
        if job.owner_kind ~= "component" or job.owner_id ~= component_id
            or job.job_type ~= "kickside.component:delete_worker" then
            status = "inconsistent"
        elseif job.status == "pending" or job.status == "running" then
            return nil
        else
            status = job.status or "inconsistent"
        end
    end
    local failure_text = job and job.last_error
    local message = "component " .. component_id .. " has a " .. status .. " deletion job"
    if type(job_id) == "string" then message = message .. " (" .. job_id .. ")" end
    if type(failure_text) == "string" and #failure_text > 0 then message = message .. ": " .. failure_text end
    return errors.new({kind = errors.CONFLICT, retryable = true, message = message,
        details = {code = "component_delete_assignment", component_id = component_id,
            job_id = job_id, status = status, job_status = job and job.status, last_error = failure_text}})
end

-- Admit the provider before opening the Component write transaction. The
-- locked owner check precedes the delete mark and any Jobs enrollment.
function M.begin_delete(component_id: string, gate_user_id: string?, child_policy: string?, delete_options: any?,
        expected_owner: string?, expected_ancestor: string?): (boolean, string?, any, boolean?, string?)
    local db, db_err = sql.get(ops.db_id())
    if db_err then return false, "connect", db_err end
    -- Implementation storage may share SQLite's single application connection.
    -- Read it before holding our transaction, then recheck Component's own gates
    -- under the existing placement lock before committing its delete intent.
    local function refuse(step: string, err: error?): (boolean, string, error?)
        return false, step, error_envelope.cleanup(function(): (any, error?) return db:release() end,
            err, "release component admission database")
    end
    local admission_rows, read_err = db:query(
        "SELECT impl_id,deleting_at FROM kickside_components WHERE component_id=$1", {component_id})
    if read_err or type(admission_rows) ~= "table" then
        return refuse("delete", internal("component admission read failed", read_err or "missing rows"))
    end
    local admission_err: error? = nil
    local preflight_conflict: error? = nil
    local walked: { table }? = nil
    if admission_rows[1] and admission_rows[1].deleting_at == nil then
        if gate_user_id ~= nil then
            local allowed, access_err = ops.check_user_access(db, gate_user_id, component_id, ops.ACCESS.DELETE)
            if access_err or not allowed then return refuse("access", access_err) end
        end
        if expected_owner ~= nil then
            -- The reaper deletes owned components bottom-up; a custodian waits for its custody.
            local owns, owns_err = delete_custody.owns_any(db, component_id)
            if owns_err then return refuse("delete", owns_err) end
            if owns then
                local close_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
                    nil, "release component admission database")
                return close_err == nil, close_err and "delete" or "has_children", close_err
            end
        end
        local nodes, validation_err = delete_custody.admit(db, component_id, child_policy, gate_user_id)
        if validation_err then
            if expected_owner == nil or not errors.is(validation_err, errors.CONFLICT) then
                return refuse("delete", validation_err)
            end
            preflight_conflict = validation_err
        end
        walked = nodes
    end
    -- Implementation validators may need the single SQLite connection.
    local released_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
        nil, "release component admission database")
    if released_err then return false, "delete", released_err end
    if walked then
        admission_err = delete_admission.validate({component_id=component_id,
            impl_id=admission_rows[1].impl_id, child_policy=child_policy, options=delete_options})
        if not admission_err then admission_err = delete_custody.validate(walked, component_id, gate_user_id) end
        if admission_err and expected_owner == nil then return false, "delete", admission_err end
    end
    db, db_err = sql.get(ops.db_id())
    if db_err then return false, "connect", db_err end
    local tx, tx_err = db:begin()
    if tx_err then
        local release_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
            tx_err, "release component teardown database")
        return false, "begin", release_err
    end

    local tree_err = placement.lock_tree(tx)
    if tree_err then
        return false, "delete", abort_transaction(db, tx, tree_err)
    end

    if expected_ancestor ~= nil then
        local inside, inside_err = placement.is_self_or_descendant(tx, expected_ancestor, component_id)
        if inside_err then return false, "delete", abort_transaction(db, tx, inside_err) end
        if not inside then
            return false, "delete", abort_transaction(db, tx, errors.new({kind = errors.CONFLICT, retryable = true,
                message = "component is outside the expected tree", details = {code = "component_outside_tree"}}))
        end
    end

    if gate_user_id ~= nil then
        local has_access, access_err = ops.check_user_access(tx, gate_user_id, component_id, ops.ACCESS.DELETE)
        if access_err then
            return false, "access_check", abort_transaction(db, tx, access_err)
        end
        if not has_access then
            return false, "access", abort_transaction(db, tx, nil)
        end
    end

    local locked, lock_err = tx:execute("UPDATE kickside_components"
        .. " SET context_revision=context_revision WHERE component_id=$1", { component_id })
    if lock_err or not locked or tonumber(locked.rows_affected) == nil then
        return false, "delete", abort_transaction(db, tx, internal("component delete fence lock failed", lock_err or "missing row proof"))
    end
    local rows, fence_err = tx:query("SELECT impl_id,deleting_at,delete_intent FROM kickside_components WHERE component_id=$1", { component_id })
    if fence_err or type(rows) ~= "table" then
        return false, "delete", abort_transaction(db, tx, internal("component delete fence read failed", fence_err or "missing result"))
    end
    if rows[1] == nil then
        local absent = errors.new({message = "component is absent", kind = errors.NOT_FOUND})
        local close_err = abort_transaction(db, tx, absent)
        return false, close_err == absent and "absent" or "delete", close_err
    end
    local newly_marked = rows[1].deleting_at == nil
    if expected_owner ~= nil then
        local owner, owner_err = tx:query("SELECT value FROM kickside_component_meta WHERE component_id=$1 AND key='owner'",
            {component_id})
        if owner_err or type(owner) ~= "table" then
            return false, "delete", abort_transaction(db, tx, internal("component owner read failed", owner_err or "missing rows"))
        end
        local skipped: string? = nil
        if not owner[1] or owner[1].value ~= expected_owner then
            skipped = "owner_changed"
        else
            local owns, owns_err = delete_custody.owns_any(tx, component_id)
            if owns_err then return false, "delete", abort_transaction(db, tx, owns_err) end
            if owns then skipped = "has_children" end
        end
        if skipped then
            local close_err = abort_transaction(db, tx, nil)
            return close_err == nil, close_err and "delete" or skipped, close_err
        end
        if preflight_conflict then return false, "delete", abort_transaction(db, tx, preflight_conflict) end
    end
    if newly_marked then
        -- The validators ran against the component this transaction marks.
        local admitted = admission_rows[1]
        if not admitted or admitted.deleting_at ~= nil or admitted.impl_id ~= rows[1].impl_id then
            admission_err = errors.new({kind = errors.CONFLICT, retryable = true,
                message = "component changed during delete admission"})
        end
        if admission_err then return false, "delete", abort_transaction(db, tx, admission_err) end
        -- Under the tree lock the walk is exact; the committed mark then fences
        -- creates under and moves out of every component below.
        local nodes, validation_err = delete_custody.admit(tx, component_id, child_policy, gate_user_id)
        if validation_err then
            return false, "delete", abort_transaction(db, tx, validation_err)
        end
        if not delete_custody.admitted(walked, nodes) then
            return false, "delete", abort_transaction(db, tx, delete_custody.changed(component_id))
        end
        local mark_err = ops.mark_deleting_tx(tx, component_id, true)
        if mark_err then
            return false, "delete", abort_transaction(db, tx, mark_err)
        end
    end
    local intent: any
    if rows[1].delete_intent ~= nil then
        local intent_err
        intent, intent_err = persisted_json.decode_table(rows[1].delete_intent, "component.delete_intent")
        if intent_err then return false, "delete", abort_transaction(db, tx, intent_err) end
    else
        -- Only legacy marks lack the first authorized request's policy.
        intent = {child_policy = newly_marked and child_policy or "reparent_root", options = delete_options}
        if newly_marked then intent.child_policy = child_policy end
    end
    local job_id = intent.job_id
    local enqueue = gate_user_id ~= nil or rows[1].delete_intent == nil
    if expected_owner ~= nil and not enqueue then
        local assignment_err = assigned_delete_error(tx, component_id, job_id)
        local close_err = abort_transaction(db, tx, assignment_err)
        return close_err == nil, close_err and "delete" or "waiting", close_err, false, job_id
    end
    if enqueue then
        local dialect, dialect_err = db:type()
        if dialect_err then return false, "delete", abort_transaction(db, tx, dialect_err) end
        local enrolled, enqueue_err = ops.enroll_delete_tx(tx, tostring(dialect), component_id, intent)
        if enqueue_err or not enrolled then
            return false, "delete", abort_transaction(db, tx, enqueue_err or internal("component deletion enqueue returned no job", component_id))
        end
        job_id = enrolled
    end
    local _, commit_err = tx:commit()
    if commit_err then
        return false, "commit", abort_transaction(db, tx, commit_err)
    end
    local notification_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
        nil, "release component teardown database")
    if enqueue then
        notification_err = error_envelope.cleanup(ops.notify_delete_committed, notification_err, "nudge component deletion workers")
        notification_err = error_envelope.cleanup(function(): (any, error?)
            return meta_service.notify_access(component_id, nil, {event = "component.deleting", component_id = component_id,
                deletion_job_id = job_id})
        end, notification_err, "notify component deletion acceptance")
    end
    if notification_err then return true, "notify", committed_error.new(notification_err), newly_marked, job_id end
    return true, expected_owner ~= nil and "enrolled" or nil, nil, newly_marked, job_id
end

-- Dependency inspection precedes provider cleanup; accepted parents cannot gain
-- new children because the existing placement fence holds throughout deletion.
function M.deletion_ready(component_id: string, child_policy: string?): (boolean?, error?)
    local db, open_err = sql.get(ops.db_id())
    if open_err then return nil, open_err end
    local ready, readiness_err = ops.deletion_ready_tx(db, {component_id = component_id, child_policy = child_policy})
    local release_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
        readiness_err, "release component dependency database")
    if release_err then return nil, release_err end
    return ready, nil
end

-- Unregister consumes the committed delete fence inside the deletion job.
function M.unregister(component_id: string, child_policy: string?): (any, string?, any)
    -- Cleanup has succeeded. Notify before draining stored read grants;
    -- bounded teardown can revoke access before the component row disappears.
    local notification_err = error_envelope.cleanup(function(): (any, error?)
        local recipients, audience_err = meta_service.resolve_recipients(component_id, ops.ACCESS.READ)
        if audience_err then return nil, audience_err end
        return meta_service.notify_access(component_id, nil,
            {event = "component.deleted", component_id = component_id}, {recipients = recipients})
    end, nil, "notify component deletion completion")
    local db, db_err = sql.get(ops.db_id())
    if db_err then return nil, "connect", db_err end
    local function release_db(primary: error?): error?
        return error_envelope.cleanup(function(): (any, error?) return db:release() end,
            primary, "release component teardown database")
    end

    local summary, summary_err = ops.component_summary_tx(db, component_id)
    if summary_err then
        return nil, "delete", release_db(summary_err)
    end
    local parent_impl_id: string? = nil
    if summary and (summary :: any).parent_id ~= nil then
        local parent_summary, parent_summary_err = ops.component_summary_tx(db, tostring((summary :: any).parent_id))
        if parent_summary_err then
            return nil, "delete", release_db(parent_summary_err)
        end
        if parent_summary then parent_impl_id = tostring((parent_summary :: any).impl_id) end
    end

    local tx, err_tx = db:begin()
    if err_tx then
        return nil, "begin", release_db(err_tx)
    end

    local tree_err = placement.lock_tree(tx)
    if tree_err then return nil, "delete", abort_transaction(db, tx, tree_err) end

    local locked, lock_err = tx:execute("UPDATE kickside_components"
        .. " SET context_revision=context_revision WHERE component_id=$1", { component_id })
    if lock_err or not locked or tonumber(locked.rows_affected) == nil then
        return nil, "delete", abort_transaction(db, tx, internal("component unregister lock failed", lock_err or "missing row proof"))
    end
    local rows, fence_err = tx:query("SELECT deleting_at,lifecycle_incarnation,secrets_incarnation FROM kickside_components WHERE component_id=$1", { component_id })
    if fence_err or type(rows) ~= "table" then
        return nil, "delete", abort_transaction(db, tx, internal("component unregister fence read failed", fence_err or "missing result"))
    end
    if rows[1] and rows[1].deleting_at == nil then
        return nil, "delete", abort_transaction(db, tx, (errors.new({ message = "component delete fence is not committed", kind = errors.CONFLICT }) :: error))
    end

    local delete_result, err_delete = ops.dispatch(tx, db, {
        type = ops.COMMAND_TYPES.DELETE_COMPONENT,
        payload = { component_id = component_id, child_policy = child_policy },
    })
    if err_delete then
        return nil, "delete", abort_transaction(db, tx, err_delete)
    end

    if delete_result and delete_result.changes_made and summary then
        local dbtype_raw, dbtype_err = db:type()
        if dbtype_err then
            return nil, "delete", abort_transaction(db, tx, dbtype_err)
        end
        local lifecycle_err = component_lifecycle.deleted({
            tx = tx,
            dbtype = tostring(dbtype_raw),
            component_id = component_id,
            impl_id = tostring((summary :: any).impl_id),
            lifecycle_incarnation = rows[1] and rows[1].lifecycle_incarnation,
            component_incarnation = rows[1] and rows[1].secrets_incarnation,
            parent_id = (summary :: any).parent_id,
            parent_impl_id = parent_impl_id,
        })
        if lifecycle_err then
            return nil, "delete", abort_transaction(db, tx, lifecycle_err)
        end
        local pointer_result, pointer_err = tx:execute("INSERT INTO " .. REAP_TABLE
            .. " (component_id,created_at) VALUES ($1,$2) ON CONFLICT (component_id) DO NOTHING",
            { component_id, time.now():utc():format_rfc3339() })
        if pointer_err or not pointer_result or tonumber(pointer_result.rows_affected) == nil then
            return nil, "delete", abort_transaction(db, tx, internal("failed to record primary-thread reap", pointer_err or "missing affected-row count"))
        end
    end

    local _, err_commit = tx:commit()
    if err_commit then
        return nil, "commit", abort_transaction(db, tx, err_commit)
    end

    notification_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
        notification_err, "release component teardown database")

    if delete_result and delete_result.changes_made and summary then
        notification_err = error_envelope.cleanup(function(): (any, error?)
            return nil, component_lifecycle.committed()
        end, notification_err, "notify component lifecycle")
    end
    if delete_result and notification_err then
        delete_result.notification_error = error_envelope.encode(committed_error.new(notification_err))
    end

    if delete_result and delete_result.pending then
        local pending_err: error = errors.new({ message = "component owner cleanup has another bounded page",
            kind = errors.CONFLICT, retryable = true, details = { cleanup_pending = true, needs_continue = true, wait_for = delete_result.wait_for,
                notification_error = delete_result.notification_error } })
        return nil, "pending", pending_err
    end

    -- Reap the component's primary thread only AFTER the component row is gone.
    -- The old order (purge first) meant any later failure in the delete tx left a
    -- component alive with its thread destroyed — state no caller can repair. In
    -- this order a failure leaves the component whole (the durable retry re-runs
    -- the cascade), and a purge failure after a committed delete leaves a
    -- durable reap pointer for the existing retention tick. purge runs on its
    -- own connection, as before, since both share app:db.
    local thread_summary, purge_err = purge_primary_thread(component_id)
    if purge_err then return delete_result, "purge", purge_err end
    if delete_result and type(thread_summary) == "table" then
        delete_result.thread_discarded = thread_summary.discarded
        delete_result.thread_notified = thread_summary.notified
    end
    if delete_result and delete_result.changes_made then
        local remove_err = remove_reap_pointer(component_id)
        if remove_err then return delete_result, "purge", remove_err end
    end

    return delete_result, nil, nil
end

return M
