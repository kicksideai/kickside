-- The projection write boundary. Registration and control share one cursor;
-- jobs owns dispatch, leases, retries and wake demand.
local trim = require("text_trim").trim
local sql = require("sql")
local sql_boundary = require("sql_boundary")
local error_envelope = require("error_envelope")
local committed_error = require("committed_error")
local clock = require("clock")
local event_access = require("event_access")
local reader = require("reader")
local register = require("register")
local job_reclaim = require("job_reclaim")
local job_lifecycle_cancel = require("job_lifecycle_cancel")
local job_wake_rows = require("job_wake_rows")
local jobs_wake = require("jobs_wake")
local cursor_waiters = require("cursor_waiters")
local retention_notifier = require("retention_notifier")
local retention_pin = require("retention_pin")

local M = {
    register_projection = register.register_projection,
    register_projection_tx = register.register_projection_tx,
}
-- The cancellation dependency can be replaced by colocated tests to inspect
-- aggregate lock order without changing the production call path.
M._modules = {} :: { [string]: any }
local function failure(message: string, kind: string): error
    return (errors.new({ message = message, kind = kind }) :: error)
end
local function transaction_response(field: string): error
    return errors.new({kind = errors.INTERNAL, retryable = false,
        message = "projection transaction returns no valid " .. field .. " proof",
        details = {code = "projection_transaction_response", field = field}})
end
local function in_tx(db: sql.DB, fn: (sql.Transaction, string) -> (any?, error?)): (any?, error?)
    local raw, type_err = sql_boundary.database_type(db, "projection dialect unavailable", "database.type", transaction_response)
    if type_err then return nil, type_err end
    return sql_boundary.transaction(db, function(tx: sql.Transaction): (any?, error?)
        return fn(tx, raw :: string)
    end, "projection", transaction_response)
end
local function lock_thread(tx: sql.Transaction, dialect: string, thread_id: string): (boolean?, error?)
    local suffix = dialect == sql.type.POSTGRES and " FOR UPDATE" or ""
    local rows, err = tx:query("SELECT id FROM kickside_thread WHERE id=$1" .. suffix, { thread_id })
    if err then return nil, (errors.wrap(err, "projection thread lock failed") :: error) end
    return rows ~= nil and rows[1] ~= nil, nil
