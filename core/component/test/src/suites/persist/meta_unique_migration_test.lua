local test = require("test")
local sql = require("sql")
local funcs = require("funcs")
local uuid = require("uuid")
local json = require("json")
local access_ops = require("access_ops")

local DATABASE = "app:metadata_migration_db"
local PREFIX = "kickside.component.migrations:"
local UNIQUE = "13_unique_component_meta"

local function migrate(name: string, direction: string?): any
    local result, err = funcs.call(PREFIX .. name, {
        database_id = DATABASE, id = name, direction = direction or "up",
    })
    test.is_nil(err)
    return result
end

local function execute(db: sql.DB, statement: string, arguments: { any }?)
    local _, err = db:execute(statement, arguments or {})
    if err then error(tostring(err)) end
end

local function rows(db: sql.DB): any
    local result, err = db:query("SELECT meta_id, value, created_at, updated_at FROM kickside_component_meta ORDER BY meta_id")
    if err then error(tostring(err)) end
    return result
end

local function seed(db: sql.DB, count: number): string
    local component = uuid.v7()
    execute(db, "INSERT INTO kickside_components (component_id, impl_id, position) VALUES ($1, 'test:meta', 'n')", { component })
    for index = 1, count do
        execute(db, "INSERT INTO kickside_component_meta (meta_id, component_id, key, value, created_at, updated_at)"
            .. " VALUES ($1, $2, 'shared', $3, $4, $4)",
            { uuid.v7(), component, tostring(index), "2026-10-0" .. tostring(index) .. "T00:00:00Z" })
    end
    return component
end

