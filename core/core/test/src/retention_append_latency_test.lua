-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fixture = require("fixture")
local scratch = require("migration_scratch")
local sweeper = require("sweeper")
local append = require("append")
local retention_policy = require("retention_policy")

local DATABASE = "app:migration_db"
local MIGRATIONS = {
    "kickside.core.migrations:00_encoding",
    "kickside.core.migrations:01_thread",
    "kickside.core.migrations:02_projection",
    "kickside.core.migrations:05_retention",
    "kickside.core.migrations:07_retention_pins",
    "kickside.core.migrations:08_write_receipts",
    "kickside.core.migrations:09_thread_subjects",
    "kickside.core.jobs.migrations:04_jobs",
    "kickside.core.jobs.migrations:07_job_slots",
}

return {run = test.run_cases(function()
    test.describe("Retention and concurrent appends", function()
        local db: sql.DB?

        test.before_each(function()
            scratch.reset()
            for _, migration in ipairs(MIGRATIONS) do
                scratch.migrate(migration)
            end
            db = fixture.open_db(DATABASE)
        end)

        test.after_each(function()
            if db then
                db:release()
                db = nil
            end
            if scratch.postgres() then scratch.drop() else scratch.reset() end
        end)

        test.it("drains a synthetic backlog while the same thread accepts appends", function()
            local handle = assert(db)
            local budget = assert(retention_policy.policy()).batch_events
            local count = budget + 1
            local thread = fixture.make_thread(DATABASE)
            fixture.add_bulk_events(thread, count, 120, DATABASE)

            local first = assert(sweeper.run(handle))
            test.eq(first.events, budget)
            test.is_true(first.needs_continue)
            test.eq(fixture.boundary_of(thread, DATABASE), budget)

            -- Commit a same-thread append while one expired event remains.
            local tx = assert(handle:begin())
            local write, write_err = append.append_events_tx(tx, thread,
                {{type = "test:load", body_json = "{}"}})
            if write_err then
                tx:rollback()
                error(tostring(write_err))
            end
            assert(tx:commit())
            local appended = assert(write)
            test.eq(appended.inserted, 1)
            test.eq(appended.max_seq, count + 1)

            local remaining = assert(sweeper.run(handle))
            test.eq(remaining.events, 1)
            test.eq(fixture.boundary_of(thread, DATABASE), count)
            local seqs = fixture.seqs_of(thread, DATABASE)
            test.eq(#seqs, 1)
            test.eq(seqs[1], appended.max_seq)
        end)
    end)
end)}
