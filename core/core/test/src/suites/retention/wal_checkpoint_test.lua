-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local sweeper = require("sweeper")

local function open_db(): sql.DB
    local db, err = sql.get("app:db")
    if err or not db then error("test database unavailable: " .. tostring(err)) end
    return db :: sql.DB
end

local function define_tests()
    test.describe("SQLite WAL checkpoint during retention page reclamation", function()
        test.it("runs incremental_vacuum and wal_checkpoint(PASSIVE) on sqlite and propagates checkpoint errors", function()
            local executed: { string } = {}
            local queried: { string } = {}
            local fake_sqlite = {
                type = function() return sql.type.SQLITE, nil end,
                execute = function(_self: any, stmt: string)
                    executed[#executed + 1] = stmt
                    return { rows_affected = 0 }, nil
                end,
                query = function(_self: any, stmt: string)
                    queried[#queried + 1] = stmt
                    return { { busy = 0, log = 0, checkpointed = 0 } }, nil
                end,
            }
            local ran, err = sweeper.reclaim_sqlite_pages(fake_sqlite :: any, 64)
            test.is_nil(err, tostring(err))
            test.is_true(ran)
            test.eq(executed[1], "PRAGMA incremental_vacuum(64)")
            test.eq(queried[1], "PRAGMA wal_checkpoint(PASSIVE)")

            -- Checkpoint failure must propagate explicitly (never silently swallowed)
            local failing_sqlite = {
                type = function() return sql.type.SQLITE, nil end,
                execute = function() return { rows_affected = 0 }, nil end,
                query = function() return nil, errors.new("database is locked") end,
            }
            local ok_fail, err_fail = sweeper.reclaim_sqlite_pages(failing_sqlite :: any, 32)
            test.is_false(ok_fail)
            test.not_nil(err_fail)
            test.contains(tostring(err_fail), "database is locked")
        end)

        test.it("is a no-op on postgres without invoking SQLite PRAGMAs", function()
            local calls = 0
            local fake_pg = {
                type = function() return sql.type.POSTGRES, nil end,
                execute = function() calls = calls + 1; return { rows_affected = 0 }, nil end,
                query = function() calls = calls + 1; return {}, nil end,
            }
            local ran, err = sweeper.reclaim_sqlite_pages(fake_pg :: any, 64)
            test.is_nil(err)
            test.is_false(ran)
            test.eq(calls, 0)
        end)

        test.it("defaults to 1024 pages and supports freelist-threshold reclamation and auto_vacuum diagnostics", function()
            local executed: { string } = {}
            local freelist = 100
            local fake_sqlite = {
                type = function() return sql.type.SQLITE, nil end,
                execute = function(_self: any, stmt: string)
                    executed[#executed + 1] = stmt
                    return { rows_affected = 0 }, nil
                end,
                query = function(_self: any, stmt: string)
                    if stmt == "PRAGMA freelist_count" then return { { freelist_count = freelist } }, nil end
                    if stmt == "PRAGMA auto_vacuum" then return { { auto_vacuum = 0 } }, nil end
                    if stmt == "PRAGMA page_count" then return { { page_count = 8192 } }, nil end
                    return { { busy = 0, log = 0, checkpointed = 0 } }, nil
                end,
            }
            local skipped, skip_err = sweeper.reclaim_sqlite_pages(fake_sqlite :: any, nil, { only_if_freelist_above = 4096 })
            test.is_nil(skip_err)
            test.is_false(skipped)
            test.eq(#executed, 0)

            freelist = 5000
            local ran, run_err = sweeper.reclaim_sqlite_pages(fake_sqlite :: any, nil, { only_if_freelist_above = 4096 })
            test.is_nil(run_err)
            test.is_true(ran)
            test.eq(executed[1], "PRAGMA incremental_vacuum(1024)")

            local diag, diag_err = sweeper.check_sqlite_auto_vacuum(fake_sqlite :: any)
            test.is_nil(diag_err)
            test.not_nil(diag)
            test.eq(diag.auto_vacuum, 0)
            test.eq(diag.page_count, 8192)
            test.eq(diag.freelist_count, 5000)
            test.is_true(diag.needs_offline_vacuum)
        end)

        test.it("executes cleanly on the live test database", function()
            local db = open_db()
            local dbtype = tostring(db:type())
            local ran, err = sweeper.reclaim_sqlite_pages(db, 32)
            db:release()
            test.is_nil(err, tostring(err))
            test.eq(ran, dbtype == sql.type.SQLITE)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
