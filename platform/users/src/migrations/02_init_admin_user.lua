-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local consts = require("consts")
local support = require("user_repo_support")
local bootstrap_schema = require("bootstrap_schema")

-- seal closes the first-administrator bootstrap; claim records 'provisioned'
-- when this migration created the administrator.
local function seal(db, claim)
    local result, err
    if claim then
        result, err = db:execute("UPDATE app_bootstrap SET state = 'sealed', claim = $1 WHERE id = 1 AND state = 'pending'", {claim})
    else
        result, err = db:execute("UPDATE app_bootstrap SET state = 'sealed' WHERE id = 1 AND state = 'pending'")
    end
    if err then error(tostring(err)) end
    if result.rows_affected ~= 1 then error(tostring(consts.new_error(consts.ERROR_CODE.SETUP_CLOSED))) end
end

local function create_admin_user(db)
    -- Migration 01 may already be recorded by a runtime that predates this table.
    bootstrap_schema.ensure(db, "sealed")
    local state, state_err = db:query("SELECT state FROM app_bootstrap WHERE id = 1")
    if state_err then error(tostring(state_err)) end
    if state[1].state ~= "pending" then return end

    if env.get(consts.ENV_IDS.ADMIN_INIT_ENABLED) == "false" then return seal(db) end
    local email = env.get(consts.ENV_IDS.DEFAULT_ADMIN_EMAIL)
    local password = env.get(consts.ENV_IDS.DEFAULT_ADMIN_PASSWORD)
    if not email or email == "" or not password or password == "" then return end
    -- Refusals name the failed rule only; the credentials stay out of errors and logs.
    local email_ok, email_reason = consts.validate_email(email)
    if not email_ok then error("Invalid explicit administrator email: " .. email_reason) end
    local password_ok, password_reason = consts.validate_password(password)
    if not password_ok then error("Invalid explicit administrator password: " .. password_reason) end

    local group_id = env.get(consts.ENV_IDS.ADMIN_GROUP_ID)
    local admins, lookup_err = db:query("SELECT 1 FROM app_user_groups WHERE group_id = $1 LIMIT 1", {group_id})
    if lookup_err then error(tostring(lookup_err)) end

    if #admins > 0 then return seal(db) end

    local password_hash, hash_err = support.hash_password(password)
    if hash_err then error(tostring(hash_err)) end
    local _, create_err = db:execute([[
        INSERT INTO app_users (user_id, email, full_name, password_hash)
        VALUES ($1, $1, 'Default Administrator', $2)
    ]], {email, password_hash})
    if create_err then error(tostring(create_err)) end
    local _, group_err = db:execute("INSERT INTO app_user_groups (user_id, group_id) VALUES ($1, $2)",
        {email, group_id})
    if group_err then error(tostring(group_err)) end

    seal(db, "provisioned")
end

return require("migration").define(function()
    migration("Initialize admin user from explicit credentials on first boot", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(create_admin_user)
                down(function()
                    -- Accounts and the sealed bootstrap state survive migration rollback.
                end)
            end)
        end
    end)
end)
