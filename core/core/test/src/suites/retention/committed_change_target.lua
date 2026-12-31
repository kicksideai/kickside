-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Commits one retention change in the caller's frame.
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local threads_writer = require("threads_writer")
local teardown = require("teardown")
local projections = require("projections")
local apply = require("apply")
local claim = require("claim")
local clock = require("clock")
local pin = require("pin")
local receipts = require("receipts")
local retention_repo = require("retention_repo")

local operations: { [string]: (sql.DB, table) -> (any, error?) } = {}

function operations.append(db: sql.DB, args: table): (any, error?)
    return threads_writer.ingest_events_batch(db, args.thread_id, {system = true, events = args.events})
end

function operations.policy(db: sql.DB, args: table): (any, error?)
    return retention_repo.upsert(db, args.thread_id, {event_hot_retention_days = 1})
end

function operations.pin_raise(db: sql.DB, args: table): (any, error?)
    local raised, err, notify_err = pin.pin_raise(db, {thread_id = args.thread_id, consumer_key = "consumer",
        expected_pin_generation = args.pin_generation, new_cursor = 3})
    if not raised then return nil, err end
    return {cursor_seq = raised.cursor_seq, notify_error = notify_err and tostring(notify_err)}, err
end

function operations.pin_release(db: sql.DB, args: table): (any, error?)
    return pin.pin_release(db, {thread_id = args.thread_id, consumer_key = "consumer",
        expected_pin_generation = args.pin_generation, terminal_op_id = "terminal"})
end

function operations.projection_reset(db: sql.DB, args: table): (any, error?)
    return projections.register_projection(db, args.thread_id, {kind = "committed-change",
        worker_ref = "func://app:test_count_worker", system_identity = true, reset = true, start_seq = 3})
end

function operations.projection_remove(db: sql.DB, args: table): (any, error?)
    return projections.remove_projection(db, args.thread_id, {projection_id = args.projection_id})
end

function operations.projection_apply(db: sql.DB, args: table): (any, error?)
    local dbtype = tostring(db:type())
    local tx = assert(db:begin())
    local token = uuid.v7()
    local leased, lease_err = claim.lease_row(tx, dbtype, args.job_id, token,
        clock.format(time.now():add("1m"), dbtype), clock.now(dbtype))
    if not leased then
        tx:rollback()
        error("projection slot is not pending: " .. tostring(lease_err))
    end
    assert(tx:commit())
    local snapshot = assert(db:query("SELECT * FROM kickside_projection_cursor WHERE id=$1", {args.cursor_id}))[1]
    snapshot.body = {}
    return apply.advance("app:db", {id = args.job_id, lease_token = token, execution_seq = leased.execution_seq,
        attempts = leased.attempts}, snapshot, 3, {})
end

function operations.teardown(db: sql.DB, args: table): (any, error?)
    return teardown.purge_thread(db, args.source_id)
end

function operations.receipt(_db: sql.DB, args: table): (any, error?)
    return receipts.resolve_pending({sink_id = args.sink_id, idempotency_key = "key", config = {},
        completed_at = "2000-01-01T00:00:00Z", reconcile_binding = {lookup = function(_request: table): (table, error?)
            return {state = args.state, dest_refs = {}, outcome = {}}, nil
        end}})
end

local function run(args: table): (any, error?)
    local operation = operations[args.operation]
    if not operation then error("unknown committed change: " .. tostring(args.operation)) end
    local db = assert(sql.get("app:db"))
    local result, err = operation(db, args)
    db:release()
    return result, err
end

return {run = run}