local function define_tests()
    test.describe("public metadata migration compatibility", function()
        test.it("fresh install establishes the unique component metadata key", function()
            test.eq(migrate("01_create_components_table").failed, 0)
            test.eq(migrate("02_create_component_meta_table").failed, 0)
            test.eq(migrate(UNIQUE).failed, 0)
            local db, db_err = sql.get(DATABASE)
            test.is_nil(db_err)
            db = assert(db)
            local component = seed(db, 1)
            local _, duplicate_err = db:execute("INSERT INTO kickside_component_meta (meta_id, component_id, key, value) VALUES ($1, $2, 'shared', 'duplicate')", { uuid.v7(), component })
            test.not_nil(duplicate_err)
            test.eq(#rows(db), 1)
            execute(db, "DELETE FROM kickside_component_meta")
            execute(db, "DELETE FROM kickside_components")
            db:release()
            test.eq(migrate(UNIQUE, "down").failed, 0)
        end)

        test.it("updates the published non-unique schema without changing unique data", function()
            local db, db_err = sql.get(DATABASE)
            test.is_nil(db_err)
            db = assert(db)
            seed(db, 1)
            local before = rows(db)
            test.eq(migrate(UNIQUE).failed, 0)
            local after = rows(db)
            test.eq(#after, #before)
            for index, original in ipairs(before) do
                test.eq(after[index].meta_id, original.meta_id)
                test.eq(after[index].value, original.value)
                test.eq(after[index].created_at, original.created_at)
                test.eq(after[index].updated_at, original.updated_at)
            end
            execute(db, "DELETE FROM kickside_component_meta")
            execute(db, "DELETE FROM kickside_components")
            db:release()
            test.eq(migrate(UNIQUE, "down").failed, 0)
        end)

        test.it("enforces the unique key through the database without rewriting duplicate rows", function()
            local db, db_err = sql.get(DATABASE)
            test.is_nil(db_err)
            db = assert(db)
            local component = seed(db, 2)
            local before = rows(db)
            local result = migrate(UNIQUE)
            test.eq(result.failed, 1)
            test.eq(result.status, "error")
            test.not_nil((tostring(result.error):lower():find("unique", 1, true)))
            test.is_nil((tostring(result.error):find("C-SCRIPT-ADDITIONS.md", 1, true)))
            local after = rows(db)
            test.eq(#after, 2)
            for index, original in ipairs(before) do
                test.eq(after[index].meta_id, original.meta_id)
                test.eq(after[index].value, original.value)
                test.eq(after[index].created_at, original.created_at)
                test.eq(after[index].updated_at, original.updated_at)
            end
            execute(db, "INSERT INTO kickside_component_meta (meta_id, component_id, key, value) VALUES ($1, $2, 'shared', 'duplicate')", { uuid.v7(), component })
            test.eq(#rows(db), 3)
            local ledger, ledger_err = db:query("SELECT COUNT(*) AS n FROM _migrations WHERE id = $1", { UNIQUE })
            test.is_nil(ledger_err)
            test.eq(tonumber(ledger[1].n), 0)
            execute(db, "DELETE FROM kickside_component_meta")
            execute(db, "DELETE FROM kickside_components")
            db:release()
            test.eq(migrate(UNIQUE).failed, 0)
        end)
        test.it("adds deletion intent to earlier data and resumes without rewriting it", function()
            test.eq(migrate("01_create_components_table").failed, 0)
            local db = assert(sql.get(DATABASE))
            local live, marked = uuid.v7(), uuid.v7()
            for _, id in ipairs({live, marked}) do
                execute(db, "INSERT INTO kickside_components(component_id,impl_id,position,private_context,context_revision) VALUES ($1,'test:deletion','n',$2,7)",
                    {id, '{"fixture":"preserved"}'})
            end
            execute(db, "UPDATE kickside_components SET deleting_at=$1 WHERE component_id=$2", {"2026-01-01T00:00:00Z", marked})
            test.eq(migrate("15_delete_intent").failed, 0)
            local function verify()
                local values, read_err = db:query("SELECT component_id,impl_id,private_context,context_revision,deleting_at,delete_intent FROM kickside_components WHERE component_id IN ($1,$2) ORDER BY component_id", {live, marked})
                test.is_nil(read_err)
                test.eq(#values, 2)
                for _, row in ipairs(values) do
                    test.eq(row.impl_id, "test:deletion")
                    test.eq(tonumber(row.context_revision), 7)
                    local context = type(row.private_context) == "table" and row.private_context or assert(json.decode(row.private_context))
                    test.eq(context.fixture, "preserved")
                    if row.component_id == live then test.is_nil(row.deleting_at); test.is_nil(row.delete_intent)
                    else test.eq(row.deleting_at, "2026-01-01T00:00:00Z") end
                end
                return values
            end
            verify()
            execute(db, "UPDATE kickside_components SET delete_intent=$1 WHERE component_id=$2", {'{"options":{"fixture":"saved"}}', marked})
            execute(db, "DELETE FROM _migrations WHERE id=$1", {"15_delete_intent"})
            test.eq(migrate("15_delete_intent").failed, 0)
            local values = verify()
            for _, row in ipairs(values) do
                if row.component_id == marked then test.eq(row.delete_intent, '{"options":{"fixture":"saved"}}') end
            end
            execute(db, "DELETE FROM kickside_components WHERE component_id IN ($1,$2)", {live, marked})
            db:release()
        end)

        test.it("canonicalize_email_grants works both before and after 22_explicit_deny adds deny_mask", function()
            test.eq(migrate("01_create_components_table").failed, 0)
            test.eq(migrate("03_create_component_access_table").failed, 0)
            local db = assert(sql.get(DATABASE))
            local cid = uuid.v7()
            local email_aid = uuid.v7()
            execute(db, "INSERT INTO kickside_components(component_id,impl_id,position) VALUES ($1,'test:email_mig','n')", { cid })
            execute(db, "INSERT INTO kickside_component_access(access_id,subject_id,component_id,source_component_id,access_mask,inherited,subject_type) VALUES ($1,'alice@example.com',$2,$3,3,0,'user')",
                { email_aid, cid, tostring(cid) })

            -- Pre-22 migration replay (e.g. users:10_canonical_email_grants running before 22_explicit_deny).
            local ok_pre, err_pre = access_ops.canonicalize_email_grants(db, function(sid)
                if sid == "alice@example.com" then return "alice-canonical-id", nil end
                return nil, nil
            end)
            test.is_nil(err_pre, tostring(err_pre))
            test.is_true(ok_pre)
            local pre_rows, pre_qerr = db:query("SELECT subject_id, access_mask FROM kickside_component_access WHERE component_id = $1", { cid })
            test.is_nil(pre_qerr)
            test.eq(#pre_rows, 1)
            test.eq(pre_rows[1].subject_id, "alice-canonical-id")
            test.eq(tonumber(pre_rows[1].access_mask), 3)

            -- Upgrade: apply 22_explicit_deny on top of pre-22 table.
            test.eq(migrate("22_explicit_deny").failed, 0)
            local existing, read_err = db:query("SELECT access_mask, deny_mask, deny_by_admin FROM kickside_component_access WHERE component_id = $1", { cid })
            test.is_nil(read_err)
            test.eq(#existing, 1)
            test.eq(tonumber(existing[1].access_mask), 3)
            test.eq(tonumber(existing[1].deny_mask), 0)
            test.eq(tonumber(existing[1].deny_by_admin), 0)

            -- Post-22 canonicalization preserves and bitwise-ORs access_mask, deny_mask, and deny_by_admin.
            execute(db, "INSERT INTO kickside_component_access(access_id,subject_id,component_id,source_component_id,access_mask,deny_mask,deny_by_admin,inherited,subject_type) VALUES ($1,'alice-alias@example.com',$2,$3,4,2,1,0,'user')",
                { uuid.v7(), cid, tostring(cid) })
            local ok_post, err_post = access_ops.canonicalize_email_grants(db, function(sid)
                if sid == "alice-alias@example.com" then return "alice-canonical-id", nil end
                return nil, nil
            end)
            test.is_nil(err_post, tostring(err_post))
            test.is_true(ok_post)
            local merged, merge_qerr = db:query("SELECT subject_id, access_mask, deny_mask, deny_by_admin FROM kickside_component_access WHERE component_id = $1", { cid })
            test.is_nil(merge_qerr)
            test.eq(#merged, 1)
            test.eq(merged[1].subject_id, "alice-canonical-id")
            test.eq(tonumber(merged[1].access_mask), 7)
            test.eq(tonumber(merged[1].deny_mask), 2)
            test.eq(tonumber(merged[1].deny_by_admin), 1)

            -- CHECK constraints reject out-of-range deny_mask and deny_by_admin on both engines.
            local _, neg_err = db:execute("UPDATE kickside_component_access SET deny_mask = -1 WHERE component_id = $1", { cid })
            test.not_nil(neg_err)
            local _, high_err = db:execute("UPDATE kickside_component_access SET deny_mask = 16 WHERE component_id = $1", { cid })
            test.not_nil(high_err)
            local _, dba_neg_err = db:execute("UPDATE kickside_component_access SET deny_by_admin = -1 WHERE component_id = $1", { cid })
            test.not_nil(dba_neg_err)
            local _, dba_two_err = db:execute("UPDATE kickside_component_access SET deny_by_admin = 2 WHERE component_id = $1", { cid })
            test.not_nil(dba_two_err)

            -- Valid deny_mask & deny_by_admin persist across idempotent re-run of 22_explicit_deny.
            execute(db, "UPDATE kickside_component_access SET deny_mask = 15, deny_by_admin = 1 WHERE component_id = $1", { cid })
            execute(db, "DELETE FROM _migrations WHERE id = $1", { "22_explicit_deny" })
            test.eq(migrate("22_explicit_deny").failed, 0)
            local after, after_err = db:query("SELECT deny_mask, deny_by_admin FROM kickside_component_access WHERE component_id = $1", { cid })
            test.is_nil(after_err)
            test.eq(tonumber(after[1].deny_mask), 15)
            test.eq(tonumber(after[1].deny_by_admin), 1)

            -- down() cleanly drops both columns and preserves existing grant rows; re-up() restores them cleanly.
            test.eq(migrate("22_explicit_deny", "down").failed, 0)
            local after_down, down_qerr = db:query("SELECT * FROM kickside_component_access WHERE component_id = $1", { cid })
            test.is_nil(down_qerr)
            test.eq(#after_down, 1)
            test.eq(after_down[1].subject_id, "alice-canonical-id")
            test.eq(tonumber(after_down[1].access_mask), 7)
            test.is_nil(after_down[1].deny_mask)
            test.is_nil(after_down[1].deny_by_admin)

            test.eq(migrate("22_explicit_deny", "up").failed, 0)
            local after_reup, reup_qerr = db:query("SELECT access_mask, deny_mask, deny_by_admin FROM kickside_component_access WHERE component_id = $1", { cid })
            test.is_nil(reup_qerr)
            test.eq(#after_reup, 1)
            test.eq(tonumber(after_reup[1].access_mask), 7)
            test.eq(tonumber(after_reup[1].deny_mask), 0)
            test.eq(tonumber(after_reup[1].deny_by_admin), 0)

            execute(db, "DELETE FROM kickside_component_access WHERE component_id = $1", { cid })
            execute(db, "DELETE FROM kickside_components WHERE component_id = $1", { cid })
            db:release()
        end)

    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
