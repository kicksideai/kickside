-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Jobs that hold a slot for long and ordinary jobs run in separate slots: each
-- kind starts at once while the other keeps all of its slots busy, and work both
-- wait on still runs.
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local registry = require("registry")
local process = require("process")
local channel = require("channel")
local jobs = require("jobs")
local config = require("config")

local AWAITED = "app:awaited_job_probe"
local ORDINARY = "app:awaiting_job_probe"
local DEDICATED = "app:dedicated_awaiting_job_probe"
local RECLASSIFIED = "app:reclassified_awaiting_job_probe"
local LONG_JOBS = 10

local function query(statement: string, params: table): table[]
    local db, db_err = sql.get("app:db")
    if db_err or not db then error("dedicated slots test: db unavailable: " .. tostring(db_err)) end
    local rows, query_err = db:query(statement, params)
    db:release()
    if query_err then error("dedicated slots test: query failed: " .. tostring(query_err)) end
    return rows or {}
end

local function count(owner_id: string, status: string): integer
    local rows = query("SELECT COUNT(*) AS n FROM kickside_job WHERE owner_kind='test' AND owner_id=$1 AND status=$2",
        { owner_id, status })
    return math.floor(tonumber(rows[1].n) or 0) :: integer
end

local function wait_until(fn: () -> boolean, ms: integer): boolean
    local waited = 0
    while waited <= ms do
        if fn() then return true end
        time.sleep("50ms")
        waited = waited + 50
    end
    return false
end

local function enqueue(owner_id: string, job_type: string, payload: table): ()
    local queued, err = jobs.enqueue({ namespace = "dedicated-slots-test", scope = owner_id,
        owner_locator = { kind = "test", id = owner_id }, key = uuid.v7(),
        job_type = job_type, immutable_payload = payload })
    if err or not queued then error("enqueue " .. job_type .. " failed: " .. tostring(err)) end
end

local function stop(pid: string): ()
    local events = process.events()
    process.cancel(pid, "5s")
    local deadline = time.after("15s")
    while true do
        local got = channel.select({ events:case_receive(), deadline:case_receive() })
        if got.channel ~= events then error("the jobs worker pool did not stop") end
        local event = got.value
        if type(event) == "table" and event.kind == process.event.EXIT and tostring(event.from) == pid then return end
    end
end

