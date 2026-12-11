-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local consts = require("user_consts")
local admin_repo = require("admin_repo")
local support = require("user_groups_support")

local M = {}
local READ = "SELECT state, owner_id FROM app_bootstrap WHERE id = 1"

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

-- status returns the bootstrap state, the recorded owner and the owner's
-- current security groups; owner_groups is empty when no owner is recorded.
function M.status()
    local db, db_err = open()
    if db_err then return nil, db_err end
    local row, err = read(db)
    local groups = {}
    if row and row.owner_id then
        local rows, groups_err = support.read_complete_membership(db, row.owner_id)
        if groups_err then
            err = errors.new({kind = errors.INTERNAL, message = tostring(groups_err)})
        else
            for _, membership in ipairs(rows) do groups[#groups + 1] = membership.group_id end
        end
    end
    db:release()
    if err then return nil, err end
    return {state = row.state, owner_id = row.owner_id, owner_groups = groups}
end

local function admissible(row, admit)
    if row.state == "sealed" then return consts.new_error(consts.ERROR_CODE.ALREADY_SET_UP) end
    return admit()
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
    local result, seal_err = tx:execute("UPDATE app_bootstrap SET state = 'sealed', owner_id = $1 WHERE id = 1",
        {user.user_id})
    if seal_err then return nil, seal_err end
    if result.rows_affected ~= 1 then
        return nil, errors.new({kind = errors.INTERNAL, message = "Seal update failed"})
    end
    return user.user_id
end

-- create_owner creates the account as the only member of group_id and seals
-- bootstrap with it as the owner in one transaction. admit returns the refusal
-- for a pending bootstrap the caller may not complete, or nil.
function M.create_owner(account, group_id, admit)
    local db, db_err = open()
    if db_err then return nil, db_err end

    -- Check before taking a write lock, then check the current row under the lock.
    local row, err = read(db)
    err = err or admissible(row, admit)
    if err then db:release(); return nil, err end

    local tx, tx_err = db:begin()
    if tx_err then db:release(); return nil, tx_err end
    row, err = lock(db, tx)
    err = err or admissible(row, admit)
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
