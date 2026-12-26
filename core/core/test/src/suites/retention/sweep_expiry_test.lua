-- The Core retention sweep bounds thread growth by age alone: it reports only
-- what it deleted, and job output that shares the job's completion transaction
-- keeps landing on a thread holding more events than any former per-thread
-- count.
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local sweeper = require("sweeper")
local writer = require("threads_writer")
local jobs = require("jobs")
local claim = require("claim")
local lifecycle = require("lifecycle")
local lifecycle_log = require("lifecycle_log")
local prune_scaffold = require("prune_scaffold")

local FORMER_EVENT_ROWS = 100000

local function db(): sql.DB
    local handle, err = sql.get("app:db")
    if err or not handle then error("sweep test database unavailable: " .. tostring(err)) end
    return handle :: sql.DB
end

local function define_tests()
    test.describe("core retention sweep bounded by expiry", function()
        test.it("prunes a thread's aged events and reports deletion counts only", function()
            local thread_id = prune_scaffold.make_thread()
            prune_scaffold.add_events(thread_id, prune_scaffold.range(1, 3), 120)
            prune_scaffold.add_events(thread_id, { 4 }, 0)
            local handle = db()
            local result, err = sweeper.run_for_thread(handle, thread_id)
            test.is_nil(err)
            test.eq(result.events, 3)
            local stats, stats_err = sweeper.run(handle)
            handle:release()
            test.is_nil(stats_err)
            local keys: { string } = {}
            for key in pairs(stats :: table) do keys[#keys + 1] = key end
            table.sort(keys)
            test.eq(table.concat(keys, ","), "events,needs_continue,write_receipts")
            local left = prune_scaffold.seqs_of(thread_id)
            test.eq(#left, 1)
            test.eq(left[1], 4)
        end)

        test.it("lands job output with its completion on a thread past the former event count", function()
            local thread_id = prune_scaffold.make_thread()
            prune_scaffold.add_bulk_events(thread_id, FORMER_EVENT_ROWS)
            local enqueued, enqueue_err = jobs.enqueue({ namespace = "test", scope = thread_id,
                key = uuid.v7(), owner_locator = { kind = "thread", id = thread_id },
                thread_id = thread_id, job_type = "app:generic_job_target",
                immutable_payload = {}, parked = true })
            test.is_nil(enqueue_err)
            test.not_nil(enqueued)
            local handle = db()
            local token = "job-output-lease"
            local admission = assert(handle:begin())
            local dbtype = tostring(handle:type())
            local leased, lease_err = claim.lease_row(admission, dbtype, enqueued.id, token,
                lifecycle.future_string(dbtype, 60), lifecycle.now_string(dbtype))
            if lease_err or not leased then admission:rollback(); handle:release(); error(lease_err or "fixture job is not pending") end
            assert(admission:commit())
            local tx = assert(handle:begin())
            local appended, append_err = writer.append_system_tx(tx, tostring(handle:type()), thread_id,
                { { type = "job_output", body_json = "{}" } }, enqueued.id)
            test.is_nil(append_err)
            test.not_nil(appended)
            local _, complete_err = jobs.complete_tx(tx, enqueued.id, { token = token, execution_seq = 1 }, {})
            test.is_nil(complete_err)
            local _, commit_err = tx:commit()
            test.is_nil(commit_err)
            local rows, read_err = handle:query("SELECT event_count FROM kickside_thread WHERE id=$1", { thread_id })
            handle:release()
            test.is_nil(read_err)
            test.eq(tonumber(rows[1].event_count), FORMER_EVENT_ROWS + 1)
        end)

        test.it("runs bounded incremental_vacuum on SQLite and skips gracefully on PostgreSQL", function()
            local handle = db()
            local dbtype = tostring(handle:type())
            local ran, err = sweeper.reclaim_sqlite_pages(handle, 64)
            local _, invalid_err = sweeper.reclaim_sqlite_pages(handle, 0)
            handle:release()
            test.is_nil(err, tostring(err))
            if dbtype == sql.type.SQLITE then
                test.is_true(ran)
                test.not_nil(invalid_err)
                test.eq((invalid_err :: error):kind(), errors.INVALID)
            else
                test.is_false(ran)
                test.is_nil(invalid_err)
            end
        end)

        test.it("reaps orphaned lifecycle.* threads after component deletion and event expiry while keeping live or active ones", function()
            local handle = db()
            local orphan_cid = uuid.v7()
            local live_cid = uuid.v7()
            local fresh_orphan_cid = uuid.v7()

            local orphan_tid, e1 = lifecycle_log.ensure(handle, orphan_cid, "test:orphan")
            test.is_nil(e1, tostring(e1))
            local live_tid, e2 = lifecycle_log.ensure(handle, live_cid, "test:live")
            test.is_nil(e2, tostring(e2))
            local fresh_tid, e3 = lifecycle_log.ensure(handle, fresh_orphan_cid, "test:fresh")
            test.is_nil(e3, tostring(e3))

            local _, comp_err = handle:execute("INSERT INTO kickside_components (component_id, impl_id) VALUES ($1, $2)",
                { live_cid, "test:live" })
            test.is_nil(comp_err, tostring(comp_err))

            -- Aged events on orphan & live lifecycle threads; fresh event on fresh_orphan.
            prune_scaffold.add_events(orphan_tid :: string, { 1, 2 }, 120)
            prune_scaffold.add_events(live_tid :: string, { 1, 2 }, 120)
            prune_scaffold.add_events(fresh_tid :: string, { 1 }, 0)

            -- Run full rotation so all three threads are visited even if earlier tests populated kickside_thread.
            local traversal = {}
            for _ = 1, 16 do
                local _, sweep_err = sweeper.run(handle, traversal)
                test.is_nil(sweep_err, tostring(sweep_err))
                if traversal.after_thread_id == nil then break end
            end

            local function thread_exists(tid: string): boolean
                local rows, qerr = handle:query("SELECT id FROM kickside_thread WHERE id=$1", { tid })
                test.is_nil(qerr, tostring(qerr))
                return #(rows :: { any }) > 0
            end

            test.is_false(thread_exists(orphan_tid :: string), "orphaned expired lifecycle thread should be reaped")
            test.is_true(thread_exists(live_tid :: string), "lifecycle thread with existing component must stay")
            test.is_true(thread_exists(fresh_tid :: string), "lifecycle thread with unpruned fresh event must stay")

            -- Cleanup test rows
            handle:execute("DELETE FROM kickside_thread WHERE id IN ($1, $2)", { live_tid, fresh_tid })
            handle:execute("DELETE FROM kickside_components WHERE component_id = $1", { live_cid })
            handle:release()
        end)
    end)
end

return test.run_cases(define_tests)
