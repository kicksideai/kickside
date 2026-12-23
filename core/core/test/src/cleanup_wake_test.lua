local deletion_worker = require("deletion_worker")
local test = require("test")
local fixture = require("fixture")
local sql = require("sql")
local uuid = require("uuid")
local teardown = require("teardown")
local notifier = require("notifier")
local component = require("component")
local funcs = require("funcs")
local json = require("json")
local jobs = require("jobs")
return { run = test.run_cases(function()
    test.describe("Thread cleanup continuation wake", function()
        test.it("publishes committed bounded cleanup to its durable owner", function()
            local f = fixture.new()
            local thread, create_err = f.as_owner("create", { thread_class = "cleanup-wake" })
            test.is_nil(create_err, tostring(create_err))
            local id = thread.thread_id or thread.id
            local db, open_err = sql.get("app:db")
            test.is_nil(open_err)
            for i = 1, 105 do
                local _, insert_err = db:execute("INSERT INTO kickside_projection (id,thread_id,kind,body,state,last_event_seq,created_at,updated_at)"
                    .. " VALUES ($1,$2,$3,'{}','valid',0,$4,$4)",
                    { uuid.v4(), id, "wake-" .. tostring(i), "2026-01-01T00:00:00Z" })
                test.is_nil(insert_err)
            end
            notifier.reset()
            local result, err = teardown.purge_thread(db, id)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.CONFLICT))
            test.is_true(err:details().cleanup_pending)
            local change = notifier.last()
            test.not_nil(change, "a committed pending page wakes its durable cleanup owner")
            test.eq(change.kind, "cleanup_pending")
            test.eq(change.owner_locator.kind, "component")
            test.eq(change.owner_locator.id, id)
            db:release()
            local ok, cleanup_err = component.system_delete(id)
            test.is_false(ok)
            test.is_true(cleanup_err:details().cleanup_pending)
            local finished, finish_err = deletion_worker.run(id)
            test.is_nil(finish_err, tostring(finish_err))
            test.is_true(finished.deleted)
            local tick, tick_err = funcs.new():call("kickside.component:retention", {})
            test.is_nil(tick_err)
            test.is_true(tick.success, tostring(tick.error))
        end)

        test.it("removes a deleted component's thread while a user's job on it still runs", function()
            local f = fixture.new()
            local thread, create_err = f.as_owner("create", { thread_class = "cleanup-wake" })
            test.is_nil(create_err, tostring(create_err))
            local id = thread.thread_id or thread.id
            local job, enqueue_err = jobs.enqueue({ namespace = "thread", scope = id, key = "linked", thread_id = id,
                owner_locator = { kind = "user", id = uuid.v4() }, job_type = "test.cleanup_linked", immutable_payload = {} })
            test.is_nil(enqueue_err, tostring(enqueue_err))
            local db = assert(sql.get("app:db"))
            local function count(statement: string, param: string): integer
                local rows, err = db:query(statement, { param })
                test.is_nil(err, tostring(err))
                return #rows
            end
            local _, run_err = db:execute("UPDATE kickside_job SET status='running',lease_token=$1,lease_until=$2 WHERE id=$3",
                { uuid.v4(), "2999-01-01T00:00:00Z", job.id })
            test.is_nil(run_err, tostring(run_err))
            local _, point_err = db:execute("INSERT INTO kickside_component_thread_reap (component_id,created_at,last_attempt_at) VALUES ($1,$2,$2)",
                { id, "2026-01-01T00:00:00Z" })
            test.is_nil(point_err, tostring(point_err))
            local passes, result, call_err = 0, nil, nil
            repeat
                result, call_err = funcs.new():call("kickside.component:retention", { change = { kind = "cleanup_pending",
                    owner_locator = { kind = "component", id = id } } })
                test.is_nil(call_err, tostring(call_err))
                test.is_true(result.success, tostring(result.error))
                test.eq(#result.blocked, 0, "the running job blocks nothing")
                passes = passes + 1
            until count("SELECT id FROM kickside_thread WHERE id=$1", id) == 0 or passes == 5
            test.eq(count("SELECT id FROM kickside_thread WHERE id=$1", id), 0)
            test.eq(count("SELECT component_id FROM kickside_component_thread_reap WHERE component_id=$1", id), 0)
            test.eq(count("SELECT id FROM kickside_job WHERE id=$1 AND status='running' AND thread_id IS NULL", job.id), 1,
                "the user's job keeps running without the thread")
            local _, end_err = db:execute("DELETE FROM kickside_job WHERE id=$1", { job.id })
            db:release()
            test.is_nil(end_err, tostring(end_err))
            component.system_delete(id)
        end)
    end)
end) }
