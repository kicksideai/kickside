-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local sql = require("sql")
local funcs = require("funcs")
local uuid = require("uuid")
local json = require("json")
local teardown = require("teardown")

local MIGRATION = "kickside.core.migrations:17_missing_teardown_pages"

local function receipts_for(db: sql.DB, thread_id: string): { { page_seq: integer, processed: integer, discarded: table, acknowledged: boolean } }
    local rows, err = db:query([[SELECT page_seq, processed, discarded_json, acknowledged_at
        FROM kickside_job_thread_cleanup_receipt WHERE thread_id=$1 ORDER BY page_seq]], { thread_id })
    test.is_nil(err, tostring(err))
    local out = {}
    for _, row in ipairs(rows or {}) do
        local decoded, decode_err = json.decode(tostring(row.discarded_json))
        test.is_nil(decode_err, tostring(decode_err))
        out[#out + 1] = {
            page_seq = tonumber(row.page_seq) :: integer,
            processed = tonumber(row.processed) :: integer,
            discarded = decoded :: table,
            acknowledged = row.acknowledged_at ~= nil,
        }
    end
    return out
end

local function define_tests()
    test.describe("missing teardown pages migration", function()
        test.it("advances a missing receipt gap past page 0 without moving an exact replay", function()
            local suffix = uuid.v4():sub(1, 8)
            local marked = uuid.v7()
            local replay = uuid.v7()
            local owned = uuid.v7()
            local foreign = uuid.v7()
            local run = uuid.v7()
            local owner = uuid.v7()

            local function cleanup()
                local handle = assert(sql.get("app:db"))
                handle:execute("DELETE FROM kickside_job_run WHERE id=$1", { run })
                handle:execute("DELETE FROM kickside_job WHERE id IN ($1,$2)", { owned, foreign })
                for _, id in ipairs({ marked, replay }) do
                    handle:execute("DELETE FROM kickside_job_thread_cleanup_receipt WHERE thread_id=$1", { id })
                    handle:execute("DELETE FROM kickside_job_thread_cleanup WHERE thread_id=$1", { id })
                    handle:execute("DELETE FROM kickside_thread WHERE id=$1", { id })
                end
                handle:release()
            end

            local db: sql.DB? = nil
            local ok, body_err = pcall(function()
                db = assert(sql.get("app:db"))
                local handle = db :: sql.DB
                assert(handle:execute([[INSERT INTO kickside_thread (id, thread_class, component_id)
                    VALUES ($1,'conversation',''), ($2,'conversation','')]], { marked, replay }))
                assert(handle:execute([[INSERT INTO kickside_job
                    (id, thread_id, job_type, job_identity, owner_kind, owner_id, status, finished_at)
                    VALUES ($1,$2,'test.legacy',$3,'thread',$4,'done',CURRENT_TIMESTAMP)]], { owned, marked, owned, marked }))
                assert(handle:execute([[INSERT INTO kickside_job
                    (id, thread_id, job_type, job_identity, owner_kind, owner_id, status, slot, scheduled_at)
                    VALUES ($1,$2,'test.legacy',$3,'automation',$4,'pending',TRUE,'2100-01-01T00:00:00Z')]],
                    { foreign, marked, foreign, owner }))
                assert(handle:execute([[INSERT INTO kickside_job_run
                    (id, job_id, thread_id, job_type, attempt_no, execution_seq, status, owner_kind, owner_id, finished_at, result_json)
                    VALUES ($1,$2,$3,'test.legacy',1,1,'completed','automation',$4,CURRENT_TIMESTAMP,'{"retained":true}')]],
                    { run, foreign, marked, owner }))
                assert(handle:execute([[INSERT INTO kickside_job_thread_cleanup (thread_id, started, next_page_seq)
                    VALUES ($1,TRUE,2), ($2,TRUE,1)]], { marked, replay }))
                assert(handle:execute([[INSERT INTO kickside_job_thread_cleanup_receipt
                    (thread_id, page_seq, processed, done, discarded_json, unresolved_json, created_at)
                    VALUES ($1,1,71,TRUE,'{"kickside_job":71}','{}','2000-01-01T00:00:00Z'),
                           ($2,0,17,TRUE,'{"kickside_job":17}','{}','2000-01-01T00:00:00Z')]], { marked, replay }))
                assert(handle:execute([[UPDATE kickside_thread SET deleting_at='2000-01-01T00:00:00Z', teardown_fence_done=TRUE
                    WHERE id IN ($1,$2)]], { marked, replay }))
                handle:release()
                db = nil

                local result, migration_err = funcs.call(MIGRATION, {
                    database_id = "app:db",
                    id = MIGRATION .. ":test:" .. suffix,
                })
                test.is_nil(migration_err, tostring(migration_err))
                test.not_nil(result)
                test.eq(result.status, "complete", tostring(result.error))

                db = assert(sql.get("app:db"))
                handle = db :: sql.DB
                local marked_state = assert(handle:query("SELECT teardown_page_seq FROM kickside_thread WHERE id=$1", { marked }))
                local replay_state = assert(handle:query("SELECT teardown_page_seq FROM kickside_thread WHERE id=$1", { replay }))
                test.eq(tonumber(marked_state[1].teardown_page_seq), 2)
                test.eq(tonumber(replay_state[1].teardown_page_seq), 0)

                local marked_purge, marked_err = teardown.purge_thread(handle, marked, nil)
                test.is_nil(marked_err, tostring(marked_err))
                test.not_nil(marked_purge)
                test.is_true((marked_purge :: table).purged)

                test.eq(#assert(handle:query("SELECT id FROM kickside_thread WHERE id=$1", { marked })), 0)
                test.eq(#assert(handle:query("SELECT id FROM kickside_job WHERE id=$1", { owned })), 0)
                local retained = assert(handle:query([[SELECT j.status, r.status AS run_status
                    FROM kickside_job j JOIN kickside_job_run r ON r.job_id=j.id
                    WHERE j.id=$1 AND r.id=$2 AND j.thread_id IS NULL AND r.thread_id IS NULL]], { foreign, run }))
                test.eq(#retained, 1)
                test.eq(retained[1].status, "pending")
                test.eq(retained[1].run_status, "completed")

                local marked_receipts = receipts_for(handle, marked)
                test.eq(#marked_receipts, 2)
                test.eq(marked_receipts[1].page_seq, 1)
                test.eq(marked_receipts[1].processed, 71)
                test.eq(marked_receipts[1].discarded.kickside_job, 71)
                test.is_true(marked_receipts[1].acknowledged)
                test.eq(marked_receipts[2].page_seq, 2)
                test.eq(marked_receipts[2].processed, 3)
                test.eq(marked_receipts[2].discarded.kickside_job, 1)
                test.is_true(marked_receipts[2].acknowledged)

                local replay_purge, replay_err = teardown.purge_thread(handle, replay, nil)
                test.is_nil(replay_err, tostring(replay_err))
                test.not_nil(replay_purge)
                test.is_true((replay_purge :: table).purged)
                test.eq(#assert(handle:query("SELECT id FROM kickside_thread WHERE id=$1", { replay })), 0)

                local replay_receipts = receipts_for(handle, replay)
                test.eq(#replay_receipts, 1)
                test.eq(replay_receipts[1].page_seq, 0)
                test.eq(replay_receipts[1].processed, 17)
                test.eq(replay_receipts[1].discarded.kickside_job, 17)
                test.is_true(replay_receipts[1].acknowledged)
                handle:release()
                db = nil
            end)
            if db then (db :: sql.DB):release() end
            cleanup()
            if not ok then error(body_err) end
        end)
    end)
end

return test.run_cases(define_tests)
