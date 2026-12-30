-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A committed change is answered as saved while the retention notification
-- fails, and the next pass of the running service collects its rows.
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local funcs = require("funcs")
local security = require("security")
local process = require("process")
local retention_repo = require("retention_repo")
local runner = require("retention_runner")
local projections = require("projections")
local pin = require("pin")
local receipts = require("receipts")

local AGED = "2000-01-01T00:00:00Z"

local function execute(db: sql.DB, statement: string, params: table): ()
    local _, err = db:execute(statement, params)
    if err then error(tostring(err)) end
end

local function count(db: sql.DB, statement: string, id: string): integer
    return #(assert(db:query(statement, {id})) :: { table })
end

local function events(db: sql.DB, thread_id: string): integer
    return count(db, "SELECT id FROM kickside_event WHERE thread_id=$1", thread_id)
end

local function make_thread(db: sql.DB, aged_events: integer): string
    local id = uuid.v7()
    execute(db, "INSERT INTO kickside_thread (id,thread_class,component_id,event_count) VALUES ($1,'committed_change',$2,$3)",
        {id, id, aged_events})
    for seq = 1, aged_events do
        execute(db, [[INSERT INTO kickside_event (id,thread_id,type,role,body,seq,created_at)
            VALUES ($1,$2,'test:event','user','{}',$3,$4)]], {uuid.v7(), id, seq, AGED})
    end
    return id
end

-- Stored events are immutable, so an aged copy replaces the thread's one event.
local function store_aged(db: sql.DB, thread_id: string): ()
    local event = assert(db:query("SELECT id,type,role,body,seq FROM kickside_event WHERE thread_id=$1", {thread_id}))[1]
    execute(db, "DELETE FROM kickside_event WHERE id=$1", {event.id})
    execute(db, [[INSERT INTO kickside_event (id,thread_id,type,role,body,seq,created_at)
        VALUES ($1,$2,$3,$4,$5,$6,$7)]], {event.id, thread_id, event.type, event.role, event.body, event.seq, AGED})
end

local function register(db: sql.DB, thread_id: string): table
    return assert(projections.register_projection(db, thread_id, {kind = "committed-change",
        worker_ref = "func://app:test_count_worker", system_identity = true, start_seq = 0}))
end

local function lower(db: sql.DB, thread_id: string): integer
    return assert(pin.pin_lower(db, {thread_id = thread_id, consumer_key = "consumer", command_id = "command",
        command_generation = 1, target_cursor = 0})).pin_generation
end

-- Runs one operation in a frame whose retention notification is refused.
local function commit(args: table): (any, error?)
    local scope = assert(security.new_scope({assert(security.policy("app:test_scope_policy")),
        assert(security.policy("kickside.core.retention.pin_tests:notify_call_deny"))}))
    local caller = funcs.new():with_actor(security.new_actor("system:committed-change", {})):with_scope(scope)
    local _, refused = caller:call("kickside.core.retention.pin_tests:notifier_probe", {kind = "committed_change_test"})
    test.not_nil(refused, "the frame refuses the retention notification")
    return caller:call("kickside.core.retention.pin_tests:committed_change_target", args)
end

-- Completes one rotation the way an elapsed deadline starts it.
local function live_pass(db: sql.DB, traversal: table): ()
    for _ = 1, 1000 do
        local pass, err = runner.on_deadline(db, tostring(process.pid()), traversal)
        if err or not pass then error("retention pass failed: " .. tostring(err)) end
        if pass.deadline_ms ~= 0 and not pass.stats.needs_continue then return end
    end
    error("retention rotation does not complete")
end

local function started(db: sql.DB): table
    local traversal = {}
    local _, err = runner.recover(db, tostring(process.pid()), traversal)
    if err then error("retention recovery failed: " .. tostring(err)) end
    live_pass(db, traversal)
    return traversal
end

local held = {
    {operation = "pin_raise", prepare = function(db: sql.DB, id: string): table return {pin_generation = lower(db, id)} end},
    {operation = "pin_release", prepare = function(db: sql.DB, id: string): table return {pin_generation = lower(db, id)} end},
    {operation = "projection_reset", prepare = register},
    {operation = "projection_remove", prepare = register},
    {operation = "projection_apply", prepare = register},
}

