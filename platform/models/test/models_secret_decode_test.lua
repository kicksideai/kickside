local test = require("test")
local sql = require("sql")
local catalog_policy = require("catalog_policy")
local models_secrets = require("models_secrets")
local models_repo = require("models_repo")
local models_cache = require("models_cache")
local fake_http = require("fake_http")
local admin_handler = require("admin_handler")
local model_catalog = require("model_catalog")
local funcs = require("funcs")
local json = require("json")
local registry = require("registry")

local function with_corrupt_profile(fn, stored_secret, stored_config)
    local db, err = sql.get("app:db")
    test.is_nil(err)
    db = assert(db)
    local _, write_err = db:execute([[
        INSERT INTO kickside_model_provider_profiles
            (id, name, provider_id, config_json, secret_json, enabled, status, message, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, 1, 'unknown', '', 1, 1)
    ]], { "secret-decode-fixture", "Unreadable secret", "wippy.llm.openai:provider", stored_config or "{}", stored_secret or "not-a-valid-encrypted-secret" })
    local good_secret, encrypt_err = catalog_policy.encrypt_secret({ api_key = "good-profile-key" })
    test.is_nil(encrypt_err)
    local _, good_err = db:execute([[
        INSERT INTO kickside_model_provider_profiles
            (id, name, provider_id, config_json, secret_json, enabled, status, message, created_at, updated_at)
        VALUES ('valid-profile-fixture', 'Valid profile', 'wippy.llm.openai:provider', '{}', $1, 1, 'healthy', '', 1, 1)
    ]], { good_secret })
    test.is_nil(good_err)
    for _, profile_id in ipairs({ "secret-decode-fixture", "valid-profile-fixture" }) do
        local _, card_err = db:execute([[
            INSERT INTO kickside_model_cards
                (name, title, provider_id, provider_profile_id, provider_model, created_at, updated_at)
            VALUES ($1, 'Profile fixture', 'wippy.llm.openai:provider', $2, 'fixture', 1, 1)
        ]], { profile_id .. "-card", profile_id })
        test.is_nil(card_err)
    end
    db:release()
    test.is_nil(write_err)
    local ok, call_err = pcall(fn)
    db, err = sql.get("app:db")
    test.is_nil(err)
    db = assert(db)
    local _, card_err = db:execute("DELETE FROM kickside_model_cards WHERE provider_profile_id IN ($1, $2)", { "secret-decode-fixture", "valid-profile-fixture" })
    test.is_nil(card_err)
    local _, delete_err = db:execute("DELETE FROM kickside_model_provider_profiles WHERE id IN ($1, $2)", { "secret-decode-fixture", "valid-profile-fixture" })
    db:release()
    test.is_nil(delete_err)
    local _, reload_err = models_repo.reload()
    test.is_nil(reload_err)
    if not ok then error(call_err, 0) end
end

