-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local base64 = require("base64")
local funcs = require("funcs")
local sql = require("sql")
local uuid = require("uuid")
local test = require("test")
local scratch = require("migration_scratch")
local token = require("freshness_token")

local DATABASE = "app:migration_db"
local MIGRATION = "kickside.core.migrations:25_encrypt_thread_freshness_key"
local SELECT_KEY = "SELECT key_id, key_material FROM kickside_thread_freshness_key WHERE singleton=1"

local function claim(): table
    return {thread_id = "thread", thread_incarnation = "thread-life", component_id = "component",
        component_incarnation = "component-life", seq = 17}
end

return {run = test.run_cases(function()
    test.describe("Core freshness key storage", function()
        test.before_each(function()
            scratch.reset()
            scratch.migrate("kickside.core.migrations:23_thread_freshness_key")
        end)
        test.after_each(function() scratch.drop() end)

        test.it("stores a newly initialized key as ciphertext and opens new tokens", function()
            local db = assert(sql.get(DATABASE))
            local key = assert(token.prepare(db))
            local new_token = assert(token.seal(claim(), key))
            local stored = assert(db:query(SELECT_KEY))[1]
            local opened = assert(token.open(db, new_token))
            assert(db:release())
            test.eq(stored.key_id, key.id)
            test.is_true(stored.key_material ~= assert(base64.encode(key.key)))
            local document = assert(funcs.call("kickside.component.system:open_secrets", stored.key_id,
                stored.key_material, 0, stored.key_id))
            test.is_true(document.core_freshness_key == assert(base64.encode(key.key)))
            test.eq(opened.seq, 17)
        end)

        test.it("encrypts the existing row once and opens a token sealed before the upgrade", function()
            local key = {id = uuid.v4(), key = string.rep("k", 32)}
            local legacy = assert(base64.encode(key.key))
            local old_token = assert(token.seal(claim(), key))
            scratch.exec([[INSERT INTO kickside_thread_freshness_key(singleton,key_id,key_material)
                VALUES(1,$1,$2)]], {key.id, legacy})
            scratch.migrate(MIGRATION)
            local stored = scratch.query(SELECT_KEY)[1]
            test.eq(stored.key_id, key.id)
            test.neq(stored.key_material, legacy)

            -- A distinct ledger id exercises the data migration itself again.
            local rerun = assert(funcs.call(MIGRATION, {database_id = DATABASE, direction = "up", id = MIGRATION .. ":rerun"}))
            test.eq(rerun.status, "complete", tostring(rerun.error))
            test.eq(scratch.query(SELECT_KEY)[1].key_material, stored.key_material)

            local db = assert(sql.get(DATABASE))
            local opened = assert(token.open(db, old_token))
            assert(db:release())
            test.eq(opened.kid, key.id)
            test.eq(opened.seq, 17)
        end)
    end)
end)}