end
local function cursor(tx: sql.Transaction, dialect: string, thread_id: string, params: table): (table?, error?)
    local query = [[SELECT c.id,c.projection_id,c.status,c.generation,c.job_id
        FROM kickside_projection_cursor c JOIN kickside_projection p ON p.id=c.projection_id
        WHERE c.thread_id=$1]]
    local args: { any } = { thread_id }
    if trim(params.cursor_id) ~= "" then
        query = query .. " AND c.id=$2"; args[#args + 1] = trim(params.cursor_id)
    elseif trim(params.projection_id) ~= "" then
        query = query .. " AND p.id=$2"; args[#args + 1] = trim(params.projection_id)
    else
        if trim(params.kind) == "" then return nil, failure("kind, projection_id or cursor_id required", errors.INVALID) end
        query = query .. " AND p.kind=$2 AND p.projection_key=$3 AND c.cursor_key=$4"
        args[#args + 1] = trim(params.kind)
        args[#args + 1] = trim(params.projection_key) ~= "" and trim(params.projection_key) or "default"
        args[#args + 1] = trim(params.cursor_key) ~= "" and trim(params.cursor_key) or "default"
    end
    if dialect == sql.type.POSTGRES then query = query .. " FOR UPDATE OF c" end
    local rows, err = tx:query(query, args)
    if err then return nil, (errors.wrap(err, "projection cursor lookup failed") :: error) end
    if not rows or not rows[1] then return nil, failure("projection cursor not found", errors.NOT_FOUND) end
    if rows[2] then return nil, failure("projection cursor address is ambiguous", errors.CONFLICT) end
    return rows[1], nil
end

local function release_pin(tx: sql.Transaction, thread_id: string, cursor_id: string, operation: string): error?
    local key = "projection:" .. cursor_id
    local held, read_err = retention_pin.read(tx, thread_id, key)
    if read_err then return read_err end
    if not held then return nil end
    local _, release_err = retention_pin.release_tx(tx, { thread_id = thread_id, consumer_key = key,
        expected_pin_generation = held.generation, terminal_op_id = cursor_id .. ":" .. operation })
    return release_err
end

function M.pause(db: sql.DB, thread_id: string, params: table, enforce_access: boolean?): (table?, error?)
    local result, err = in_tx(db, function(tx: sql.Transaction, dialect: string): (table?, error?)
        local locked, lock_err = lock_thread(tx, dialect, thread_id)
        if lock_err then return nil, lock_err end
        if not locked then return nil, failure("thread not found", errors.NOT_FOUND) end
        if enforce_access then
            local access_err = event_access.check(tx, thread_id, {write = true})
            if access_err then return nil, access_err end
        end
        local c, find_err = cursor(tx, dialect, thread_id, params)
        if find_err then return nil, find_err end
        if (c :: table).status == "paused" then
            return { cursor_id = c.id, projection_id = c.projection_id, status = "paused", already_paused = true }, nil
        end
        if c.status == "invalid" then
            local pin_err = release_pin(tx, thread_id, tostring(c.id), "pause:" .. tostring(c.generation))
            if pin_err then return nil, pin_err end
        end
        local _, err = tx:execute([[UPDATE kickside_projection_cursor
            SET status='paused',generation=generation+1,updated_at=$1 WHERE id=$2]],
            { clock.now(dialect), c.id })
        if err then return nil, (errors.wrap(err, "projection pause failed") :: error) end
        return { cursor_id = c.id, projection_id = c.projection_id, status = "paused" }, nil
    end)
    if err or not result then return result, err end
    local _, notify_err = cursor_waiters.notify_cursor(tostring(result.cursor_id), nil, tostring(result.status))
    if notify_err then return nil, committed_error.new(notify_err) end
    return result, nil
end

local function control_wake(tx: sql.Transaction, dialect: string, c: table): error?
    if type(c.job_id) ~= "string" or c.job_id == "" then
        return failure("projection cursor has no jobs slot", errors.INTERNAL)
    end
    local _, wake_err = jobs_wake.wake_job(tx, c.job_id, {control = true}, dialect)
    return wake_err
end

function M.resume(db: sql.DB, thread_id: string, params: table, enforce_access: boolean?): (table?, error?)
    local result, err = in_tx(db, function(tx: sql.Transaction, dialect: string): (table?, error?)
        local locked, lock_err = lock_thread(tx, dialect, thread_id)
        if lock_err then return nil, lock_err end
        if not locked then return nil, failure("thread not found", errors.NOT_FOUND) end
        if enforce_access then
            local access_err = event_access.check(tx, thread_id, {write = true})
            if access_err then return nil, access_err end
        end
        local c, find_err = cursor(tx, dialect, thread_id, params)
        if find_err then return nil, find_err end
        if (c :: table).status == "invalid" then
            return nil, failure("invalid projection needs a corrected declaration", errors.CONFLICT)
        end
        local already_active = c.status == "active"
        if not already_active then
            local _, update_err = tx:execute([[UPDATE kickside_projection_cursor
                SET status='active',generation=generation+1,last_error=NULL,updated_at=$1 WHERE id=$2]],
                { clock.now(dialect), c.id })
            if update_err then return nil, (errors.wrap(update_err, "projection resume failed") :: error) end
        end
        local wake_err = control_wake(tx, dialect, c)
        if wake_err then return nil, wake_err end
        return { cursor_id = c.id, projection_id = c.projection_id, job_id = c.job_id, status = "active",
            already_active = already_active }, nil
    end)
    if err or not result then return result, err end
    local _, cursor_err = cursor_waiters.notify_cursor(tostring(result.cursor_id), nil, tostring(result.status))
    local notify_err = error_envelope.cleanup(function(): (any, error?)
        local raw_type, type_err = sql_boundary.database_type(db, "projection dialect unavailable", "database.type", transaction_response)
        if type_err then return nil, type_err end
        return jobs_wake.nudge_workers(db, raw_type)
    end, cursor_err, "projection worker notification failed")
    if notify_err then return nil, committed_error.new(notify_err) end
    return result, nil
end

type LockBudget = () -> (number?, error?)

local function set_lock_timeout(tx: sql.Transaction, dialect: string, lock_budget: LockBudget?): error?
    if dialect ~= sql.type.POSTGRES or not lock_budget then return nil end
    local remaining_ms, expired = lock_budget()
    if expired then return expired end
    if not remaining_ms then return nil end
    -- PostgreSQL's lock_timeout is a signed 32-bit millisecond setting.
    local timeout_ms = math.max(1, math.min(2147483647, math.floor(remaining_ms)))
    local _, err = tx:execute(string.format("SET LOCAL lock_timeout = %d", timeout_ms))
    return err
end

function M.wake_catch_up(db: sql.DB, thread_id: string, selected: table, authorize: table, target: integer?,
    check_deadline: (() -> error?)?, lock_budget: LockBudget?): (table?, error?)
    local result, err = in_tx(db, function(tx: sql.Transaction, dialect: string): (table?, error?)
        local timeout_err = set_lock_timeout(tx, dialect, lock_budget)
        if timeout_err then return nil, timeout_err end
        local lock = dialect == sql.type.POSTGRES and " FOR UPDATE" or ""
        local rows, read_err = tx:query("SELECT last_seq FROM kickside_projection_cursor WHERE id=$1" .. lock, {selected.id})
        if read_err then return nil, read_err end
        if type(rows) ~= "table" then return nil, transaction_response("cursor lock") end
        local deadline_err = check_deadline and check_deadline()
        if deadline_err then return nil, deadline_err end
        local slot_available = true
        if target and rows[1] and (tonumber(rows[1].last_seq) or 0) < target then
            -- Job contention must clear before the live authorization check.
            timeout_err = set_lock_timeout(tx, dialect, lock_budget)
            if timeout_err then return nil, timeout_err end
            local job, lock_err = job_wake_rows.lock_job_id(tx, dialect, selected.job_id, "projection catch-up", transaction_response)
            if lock_err then return nil, lock_err end
            slot_available = job ~= nil
        end
        local current, progress_err = reader.catch_up_progress(tx, thread_id, selected, authorize)
        if progress_err then return nil, progress_err end
        deadline_err = check_deadline and check_deadline()
        if deadline_err then return nil, deadline_err end
        if current.status ~= "active" then return nil, failure("projection cursor is not active", errors.CONFLICT) end
        if not slot_available or (target and (tonumber(current.last_seq) or 0) >= target) then return {woken = false}, nil end
        timeout_err = set_lock_timeout(tx, dialect, lock_budget)
        if timeout_err then return nil, timeout_err end
        local woken, wake_err = jobs_wake.wake_job(tx, current.job_id, {control = true, ensure_due = true}, dialect)
        if wake_err then return nil, wake_err end
        deadline_err = check_deadline and check_deadline()
        if deadline_err then return nil, deadline_err end
        return woken, nil
    end)
    if err or not result then return result, err end
    if result.woken then
        local _, nudge_err = jobs_wake.nudge_workers(db)
        if nudge_err then return nil, committed_error.new(nudge_err) end
    end
    local deadline_err = check_deadline and check_deadline()
    if deadline_err then return nil, deadline_err end
    return result, nil
end

function M.wake_freshness(db: sql.DB, selected: table, target: number, lock_budget: LockBudget): error?
    local freshness = require("freshness_reader")
    local wake_lock_error: error? = nil
    local function job_to_wake(executor: sql.DB | sql.Transaction): (string?, error?)
        local current, read_err = freshness.freshness_snapshot(executor, selected.id, {id = selected.cursor_id})
        if read_err then return nil, read_err end
        if not current or current.generation ~= selected.generation or current.job_id ~= selected.job_id
            or current.freshness_thread_incarnation ~= selected.freshness_thread_incarnation
            or current.component_incarnation ~= selected.component_incarnation
            or not freshness.freshness_wake_needed(current, target) then
            return nil, nil
        end
        return current.job_id, nil
    end
    -- An offer can sit in a caller's mailbox after Jobs has taken dispatch demand.
    local pending, pending_err = job_to_wake(db)
    if pending_err or not pending then return pending_err end
    local _, budget_err = lock_budget()
    if budget_err then return budget_err end
    local result, err = in_tx(db, function(tx: sql.Transaction, dialect: string): (any?, error?)
        local timeout_err = set_lock_timeout(tx, dialect, lock_budget)
        if timeout_err then return nil, timeout_err end
        local lock = dialect == sql.type.POSTGRES and " FOR UPDATE" or ""
        local locked, lock_err = tx:query("SELECT id FROM kickside_projection_cursor WHERE id=$1" .. lock,
            {selected.cursor_id})
        if lock_err then
            wake_lock_error = lock_err
            return nil, lock_err
        end
        if not locked or not locked[1] then return {woken = false}, nil end
        local job_id, read_err = job_to_wake(tx)
        if read_err then return nil, read_err end
        if not job_id then return {woken = false}, nil end
        timeout_err = set_lock_timeout(tx, dialect, lock_budget)
        if timeout_err then return nil, timeout_err end
        local _, deadline_err = lock_budget()
        if deadline_err then return nil, deadline_err end
        local result, wake_err = jobs_wake.wake_job(tx, job_id, {control = true, ensure_due = true}, dialect)
        wake_lock_error = wake_err
        return result, wake_lock_error
    end)
    if err then
        -- A timed-out wake can be skipped if rollback preserved the original lock error.
        local details = err == wake_lock_error and err:details()
        if details and details.sqlstate == "55P03" then return nil end
        return err
    end
    if result and result.woken and not result.already_due then
        local _, nudge_err = jobs_wake.nudge_workers(db)
        if nudge_err then return committed_error.new(nudge_err) end
    end
    return nil
end

-- Boot pages the disabled slot index before looking up cursor owners. A page
-- advances over paused, invalid and removed cursors as well as active cursors.
function M.converge(db: sql.DB, skipped: {any}, continuation: table?): (integer?, error?, table?)
    local dialect, dialect_err = db:type()
    if dialect_err then return nil, dialect_err end
    local postgres = dialect == sql.type.POSTGRES
    local job_type = "kickside.core.projections:advance"
    local after = continuation and continuation.after or "00000000-0000-0000-0000-000000000000"
    local upper = continuation and continuation.upper
    local disabled = [[ FROM kickside_job WHERE slot=TRUE AND wake_enabled=FALSE
        AND status IN ('pending','running') AND ]]
    -- PostgreSQL's primary-key order can skip an arbitrarily long run of
    -- enabled jobs. Keep both endpoints and the order on the partial index.
    local range = postgres and "(job_type,id)>($1,$2) AND (job_type,id)<=($1,$3)"
        or "job_type=$1 AND id>$2 AND id<=$3"
    if not upper then
        local boundary = postgres and range .. " ORDER BY job_type DESC,id DESC" or "job_type=$1 ORDER BY id DESC"
        local args = postgres and {job_type, after, "ffffffff-ffff-ffff-ffff-ffffffffffff"} or {job_type}
        local bound, bound_err = db:query("SELECT id" .. disabled .. boundary .. " LIMIT 1", args)
        bound, bound_err = sql_boundary.bounded_rows(bound, bound_err,
            "projection wake convergence boundary failed", "wake.boundary", 0, 1, transaction_response)
        if bound_err then return nil, bound_err end
        if not bound[1] then return 0, nil end
        upper = tostring(bound[1].id)
    end
    local healed = 0
    local cursor_join = postgres and [[LEFT JOIN LATERAL (
        SELECT id,thread_id,status FROM kickside_projection_cursor WHERE job_id=j.id LIMIT 1) c ON TRUE]]
        or "LEFT JOIN kickside_projection_cursor c ON c.job_id=j.id"
    local order = postgres and " ORDER BY job_type,id" or " ORDER BY id"
    local rows, read_err = db:query([[SELECT j.id AS job_id,c.id AS cursor_id,c.thread_id,c.status
        FROM (SELECT id]] .. disabled .. range .. order .. " LIMIT 100) j "
        .. cursor_join .. " ORDER BY j.id", {job_type, after, upper})
    rows, read_err = sql_boundary.bounded_rows(rows, read_err,
        "projection wake convergence page failed", "wake.rows", 0, 100, transaction_response)
    if read_err then return nil, read_err end
    for _, row in ipairs(rows) do
        after = tostring(row.job_id)
        if row.status == "active" then
            local restored, restore_err = in_tx(db, function(tx: sql.Transaction, dialect: string): (any?, error?)
                local locked, lock_err = lock_thread(tx, dialect, tostring(row.thread_id))
                if lock_err then return nil, lock_err end
                if not locked then return false, nil end
                local suffix = dialect == sql.type.POSTGRES and " FOR UPDATE OF j" or ""
                local current, current_err = tx:query([[SELECT c.job_id
                    FROM kickside_projection_cursor c JOIN kickside_job j ON j.id=c.job_id
                    WHERE c.id=$1 AND c.status='active' AND j.id=$2 AND j.wake_enabled=FALSE
                        AND j.status IN ('pending','running')]] .. suffix, {row.cursor_id, row.job_id})
                current, current_err = sql_boundary.bounded_rows(current, current_err,
                    "projection wake convergence cursor failed", "wake.cursor", 0, 1, transaction_response)
                if current_err then return nil, current_err end
                if #current == 0 then
                    return false, nil
                end
                local wake_err = control_wake(tx, dialect, current[1])
                if wake_err then return nil, wake_err end
                return true, nil
            end)
            if restore_err then
                skipped[#skipped + 1] = {component_id = row.thread_id, cursor_id = row.cursor_id,
                    reason = restore_err:message(), error = error_envelope.encode(restore_err)}
            elseif restored then
                healed = healed + 1
            end
        end
    end
    if healed > 0 then
        local _, nudge_err = jobs_wake.nudge_workers(db, dialect)
        if nudge_err then return nil, nudge_err end
    end
    local next_page = #rows == 100 and after ~= upper and {after = after, upper = upper} or nil
    return healed, nil, next_page
end

function M.remove_projection(db: sql.DB, thread_id: string, params: table): (table?, error?)
    local result, remove_err = in_tx(db, function(tx: sql.Transaction, dialect: string): (table?, error?)
        local locked, lock_err = lock_thread(tx, dialect, thread_id)
        if lock_err then return nil, lock_err end
        if not locked then return nil, failure("thread not found", errors.NOT_FOUND) end
        local query = "SELECT id,kind,projection_key FROM kickside_projection WHERE thread_id=$1"
        local args: { any } = { thread_id }
        if trim(params.projection_id) ~= "" then
            query = query .. " AND id=$2"; args[#args + 1] = trim(params.projection_id)
        else
            if trim(params.kind) == "" then return nil, failure("kind or projection_id required", errors.INVALID) end
            query = query .. " AND kind=$2 AND projection_key=$3"
            args[#args + 1] = trim(params.kind)
            args[#args + 1] = trim(params.projection_key) ~= "" and trim(params.projection_key) or "default"
        end
        local rows, query_err = tx:query(query, args)
        if query_err then return nil, (errors.wrap(query_err, "projection lookup failed") :: error) end
        local p = rows and rows[1]
        if not p then return nil, failure("projection not found", errors.NOT_FOUND) end
        local cursors, cursor_err = tx:query(
            "SELECT id,job_id FROM kickside_projection_cursor WHERE projection_id=$1 ORDER BY job_id ASC", { p.id })
        if cursor_err then return nil, (errors.wrap(cursor_err, "projection slot lookup failed") :: error) end
        local cancellation = M._modules.job_lifecycle_cancel or job_lifecycle_cancel
        local revoked: table[] = {}
        local cursor_ids: string[] = {}
        for _, c in ipairs(cursors or {}) do
            cursor_ids[#cursor_ids + 1] = tostring(c.id)
            local pin_err = release_pin(tx, thread_id, tostring(c.id), "remove")
            if pin_err then return nil, pin_err end
            if c.job_id then
                local _, cancel_err, executions = cancellation.cancel_jobs_tx(tx, dialect,
                    { id = tostring(c.job_id), reason = "projection removed" })
                if cancel_err then return nil, cancel_err end
                for _, execution in ipairs(executions or {}) do revoked[#revoked + 1] = execution end
            end
        end
        local _, cursor_delete_err = tx:execute("DELETE FROM kickside_projection_cursor WHERE projection_id=$1", { p.id })
        if cursor_delete_err then return nil, (errors.wrap(cursor_delete_err, "projection cursor deletion failed") :: error) end
        local _, delete_err = tx:execute("DELETE FROM kickside_projection WHERE id=$1", { p.id })
        if delete_err then return nil, (errors.wrap(delete_err, "projection deletion failed") :: error) end
        return { projection_id = p.id, kind = p.kind, projection_key = p.projection_key,
            removed_cursors = #(cursors or {}), revoked = revoked, cursor_ids = cursor_ids }, nil
    end)
    if remove_err or not result then return result, remove_err end
    local raw_type, type_err = sql_boundary.database_type(db, "projection dialect unavailable after removal", "database.type", transaction_response)
    if type_err then return nil, committed_error.new(type_err) end
    local revocation = M._modules.job_reclaim or job_reclaim
    local cursor_notify_err: error? = nil
    for _, cursor_id in ipairs(result.cursor_ids or {}) do
        cursor_notify_err = error_envelope.cleanup(function(): (any, error?)
            return cursor_waiters.notify_cursor(tostring(cursor_id), nil, "removed")
        end, cursor_notify_err, "projection cursor notification failed")
    end
    local notify_err = error_envelope.cleanup(function(): (any, error?)
        return true, revocation.notify_cancellations(db, raw_type :: string, result.revoked or {})
    end, cursor_notify_err, "projection cancellation notification failed")
    if notify_err then return nil, committed_error.new(notify_err) end
    local _, retention_notify_err = retention_notifier.notify({ kind = "projection_eligibility_changed",
        thread_id = thread_id })
    if retention_notify_err then return nil, committed_error.new(retention_notify_err) end
    result.revoked = nil
    result.cursor_ids = nil
    return result, nil
end

return M
