local sql = require("sql")
local time = require("time")
local consts = require("mcp_consts")

local M = {}
M.MAX_ACTIVE = 100
M.MAX_SERIALIZATION_ATTEMPTS = 8

local RETRY_DELAYS = { "10ms", "20ms", "40ms", "80ms", "160ms", "250ms", "350ms" }

local function failure(message: string, cause: any): error
    return (errors.new({ message = message .. ": " .. tostring(cause),
        kind = errors.INTERNAL, retryable = true }) :: error)
end

local function is_serialization_conflict(cause: any): boolean
    if cause == nil then return false end
    local text = string.lower(tostring(cause))
    return text:find("40001", 1, true) ~= nil
        or text:find("could not serialize access", 1, true) ~= nil
        or text:find("serialization failure", 1, true) ~= nil
        or text:find("database is locked", 1, true) ~= nil
        or text:find("sqlite_busy", 1, true) ~= nil
end

local function refuse(tx: any, cause: error): (boolean?, error?)
    local _, rollback_err = tx:rollback()
    if rollback_err then
        return nil, failure("admission rollback failed", tostring(cause) .. "; " .. tostring(rollback_err))
    end
    return nil, cause
end

local function attempt_insert_limited(db: any, table_name: string, row: any, limits: { any }): (boolean?, error?, boolean)
    local tx, begin_err = db:begin({ isolation = sql.isolation.SERIALIZABLE })
    if begin_err or not tx then
        return nil, failure("admission transaction failed", begin_err), is_serialization_conflict(begin_err)
    end
    for _, limit in ipairs(limits) do
        local rows, count_err = tx:query(limit.query, limit.args)
        if count_err then
            local _, err = refuse(tx, failure("admission quota query failed", count_err))
            return nil, err, is_serialization_conflict(count_err)
        end
        local count = type(rows) == "table" and rows[1] and tonumber(rows[1].n)
        if not count then
            local _, err = refuse(tx, failure("admission quota returned no count", "missing result"))
            return nil, err, false
        end
        if count >= limit.maximum then
            local _, err = refuse(tx, (errors.new({ message = limit.message, kind = limit.kind,
                retryable = limit.retryable }) :: error))
            return nil, err, false
        end
    end
    local _, insert_err = sql.builder.insert(table_name):set_map(row):run_with(tx):exec()
    if insert_err then
        local _, err = refuse(tx, failure("admission insert failed", insert_err))
        return nil, err, is_serialization_conflict(insert_err)
    end
    local _, commit_err = tx:commit()
    if commit_err then
        local _, err = refuse(tx, failure("admission commit failed", commit_err))
        return nil, err, is_serialization_conflict(commit_err)
    end
    return true, nil, false
end

-- Predicates and table names come from trusted owners. Serializable admission
-- composes lifetime and rolling-window bounds in the same insertion transaction
-- and retries transient PostgreSQL 40001 / SQLite busy serialization conflicts.
function M.insert_limited(db: any, table_name: string, row: any, limits: { any }): (boolean?, error?)
    local last_err: error? = nil
    for attempt = 1, M.MAX_SERIALIZATION_ATTEMPTS do
        local ok, err, retry_conflict = attempt_insert_limited(db, table_name, row, limits)
        if ok then return true, nil end
        last_err = err
        if not retry_conflict or attempt >= M.MAX_SERIALIZATION_ATTEMPTS then
            return nil, last_err
        end
        time.sleep(RETRY_DELAYS[attempt] or "250ms")
    end
    return nil, last_err
end

function M.insert(db: any, actor_id: string, now: integer, row: any): (boolean?, error?)
    return M.insert_limited(db, consts.TABLES.CREDENTIALS, row, { {
        query = [[SELECT COUNT(*) AS n FROM kickside_mcp_credentials
            WHERE actor_id=$1 AND status='active'
              AND (expires_at IS NULL OR expires_at <= 0 OR expires_at >= $2)]],
        args = { actor_id, now }, maximum = M.MAX_ACTIVE,
        message = "active credential limit reached (100 per owner)",
        kind = errors.CONFLICT, retryable = false,
    } })
end

return M
