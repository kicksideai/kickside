local deletion_worker = require("deletion_worker")
-- component.fence: a consumer's write to a component's backing data lands only
-- while the component exists and is not being deleted. Once a delete passes its
-- preflight, the fence refuses every write, including one that lands while the
-- kind's deletable cleanup runs; a cleanup that fails lets the component live on.
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local security = require("security")
local contract = require("contract")
local component = require("component")
local teardown = require("teardown")
local funcs = require("funcs")
local audit_retention = require("audit_retention")

local DB = "app:db"
local COMPONENT_SERVICE = "kickside.component:component_service"
local PLAIN_IMPL = "app:deletable_ok_binding"
local FENCED_IMPL = "app:deletable_fenced_binding"
local FAILING_IMPL = "app:deletable_failing_binding"
local PAGED_IMPL = "app:deletable_paged_binding"
local REFUSING_IMPL = "app:deletable_admission_binding"

local function define_tests()
    test.describe("component fence", function()
        local owner_id = "fence-owner-" .. uuid.v4():sub(1, 8)

        local function service()
            local pol, perr = security.policy("app:test_scope_policy")
            if not pol then error("test policy missing: " .. tostring(perr)) end
            local actor = security.new_actor(owner_id, { security_groups = {} })
            local svc, gerr = contract.get(COMPONENT_SERVICE)
            if gerr or not svc then error("component_service unavailable: " .. tostring(gerr)) end
            local inst, oerr = svc:with_actor(actor):with_scope(security.new_scope({ pol })):open()
            if oerr or not inst then error("open component_service failed: " .. tostring(oerr)) end
            return inst
        end

        local function register(impl: string): string
            local res, err = service():register({ impl_id = impl, meta = { label = "fence" } })
            if err or not res or not res.component_id then
                error("register failed: " .. tostring(err or (res and (res :: any).error)))
            end
            return tostring(res.component_id)
        end

        -- The fence's answer inside a transaction on db_id.
        local function fence(component_id: string, db_id: string?): error?
            local db, err = sql.get(DB)
            if err or not db then error("db connect failed: " .. tostring(err)) end
            local tx = db:begin()
            local fence_err = component.fence(tx, component_id, db_id or DB)
            tx:rollback()
            db:release()
            return fence_err
        end

        local function exists(cid: string): boolean
            local db, err = sql.get(DB)
            if err or not db then error("db connect failed: " .. tostring(err)) end
            local rows = sql.builder.select("component_id"):from("kickside_components")
                :where("component_id = ?", cid):run_with(db):query()
            db:release()
            return rows ~= nil and #rows > 0
        end

        test.it("admits a write to a live component", function()
            test.is_nil(fence(register(PLAIN_IMPL)))
        end)

        for _, route in ipairs({"component", "owner"}) do
            test.it("rolls back implementation admission refusal through " .. route, function()
                local cid = register(REFUSING_IMPL)
                local refusal
                if route == "component" then
                    local result, err = service():delete({component_id = cid})
                    test.is_nil(err)
                    test.is_false(result.success)
                    test.eq(result.kind, errors.CONFLICT)
                    test.eq(result.details.code, "fixture_delete_refused")
                    test.is_false(result.retryable)
                else
                    local ok, err = component.system_delete(cid, "reparent_root")
                    test.is_false(ok)
                    refusal = err
                    test.is_true(errors.is(refusal, errors.CONFLICT), tostring(refusal))
                    test.eq(refusal:details().code, "fixture_delete_refused")
                end
                local db = assert(sql.get(DB))
                local rows = assert(db:query("SELECT deleting_at,delete_intent,context_revision FROM kickside_components WHERE component_id=$1", {cid}))
                local jobs = assert(db:query("SELECT id FROM kickside_job WHERE owner_kind='component' AND owner_id=$1", {cid}))
                db:release()
                test.eq(#jobs, 0)
                test.eq(#rows, 1)
                test.is_nil(rows[1].deleting_at)
                test.is_nil(rows[1].delete_intent)
                test.is_nil(fence(cid))
            end)
        end

        for _, name in ipairs({"missing", "unloadable"}) do
            test.it("refuses a declared " .. name .. " admission validator before deletion", function()
                local cid = register("app:deletable_" .. name .. "_admission_binding")
                if name == "missing" then
                    local ok, err = component.system_delete(cid, "reparent_root")
                    test.is_false(ok)
                    test.is_true(errors.is(err, errors.INTERNAL), tostring(err))
                    test.eq(err:details().code, "component_delete_admission_invalid")
                else
                    -- The runtime eagerly binds imports before entering begin_delete.
                    local result, err = funcs.call("app:unloadable_admission_probe", {id=cid})
                    test.is_nil(result)
                    test.not_nil(err)
                end
                local db = assert(sql.get(DB))
                local rows = assert(db:query("SELECT deleting_at,delete_intent FROM kickside_components WHERE component_id=$1", {cid}))
                local jobs = assert(db:query("SELECT id FROM kickside_job WHERE owner_kind='component' AND owner_id=$1", {cid}))
                db:release()
                test.eq(#jobs, 0)
                test.eq(#rows, 1)
                test.is_nil(rows[1].deleting_at)
                test.is_nil(rows[1].delete_intent)
                test.is_nil(fence(cid))
            end)
        end

        test.it("trusted admission reads policy independently of the caller's kind visibility", function()
            local scope = assert(security.new_scope({assert(security.policy("app:test_scope_policy")),
                assert(security.policy("app:delete_kind_read_denied"))}))
            local caller = funcs.new():with_actor(assert(security.new_actor(owner_id, {}))):with_scope(scope)
            local plain = register(PLAIN_IMPL)
            local accepted, err = caller:call("app:delete_admission_restricted", {id=plain})
            test.is_nil(err, tostring(err)); test.is_true(accepted.ok, tostring(accepted.error))
            local refusing = register(REFUSING_IMPL)
            local refused, refusal_err = caller:call("app:delete_admission_restricted", {id=refusing})
            test.is_nil(refusal_err, tostring(refusal_err)); test.is_false(refused.ok)
            test.eq(refused.error:kind(), errors.CONFLICT)
            test.eq(refused.error:details().code, "fixture_delete_refused")
        end)

        test.it("refuses a write to a component that does not exist as NOT_FOUND", function()
            local missing_id = uuid.v7()
            local err = fence(missing_id)
            test.not_nil(err)
            test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))
        end)

        test.it("refuses a transaction on another database than the component's", function()
            local err = fence(register(PLAIN_IMPL), "app:other_db")
            test.not_nil(err)
            test.is_true(errors.is(err, errors.INVALID), tostring(err))
        end)

        test.it("refuses a write that lands while the deletable cleanup runs, then after the delete", function()
            local cid = register(FENCED_IMPL)
            local res, err = service():delete({ component_id = cid })
            test.is_nil(err)
            test.is_true((res :: any).success == true, tostring((res :: any).error))
            local finished, finish_err = deletion_worker.run(cid)
            test.is_nil(finish_err, tostring(finish_err))
            test.is_true(finished.deleted)
            test.is_false(exists(cid))
            test.is_true(errors.is(fence(cid), errors.NOT_FOUND))
        end)

        test.it("refuses it on the trusted system delete as well", function()
            local cid = register(FENCED_IMPL)
            local ok, err = component.system_delete(cid, nil)
            test.is_false(ok)
            test.is_true((teardown.cleanup_pending(err)))
            local finished, finish_err = deletion_worker.run(cid)
            test.is_nil(finish_err, tostring(finish_err))
            test.is_true(finished.deleted)
            test.is_false(exists(cid))
        end)

        test.it("runs cleanup once when a delete request overlaps retention", function()
            local cid = register("app:deletable_retention_binding")
            local result, err = service():delete({ component_id = cid })
            test.is_nil(err, tostring(err))
            test.is_true(result.success, tostring(result.error))
            test.is_true(result.in_progress)
            local finished, finish_err = deletion_worker.run(cid)
            test.is_nil(finish_err, tostring(finish_err))
            test.is_true(finished.deleted)
            local db = assert(sql.get(DB))
            local rows, read_err = db:query("SELECT calls FROM retention_cleanup_entry WHERE component_id=$1", { cid })
            db:release()
            test.is_nil(read_err, tostring(read_err))
            test.eq(tonumber(rows[1].calls), 1, "retention enters cleanup while the request still owns execution")
            test.is_false(exists(cid))
            test.is_true(errors.is(fence(cid), errors.NOT_FOUND))
        end)

        test.it("refuses unregister before the delete fence commits", function()
            local cid = register(PLAIN_IMPL)
            local result, step, err = teardown.unregister(cid, nil)
            test.is_nil(result)
            test.eq(step, "delete")
            test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
            test.is_true(exists(cid))
            test.is_nil(fence(cid))
        end)

        test.it("keeps writes fenced when the deletion job cleanup fails", function()
            local cid = register(FAILING_IMPL)
            local res, err = service():delete({ component_id = cid })
            test.is_nil(err)
            test.is_true(res.in_progress)
            local finished, finish_err = deletion_worker.run(cid)
            test.is_nil(finished)
            test.not_nil(finish_err)
            test.is_true(exists(cid))
            test.is_true(errors.is(fence(cid), errors.NOT_FOUND))
            local db = assert(sql.get(DB))
            local _, update_err = db:execute("UPDATE kickside_components SET impl_id=$1 WHERE component_id=$2", {PLAIN_IMPL, cid})
            db:release()
            test.is_nil(update_err)
            test.is_true((teardown.begin_delete(cid, nil, "reparent_root")))
            test.not_nil((deletion_worker.run(cid)))
        end)

        for _, path in ipairs({ "gated", "system" }) do
            test.it("retains the inherited fence after a failed cleanup retry on " .. path .. " delete", function()
                local cid = register(FAILING_IMPL)
                local ok, failure = pcall(function()
                    local marked, step, mark_err, owns_fence = teardown.begin_delete(cid, nil, nil)
                    test.is_true(marked, tostring(step) .. ": " .. tostring(mark_err))
                    test.is_true(owns_fence)
                    local db, open_err = sql.get(DB)
                    test.is_nil(open_err, tostring(open_err))
                    db = assert(db)
                    local before, before_err = db:query("SELECT deleting_at FROM kickside_components WHERE component_id=$1", { cid })
                    db:release()
                    test.is_nil(before_err, tostring(before_err))
                    test.not_nil(before[1].deleting_at)
                    local retry_err: any = nil
                    if path == "gated" then
                        local result, call_err = service():delete({ component_id = cid })
                        test.is_nil(call_err, tostring(call_err))
                        test.is_true(result.success, tostring(result.error))
                        test.is_true(result.cleanup_pending)
                        test.is_true(result.in_progress)
                        test.is_false(result.deleted)
                        test.is_true(result.success)
                        local finished, finish_err = deletion_worker.run(cid)
                        test.is_nil(finished)
                        test.not_nil(finish_err)
                        retry_err = finish_err
                    else
                        local deleted, err = component.system_delete(cid)
                        test.is_false(deleted)
                        test.is_true((teardown.cleanup_pending(err)), tostring(err))
                        test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
                        test.eq(err:details().wait_for, "deletion_job")
                        local finished, finish_err = deletion_worker.run(cid)
                        test.is_nil(finished)
                        test.not_nil(finish_err)
                        retry_err = finish_err
                    end
                    test.is_true(errors.is(retry_err, errors.INTERNAL))
                    db, open_err = sql.get(DB)
                    test.is_nil(open_err, tostring(open_err))
                    db = assert(db)
                    local after, after_err = db:query("SELECT deleting_at FROM kickside_components WHERE component_id=$1", { cid })
                    db:release()
                    test.is_nil(after_err, tostring(after_err))
                    test.eq(after[1].deleting_at, before[1].deleting_at)
                    test.is_true(errors.is(fence(cid), errors.NOT_FOUND))
                    test.is_true(exists(cid))
                end)
                local cleanup_db, cleanup_open_err = sql.get(DB)
                test.is_nil(cleanup_open_err, tostring(cleanup_open_err))
                cleanup_db = assert(cleanup_db)
                local _, cleanup_update_err = cleanup_db:execute("UPDATE kickside_components SET impl_id=$1 WHERE component_id=$2", { PLAIN_IMPL, cid })
                cleanup_db:release()
                test.is_nil(cleanup_update_err, tostring(cleanup_update_err))
                test.is_true((teardown.begin_delete(cid, nil, "reparent_root")))
                local _, cleanup_err = deletion_worker.run(cid)
                test.is_nil(cleanup_err, tostring(cleanup_err))
                if not ok then error(failure) end
            end)
        end

        test.it("retries a committed delete mark on the existing retention slot", function()
            local cid = register(PLAIN_IMPL)
            local marked, step, mark_err = teardown.begin_delete(cid, nil, nil)
            test.is_true(marked, tostring(step) .. ": " .. tostring(mark_err))
            test.is_true(errors.is(fence(cid), errors.NOT_FOUND))
            local result, call_err = funcs.new():call("kickside.component:retention", {})
            local finished, finish_err = deletion_worker.run(cid)
            test.is_nil(finish_err, tostring(finish_err))
            test.is_true(finished.deleted)
            local remained = exists(cid)
            test.is_nil(call_err, tostring(call_err))
            test.is_true(result.success, tostring(result.error))
            test.is_false(remained, "retention must resume a fenced delete after a crash")
        end)

        test.it("resumes the released owner beyond the first pending-delete page", function()
            local ids: { string } = {}
            for _ = 1, 51 do
                local id = register(PLAIN_IMPL)
                ids[#ids + 1] = id
                local marked, step, err = teardown.begin_delete(id, nil, nil)
                test.is_true(marked, tostring(step) .. ": " .. tostring(err))
            end
            repeat
                local audits, audit_err = audit_retention.run(100)
                test.is_nil(audit_err,tostring(audit_err))
                if not audits.needs_continue then break end
            until false
            local ok, failure = pcall(function()
                local result, err = funcs.new():call("kickside.component:retention", {
                    change = { kind = "lease_released", owner_locator = { kind = "automation", id = ids[51] } } })
                test.is_nil(err, tostring(err))
                test.is_true(result.success, tostring(result.error))
                test.eq(result.deleted, 0)
                test.not_nil((deletion_worker.run(ids[51])))
                test.is_false(result.needs_continue)
                test.is_false(exists(ids[51]))
                test.is_true(exists(ids[1]), "a directed wake must not consume another owner's page")
            end)
            funcs.new():call("kickside.component:retention", {})
            for _, id in ipairs(ids) do
                if exists(id) then test.not_nil((deletion_worker.run(id))) end
            end
            if not ok then error(failure) end
        end)

        test.it("reaps the thread of a released owner and leaves the others to the regular pass", function()
            local released, other = uuid.v4(), uuid.v4()
            local db = assert(sql.get(DB))
            for _, id in ipairs({ released, other }) do
                local _, err = db:execute("INSERT INTO kickside_component_thread_reap (component_id,created_at,last_attempt_at) VALUES ($1,$2,$2)",
                    { id, "2026-01-01T00:00:00Z" })
                test.is_nil(err, tostring(err))
            end
            local function pending(id: string): boolean
                local rows, err = db:query("SELECT component_id FROM kickside_component_thread_reap WHERE component_id=$1", { id })
                test.is_nil(err, tostring(err))
                return #rows == 1
            end
            local result, call_err = funcs.new():call("kickside.component:retention", {
                change = { kind = "lease_released", job_id = uuid.v4(), owner_locator = { kind = "component", id = released } } })
            test.is_nil(call_err, tostring(call_err))
            test.is_true(result.success, tostring(result.error))
            test.eq(result.deleted, 1)
            test.is_false(pending(released))
            test.is_true(pending(other), "a released job addresses its own owner")
            result, call_err = funcs.new():call("kickside.component:retention", {})
            test.is_nil(call_err, tostring(call_err))
            test.is_true(result.success, tostring(result.error))
            test.is_false(pending(other))
            db:release()
        end)

        for _, mode in ipairs({ "destination_retirement", "other_operation", "eligibility", "lease_release", "unclassified" }) do
            test.it("keeps non-progress cleanup blocked without continuation: " .. mode, function()
                local result, create_err = service():register({ impl_id = "app:deletable_blocked_binding",
                    private_context = { blocker = mode } })
                test.is_nil(create_err, tostring(create_err))
                local cid = tostring(result.component_id)
                local ok, failure = pcall(function()
                    local deleted, delete_err = service():delete({ component_id = cid })
                    test.is_nil(delete_err, tostring(delete_err))
                    test.is_true(deleted.cleanup_pending)
                    for _ = 1, 2 do
                        local pass, pass_err = funcs.new():call("kickside.component:retention", {
                            change = { kind = "blocked_cleanup", owner_locator = { kind = "component", id = cid } } })
                        test.is_nil(pass_err, tostring(pass_err))
                        test.is_true(pass.success, tostring(pass.error))
                        test.eq(pass.deleted, 0)
                        test.is_true(exists(cid))
                        test.is_false(pass.needs_continue, "unchanged blocked work requests immediate continuation")
                        test.eq(#pass.blocked, 0, "retention leaves intent-bearing marks to Jobs")
                        local visible = service():get({component_id = cid})
                        test.not_nil(visible.deleting_at)
                        test.eq(visible.deletion_job.status, "pending")
                        local finished, finish_err = deletion_worker.run(cid)
                        test.is_nil(finished)
                        test.is_true((teardown.cleanup_pending(finish_err)))
                        test.is_false(select(2, teardown.cleanup_pending(finish_err)))
                    end
                end)
                local db, open_err = sql.get(DB)
                test.is_nil(open_err, tostring(open_err))
                db = assert(db)
                local _, update_err = db:execute("UPDATE kickside_components SET impl_id=$1 WHERE component_id=$2", { PLAIN_IMPL, cid })
                db:release()
                test.is_nil(update_err, tostring(update_err))
                test.is_true((teardown.begin_delete(cid, nil, "reparent_root")))
                local _, cleanup_err = deletion_worker.run(cid)
                test.is_nil(cleanup_err, tostring(cleanup_err))
                if not ok then error(failure) end
            end)
        end

        test.it("keeps the fence until a paged kind cleanup finishes after retry", function()
            local cid = register(PAGED_IMPL)
            local db, open_err = sql.get(DB)
            test.is_nil(open_err, tostring(open_err))
            db = assert(db)
            local _, create_err = db:execute([[CREATE TABLE IF NOT EXISTS paged_cleanup_rows
                (component_id TEXT NOT NULL, row_id INTEGER NOT NULL, PRIMARY KEY(component_id,row_id))]])
            test.is_nil(create_err, tostring(create_err))
            for i = 1, 3 do
                local _, insert_err = db:execute(
                    "INSERT INTO paged_cleanup_rows(component_id,row_id) VALUES ($1,$2)", { cid, i })
                test.is_nil(insert_err, tostring(insert_err))
            end
            db:release()
            local first, delete_err = service():delete({ component_id = cid })
            local partial, partial_err = deletion_worker.run(cid)
            test.is_nil(partial_err, tostring(partial_err))
            test.eq(type(partial.rearm), "string")
            local interim_fence = fence(cid)
            local retried, retry_err = funcs.new():call("kickside.component:retention", {})
            local finished, finish_err = deletion_worker.run(cid)
            test.is_nil(finish_err, tostring(finish_err))
            test.is_true(finished.deleted)
            db, open_err = sql.get(DB)
            test.is_nil(open_err, tostring(open_err))
            db = assert(db)
            local remaining, read_err = db:query(
                "SELECT row_id FROM paged_cleanup_rows WHERE component_id=$1", { cid })
            db:release()
            test.is_nil(delete_err, tostring(delete_err))
            test.is_true(first.success, tostring(first.error))
            test.is_true(first.in_progress)
            test.eq(first.status, "in_progress")
            test.is_false(first.deleted)
            test.is_true(first.cleanup_pending)
            test.is_true(errors.is(interim_fence, errors.NOT_FOUND), tostring(interim_fence))
            test.is_nil(retry_err, tostring(retry_err))
            test.is_true(retried.success, tostring(retried.error))
            test.is_nil(read_err, tostring(read_err))
            test.eq(#remaining, 0)
            test.is_false(exists(cid))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options: any): any
    return run_cases(options)
end

return { run = run }
