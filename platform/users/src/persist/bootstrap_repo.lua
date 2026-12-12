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

-- status returns the bootstrap state and, once this instance set up its own
-- administrator, how: 'local' or 'provisioned'.
function M.status()
    local db, db_err = open()
    if db_err then return nil, db_err end
    local row, err = read(db)
    db:release()
    if err then return nil, err end
    return {state = row.state, claim = row.claim}
end

local function admissible(row)
    if row.state == "sealed" then return consts.new_error(consts.ERROR_CODE.ALREADY_SET_UP) end
end

local function without_members(tx, group_id)
    local admins, err = tx:query("SELECT 1 FROM app_user_groups WHERE group_id = $1 LIMIT 1", {group_id})
    if err then return err end
    if #admins > 0 then return consts.new_error(consts.ERROR_CODE.ADMIN_EXISTS) end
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

local function create_and_seal(tx, account, group_id)
    local err = without_members(tx, group_id)
    if err then return nil, err end
    local user, user_err = admin_repo.create_in(tx, account, {group_id})
    if user_err then return nil, user_err end
    local result, seal_err = tx:execute("UPDATE app_bootstrap SET state = 'sealed', claim = 'local' WHERE id = 1")
    if seal_err then
        logger:error("first administrator seal update failed", {error = tostring(seal_err)})
        return nil, consts.new_error(consts.ERROR_CODE.SEAL_FAILED)
    end
    if result.rows_affected ~= 1 then
        logger:error("first administrator seal update affected an unexpected number of rows", {
            rows_affected = result.rows_affected,
        })
        return nil, consts.new_error(consts.ERROR_CODE.SEAL_FAILED)
    end
    return user.user_id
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

    local tx, tx_err = db:begin()
    if tx_err then db:release(); return nil, tx_err end
    row, err = lock(db, tx)
    err = err or admissible(row)
    local user_id
    if not err then user_id, err = create_and_seal(tx, account, group_id) end
    if err then
        tx:rollback()
    else
        local _, commit_err = tx:commit()
        err = commit_err
        if err then tx:rollback() end
    end
    db:release()
    if err then return nil, err end
    return user_id
end

return M
