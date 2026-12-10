-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local registry = require("registry")
local security = require("security")
local sql = require("sql")

local admin_repo = require("admin_repo")
local consts = require("consts")
local user_groups_repo = require("user_groups_repo")

local M = {}
local READ = "SELECT * FROM app_bootstrap WHERE id = 1"
local LOOPBACK = {["127.0.0.1"] = true, ["::1"] = true, ["localhost"] = true}

local function denied(message)
    return errors.new({kind = errors.PERMISSION_DENIED, message = message})
end

local function internal(message)
    return errors.new({kind = errors.INTERNAL, message = message})
end

local function authorize()
    local actor = security.actor()
    if not actor or actor:id() ~= "kickside.first-run:setup" then
        return denied("First-admin service access required")
    end
end

local function loopback_setup()
    local config = registry.get("kickside.users:first_admin_config")
    local id = config and config.meta and config.meta.server
    local server = id and registry.get(id)
    local addr = server and server.kind == "http.service" and server.data.addr
    if type(addr) ~= "string" then
        return nil, internal("Setup server configuration is unavailable")
    end

    local host = addr:match("^%[([^%]]+)%]:%d+$") or addr:match("^([^:]+):%d+$") or addr
    return LOOPBACK[host:lower()] == true
end

local function read(db, statement)
    local rows, err = db:query(statement or READ)
    if err then return nil, err end
    if not rows[1] then return nil, internal("Bootstrap row is missing") end
    return rows[1]
end

local function writable(row, loopback)
    if row.state == "sealed" then return denied("already_set_up") end
    if not loopback then return denied("invalid_proof") end
end

local function transact(loopback, apply)
    local db, db_err = sql.get(consts.get_db_resource())
    if db_err then return nil, db_err end

    -- Check before taking a write lock, then check the current row under the lock.
    local row, err = read(db)
    err = err or writable(row, loopback)
    if err then db:release(); return nil, err end

    local tx, tx_err = db:begin()
    if tx_err then db:release(); return nil, tx_err end
    if db:type() == sql.type.POSTGRES then
        row, err = read(tx, READ .. " FOR UPDATE")
    else
        -- SQLite takes the writer lock before evaluating the UPDATE predicate.
        -- This reserves the write transaction without updating any row.
        local _, lock_err = tx:execute("UPDATE app_bootstrap SET state = state WHERE 1 = 0")
        if lock_err then
            err = lock_err
        else
            row, err = read(tx)
        end
    end

    err = err or writable(row, loopback)
    local result
    if not err then result, err = apply(tx) end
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

local function admin_group_without_members(tx)
    local group_id, err = env.get(consts.ENV_IDS.ADMIN_GROUP_ID)
    if err then return nil, err end
    if type(group_id) ~= "string" or group_id == "" then
        return nil, internal("Admin group is unavailable")
    end
    local admins, lookup_err = tx:query("SELECT 1 FROM app_user_groups WHERE group_id = $1 LIMIT 1", {group_id})
    if lookup_err then return nil, lookup_err end
    if #admins > 0 then return nil, denied("admin_exists") end
    return group_id
end

function M.state()
    local err = authorize()
    if err then return nil, err end
    local loopback, config_err = loopback_setup()
    if config_err then return nil, config_err end
    local db, db_err = sql.get(consts.get_db_resource())
    if db_err then return nil, db_err end
    local row, read_err = read(db)
    db:release()
    if read_err then return nil, read_err end
    return {state = row.state, loopback_setup = loopback}
end

local function valid_details(request)
    return type(request) == "table"
        and consts.validate_email(request.email)
        and consts.validate_password(request.password)
        and type(request.full_name) == "string"
        and consts.validate_full_name(request.full_name)
        and request.full_name:find("%S") ~= nil
end

-- create accepts only the local proof: the caller has verified that the request
-- came straight from this machine, and the setup server must bind to loopback.
function M.create(request)
    local err = authorize()
    if err then return nil, err end
    if not valid_details(request) then
        return nil, errors.new({kind = errors.INVALID, message = "Invalid administrator account details"})
    end
    local proof = request.proof
    local loopback = false
    if type(proof) == "table" and proof.kind == "local" then
        local config_err
        loopback, config_err = loopback_setup()
        if config_err then return nil, config_err end
    end
    local user_id, create_err = transact(loopback, function(tx)
        local group_id, admin_err = admin_group_without_members(tx)
        if admin_err then return nil, admin_err end
        local user, user_err = admin_repo.create_in(tx, {
            email = request.email,
            full_name = request.full_name,
            password = request.password,
            status = consts.USER_STATUS.ACTIVE,
        }, {group_id})
        if user_err then return nil, user_err end

        local result, seal_err = tx:execute("UPDATE app_bootstrap SET state = 'sealed' WHERE id = 1")
        if seal_err then return nil, seal_err end
        if result.rows_affected ~= 1 then return nil, internal("Seal update failed") end
        return user.user_id
    end)
    if create_err then return nil, create_err end
    return user_groups_repo.get_user_with_groups(user_id)
end

return M
