-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local sql = require("sql")
local consts = require("consts")
local support = require("user_repo_support")

local function has_column(db: any, engine: string, name: string): boolean
    local statement = "SELECT name FROM pragma_table_info('app_users')"
    if engine == "postgres" then
        statement = "SELECT attname AS name FROM pg_attribute WHERE attrelid = 'app_users'::regclass"
            .. " AND attnum > 0 AND NOT attisdropped"
    end
    local rows, err = db:query(statement)
    if err then error(tostring(err)) end
    for _, row in ipairs(rows or {}) do
        if row.name == name then return true end
    end
    return false
end

local function env_value(id: string): string
    local value = env.get(id)
    if type(value) ~= "string" then return "" end
    return value
end

-- A platform that signs the owner in with a one-time handoff sets a random
-- default admin password and never shows it. Mark that account while it still
-- has that exact password, so its first change needs no current password.
local function mark_generated_admin(db: any, handoff_secret: string, email: string, password: string): boolean
    if handoff_secret == "" or email == "" or password == "" then return false end

    local rows, err = sql.builder.select("user_id", "password_hash")
        :from("app_users")
        :where("user_id = ?", email)
        :limit(1)
        :run_with(db):query()
    if err then error(tostring(err)) end
    if not rows or #rows == 0 then return false end

    local stored = tostring(rows[1].password_hash)
    local valid = support.check_password(stored, password)
    if not valid then return false end

    local changed, update_err = sql.builder.update("app_users")
        :set("password_generated", 1)
        :where("user_id = ? AND password_hash = ?", email, stored)
        :run_with(db):exec()
    if update_err then error(tostring(update_err)) end
    return changed ~= nil and changed.rows_affected == 1
end

local migrate = require("migration").define(function()
    migration("17 generated password flag", function()
        for _, engine in ipairs({ "postgres", "sqlite" }) do
            database(engine, function()
                up(function(db)
                    if not has_column(db, engine, "password_generated") then
                        local _, err = db:execute(
                            "ALTER TABLE app_users ADD COLUMN password_generated INTEGER NOT NULL DEFAULT 0")
                        if err then error(tostring(err)) end
                    end
                    mark_generated_admin(db, env_value(consts.ENV_IDS.HANDOFF_SECRET),
                        env_value(consts.ENV_IDS.DEFAULT_ADMIN_EMAIL), env_value(consts.ENV_IDS.DEFAULT_ADMIN_PASSWORD))
                end)
                down(function(db)
                    local _, err = db:execute("ALTER TABLE app_users DROP COLUMN password_generated")
                    if err then error(tostring(err)) end
                end)
            end)
        end
    end)
end)

return { migrate = migrate, mark_generated_admin = mark_generated_admin }
