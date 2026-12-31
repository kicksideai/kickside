-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A committed change is answered as saved while the retention notification
-- fails. The running service collects its rows in the next rotation, which an
-- armed timer or a later notification starts.
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local funcs = require("funcs")
local security = require("security")
local time = require("time")
local channel = require("channel")
local fixture = require("fixture")
local service = require("service")
local retention_repo = require("retention_repo")
local projections = require("projections")
local pin = require("pin")
local receipts = require("receipts")

type Subject = { threads: { string }, args: table, held: integer, stored: integer, saved: (table) -> (), rows: () -> integer }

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

local function make_thread(db: sql.DB, stamps: { string }): string
    local id = uuid.v7()
    execute(db, "INSERT INTO kickside_thread (id,thread_class,component_id,event_count) VALUES ($1,'committed_change',$2,$3)",
        {id, id, #stamps})
    for seq, stamp in ipairs(stamps) do
        execute(db, [[INSERT INTO kickside_event (id,thread_id,type,role,body,seq,created_at)
            VALUES ($1,$2,'test:event','user','{}',$3,$4)]], {uuid.v7(), id, seq, stamp})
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

-- The next notification in the mailbox, or nil. The boot provisioner declares the
-- retention of system threads while the suites run; a policy change of a thread
-- outside the running case is its message.
local function next_change(mailbox: any): any
    while true do
        local selected = channel.select({mailbox:case_receive(), default = true})
        if selected.default then return nil end
        local change = selected.value
        local own = change.kind ~= "thread_policy_changed"
        for _, id in ipairs(fixture.isolated_ids) do own = own or change.thread_id == id end
        if own then return change end
    end
end

-- Runs the service process over the given threads; before_select stands at its wait.
-- A pass publishes pending identity audits, whose own notifications are discarded first.
local function serve(threads: { string }, before_select: (integer?, any) -> any): ()
    fixture.isolated_ids = threads
    fixture.with_mailbox(function(mailbox)
        fixture.before_select = function(delay: integer?): any
            repeat until next_change(mailbox) == nil
            return before_select(delay, mailbox)
        end
        local _, err = service.main()
        test.is_nil(err, tostring(err))
    end)
end

local function assert_unnotified(mailbox: any): ()
    local change = next_change(mailbox)
    test.is_nil(change, "no notification reaches the service, got " .. tostring(change and change.kind))
end

local function held(operation: string, prepare: (sql.DB, string) -> table, saved: ((table) -> ())?): (sql.DB) -> Subject
    return function(db: sql.DB): Subject
        local id = make_thread(db, {AGED, AGED, AGED})
        local prepared = prepare(db, id)
        return {threads = {id}, held = 3, stored = 3, args = {operation = operation, thread_id = id,
            pin_generation = prepared.pin_generation, projection_id = prepared.projection_id,
            cursor_id = prepared.cursor_id, job_id = prepared.job_id},
            saved = saved or function(result: table): () test.not_nil(result) end,
            rows = function(): integer return events(db, id) end}
    end
end

local function pinned(db: sql.DB, id: string): table return {pin_generation = lower(db, id)} end

local function receipt(state: string, stored: integer): (sql.DB) -> Subject
    return function(db: sql.DB): Subject
        local sink = "committed-change:" .. uuid.v7()
        fixture.receipt_sink = sink
        local tx = assert(db:begin())
        local _, reserve_err = receipts.reserve(tx, {sink_id = sink, idempotency_key = "key", identity_key = sink,
            payload_hash = "hash", created_at = AGED, owner_locator = {kind = "test", id = sink}})
        test.is_nil(reserve_err, tostring(reserve_err))
        assert(tx:commit())
        return {threads = {make_thread(db, {})}, held = 1, stored = stored,
            args = {operation = "receipt", sink_id = sink, state = state},
            saved = function(result: table): ()
                test.eq(result.state, state == "settled_committed" and "committed" or "absent")
            end,
            rows = function(): integer
                return count(db, "SELECT sink_id FROM kickside_write_receipt WHERE sink_id=$1", sink)
            end}
    end
end

local cases: { { name: string, prepare: (sql.DB) -> Subject } } = {
    {name = "pin_raise", prepare = held("pin_raise", pinned)},
    {name = "pin_release", prepare = held("pin_release", pinned)},
    {name = "projection_reset", prepare = held("projection_reset", register)},
    {name = "projection_remove", prepare = held("projection_remove", register)},
    {name = "projection_apply", prepare = held("projection_apply", register)},
    {name = "policy", prepare = held("policy", function(db: sql.DB, id: string): table
        assert(retention_repo.upsert(db, id, {enabled = false}))
        return {}
    end, function(result: table): () test.eq(result.event_hot_retention_days, 1) end)},
    {name = "append", prepare = function(db: sql.DB): Subject
        local id = make_thread(db, {})
        return {threads = {id}, held = 0, stored = 1, args = {operation = "append", thread_id = id,
            events = {{type = "test:event", body_json = "{}", created_at = AGED}}},
            saved = function(result: table): () test.eq(result.inserted, 1) end,
            rows = function(): integer return events(db, id) end}
    end},
    {name = "teardown", prepare = function(db: sql.DB): Subject
        local source, subscriber = make_thread(db, {}), make_thread(db, {})
        execute(db, "INSERT INTO kickside_projection (id,thread_id,kind,body) VALUES ($1,$2,'committed-change',$3)",
            {uuid.v7(), source, '{"drop_notify":{"thread_id":"' .. subscriber .. '","type":"test:dropped"}}'})
        return {threads = {subscriber}, held = 0, stored = 1, args = {operation = "teardown", source_id = source},
            saved = function(result: table): ()
                test.is_true(result.purged)
                test.eq(result.notified[1], subscriber)
                store_aged(db, subscriber)
            end,
            rows = function(): integer return events(db, subscriber) end}
    end},
    {name = "receipt settled_committed", prepare = receipt("settled_committed", 1)},
    {name = "receipt settled_absent", prepare = receipt("settled_absent", 0)},
}

local function define_tests()
    test.describe("Committed change with a failed retention notification", function()
        test.before_each(function()
            fixture.reset()
            fixture.receipt_sink = "committed-change"
            fixture.at = assert(time.parse(time.RFC3339, "2025-01-01T00:00:00Z"))
        end)
        test.after_each(function()
            local db = assert(sql.get("app:db"))
            execute(db, "DELETE FROM kickside_thread WHERE thread_class='committed_change'", {})
            db:release()
        end)

        for _, case in ipairs(cases) do
            test.it(case.name .. " answers its saved result and the armed timer collects its rows", function()
                local db = assert(sql.get("app:db"))
                local subject = case.prepare(db)
                local due = fixture.now():add((60 - 7 * 86400) * time.SECOND):utc()
                local layout = tostring(db:type()) == sql.type.SQLITE and "2006-01-02 15:04:05.000000" or time.RFC3339
                subject.threads[#subject.threads + 1] = make_thread(db, {due:format(layout)})
                local waits = 0
                serve(subject.threads, function(delay: integer?, mailbox: any): any
                    waits = waits + 1
                    if waits > 1 then return nil end
                    test.eq(delay, 60001, "another thread's event arms the timer")
                    test.eq(subject.rows(), subject.held, "the boot pass keeps the held rows")
                    local result, err = commit(subject.args)
                    test.is_nil(err, tostring(err))
                    subject.saved(result)
                    assert_unnotified(mailbox)
                    test.eq(subject.rows(), subject.stored)
                    fixture.at = fixture.now():add(60001 * time.MILLISECOND)
                    return "timer"
                end)
                test.eq(waits, 2)
                test.eq(subject.rows(), 0)
                db:release()
            end)

            test.it(case.name .. " answers its saved result and the next notification collects its rows", function()
                local db = assert(sql.get("app:db"))
                local subject = case.prepare(db)
                local other = make_thread(db, {})
                local waits = 0
                serve(subject.threads, function(delay: integer?, mailbox: any): any
                    waits = waits + 1
                    if waits > 1 then return nil end
                    test.is_nil(delay, "the idle service arms no timer")
                    test.eq(subject.rows(), subject.held, "the boot pass keeps the held rows")
                    local result, err = commit(subject.args)
                    test.is_nil(err, tostring(err))
                    subject.saved(result)
                    assert_unnotified(mailbox)
                    test.eq(subject.rows(), subject.stored)
                    assert(retention_repo.upsert(db, other, {event_hot_retention_days = 1}))
                    return fixture.receive_wake(mailbox)
                end)
                test.eq(waits, 2)
                test.eq(subject.rows(), 0)
                db:release()
            end)
        end

        test.it("a pin raise reports its failed notification, and repeating the raise wakes the idle service", function()
            local db = assert(sql.get("app:db"))
            local id = make_thread(db, {AGED, AGED, AGED})
            local generation = lower(db, id)
            local waits = 0
            serve({id}, function(delay: integer?, mailbox: any): any
                waits = waits + 1
                if waits > 1 then return nil end
                test.is_nil(delay, "the pinned events arm no timer")
                local result, err = commit({operation = "pin_raise", thread_id = id, pin_generation = generation})
                test.is_nil(err, tostring(err))
                test.eq(result.cursor_seq, 3)
                test.not_nil(result.notify_error, "the caller learns that the service was not told")
                assert_unnotified(mailbox)
                local repeated, repeat_err, notify_err = pin.pin_raise(db, {thread_id = id, consumer_key = "consumer",
                    expected_pin_generation = generation, new_cursor = 3})
                test.is_nil(repeat_err, tostring(repeat_err))
                test.is_nil(notify_err, tostring(notify_err))
                test.eq(assert(repeated).cursor_seq, 3)
                local wake = fixture.receive_wake(mailbox)
                test.eq(wake.kind, "pin_advanced")
                return wake
            end)
            test.eq(waits, 2)
            test.eq(events(db, id), 0)
            db:release()
        end)

        test.it("a refused change answers its error and leaves the stored state", function()
            local db = assert(sql.get("app:db"))
            local id = make_thread(db, {AGED, AGED, AGED})
            local generation = lower(db, id)
            local other = make_thread(db, {})
            local waits = 0
            serve({id}, function(_delay: integer?, mailbox: any): any
                waits = waits + 1
                if waits == 1 then
                    local result, err = commit({operation = "pin_release", thread_id = id, pin_generation = generation + 1})
                    test.is_nil(result)
                    test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
                    assert_unnotified(mailbox)
                    assert(retention_repo.upsert(db, other, {event_hot_retention_days = 1}))
                    return fixture.receive_wake(mailbox)
                end
                if waits > 2 then return nil end
                test.eq(events(db, id), 3)
                test.eq(assert(pin.read(db, id, "consumer")).cursor_seq, 0)
                assert(pin.pin_release(db, {thread_id = id, consumer_key = "consumer",
                    expected_pin_generation = generation, terminal_op_id = "terminal"}))
                return fixture.receive_wake(mailbox)
            end)
            test.eq(waits, 3)
            test.eq(events(db, id), 0)
            db:release()
        end)
    end)
end

return {run = test.run_cases(define_tests)}
