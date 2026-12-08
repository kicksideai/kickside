-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local user_repo = require("user_repo")
local user_credentials_repo = require("user_credentials_repo")
local user_lifecycle_repo = require("user_lifecycle_repo")
local migration = require("generated_password_migration")

local GENERATED = "generated-password-fixture-0001"
local HANDOFF = "handoff-secret-fixture"

local function with_db(fn)
    local db, err = sql.get("app:db")
    if err or not db then error("users test database unavailable: " .. tostring(err)) end
    local ok, result = pcall(fn, db)
    db:release()
    if not ok then error(result) end
    return result
end

local function create(uid: string, password: string)
    user_lifecycle_repo.delete_if_exists(uid)
    local created, err = user_repo.create({
        user_id = uid,
        email = uid,
        full_name = "Generated Password",
        password = password,
        status = "active",
    })
    test.is_nil(err)
    test.not_nil(created)
end

local function mark(uid: string, password: string): boolean
    return with_db(function(db) return migration.mark_generated_admin(db, HANDOFF, uid, password) end)
end

local function flag(uid: string): number
    return with_db(function(db)
        local rows = sql.builder.select("password_generated"):from("app_users")
            :where("user_id = ?", uid):run_with(db):query()
        return tonumber(rows[1].password_generated) or -1
    end)
end

local function add_session(uid: string, key: string)
    local user: any = user_repo.get(uid) or {}
    with_db(function(db)
        test.is_nil(select(2, sql.builder.insert("kickside_user_auth_tokens")
            :set_map({ token_key = key, token_value = "seed" }):run_with(db):exec()))
        test.is_nil(select(2, sql.builder.insert("kickside_user_sessions")
            :set_map({ token_key = key, user_id = uid, auth_generation = user.auth_generation })
            :run_with(db):exec()))
    end)
end

local function define_tests()
    test.describe("generated default admin password", function()
        test.it("marks only an account that still has the generated password and a handoff", function()
            local uid = "generated-mark@test.local"
            create(uid, GENERATED)
            test.is_false(with_db(function(db) return migration.mark_generated_admin(db, "", uid, GENERATED) end))
            test.is_false(mark(uid, "another-password-fixture"))
            test.is_false(mark("missing-user@test.local", GENERATED))
            test.eq(flag(uid), 0)
            test.is_true(mark(uid, GENERATED))
            test.eq(flag(uid), 1)
            user_lifecycle_repo.delete(uid)
        end)

        test.it("allows the first change without the current password and then requires it", function()
            local uid = "generated-first@test.local"
            local first = "first-chosen-password-0001"
            local second = "second-chosen-password-0002"
            create(uid, GENERATED)
            test.is_true(mark(uid, GENERATED))
            test.is_false((user_credentials_repo.current_password_required(uid)))
            add_session(uid, "generated-first-session")

            local changed, err = user_credentials_repo.replace_generated_password(uid, { password = first })
            test.is_nil(err)
            test.not_nil(changed)
            test.eq(changed.sessions_revoked, 1)
            test.eq(flag(uid), 0)
            test.is_true((user_credentials_repo.current_password_required(uid)))
            test.is_true((user_credentials_repo.verify_password(uid, first)))
            test.is_false((user_credentials_repo.verify_password(uid, GENERATED)))

            local again, again_err = user_credentials_repo.replace_generated_password(uid, { password = second })
            test.is_nil(again)
            test.eq(again_err, "Invalid password")
            test.is_true((user_credentials_repo.verify_password(uid, first)))

            local wrong, wrong_err = user_credentials_repo.update_self_password(uid, "wrong-password-0000", { password = second })
            test.is_nil(wrong)
            test.eq(wrong_err, "Invalid password")
            test.is_true((user_credentials_repo.verify_password(uid, first)))

            local rotated, rotate_err = user_credentials_repo.update_self_password(uid, first, { password = second })
            test.is_nil(rotate_err)
            test.not_nil(rotated)
            test.is_true((user_credentials_repo.verify_password(uid, second)))
            user_lifecycle_repo.delete(uid)
        end)

        test.it("keeps the current-password check for an unmarked account", function()
            local uid = "generated-existing@test.local"
            local chosen = "existing-user-password-0001"
            create(uid, chosen)
            test.eq(flag(uid), 0)
            test.is_true((user_credentials_repo.current_password_required(uid)))
            local replaced, err = user_credentials_repo.replace_generated_password(uid, { password = "takeover-password-0001" })
            test.is_nil(replaced)
            test.eq(err, "Invalid password")
            test.is_true((user_credentials_repo.verify_password(uid, chosen)))
            user_lifecycle_repo.delete(uid)
        end)

        test.it("clears the mark when the user changes the password with the current one", function()
            local uid = "generated-current@test.local"
            create(uid, GENERATED)
            test.is_true(mark(uid, GENERATED))
            local rotated, err = user_credentials_repo.update_self_password(uid, GENERATED, { password = "chosen-password-0003" })
            test.is_nil(err)
            test.not_nil(rotated)
            test.eq(flag(uid), 0)
            user_lifecycle_repo.delete(uid)
        end)

        test.it("clears the mark when an administrator sets the password", function()
            local uid = "generated-admin-reset@test.local"
            create(uid, GENERATED)
            test.is_true(mark(uid, GENERATED))
            local _, err = user_lifecycle_repo.update(uid, { password = "admin-set-password-0004" })
            test.is_nil(err)
            test.eq(flag(uid), 0)
            test.is_true((user_credentials_repo.current_password_required(uid)))
            user_lifecycle_repo.delete(uid)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