local function define_tests()
    test.describe("model provider-profile secrets", function()
        test.it("binds every migration to the configured database", function()
            local config = assert(registry.get("kickside.models:db_config"))
            local entries = assert(registry.find({["meta.type"] = "migration"}))
            local found = false
            for _, entry in ipairs(entries) do
                if entry.id:match("^kickside%.models%.migrations:") then
                    found = true
                    test.eq(entry.meta.target_db, config.meta.db_id, entry.id)
                end
            end
            test.is_true(found)
        end)
        test.it("opens ciphertext written with the existing raw environment key", function()
            local hex = assert(require("env").get("ENCRYPTION_KEY"))
            local bytes = ""
            for i = 1, #hex, 2 do bytes = bytes .. string.char(tonumber(hex:sub(i, i + 1), 16)) end
            local encrypted = assert(require("crypto").encrypt.aes('{"api_key":"previous-format-secret"}', bytes))
            local encoded = require("base64").encode(encrypted)
            local secret, err = catalog_policy.decrypt_secret(encoded)
            test.is_nil(err, tostring(err))
            test.eq(secret.api_key, "previous-format-secret")
        end)
        test.it("migrates legacy custom headers atomically without exposing or losing credentials", function()
            local id = "legacy-header-fixture"
            local secret = "header-credential-sentinel"
            local db = assert(sql.get("app:db"))
            local existing = assert(catalog_policy.encrypt_secret({api_key = "preserved-api-key"}))
            test.is_nil(select(2, db:execute([[INSERT INTO kickside_model_provider_profiles
                (id,name,provider_id,config_json,secret_json,enabled,status,message,created_at,updated_at)
                VALUES ($1,'Legacy headers','wippy.llm.openai_compat:provider',$2,$3,1,'healthy','',3,7)]],
                {id, assert(json.encode({base_url = "https://example.invalid", headers = {Authorization = secret}})), existing})))
            local result, err = funcs.call("kickside.models.migrations:04_encrypt_legacy_headers",
                {database_id = "app:db", id = "legacy-headers-upgrade", direction = "up", force = true})
            test.is_nil(err)
            test.eq(result.failed, 0)
            local row = assert(db:query("SELECT * FROM kickside_model_provider_profiles WHERE id=$1", {id}))[1]
            test.is_nil((assert(json.encode(row)):find(secret, 1, true)))
            test.eq(tonumber(row.updated_at), 7)
            test.is_nil(assert(json.decode(row.config_json)).headers)
            local decoded = assert(catalog_policy.decrypt_secret(row.secret_json))
            test.eq(decoded.headers.Authorization, secret)
            test.eq(decoded.api_key, "preserved-api-key")
            test.is_nil(select(2, models_repo.reload()))
            local profile = assert(models_repo.get_profile(id))
            test.eq(catalog_policy.provider_context(profile).headers.Authorization, secret)
            test.is_nil((assert(json.encode(catalog_policy.public_profile(profile))):find(secret, 1, true)))
            local repeated = assert(funcs.call("kickside.models.migrations:04_encrypt_legacy_headers",
                {database_id = "app:db", id = "legacy-headers-repeat", direction = "up", force = true}))
            test.eq(repeated.failed, 0)
            local after = assert(db:query("SELECT * FROM kickside_model_provider_profiles WHERE id=$1", {id}))[1]
            test.eq(after.secret_json, row.secret_json)
            test.eq(after.config_json, row.config_json)
            test.is_nil(select(2, db:execute("DELETE FROM kickside_model_provider_profiles WHERE id=$1", {id})))
            test.is_nil(select(2, db:release()))
            test.is_nil(select(2, models_repo.reload()))
        end)
        test.it("returns an error for an undecryptable stored secret", function()
            local secret, err = catalog_policy.decrypt_secret("not-a-valid-encrypted-secret")
            test.is_nil(secret)
            test.not_nil(err)
        end)
        test.it("returns an error for malformed or non-object decrypted secrets", function()
            for _, plain in ipairs({ "not-json", "false" }) do
                local encrypted, encrypt_err = models_secrets.encrypt(plain)
                test.is_nil(encrypt_err)
                local secret, err = catalog_policy.decrypt_secret(encrypted)
                test.is_nil(secret)
                test.not_nil(err)
            end
        end)
        test.it("distinguishes unreadable class assignments from disabled and unassigned classes", function()
            local function resolve()
                return funcs.call("kickside.models.catalog:model_resolver_func", { model = "class:secret-decode-fixture" })
            end
            local function update(statement, params)
                local db = assert(sql.get("app:db"))
                local _, err = db:execute(statement, params)
                db:release()
                test.is_nil(err)
                test.is_nil(select(2, models_repo.reload()))
            end
            with_corrupt_profile(function()
                update("UPDATE kickside_model_cards SET classes_json=$1, priority=100 WHERE name=$2",
                    { '["secret-decode-fixture"]', "secret-decode-fixture-card" })
                local card, err = resolve()
                test.is_nil(card)
                test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
                test.eq(err:details().code, "model_class_unavailable")
                test.contains(tostring(err), "System > Models")

                update("UPDATE kickside_model_cards SET classes_json=$1 WHERE name=$2",
                    { '["secret-decode-fixture"]', "valid-profile-fixture-card" })
                card, err = resolve()
                test.is_nil(err)
                test.eq(card.name, "valid-profile-fixture-card")
                test.eq(#card.candidates, 1)

                update("UPDATE kickside_model_cards SET classes_json='[]' WHERE name=$1", { "valid-profile-fixture-card" })
                update("UPDATE kickside_model_cards SET enabled=0 WHERE name=$1", { "secret-decode-fixture-card" })
                card, err = resolve()
                test.is_nil(card)
                test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))

                update("UPDATE kickside_model_cards SET enabled=1 WHERE name=$1", { "secret-decode-fixture-card" })
                update("UPDATE kickside_model_provider_profiles SET enabled=0 WHERE id=$1", { "secret-decode-fixture" })
                card, err = resolve()
                test.is_nil(card)
                test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))
            end)
        end)
        test.it("isolates unreadable profiles from valid profiles and model resolution", function()
            with_corrupt_profile(function()
                models_cache.clear()
                local snapshot, err = models_repo.reload()
                test.is_nil(err)
                test.not_nil(snapshot)
                local profile, expected = models_repo.get_profile("secret-decode-fixture")
                test.is_nil(profile)
                test.not_nil(expected)
                local good, good_err = models_repo.get_profile("valid-profile-fixture")
                test.is_nil(good_err)
                test.eq(good.secret_config.api_key, "good-profile-key")
                local public, public_err = models_repo.list_profiles_public()
                test.is_nil(public_err)
                local found = false
                for _, item in ipairs(public) do
                    if item.id == "secret-decode-fixture" then
                        found = true
                        test.eq(item.error, expected)
                    end
                end
                test.eq(found, true)
                local card, card_err = model_catalog.resolve("valid-profile-fixture-card")
                test.is_nil(card_err)
                test.is_nil(card.providers[1].context.api_key)
                for _, read in ipairs({
                    function() return model_catalog.resolve("secret-decode-fixture-card") end,
                    function() return model_catalog.get_by_name("secret-decode-fixture-card") end,
                    function() return funcs.call("kickside.models.catalog:model_resolver_func", { model = "secret-decode-fixture-card" }) end,
                }) do
                    local value, read_err = read()
                    test.is_nil(value)
                    test.eq(tostring(read_err), tostring(expected))
                    test.is_false(type(read_err) == "userdata" and errors.is(read_err, errors.NOT_FOUND))
                end
                for _, read in ipairs({ model_catalog.get_all, models_repo.list_cards }) do
                    local cards, list_err = read()
                    test.is_nil(list_err)
                    for _, item in ipairs(cards) do test.eq(item.name == "secret-decode-fixture-card", false) end
                end
                test.eq(models_repo.set_profile_status("valid-profile-fixture", "healthy", "fixture"), nil)
                local updated, update_err = models_repo.get_profile("valid-profile-fixture")
                test.is_nil(update_err)
                test.eq(updated.message, "fixture")
            end)
        end)
        test.it("isolates malformed stored profile configuration", function()
            with_corrupt_profile(function()
                local snapshot, err = models_repo.reload()
                test.is_nil(err)
                test.not_nil(snapshot)
                local bad, bad_err = models_repo.get_profile("secret-decode-fixture")
                test.is_nil(bad)
                test.not_nil(bad_err)
                local good, good_err = models_repo.get_profile("valid-profile-fixture")
                test.is_nil(good_err)
                test.not_nil(good)
            end, "", "not-json")
        end)
        test.it("rejects malformed JSON in every stored card field", function()
            for _, field in ipairs({ "capabilities_json", "classes_json", "pricing_json", "options_json", "metadata_json" }) do
                local db, err = sql.get("app:db")
                test.is_nil(err)
                db = assert(db)
                local _, insert_err = db:execute([[
                    INSERT INTO kickside_model_cards
                        (name, title, provider_id, provider_model, created_at, updated_at)
                    VALUES ('json-card-fixture', 'Malformed JSON', 'wippy.llm.openai:provider', 'fixture', 1, 1)
                ]], {})
                test.is_nil(insert_err)
                local _, update_err = db:execute("UPDATE kickside_model_cards SET " .. field .. "=$1 WHERE name=$2", { "not-json", "json-card-fixture" })
                test.is_nil(update_err)
                db:release()
                local ok, call_err = pcall(function()
                    local snapshot, reload_err = models_repo.reload()
                    test.is_nil(snapshot)
                    test.not_nil(reload_err)
                end)
                db, err = sql.get("app:db")
                test.is_nil(err)
                db = assert(db)
                local _, delete_err = db:execute("DELETE FROM kickside_model_cards WHERE name=$1", { "json-card-fixture" })
                db:release()
                test.is_nil(delete_err)
                local _, reload_err = models_repo.reload()
                test.is_nil(reload_err)
                if not ok then error(call_err, 0) end
            end
        end)
        test.it("reports a profile load error without failing the admin catalog", function()
            with_corrupt_profile(function()
                fake_http.prepare(nil)
                local _, err = admin_handler.handler()
                test.is_nil(err)
                local payload = fake_http.payload()
                test.eq(payload.success, true)
                local found = false
                for _, item in ipairs(payload.profiles) do
                    if item.id == "secret-decode-fixture" then
                        found = true
                        test.not_nil(item.error)
                    end
                end
                test.eq(found, true)
            end)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
