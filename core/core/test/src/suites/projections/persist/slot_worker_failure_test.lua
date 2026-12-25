local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local writer = require("writer")
local apply = require("apply")
local invoke = require("invoke")
local claim = require("claim")
local job_lifecycle = require("job_lifecycle")
local worker_completion = require("worker_completion")

local function thread_with_event(db: sql.DB): string
    local id = uuid.v7()
    local _, thread_err = db:execute(
        "INSERT INTO kickside_thread (id,thread_class,component_id,event_count) VALUES ($1,'test','',1)",
        { id })
    if thread_err then error("thread insert failed: " .. tostring(thread_err)) end
    local _, event_err = db:execute(
        "INSERT INTO kickside_event (id,thread_id,type,role,body,seq) VALUES ($1,$2,'test:event','user','{}',1)",
        { uuid.v7(), id })
    if event_err then error("event insert failed: " .. tostring(event_err)) end
    return id
end

local function claim_slot(job_id: string): table
    local db = assert(sql.get("app:db"))
    local dbtype = tostring(db:type())
    local _, due_err = db:execute(
        "UPDATE kickside_job SET scheduled_at=created_at WHERE id=$1 AND status='pending'",
        { job_id })
    if due_err then db:release(); error("slot due update failed: " .. tostring(due_err)) end
    local batch, claim_err = claim.claim_batch(db, dbtype, 16, nil, nil)
    db:release()
    if claim_err then error("claim failed: " .. tostring(claim_err)) end
    for _, row in ipairs(batch or {}) do
        if row.id == job_id then return row end
    end
    error("projection slot is not claimed")
end

local function input_for(job: table, cursor_id: string): table
    return {
        job = {
            id = job.id,
            lease_token = job.lease_token,
            execution_seq = tonumber(job.execution_seq),
            attempts = tonumber(job.attempts),
        },
        payload = { cursor_id = cursor_id },
    }
end

local function read(db: sql.DB, statement: string, args: { any }): table
    local rows, err = db:query(statement, args)
    if err or not rows or not rows[1] then error("read failed: " .. tostring(err)) end
    return rows[1] :: table
end

local function cleanup(thread_id: string, projection_id: string)
    local db = assert(sql.get("app:db"))
    writer.remove_projection(db, thread_id, { projection_id = projection_id })
    db:execute("DELETE FROM kickside_thread WHERE id=$1", { thread_id })
    db:release()
end

local function run_slot_attempt(job_id: string, cursor_id: string): (table?, error?, table)
    local job = claim_slot(job_id)
    local db = assert(sql.get("app:db"))
    local dbtype = tostring(db:type())
    local run, run_start_err = job_lifecycle.start_job_run(db, dbtype, job, "slot-worker-failure-test",
        tonumber(job.attempts) :: integer)
    db:release()
    if run_start_err or not run then error("start_job_run failed: " .. tostring(run_start_err)) end
    local result, run_err = invoke.run(input_for(job, cursor_id))
    if run_err then
        db = assert(sql.get("app:db"))
        dbtype = tostring(db:type())
        local fin_err = job_lifecycle.finalize_job_run(db, dbtype, run, "failed", {}, {}, tostring(run_err))
        local failure_class = worker_completion.failure_class_for(run_err, true)
        local fail_err = job_lifecycle.fail_job(db, job, dbtype, tostring(run_err), failure_class)
        db:release()
        if fin_err then error("finalize_job_run failed: " .. tostring(fin_err)) end
        if fail_err then error("fail_job failed: " .. tostring(fail_err)) end
    end
    return result, run_err, job
end

