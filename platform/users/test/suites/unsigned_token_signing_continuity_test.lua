-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local security = require("security")
local sql = require("sql")
local registry = require("registry")

local STORE_ID = "kickside.users:unsigned_token_continuity_store"
local TABLE_NAME = "unsigned_token_continuity_tokens"

return {run = test.run_cases(function()
    test.describe("saved unsigned credentials when signing activates", function()
        test.it("rejects an unsigned credential and preserves its stored payload", function()
            local db, db_err = sql.get("app:db")
            test.is_nil(db_err, tostring(db_err))
            if not db then error("test database unavailable") end
            local _, drop_err = db:execute("DROP TABLE IF EXISTS " .. TABLE_NAME)
            test.is_nil(drop_err, tostring(drop_err))
            local _, create_err = db:execute([[CREATE TABLE unsigned_token_continuity_tokens (
                token_key TEXT PRIMARY KEY, token_value BYTEA NOT NULL, expires_at TIMESTAMP
            )]])
            test.is_nil(create_err, tostring(create_err))

            local original = registry.get(STORE_ID)
            test.not_nil(original)
            local actor, actor_err = security.new_actor("member", {})
            test.is_nil(actor_err, tostring(actor_err))
            local scope, scope_err = security.new_scope({})
            test.is_nil(scope_err, tostring(scope_err))

            local store, open_err = security.token_store(STORE_ID)
            test.is_nil(open_err, tostring(open_err))
            local saved, mint_err = store:create(actor, scope, {})
            test.is_nil(mint_err, tostring(mint_err))
            test.is_true(type(saved) == "string" and saved:find(".", 1, true) == nil,
                "initial store issues an unsigned token")
            test.not_nil((store:validate(saved)))
            store:close()

            local before, before_err = db:query("SELECT token_value FROM " .. TABLE_NAME)
            test.is_nil(before_err, tostring(before_err))
            test.eq(#before, 1)

            local signed_entry = registry.get(STORE_ID)
            test.not_nil(signed_entry)
            signed_entry.data.token_key = ""
            signed_entry.data.token_key_env = "ENCRYPTION_KEY"
            local changes = (registry.snapshot() :: any):changes()
            changes:update(signed_entry)
            local _, signing_err = changes:apply()
            test.is_nil(signing_err, tostring(signing_err))

            store, open_err = security.token_store(STORE_ID)
            test.is_nil(open_err, tostring(open_err))
            local after, after_err = db:query("SELECT token_value FROM " .. TABLE_NAME)
            test.is_nil(after_err, tostring(after_err))
            test.eq(#after, 1)
            test.eq(after[1].token_value, before[1].token_value)

            local restored, _, validate_err = store:validate(saved)
            test.is_nil(restored, "signing rejects a previously unsigned token")
            test.not_nil(validate_err, "unsigned rejection returns an error")

            local signed, signed_err = store:create(actor, scope, {})
            test.is_nil(signed_err, tostring(signed_err))
            test.is_true(type(signed) == "string" and signed:find(".", 1, true) ~= nil,
                "signed store issues a signed token")
            test.not_nil((store:validate(signed)))
            store:close()

            signed_entry.data.token_length = 40
            changes = (registry.snapshot() :: any):changes()
            changes:update(signed_entry)
            test.is_nil(select(2, changes:apply()))

            store, open_err = security.token_store(STORE_ID)
            test.is_nil(open_err, tostring(open_err))
            test.not_nil((store:validate(signed)))
            local retained, retained_err = db:query("SELECT token_value FROM " .. TABLE_NAME)
            test.is_nil(retained_err, tostring(retained_err))
            test.eq(#retained, 2)
            local old_payload = false
            for _, row in ipairs(retained) do
                old_payload = old_payload or row.token_value == before[1].token_value
            end
            test.is_true(old_payload, "original unsigned row payload stays intact")
            store:close()

            changes = (registry.snapshot() :: any):changes()
            changes:update(original)
            test.is_nil(select(2, changes:apply()))
            db:release()
        end)
    end)
end)}
