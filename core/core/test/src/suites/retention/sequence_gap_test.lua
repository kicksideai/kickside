-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A thread's stored events can start behind its prune boundary: releases before
-- the boundary existed deleted by age alone, and an append accepts an explicit
-- sequence above the head.
local sql = require("sql")
local test = require("test")
local time = require("time")
local uuid = require("uuid")
local fixture = require("prune_scaffold")
local scratch = require("migration_scratch")
local prune = require("prune")
local sweeper = require("sweeper")

local DATABASE = "app:migration_db"
local MIGRATIONS = { "00_encoding", "01_thread", "02_projection", "05_retention", "07_retention_pins", "08_write_receipts" }
local DAY_MS = 24 * 60 * 60 * 1000

local function events(thread_id: string, seqs: { integer }, age_days: number): ()
    fixture.add_events(thread_id, seqs, age_days, DATABASE)
end

local function now_ms(): integer
    return math.floor(time.now():unix_nano() / 1000000)
end

-- Event 44 is the oldest one left and the boundary column still holds its default.
local function thread_from_age_only_sweep(): string
    local id = fixture.make_thread(DATABASE)
    fixture.add_bulk_events(id, 500, 60, DATABASE)
    fixture.exec("DELETE FROM kickside_event WHERE thread_id=$1 AND seq<44", { id }, DATABASE)
    test.eq(fixture.boundary_of(id, DATABASE), 0)
    return id
end

local function cursor(thread_id: string, last_seq: integer): string
    local projection, id = uuid.v7(), uuid.v7()
    fixture.exec("INSERT INTO kickside_projection (id,thread_id,kind) VALUES ($1,$2,'gap')", { projection, thread_id }, DATABASE)
    fixture.exec([[INSERT INTO kickside_projection_cursor (id,projection_id,thread_id,last_seq)
        VALUES ($1,$2,$3,$4)]], { id, projection, thread_id, last_seq }, DATABASE)
    return id
end

-- A database handle with some methods replaced; the others reach the real one.
local function overriding(real: any, methods: { [string]: any }): any
    return setmetatable(methods, { __index = function(_: any, name: string): any
        return function(_: any, ...: any): (any, any) return real[name](real, ...) end
    end })
end

