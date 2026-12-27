-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local sweeper = require("sweeper")
local prune_scaffold = require("prune_scaffold")

local function open_db(): sql.DB
    local handle, err = sql.get("app:db")
    if err or not handle then error("test database unavailable: " .. tostring(err)) end
    return handle :: sql.DB
end

local function count_tombstone(db: sql.DB, thread_id: string, consumer_key: string): integer
    local rows = assert(db:query([[SELECT COUNT(*) AS n FROM kickside_retention_pin_tombstone
        WHERE thread_id=$1 AND consumer_key=$2]], { thread_id, consumer_key }))
    return math.floor(tonumber(rows[1].n) :: number) :: integer
end

local function define_tests()
    test.describe("pin tombstone retention and SQLite WAL reclamation", function()
        test.it("prunes aged unpinned tombstones, preserves recent and active-pin tombstones, and is idempotent", function()
            local thread_id = prune_scaffold.make_thread()
            local db = open_db()
            local aged_key = "aged-consumer-" .. uuid.v4()
            local recent_key = "recent-consumer-" .. uuid.v4()
            local pinned_key = "pinned-consumer-" .. uuid.v4()

            local aged_at = time.now():add(-45 * 24 * time.HOUR):utc():format(time.RFC3339)
            local recent_at = time.now():add(-2 * 24 * time.HOUR):utc():format(time.RFC3339)

            assert(db:execute([[INSERT INTO kickside_retention_pin_tombstone
                (thread_id, consumer_key, command_id, command_generation, pin_generation, terminal_op_id, installed_at)
                VALUES ($1,$2,'cmd-aged',1,1,'op-aged',$3)]], { thread_id, aged_key, aged_at }))
            assert(db:execute([[INSERT INTO kickside_retention_pin_tombstone
                (thread_id, consumer_key, command_id, command_generation, pin_generation, terminal_op_id, installed_at)
                VALUES ($1,$2,'cmd-recent',1,1,'op-recent',$3)]], { thread_id, recent_key, recent_at }))
            assert(db:execute([[INSERT INTO kickside_retention_pin_tombstone
                (thread_id, consumer_key, command_id, command_generation, pin_generation, terminal_op_id, installed_at)
                VALUES ($1,$2,'cmd-pinned',1,1,'op-pinned',$3)]], { thread_id, pinned_key, aged_at }))
            assert(db:execute([[INSERT INTO kickside_retention_pin
                (thread_id, consumer_key, cursor_seq, generation, command_id, command_generation)
                VALUES ($1,$2,0,2,'cmd-live',2)]], { thread_id, pinned_key }))

            local deleted, more, err = sweeper.prune_pin_tombstones(db)
            test.is_nil(err, tostring(err))
            test.is_true((deleted :: integer) >= 1, "aged unpinned tombstone must be deleted")
            test.is_false(more)
            test.eq(count_tombstone(db, thread_id, aged_key), 0, "aged unpinned tombstone pruned")
            test.eq(count_tombstone(db, thread_id, recent_key), 1, "recent tombstone within fencing window preserved")
            test.eq(count_tombstone(db, thread_id, pinned_key), 1, "tombstone with active pin preserved")

            local deadline, deadline_err = sweeper.next_pin_tombstone_deadline_ms(db)
            test.is_nil(deadline_err, tostring(deadline_err))
            test.not_nil(deadline, "next deadline scheduled for remaining recent tombstone")
            test.is_true((deadline :: integer) > 0, "future tombstone deadline is positive")

            -- Repeat pass is idempotent
            local deleted2, more2, err2 = sweeper.prune_pin_tombstones(db)
            test.is_nil(err2, tostring(err2))
            test.eq(deleted2, 0, "repeat prune is idempotent")
            test.is_false(more2)

            -- Clean up synthetic thread
            assert(db:execute("DELETE FROM kickside_retention_pin WHERE thread_id=$1", { thread_id }))
            assert(db:execute("DELETE FROM kickside_retention_pin_tombstone WHERE thread_id=$1", { thread_id }))
            assert(db:execute("DELETE FROM kickside_thread WHERE id=$1", { thread_id }))
            db:release()
        end)

        test.it("reclaim_sqlite_pages runs incremental_vacuum and wal_checkpoint(PASSIVE) on SQLite and no-ops on Postgres", function()
            local db = open_db()
            local dbtype = tostring(db:type())
            local ran, err = sweeper.reclaim_sqlite_pages(db, 64)
            db:release()
            test.is_nil(err, tostring(err))
            if dbtype == sql.type.SQLITE then
                test.is_true(ran, "SQLite reclaim executes incremental_vacuum + passive WAL checkpoint")
            else
                test.is_false(ran, "PostgreSQL reclaim is a safe no-op")
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
