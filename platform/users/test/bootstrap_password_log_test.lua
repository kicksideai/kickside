-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local env = require("env")
local funcs = require("funcs")
local migration_registry = require("migration_registry")
local bootstrap_repo = require("bootstrap_repo")

local DB = "app:grant_migration_db"
local SCHEMA = "kickside.users.migrations:01_create_app_user_tables"
local ADMIN = "kickside.users.migrations:02_init_admin_user"
local UPGRADE = "kickside.users.migrations:19_app_bootstrap"
local CLEAR = "kickside.users.migrations:20_clear_legacy_bootstrap_claim"
local CLEAR_PROVISIONED = "kickside.users.migrations:21_clear_provisioned_bootstrap_claim"
local EMAIL = "kickside.users.env:default_admin_email"
local PASSWORD = "kickside.users.env:default_admin_password"
local ENABLED = "kickside.users.env:admin_init_enabled"

local function migrate(id, direction)
    local result = assert(funcs.call(id, {database_id = DB, id = id, direction = direction}))
    test.eq(result.failed, 0, tostring(result.error))
end

local function check_bootstrap(expect_admin, claim)
    local db = assert(sql.get(DB))
    local state = assert(db:query("SELECT * FROM app_bootstrap"))
    local admins = assert(db:query([[
        SELECT u.email, u.password_hash FROM app_users u
        JOIN app_user_groups g ON g.user_id = u.user_id WHERE g.group_id = 'app.security:admin'
    ]]))
    local users = assert(db:query("SELECT user_id FROM app_users"))
    db:release()
    test.eq(#state, 1)
    test.eq(state[1].state, "sealed")
    test.eq(state[1].claim, claim)
    test.eq(#users, expect_admin and 1 or 0)
    test.eq(#admins, #users)
    if expect_admin then
        test.eq(admins[1].email, "explicit-admin@example.test")
        test.is_true(admins[1].password_hash:match("^pbk2%$210000%$%x+%$%x+$") ~= nil)
    end
end

local function define_tests()
    test.describe("bootstrap migrations", function()
        local previous = {}

        test.before_each(function()
            for _, key in ipairs({EMAIL, PASSWORD, ENABLED}) do previous[key] = env.get(key) or "" end
            assert(env.set(EMAIL, "explicit-admin@example.test"))
            assert(env.set(PASSWORD, "explicit-admin-password"))
            migrate(SCHEMA, "up")
        end)

        test.after_each(function()
            for key, value in pairs(previous) do assert(env.set(key, value)) end
            migrate(CLEAR_PROVISIONED, "down")
            migrate(CLEAR, "down")
            migrate(UPGRADE, "down")
            migrate(ADMIN, "down")
            migrate(SCHEMA, "down")
        end)

        test.it("seeds and seals a fresh database with an explicit pair", function()
            assert(env.set(ENABLED, "true"))
            -- Use the same timestamp ordering as the boot runner.
            local cleared = false
            for _, entry in ipairs(assert(migration_registry.find({target_db = "app:db"}))) do
                if entry.id == UPGRADE or entry.id == CLEAR or entry.id == ADMIN then
                    migrate(entry.id, "up")
                    if entry.id == CLEAR then
                        cleared = true
                        local db = assert(sql.get(DB))
                        local state = assert(db:query("SELECT state, claim FROM app_bootstrap"))[1]
                        local users = assert(db:query("SELECT user_id FROM app_users"))
                        db:release()
                        test.eq(state.state, "pending")
                        test.is_nil(state.claim)
                        test.eq(#users, 0)
                    end
                end
            end
            test.is_true(cleared)
            check_bootstrap(true)
        end)

        test.it("clears a provisioned claim written after migration 20 and keeps its administrator", function()
            assert(env.set(ENABLED, "true"))
            migrate(UPGRADE, "up")
            migrate(CLEAR, "up")
            migrate(ADMIN, "up")
            local db = assert(sql.get(DB))
            assert(db:execute("UPDATE app_bootstrap SET claim = 'provisioned' WHERE id = 1"))
            db:release()
            check_bootstrap(true, "provisioned")
            migrate(CLEAR_PROVISIONED, "up")
            check_bootstrap(true)
        end)

        test.it("commits the closed row and refuses any write that reopens it", function()
            assert(env.set(ENABLED, "true"))
            migrate(ADMIN, "up")
            check_bootstrap(true)

            assert(bootstrap_repo.write_in, "Users bootstrap write path is missing")
            local db = assert(sql.get(DB))
            local tx = assert(db:begin())
            local closed, close_err = bootstrap_repo.write_in(tx, "sealed")
            if close_err then tx:rollback(); db:release(); error(tostring(close_err)) end
            test.is_true(closed)
            assert(tx:commit())
            db:release()
            check_bootstrap(true)

            for _, target in ipairs({{"pending"}, {"sealed", "local"}, {"sealed", "provisioned"}}) do
                db = assert(sql.get(DB))
                tx = assert(db:begin())
                local changed, err = bootstrap_repo.write_in(tx, target[1], target[2])
                assert(tx:commit())
                db:release()
                test.is_nil(changed)
                test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
                test.eq(err:details().code, "setup_closed")
                check_bootstrap(true)
            end
        end)

        test.it("keeps a local claim on an established database", function()
            local db = assert(sql.get(DB))
            assert(db:execute("UPDATE app_bootstrap SET state = 'sealed', claim = 'local' WHERE id = 1"))
            db:release()
            migrate(CLEAR, "up")
            migrate(CLEAR_PROVISIONED, "up")
            check_bootstrap(false, "local")
        end)

        test.it("seals without creating a user when initialization is disabled", function()
            assert(env.set(ENABLED, "false"))
            migrate(ADMIN, "up")
            migrate(UPGRADE, "up")
            check_bootstrap(false)
        end)

        test.it("leaves a fresh database pending with a partial pair", function()
            assert(env.set(ENABLED, "true"))
            assert(env.set(PASSWORD, ""))
            migrate(ADMIN, "up")
            migrate(UPGRADE, "up")
            local db = assert(sql.get(DB))
            local state = assert(db:query("SELECT * FROM app_bootstrap"))[1]
            local users = assert(db:query("SELECT user_id FROM app_users"))
            db:release()
            test.eq(state.state, "pending")
            test.eq(#users, 0)
        end)

        for _, case in ipairs({
            {name = "email", key = EMAIL, value = "not-an-address"},
            {name = "password", key = PASSWORD, value = "short7!"},
        }) do
            test.it("refuses an invalid explicit " .. case.name .. " without revealing the credentials", function()
                assert(env.set(ENABLED, "true"))
                assert(env.set(case.key, case.value))
                local result = assert(funcs.call(ADMIN, {database_id = DB, id = ADMIN, direction = "up"}))
                test.eq(result.failed, 1)
                local message = tostring(result.error)
                test.is_true(message:find("Invalid explicit administrator " .. case.name, 1, true) ~= nil, message)
                for _, secret in ipairs({case.value, "explicit-admin@example.test", "explicit-admin-password"}) do
                    test.is_nil(message:find(secret, 1, true), message)
                end
                local db = assert(sql.get(DB))
                local state = assert(db:query("SELECT * FROM app_bootstrap"))[1]
                local users = assert(db:query("SELECT user_id FROM app_users"))
                db:release()
                test.eq(state.state, "pending")
                test.eq(#users, 0)
            end)
        end

        test.it("seals an established database even if it has no administrator", function()
            local db = assert(sql.get(DB))
            assert(db:execute("DROP TABLE app_bootstrap"))
            db:release()
            migrate(UPGRADE, "up")
            migrate(ADMIN, "up")
            check_bootstrap(false)
        end)

        test.it("seals when the initial schema predates the singleton and admin migration has not run", function()
            local db = assert(sql.get(DB))
            assert(db:execute("DROP TABLE app_bootstrap"))
            db:release()
            migrate(ADMIN, "up")
            migrate(UPGRADE, "up")
            check_bootstrap(false)
        end)
    end)
end

return {run = test.run_cases(define_tests)}