local function define_tests()
    test.describe("Retention of a thread whose events start behind its boundary", function()
        local db: sql.DB?
        test.before_each(function()
            scratch.reset()
            for _, migration in ipairs(MIGRATIONS) do
                scratch.migrate("kickside.core.migrations:" .. migration)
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

        local function sweep(): any
            local result, err = sweeper.run(assert(db), {})
            test.is_nil(err, tostring(err))
            return result
        end

        test.it("prunes a thread that an age-only sweep left without a boundary", function()
            local id = thread_from_age_only_sweep()
            cursor(id, 500)
            test.eq(sweep().events, 457)
            test.eq(#fixture.seqs_of(id, DATABASE), 0)
            test.eq(fixture.boundary_of(id, DATABASE), 500)
        end)

        test.it("prunes the same thread when it is swept on its own", function()
            local id = thread_from_age_only_sweep()
            local result, err = sweeper.run_for_thread(assert(db), id)
            test.is_nil(err, tostring(err))
            test.eq((result :: table).events, 457)
            test.eq(fixture.boundary_of(id, DATABASE), 500)
        end)

        test.it("continues behind a hole from an explicit sequence", function()
            local id = fixture.make_thread(DATABASE)
            events(id, { 1, 2 }, 60)
            test.eq(sweep().events, 2)
            test.eq(fixture.boundary_of(id, DATABASE), 2)
            events(id, { 5, 6 }, 60)
            test.eq(sweep().events, 2)
            test.eq(fixture.boundary_of(id, DATABASE), 6)
        end)

        test.it("keeps every event above a pin or a cursor that stands before the hole", function()
            local pinned, projected = thread_from_age_only_sweep(), thread_from_age_only_sweep()
            fixture.exec("INSERT INTO kickside_retention_pin (thread_id,consumer_key,cursor_seq) VALUES ($1,'gap',40)",
                { pinned }, DATABASE)
            local cursor_id = cursor(projected, 40)
            test.eq(sweep().events, 0)
            for _, id in ipairs({ pinned, projected }) do
                test.eq(#fixture.seqs_of(id, DATABASE), 457)
                test.eq(fixture.boundary_of(id, DATABASE), 0)
            end

            fixture.exec("UPDATE kickside_retention_pin SET cursor_seq=50 WHERE thread_id=$1", { pinned }, DATABASE)
            fixture.exec("UPDATE kickside_projection_cursor SET last_seq=60 WHERE id=$1", { cursor_id }, DATABASE)
            test.eq(sweep().events, 7 + 17)
            test.eq(fixture.seqs_of(pinned, DATABASE)[1], 51)
            test.eq(fixture.boundary_of(pinned, DATABASE), 50)
            test.eq(fixture.seqs_of(projected, DATABASE)[1], 61)
            test.eq(fixture.boundary_of(projected, DATABASE), 60)
        end)

        test.it("waits for the first event behind the hole to expire", function()
            local id = fixture.make_thread(DATABASE)
            fixture.exec([[INSERT INTO kickside_retention_policy (id,thread_id,event_hot_retention_days)
                VALUES ($1,$2,7)]], { uuid.v7(), id }, DATABASE)
            events(id, { 44, 45 }, 1)
            local result = sweep()
            test.eq(result.events, 0)
            test.eq(#fixture.seqs_of(id, DATABASE), 2)
            test.eq(fixture.boundary_of(id, DATABASE), 0)
            local wait_ms = result.deadline_ms - now_ms()
            test.is_true(wait_ms > 6 * DAY_MS - 60000 and wait_ms <= 6 * DAY_MS + 1000, tostring(wait_ms))
        end)

        test.it("leaves a thread alone while its retention is off", function()
            local id = thread_from_age_only_sweep()
            fixture.exec("INSERT INTO kickside_retention_policy (id,thread_id,enabled) VALUES ($1,$2,"
                .. (scratch.postgres() and "FALSE" or "0") .. ")", { uuid.v7(), id }, DATABASE)
            local result = sweep()
            test.eq(result.events, 0)
            test.is_nil(result.deadline_ms)
            local alone, err = sweeper.run_for_thread(assert(db), id)
            test.is_nil(err, tostring(err))
            test.eq((alone :: table).events, 0)
            test.eq(#fixture.seqs_of(id, DATABASE), 457)
        end)

        test.it("prunes the aged prefix of a continuous thread and waits for the rest", function()
            local id = fixture.make_thread(DATABASE)
            events(id, fixture.range(1, 5), 60)
            events(id, fixture.range(6, 8), 1)
            test.eq(sweep().events, 5)
            test.eq(fixture.seqs_of(id, DATABASE)[1], 6)
            test.eq(fixture.boundary_of(id, DATABASE), 5)
            local rest = sweep()
            test.eq(rest.events, 0)
            test.is_true(rest.deadline_ms > now_ms())
        end)

        test.it("drains a backlog behind a hole in short transactions", function()
            local id = fixture.make_thread(DATABASE)
            fixture.add_bulk_events(id, 6044, 60, DATABASE)
            fixture.exec("DELETE FROM kickside_event WHERE thread_id=$1 AND seq<=44", { id }, DATABASE)
            local real = assert(db) :: any
            local left: { integer } = {}
            local function count(): integer
                local rows = assert(real:query("SELECT COUNT(*) AS n FROM kickside_event WHERE thread_id=$1", { id }))
                return math.floor(tonumber(rows[1].n) :: number)
            end
            -- Each prune transaction locks the thread row from begin to commit.
            local counting = overriding(real, {
                begin = function(_: any): (any, any)
                    left[#left + 1] = count()
                    return real:begin()
                end,
            })
            local passes = {}
            for pass = 1, 2 do
                local result, err = sweeper.run(counting, {})
                test.is_nil(err, tostring(err))
                passes[pass] = (result :: table).events
            end
            left[#left + 1] = count()
            test.eq(passes[1], 5000)
            test.eq(passes[2], 1000)
            test.eq(fixture.boundary_of(id, DATABASE), 6044)
            for index = 2, #left do
                test.is_true(left[index - 1] - left[index] <= prune.MAX_LOCK_BATCH,
                    "one transaction deletes " .. tostring(left[index - 1] - left[index]))
            end
        end)

        test.it("finds the first event of each thread with one index seek", function()
            thread_from_age_only_sweep()
            local postgres = scratch.postgres()
            local lines: { string } = {}
            local seeks = 0
            -- The plan is read where the statement runs: PostgreSQL uses a read
            -- transaction with its own planner settings.
            local function watched(real: any): any
                return overriding(real, {
                    begin = function(_: any): (any, any)
                        local tx, err = real:begin()
                        return tx and watched(tx), err
                    end,
                    query = function(_: any, statement: string, params: any): (any, any)
                        if #lines == 0 and statement:find("head_blocked", 1, true) then
                            local plan = assert(real:query((postgres and "EXPLAIN " or "EXPLAIN QUERY PLAN ") .. statement,
                                params or {}))
                            for _, row in ipairs(plan :: { table }) do
                                local line = tostring(postgres and row["QUERY PLAN"] or row.detail)
                                lines[#lines + 1] = line
                                if line:find("uq_kickside_event_thread_seq", 1, true) then seeks = seeks + 1 end
                            end
                        end
                        return real:query(statement, params or {})
                    end,
                })
            end
            local _, err = sweeper.run(watched(assert(db)), {})
            test.is_nil(err, tostring(err))
            local text = table.concat(lines, "\n")
            test.eq(seeks, 1, text)
            test.is_nil(text:find("Seq Scan on kickside_event", 1, true), text)
            test.is_nil(text:find("SCAN e", 1, true), text)
        end)
    end)
end

return test.run_cases(define_tests)
