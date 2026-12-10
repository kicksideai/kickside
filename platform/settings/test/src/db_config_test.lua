-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local registry = require("registry")
local sql = require("sql")
local settings_types = require("settings_types")
local writer = require("writer")

local function define_tests()
    test.describe("settings DB id resolution", function()
        -- db_id() must return whatever the db_config registry entry carries (the
        -- value the target_db requirement wired), proving the writer reads the
        -- configured resource rather than a literal "app:db" in the source.
        test.it("resolves db_id from the db_config registry entry", function()
            local entry, err = registry.get(settings_types.DB_CONFIG)
            test.is_nil(err, "db_config entry must exist: " .. tostring(err))
            test.not_nil(entry)
            local meta: any = (entry :: any).meta or {}
            local wired = meta.db_id
            test.not_nil(wired, "db_config.meta.db_id must be set by the target_db requirement")

            test.eq(settings_types.db_id(), wired, "writer db id must follow the configured db_config value")
        end)
    end)

    test.describe("settings database failures", function()
        local function check_error(value: any, message: string)
            test.is_true(errors.is(value, errors.UNAVAILABLE))
            test.is_true((value :: error):retryable())
            test.eq(tostring(value), message)
        end

        test.it("reports the missing revision row on reload and in a write transaction", function()
            -- Prime the cache so set reaches its transaction during the outage.
            assert(writer.reload())
            local db = assert(sql.get(settings_types.db_id()))
            local rows = assert(db:query("DELETE FROM kickside_settings_revision WHERE id = 1 RETURNING revision", {}))
            local revision = assert(rows[1]).revision
            local ok, reload_err, written, write_err = pcall(function()
                local _, read_err = writer.reload()
                local saved, save_err = writer.set("kickside.settings.test", "max_items", 22, "admin")
                return read_err, saved, save_err
            end)
            local _, restore_err = db:execute("INSERT INTO kickside_settings_revision (id, revision) VALUES (1, $1)", { revision })
            db:release()
            assert(not restore_err, tostring(restore_err))
            if not ok then error(reload_err, 0) end

            test.is_false(written)
            check_error(reload_err, "settings revision row is missing")
            check_error(write_err, "settings write failed: settings revision row is missing")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options: any): any
    return run_cases(options)
end

return { run = run }