local function define_tests()
    test.describe("jobs dedicated slots", function()
        local original: any = nil
        local pool: string? = nil
        local held: { string } = {}
        local function register(job_type: string, class: string): ()
            local probe = assert(registry.get(ORDINARY))
            local entry = { id = job_type, kind = probe.kind, data = probe.data,
                meta = { type = "test_helper", job_class = class,
                    comment = "A job that holds its worker until the job it names is done." } }
            local changes = assert(registry.snapshot()):changes()
            if registry.get(job_type) then changes:update(entry) else changes:create(entry) end
            assert(changes:apply())
        end
        test.before_all(function() original = assert(registry.current_version()) end)
        test.after_each(function()
            for _, release in ipairs(held) do
                if count(release, "done") == 0 then enqueue(release, AWAITED, {}) end
            end
            held = {}
            local idle = wait_until(function(): boolean
                return #query("SELECT id FROM kickside_job WHERE owner_kind='test' AND owner_id LIKE 'holding-%' AND status<>'done' LIMIT 1", {}) == 0
            end, 20000)
            if pool then stop(pool); pool = nil end
            test.is_true(idle, "released long jobs finish")
        end)
        test.after_all(function()
            if original then assert(registry.apply_version(original)) end
        end)

        -- hold(type, slots) queues more long jobs than the kind has slots and
        -- waits until they occupy exactly its slots.
        local function hold(job_type: string, slots: integer, release: string): string
            local owner = "holding-" .. uuid.v7()
            held[#held + 1] = release
            for _ = 1, LONG_JOBS do enqueue(owner, job_type, { awaited_owner = release, wait_ms = 60000 }) end
            test.is_true(wait_until(function(): boolean return count(owner, "running") == slots end, 15000),
                "long jobs of a kind fill its slots, running=" .. tostring(count(owner, "running")))
            return owner
        end
        local function start(slots: integer): string
            local pid, err = process.spawn_monitored("app:jobs_sized_pool_root", "app:processes", slots)
            if err or not pid then error("jobs worker pool spawn failed: " .. tostring(err)) end
            pool = tostring(pid)
            -- A finished awaited job lets short jobs of either kind end at once.
            local done = "finished-" .. uuid.v7()
            enqueue(done, AWAITED, {})
            test.is_true(wait_until(function(): boolean return count(done, "done") == 1 end, 15000), "the pool runs jobs")
            return done
        end

        test.it("adds dedicated slots to a running pool when a dedicated job type is registered", function()
            local done = start(1)
            local release = "release-" .. uuid.v7()
            local holders = hold(ORDINARY, 1, release)
            register(DEDICATED, "dedicated")
            local short = "short-" .. uuid.v7()
            enqueue(short, DEDICATED, { awaited_owner = done, wait_ms = 1000 })
            test.is_true(wait_until(function(): boolean return count(short, "done") == 1 end, 5000),
                "the dedicated job starts beside a busy general slot")
            enqueue(release, AWAITED, {})
            test.is_true(wait_until(function(): boolean return count(holders, "done") == LONG_JOBS end, 15000))
        end)

        test.it("keeps running jobs and the slots of every class when their type becomes dedicated", function()
            local slots = 2
            local policy = assert(config.policy())
            local reserved = math.floor(tonumber(policy.worker_awaited_slots) or 0) :: integer
            register(RECLASSIFIED, "awaited")
            local done = start(slots)
            local release = "release-" .. uuid.v7()
            local holders = hold(RECLASSIFIED, slots + reserved, release)
            local function runs(): { [string]: string }
                local out: { [string]: string } = {}
                for _, row in ipairs(query("SELECT id, execution_seq FROM kickside_job"
                        .. " WHERE owner_kind='test' AND owner_id=$1 AND status='running'", { holders })) do
                    out[tostring(row.id)] = tostring(row.execution_seq)
                end
                return out
            end
            local before = runs()

            register(RECLASSIFIED, "dedicated")
            local short = "short-" .. uuid.v7()
            for _ = 1, 2 * slots do enqueue(short, ORDINARY, { awaited_owner = done, wait_ms = 1000 }) end
            test.is_true(wait_until(function(): boolean return count(short, "done") == 2 * slots end, 5000),
                "ordinary jobs start beside the reclassified ones, done=" .. tostring(count(short, "done")))
            local after = runs()
            for id, run in pairs(before) do test.eq(after[id], run, "a running job keeps its run") end
            test.eq(count(holders, "running"), slots + reserved, "no further job of the type starts above its slots")

            -- The running jobs above the class's slots occupy ordinary ones, so with the
            -- rest of those held as well the job all of them wait on still runs.
            local others = hold(ORDINARY, slots - reserved, release)
            enqueue(release, AWAITED, {})
            test.is_true(wait_until(function(): boolean
                return count(holders, "done") == LONG_JOBS and count(others, "done") == LONG_JOBS
            end, 20000), "every job finishes")

            -- Each class has exactly its own slots afterwards.
            local next_release = "release-" .. uuid.v7()
            hold(RECLASSIFIED, slots, next_release)
            hold(ORDINARY, slots, next_release)
        end)

        for _, slots in ipairs({ 1, 2, 4 }) do
            for _, case in ipairs({ { busy = DEDICATED, due = ORDINARY, title = "ordinary jobs while ten long dedicated jobs are due" },
                    { busy = ORDINARY, due = DEDICATED, title = "a dedicated job while ten long ordinary jobs are due" } }) do
                test.it("starts " .. case.title .. ", general slots " .. tostring(slots), function()
                    local done = start(slots)
                    local release = "release-" .. uuid.v7()
                    local holders = hold(case.busy, slots, release)
                    local short = "short-" .. uuid.v7()
                    for _ = 1, 2 * slots do enqueue(short, case.due, { awaited_owner = done, wait_ms = 1000 }) end
                    test.is_true(wait_until(function(): boolean return count(short, "done") == 2 * slots end, 5000),
                        "short jobs finish beside busy slots of the other kind, done=" .. tostring(count(short, "done")))
                    test.eq(count(holders, "running"), slots, "the long jobs keep their own slots only")

                    -- With every slot of both kinds held, the job they wait on runs in its reserved slot.
                    local others = hold(case.due, slots, release)
                    test.eq(count(holders, "running"), slots)
                    enqueue(release, AWAITED, {})
                    test.is_true(wait_until(function(): boolean
                        return count(holders, "done") == LONG_JOBS and count(others, "done") == LONG_JOBS
                    end, 20000), "every long job finishes once the job it waits on is done")
                end)
            end
        end
    end)
end

return test.run_cases(define_tests)