local function define_tests()
    test.describe("projection worker failure lifecycle", function()
        test.it("invalidates and parks a refusing proc worker with non-retryable error", function()
            local db = assert(sql.get("app:db"))
            local thread_id = thread_with_event(db)
            local registered, reg_err = writer.register_projection(db, thread_id, {
                kind = "refusing-proc-batch",
                projection_key = "refusing-proc-batch",
                worker_ref = "proc://app:test_refusing_proc_worker",
                system_identity = true,
            })
            db:release()
            test.is_nil(reg_err, tostring(reg_err))
            test.not_nil(registered)
            local cursor_id = tostring((registered :: table).cursor_id)
            local job_id = tostring((registered :: table).job_id)
            local projection_id = tostring((registered :: table).projection_id)

            local open_db: sql.DB? = nil
            local ok, body_err = pcall(function()
                local result, run_err = run_slot_attempt(job_id, cursor_id)
                test.is_nil(run_err, tostring(run_err))
                test.not_nil(result)
                test.is_true((result :: table).self_completed)
                test.is_true((result :: table).invalid)

                open_db = assert(sql.get("app:db"))
                local handle = open_db :: sql.DB
                local cursor = read(handle, "SELECT last_seq, status, last_error FROM kickside_projection_cursor WHERE id=$1",
                    { cursor_id })
                test.eq(tonumber(cursor.last_seq), 0)
                test.eq(cursor.status, "invalid")
                test.contains(tostring(cursor.last_error), "worker refused the batch")

                local runs, runs_err = handle:query("SELECT status, error_text FROM kickside_job_run WHERE job_id=$1",
                    { job_id })
                test.is_nil(runs_err, tostring(runs_err))
                test.not_nil(runs)
                test.is_true(#(runs :: table[]) >= 1)
                for _, row in ipairs(runs :: table[]) do
                    test.eq(row.status, "failed")
                    test.contains(tostring(row.error_text), "worker refused the batch")
                end

                local slot = read(handle, "SELECT status, scheduled_at, last_error FROM kickside_job WHERE id=$1",
                    { job_id })
                test.eq(slot.status, "pending")
                test.is_nil(slot.scheduled_at)
                test.contains(tostring(slot.last_error), "worker refused the batch")
                handle:release()
                open_db = nil
            end)
            if open_db then (open_db :: sql.DB):release() end
            cleanup(thread_id, projection_id)
            if not ok then error(body_err) end
        end)

        test.it("classifies raised deterministic and infrastructure worker errors on projection slots", function()
            for _, case in ipairs({
                {
                    kind = errors.INVALID,
                    retryable = false,
                    message = "projection worker boom",
                    deterministic = true,
                },
                {
                    kind = errors.UNAVAILABLE,
                    retryable = true,
                    message = "database unavailable",
                    deterministic = false,
                },
            }) do
                local db = assert(sql.get("app:db"))
                local thread_id = thread_with_event(db)
                local registered, reg_err = writer.register_projection(db, thread_id, {
                    kind = "raising-" .. (case.deterministic and "deterministic" or "infrastructure"),
                    worker_ref = "func://app:test_raising_worker",
                    system_identity = true,
                    worker_config = {
                        kind = case.kind,
                        retryable = case.retryable,
                        message = case.message,
                    },
                })
                test.is_nil(reg_err, tostring(reg_err))
                test.not_nil(registered)
                local cursor_id = tostring((registered :: table).cursor_id)
                local job_id = tostring((registered :: table).job_id)
                local projection_id = tostring((registered :: table).projection_id)
                if not case.deterministic then
                    test.is_nil(select(2, db:execute("UPDATE kickside_job SET max_attempts=1 WHERE id=$1", { job_id })))
                end
                db:release()

                local open_db: sql.DB? = nil
                local ok, body_err = pcall(function()
                    local result, run_err = run_slot_attempt(job_id, cursor_id)
                    if case.deterministic then
                        test.is_nil(run_err, tostring(run_err))
                        test.not_nil(result)
                        test.is_true((result :: table).self_completed)
                        test.is_true((result :: table).invalid)
                    else
                        test.is_nil(result)
                        test.not_nil(run_err)
                        test.eq((run_err :: error):kind(), errors.UNAVAILABLE)
                        test.is_true((run_err :: error):retryable())
                        test.contains(tostring(run_err), case.message)
                    end

                    open_db = assert(sql.get("app:db"))
                    local handle = open_db :: sql.DB
                    local cursor = read(handle,
                        "SELECT status, last_seq, last_error FROM kickside_projection_cursor WHERE id=$1",
                        { cursor_id })
                    local slot = read(handle,
                        "SELECT status, scheduled_at, attempts, max_attempts, execution_seq, last_error FROM kickside_job WHERE id=$1",
                        { job_id })
                    handle:release()
                    open_db = nil

                    test.eq(tonumber(cursor.last_seq), 0)
                    test.eq(slot.status, "pending")
                    test.contains(tostring(cursor.last_error), case.message)
                    test.contains(tostring(slot.last_error), case.message)
                    if case.deterministic then
                        test.eq(cursor.status, "invalid")
                        test.is_nil(slot.scheduled_at)
                        test.eq(tonumber(slot.execution_seq), 1)
                    else
                        test.eq(cursor.status, "active")
                        test.is_true(tonumber(slot.attempts) >= tonumber(slot.max_attempts))
                        test.not_nil(slot.scheduled_at)
                    end
                end)
                if open_db then (open_db :: sql.DB):release() end
                cleanup(thread_id, projection_id)
                if not ok then error(body_err) end
            end
        end)

        test.it("retries a projection slot when Core output append hits a rolled-back SQL trigger error", function()
            local output_type = "kickside.test:trigger_fault_output"
            local db = assert(sql.get("app:db"))
            local dbtype = tostring(db:type())
            local postgres = dbtype == sql.type.POSTGRES
            local thread_id = thread_with_event(db)
            local registered, reg_err = writer.register_projection(db, thread_id, {
                kind = "trigger-fault-retry",
                projection_key = "trigger-fault-retry",
                worker_ref = "func://app:test_count_worker",
                events = { input = { { type = "test:event" } } },
                system_identity = true,
                worker_config = {
                    append_test_event = {
                        when_to_seq = 1,
                        event_type = output_type,
                        external_id = "trigger-fault-1",
                    },
                },
            })
            db:release()
            test.is_nil(reg_err, tostring(reg_err))
            test.not_nil(registered)
            local cursor_id = tostring((registered :: table).cursor_id)
            local job_id = tostring((registered :: table).job_id)
            local projection_id = tostring((registered :: table).projection_id)

            local function set_trigger(enabled: boolean)
                local handle = assert(sql.get("app:db"))
                local ok_trig, trig_err = pcall(function()
                    local cond = "NEW.thread_id = '" .. thread_id .. "' AND NEW.type = '" .. output_type .. "'"
                    if enabled then
                        if postgres then
                            assert(handle:execute([[CREATE OR REPLACE FUNCTION core_slot_test_fault() RETURNS trigger AS $$
                                BEGIN RAISE EXCEPTION 'fixture blocks projection output'; END; $$ LANGUAGE plpgsql]]))
                            assert(handle:execute("CREATE TRIGGER core_slot_test_fault BEFORE INSERT ON kickside_event FOR EACH ROW WHEN ("
                                .. cond .. ") EXECUTE FUNCTION core_slot_test_fault()"))
                        else
                            assert(handle:execute("CREATE TRIGGER core_slot_test_fault BEFORE INSERT ON kickside_event WHEN "
                                .. cond .. " BEGIN SELECT RAISE(ABORT, 'fixture blocks projection output'); END"))
                        end
                    else
                        assert(handle:execute("DROP TRIGGER IF EXISTS core_slot_test_fault" .. (postgres and " ON kickside_event" or "")))
                        if postgres then assert(handle:execute("DROP FUNCTION IF EXISTS core_slot_test_fault()")) end
                    end
                end)
                handle:release()
                if not ok_trig then error(trig_err) end
            end

            local open_db: sql.DB? = nil
            local ok, body_err = pcall(function()
                set_trigger(true)
                local result, run_err = run_slot_attempt(job_id, cursor_id)
                test.is_nil(result)
                test.not_nil(run_err)
                test.contains(tostring(run_err), "fixture blocks projection output")
                if not postgres then
                    test.is_true((run_err :: error):retryable())
                end

                open_db = assert(sql.get("app:db"))
                local handle = open_db :: sql.DB
                local cursor = read(handle,
                    "SELECT status, last_seq, last_error FROM kickside_projection_cursor WHERE id=$1",
                    { cursor_id })
                local slot = read(handle,
                    "SELECT status, scheduled_at, attempts, last_error FROM kickside_job WHERE id=$1",
                    { job_id })
                local outputs, out_err = handle:query(
                    "SELECT id FROM kickside_event WHERE thread_id=$1 AND type=$2",
                    { thread_id, output_type })
                handle:release()
                open_db = nil
                test.is_nil(out_err, tostring(out_err))
                test.eq(cursor.status, "active")
                test.eq(tonumber(cursor.last_seq), 0)
                test.contains(tostring(cursor.last_error), "fixture blocks projection output")
                test.eq(slot.status, "pending")
                test.is_true(tonumber(slot.attempts) > 0)
                test.not_nil(slot.scheduled_at)
                test.eq(#(outputs :: table[]), 0)

                set_trigger(false)
                local recovered, recover_err = run_slot_attempt(job_id, cursor_id)
                test.is_nil(recover_err, tostring(recover_err))
                test.not_nil(recovered)
                test.is_true((recovered :: table).self_completed)

                open_db = assert(sql.get("app:db"))
                handle = open_db :: sql.DB
                local cursor_after = read(handle,
                    "SELECT status, last_seq FROM kickside_projection_cursor WHERE id=$1",
                    { cursor_id })
                local outputs_after, out_after_err = handle:query(
                    "SELECT id FROM kickside_event WHERE thread_id=$1 AND type=$2",
                    { thread_id, output_type })
                handle:release()
                open_db = nil
                test.is_nil(out_after_err, tostring(out_after_err))
                test.eq(cursor_after.status, "active")
                test.eq(tonumber(cursor_after.last_seq), 1)
                test.eq(#(outputs_after :: table[]), 1)
            end)
            if open_db then (open_db :: sql.DB):release() end
            pcall(set_trigger, false)
            cleanup(thread_id, projection_id)
            if not ok then error(body_err) end
        end)

        test.it("promotes missing-table SQL driver errors to retryable while preserving non-SQL errors", function()
            local db = assert(sql.get("app:db"))
            local _, sql_err = db:query("SELECT 1 FROM nonexistent_core_projection_table_xyz", {})
            db:release()
            test.not_nil(sql_err)
            local promoted = apply.retryable_storage_error(sql_err :: error)
            test.is_true(promoted:retryable())
            test.eq(worker_completion.failure_class_for(promoted, true), "infrastructure")

            local worker_err = errors.new({
                kind = errors.INTERNAL,
                retryable = false,
                message = "worker refused the batch",
            })
            local kept = apply.retryable_storage_error(worker_err)
            test.is_false(kept:retryable())
            test.eq(worker_completion.failure_class_for(kept, true), "deterministic")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