local function define_tests()
    test.describe("Committed change with a failed retention notification", function()
        for _, case in ipairs(held) do
            test.it(case.operation .. " answers its saved result and a running service collects the events", function()
                local db = assert(sql.get("app:db"))
                local id = make_thread(db, 3)
                local prepared = case.prepare(db, id)
                local traversal = started(db)
                test.eq(events(db, id), 3, "the hold keeps the aged events")
                local result, err = commit({operation = case.operation, thread_id = id,
                    pin_generation = prepared.pin_generation, projection_id = prepared.projection_id,
                    cursor_id = prepared.cursor_id, job_id = prepared.job_id})
                test.is_nil(err, tostring(err))
                test.not_nil(result)
                live_pass(db, traversal)
                test.eq(events(db, id), 0)
                db:release()
            end)
        end

        test.it("append answers its saved result and a running service collects the event", function()
            local db = assert(sql.get("app:db"))
            local id = make_thread(db, 0)
            local traversal = started(db)
            local result, err = commit({operation = "append", thread_id = id,
                events = {{type = "test:event", body_json = "{}", created_at = AGED}}})
            test.is_nil(err, tostring(err))
            test.eq(result.inserted, 1)
            test.eq(events(db, id), 1)
            live_pass(db, traversal)
            test.eq(events(db, id), 0)
            db:release()
        end)

        test.it("a retention policy answers its saved result and a running service applies it", function()
            local db = assert(sql.get("app:db"))
            local id = make_thread(db, 3)
            assert(retention_repo.upsert(db, id, {enabled = false}))
            local traversal = started(db)
            test.eq(events(db, id), 3, "the disabled policy keeps the aged events")
            local result, err = commit({operation = "policy", thread_id = id})
            test.is_nil(err, tostring(err))
            test.eq(result.event_hot_retention_days, 1)
            live_pass(db, traversal)
            test.eq(events(db, id), 0)
            db:release()
        end)

        test.it("a thread purge answers its saved result and a running service collects the drop event", function()
            local db = assert(sql.get("app:db"))
            local source, subscriber = make_thread(db, 0), make_thread(db, 0)
            execute(db, "INSERT INTO kickside_projection (id,thread_id,kind,body) VALUES ($1,$2,'committed-change',$3)",
                {uuid.v7(), source, '{"drop_notify":{"thread_id":"' .. subscriber .. '","type":"test:dropped"}}'})
            local traversal = started(db)
            local result, err = commit({operation = "teardown", source_id = source})
            test.is_nil(err, tostring(err))
            test.is_true(result.purged)
            test.eq(result.notified[1], subscriber)
            test.eq(events(db, subscriber), 1)
            store_aged(db, subscriber)
            live_pass(db, traversal)
            test.eq(events(db, subscriber), 0)
            db:release()
        end)

        for _, state in ipairs({"settled_committed", "settled_absent"}) do
            test.it("a receipt " .. state .. " answers its saved result and leaves no expired row", function()
                local db = assert(sql.get("app:db"))
                local sink = "committed-change:" .. uuid.v7()
                local tx = assert(db:begin())
                local _, reserve_err = receipts.reserve(tx, {sink_id = sink, idempotency_key = "key", identity_key = sink,
                    payload_hash = "hash", created_at = AGED, owner_locator = {kind = "test", id = sink}})
                test.is_nil(reserve_err, tostring(reserve_err))
                assert(tx:commit())
                local traversal = started(db)
                local rows = "SELECT sink_id FROM kickside_write_receipt WHERE sink_id=$1"
                test.eq(count(db, rows, sink), 1, "a pending receipt stays")
                local result, err = commit({operation = "receipt", sink_id = sink, state = state})
                test.is_nil(err, tostring(err))
                test.eq(result.state, state == "settled_committed" and "committed" or "absent")
                live_pass(db, traversal)
                test.eq(count(db, rows, sink), 0)
                db:release()
            end)
        end

        test.it("a refused change answers its error and leaves the stored state", function()
            local db = assert(sql.get("app:db"))
            local id = make_thread(db, 3)
            local generation = lower(db, id)
            local traversal = started(db)
            local result, err = commit({operation = "pin_release", thread_id = id, pin_generation = generation + 1})
            test.is_nil(result)
            test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
            live_pass(db, traversal)
            test.eq(events(db, id), 3)
            assert(pin.pin_release(db, {thread_id = id, consumer_key = "consumer",
                expected_pin_generation = generation, terminal_op_id = "terminal"}))
            live_pass(db, traversal)
            test.eq(events(db, id), 0)
            db:release()
        end)
    end)
end

return {run = test.run_cases(define_tests)}
