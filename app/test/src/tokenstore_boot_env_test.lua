-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local security = require("security")
local sql = require("sql")
local registry = require("registry")
local env = require("env")

local STORE_ID = "app:tokenstore_boot_env_auth"
local SIGNING_ID = "app:tokenstore_boot_env_signing"
local TABLE_NAME = "tokenstore_boot_env_tokens"

return {run = test.run_cases(function()
    test.describe("environment signing across token store boot and update", function()
        test.it("signs at boot and preserves saved signed tokens across a registry update", function()
            test.not_nil((registry.get(SIGNING_ID)))
            test.is_true(type(env.get("ENCRYPTION_KEY")) == "string", "ENCRYPTION_KEY is registered")

            local db, db_err = sql.get("app:db")
            test.is_nil(db_err, tostring(db_err))
            if not db then error("test database unavailable") end
            local _, drop_err = db:execute("DROP TABLE IF EXISTS " .. TABLE_NAME)
            test.is_nil(drop_err, tostring(drop_err))
            local _, create_err = db:execute([[CREATE TABLE tokenstore_boot_env_tokens (
                token_key TEXT PRIMARY KEY, token_value BYTEA NOT NULL, expires_at TIMESTAMP
            )]])
            test.is_nil(create_err, tostring(create_err))

            local actor, actor_err = security.new_actor("member", {})
            test.is_nil(actor_err, tostring(actor_err))
            local scope, scope_err = security.new_scope({})
            test.is_nil(scope_err, tostring(scope_err))
            local store, open_err = security.token_store(STORE_ID)
            test.is_nil(open_err, tostring(open_err))
            local saved, mint_err = store:create(actor, scope, {})
            store:close()
            test.is_nil(mint_err, tostring(mint_err))
            test.is_true(type(saved) == "string" and saved:find(".", 1, true) ~= nil,
                "boot bearer carries a signature")

            local before, before_err = db:query("SELECT token_value FROM " .. TABLE_NAME)
            test.is_nil(before_err, tostring(before_err))
            test.eq(#before, 1)

            local entry = registry.get(STORE_ID)
            test.not_nil(entry)
            local original_length = entry.data.token_length
            entry.data.token_length = 48
            local changes = (registry.snapshot() :: any):changes()
            changes:update(entry)
            local _, update_err = changes:apply()
            test.is_nil(update_err, tostring(update_err))

            store, open_err = security.token_store(STORE_ID)
            test.is_nil(open_err, tostring(open_err))
            local restored, _, validate_err = store:validate(saved)
            test.is_nil(validate_err, tostring(validate_err))
            test.not_nil(restored)

            local after, after_err = db:query("SELECT token_value FROM " .. TABLE_NAME)
            test.is_nil(after_err, tostring(after_err))
            test.eq(#after, 1)
            test.eq(after[1].token_value, before[1].token_value)

            local base = saved:match("^([^.]+)")
            local unsigned, _, unsigned_err = store:validate(assert(base))
            test.is_nil(unsigned)
            test.not_nil(unsigned_err)

            local fresh, fresh_err = store:create(actor, scope, {})
            test.is_nil(fresh_err, tostring(fresh_err))
            test.is_true(type(fresh) == "string" and fresh:find(".", 1, true) ~= nil,
                "updated bearer carries a signature")
            test.not_nil((store:validate(fresh)))
            test.is_true((store:revoke(saved)))
            test.is_true((store:revoke(fresh)))
            store:close()

            entry.data.token_length = original_length
            changes = (registry.snapshot() :: any):changes()
            changes:update(entry)
            test.is_nil(select(2, changes:apply()))
            db:release()
        end)
    end)
end)}
