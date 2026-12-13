-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local logger = require("logger")
local consts = require("user_consts")
local admin_repo = require("admin_repo")

local M = {}
local READ = "SELECT state, claim FROM app_bootstrap WHERE id = 1"

local function read(executor, statement)
    local rows, err = executor:query(statement or READ)
    if err then return nil, err end
    if not rows[1] then
        return nil, errors.new({kind = errors.INTERNAL, message = "Bootstrap row is missing"})
    end
    return rows[1]
end

local function open()
    local db, err = sql.get(consts.get_db_resource())
    if err then return nil, consts.propagate_error(err, consts.ERROR_CODE.DB_CONNECTION_FAILED, consts.ERROR.DB_CONNECTION_FAILED) end
    return db
end

local function has_administrator(executor, group_id)
    local admins, err = executor:query("SELECT 1 FROM app_user_groups WHERE group_id = $1 LIMIT 1", {group_id})
    if err then return nil, err end
    return #admins > 0
end

-- A pending row can coexist with an administrator created outside bootstrap.
-- Treat that instance as sealed for every setup reader.
function M.status(group_id)
    local db, db_err = open()
    if db_err then return nil, db_err end
    local row, err = read(db)
    local administrator_exists
    if not err and row.state == "pending" then
        administrator_exists, err = has_administrator(db, group_id)
    end
    db:release()
    if err then return nil, err end
    if administrator_exists then return {state = "sealed"} end
    return {state = row.state, claim = row.claim}
end

local function admissible(row)
    if row.state == "sealed" then return consts.new_error(consts.ERROR_CODE.SETUP_CLOSED) end
end

local function lock(db, tx)
    if db:type() == sql.type.POSTGRES then
        return read(tx, READ .. " FOR UPDATE")
    end
    -- SQLite takes the writer lock before evaluating the UPDATE predicate.
    -- This reserves the write transaction without updating any row.
    local _, lock_err = tx:execute("UPDATE app_bootstrap SET state = state WHERE 1 = 0")
    if lock_err then return nil, lock_err end
    return read(tx)
end

-- Every runtime write advances bootstrap to a seal or clears its claim.
-- The predicate is part of the write so a stale caller cannot re-claim a seal.
function M.write_in(tx, state: string, claim: string?): (boolean?, error?)
    local result, err = tx:execute([[
        UPDATE app_bootstrap SET state = $1, claim = $2
        WHERE id = 1 AND $1 = 'sealed'
          AND (CAST($2 AS TEXT) IS NULL OR (state = 'pending' AND $2 = 'local'))
    ]], {state, claim or sql.NULL})
    if err then return nil, err end
    if result.rows_affected == 1 then return true end

    local _, read_err = read(tx)
    return nil, read_err or consts.new_error(consts.ERROR_CODE.SETUP_CLOSED)
end

local function create_and_seal(tx, account, group_id)
    local administrator_exists, err = has_administrator(tx, group_id)
    if err then return nil, err end
    if administrator_exists then return nil, consts.new_error(consts.ERROR_CODE.SETUP_CLOSED) end
    local user, user_err = admin_repo.create_in(tx, account, {group_id})
    if user_err then return nil, user_err end
    local _, seal_err = M.write_in(tx, "sealed", "local")
    if seal_err then
        if consts.has_error_code(seal_err, consts.ERROR_CODE.SETUP_CLOSED) then return nil, seal_err end
        logger:error("first administrator seal update failed", {error = tostring(seal_err)})
        return nil, consts.new_error(consts.ERROR_CODE.SEAL_FAILED)
    end
    return user.user_id
end

local function with_locked_row(db, perform)
    local tx, err = db:begin()
    if err then db:release(); return nil, err end
    local row, result
    row, err = lock(db, tx)
    if not err then result, err = perform(tx, row) end
    if err then
        tx:rollback()
    else
        local _, commit_err = tx:commit()
        err = commit_err
        if err then tx:rollback() end
    end
    db:release()
    if err then return nil, err end
    return result
end

-- create_administrator creates the account as the only member of group_id and
-- seals bootstrap in one transaction.
function M.create_administrator(account, group_id)
    local db, db_err = open()
    if db_err then return nil, db_err end

    -- Check before taking a write lock, then check the current row under the lock.
    local row, err = read(db)
    err = err or admissible(row)
    if err then db:release(); return nil, err end

    return with_locked_row(db, function(tx, current)
        local state_err = admissible(current)
        if state_err then return nil, state_err end
        return create_and_seal(tx, account, group_id)
    end)
end

function M.complete_setup(): (boolean?, error?)
    local db, db_err = open()
    if db_err then return nil, db_err end
    return with_locked_row(db, function(tx, row)
        if row.state ~= "sealed" then return nil, consts.new_error(consts.ERROR_CODE.SETUP_PENDING) end
        if row.claim ~= "local" then return nil, consts.new_error(consts.ERROR_CODE.SETUP_CLOSED) end
        return M.write_in(tx, "sealed")
    end)
end

return M
