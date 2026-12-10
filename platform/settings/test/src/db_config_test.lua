-- Tests that the settings writer resolves its DB id from the target_db
-- requirement, not a hardcoded literal. The requirement rewrites
-- db_config.meta.db_id; settings_types.db_id() reads it back, so a rebind
-- reaches sql.get in the writer.

local test = require("test")
local registry = require("registry")
local settings_types = require("settings_types")
local fault_writer = require("fault_writer")
local faults = require("writer_sql_fixture")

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

        test.it("reports an unavailable database for revision reads, reloads and writes", function()
            faults.fail_at("get")
            local _, revision_err = fault_writer.stored_revision()
            local _, reload_err = fault_writer.reload()
            local written, write_err = fault_writer.set("kickside.settings.test", "max_items", 22, "admin")
            test.is_false(written)
            check_error(revision_err, "settings db unavailable")
            check_error(reload_err, "settings db unavailable")
            check_error(write_err, "settings db unavailable")
        end)

        for _, stage in ipairs({ "begin", "execute", "commit" }) do
            test.it("returns a retryable database " .. stage .. " failure with the original message", function()
                faults.fail_at(stage)
                local written, err = fault_writer.set("kickside.settings.test", "max_items", 22, "admin")
                test.is_false(written)
                check_error(err, "settings write failed: " .. stage .. " failure")
            end)
        end
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options: any): any
    return run_cases(options)
end

return { run = run }
