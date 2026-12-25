local test = require("test")
local uuid = require("uuid")
local sql = require("sql")
local json = require("json")
local store = require("store")
local maintenance = require("maintenance")

local old = "1900-01-01T00:00:00Z"
local recent = "2999-01-01T00:00:00Z"
local resume = { resume_handler = "kickside.workflows.runs:resume" }
local completion = { on_complete = "kickside.workflows.runs:run_completed" }

local function seed(db: any, status: string, stamp: string, metadata: any, options: any?): (string, string)
    local spec = options or {}
    local id, run, node = spec.id or uuid.v4(), uuid.v4(), uuid.v4()
    local encoded = assert(json.encode({
        resume_handler = metadata.resume_handler, on_complete = metadata.on_complete, run_id = run,
    }))
    local _, flow_err = db:execute([[INSERT INTO dataflows
        (dataflow_id,actor_id,type,status,metadata,created_at,updated_at,parent_dataflow_id)
        VALUES ($1,'retention-fixture','workflow',$2,$3,$4,$4,$5)]],
        { id, status, encoded, stamp, spec.parent or sql.NULL })
    test.is_nil(flow_err, tostring(flow_err))
    local _, node_err = db:execute([[INSERT INTO dataflow_nodes
        (node_id,dataflow_id,type,status,created_at,updated_at)
        VALUES ($1,$2,'func',$3,$4,$4)]], { node, id, status, stamp })
    test.is_nil(node_err)
    local _, commit_err = db:execute([[INSERT INTO dataflow_commits
        (commit_id,dataflow_id,payload,created_at) VALUES ($1,$2,'{}',$3)]], { uuid.v4(), id, stamp })
    test.is_nil(commit_err)
    local _, data_err = db:execute([[INSERT INTO dataflow_data
        (data_id,dataflow_id,node_id,type,content,created_at)
        VALUES ($1,$2,$3,'node.result','retention proof',$4)]], { uuid.v4(), id, node, stamp })
    test.is_nil(data_err)
    if spec.workflow then
        local _, run_err = db:execute([[INSERT INTO workflow_runs
            (run_id,workflow_id,version,status,started_at,finished_at,dataflow_id)
            VALUES ($1,$2,1,$3,$4,$4,$5)]], { run, spec.workflow, spec.run_status or status, stamp, id })
        test.is_nil(run_err)
    end
    return id, run
end

local function assert_flow_rows(db: any, id: string, expected: number)
    for _, name in ipairs({ "dataflows", "dataflow_commits", "dataflow_data", "dataflow_nodes" }) do
        local rows, err = db:query("SELECT dataflow_id FROM " .. name .. " WHERE dataflow_id=$1", { id })
        test.is_nil(err)
        test.eq(#rows, expected, name)
    end
end

local function define_tests()
    test.describe("workflow run retention", function()
        test.it("deletes run data on expiry and drains historical orphan families", function()
            local workflow_id, retained_id = uuid.v4(), uuid.v4()
            local db = assert(store.open_db())
            local expired = seed(db, "completed", old, resume, { workflow = workflow_id })
            local orphans = {}
            for i = 1, 5 do orphans[i] = seed(db, "completed", recent, resume) end
            local retained = seed(db, "completed", recent, resume, { workflow = retained_id })
            local running = seed(db, "running", old, resume, { workflow = workflow_id })
            local unrelated = seed(db, "completed", old, { resume_handler = "app:unrelated_completion" })
            db:release()

            local removed, prune_err = maintenance.prune_terminal(10)
            test.is_nil(prune_err)
            test.eq(removed, 1)
            db = assert(store.open_db())
            assert_flow_rows(db, expired, 0)
            db:release()

            local args: any = { recover = true, limit = 2, run_id = "test-orphan-retention" }
            local pages = 0
            repeat
                local stats, err = maintenance.worker(args)
                test.is_nil(err)
                args.recover = false
                args.dataflow_after = stats.dataflow_after
                pages = pages + 1
                test.is_true(pages <= 10)
            until not args.dataflow_after
            test.is_true(pages > 1)

            db = assert(store.open_db())
            for _, id in ipairs(orphans) do assert_flow_rows(db, id, 0) end
            for _, id in ipairs({retained, running, unrelated}) do assert_flow_rows(db, id, 1) end
            db:release()
            local purged, purge_err = store.purge(retained_id)
            test.is_nil(purge_err)
            test.is_true(purged)
            db = assert(store.open_db())
            assert_flow_rows(db, retained, 0)
            db:release()
        end)

        test.it("sweeps completion-handler orphans across capped pages", function()
            local db = assert(store.open_db())
            -- Every resume ID sorts after the completion orphans.
            local current = seed(db, "completed", recent, resume, { id = "f" .. uuid.v4():sub(2) })
            local orphan = seed(db, "completed", recent, completion, { id = "0" .. uuid.v4():sub(2) })
            local child = seed(db, "completed", recent, {}, { parent = orphan })
            local other = seed(db, "completed", recent, completion, { id = "1" .. uuid.v4():sub(2) })
            local linked, live_run = seed(db, "completed", recent, completion,
                { id = "2" .. uuid.v4():sub(2), workflow = uuid.v4(), run_status = "running" })
            local active = seed(db, "running", recent, completion)
            db:release()

            local after
            local pages = 0
            repeat
                local stats, err = maintenance.tick(1, "test-completion-orphans", pages == 0, after)
                test.is_nil(err, tostring(err))
                after = stats.dataflow_after
                test.eq(stats.continue_immediately, after ~= nil)
                pages = pages + 1
                test.is_true(pages <= 12)
                if pages == 1 then
                    db = assert(store.open_db())
                    assert_flow_rows(db, orphan, 1)
                    assert_flow_rows(db, other, 1)
                    db:release()
                end
            until not after

            db = assert(store.open_db())
            for _, id in ipairs({ current, orphan, child, other }) do assert_flow_rows(db, id, 0) end
            for _, id in ipairs({ linked, active }) do assert_flow_rows(db, id, 1) end
            local rows = assert(db:query("SELECT status FROM workflow_runs WHERE run_id=$1", { live_run }))
            db:release()
            test.eq(rows[1].status, "running")
        end)

        test.it("removes aged published terminal runs and protects unfinished publication and live runs", function()
            local db, open_err = store.open_db()
            test.is_nil(open_err, tostring(open_err))
            local flow = uuid.v4()
            local ids = {}
            local expired, expired_run = seed(db, "completed", old, completion, { workflow = flow })
            ids.old = expired_run
            for _, spec in ipairs({
                { name = "unpublished", status = "failed", finished = "2000-01-01T00:00:00Z", pending = true,
                    dataflow_id = uuid.v4() },
                { name = "live", status = "running", finished = "2000-01-01T00:00:00Z", pending = false },
                { name = "recent", status = "completed", finished = "2999-01-01T00:00:00Z", pending = false },
            }) do
                local id = uuid.v4()
                ids[spec.name] = id
                local _, insert_err = db:execute([[INSERT INTO workflow_runs
                    (run_id,workflow_id,version,trigger_kind,status,started_at,finished_at,
                     terminal_event_pending,dataflow_id)
                    VALUES ($1,$2,1,'manual',$3,$4,$4,$5,$6)]],
                    { id, flow, spec.status, spec.finished, spec.pending, spec.dataflow_id or sql.NULL })
                test.is_nil(insert_err, tostring(insert_err))
            end
            db:release()
            local removed, prune_err = maintenance.prune_terminal(10)
            test.is_nil(prune_err, tostring(prune_err))
            test.eq(removed, 1)
            db, open_err = store.open_db()
            test.is_nil(open_err, tostring(open_err))
            local rows, query_err = db:query("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { flow })
            assert_flow_rows(db, expired, 0)
            db:release()
            test.is_nil(query_err, tostring(query_err))
            test.eq(#rows, 3)
            local found = {}
            for _, row in ipairs(rows) do found[row.run_id] = true end
            test.is_nil(found[ids.old])
            test.is_true(found[ids.unpublished])
            test.is_true(found[ids.live])
            test.is_true(found[ids.recent])
        end)

        test.it("purging a workflow removes its completion-handler flow and run", function()
            local flow = uuid.v4()
            local db = assert(store.open_db())
            local dataflow_id, run_id = seed(db, "completed", recent, completion, { workflow = flow })
            db:release()
            local purged, purge_err = store.purge(flow)
            test.is_nil(purge_err, tostring(purge_err))
            test.is_true(purged)
            db = assert(store.open_db())
            assert_flow_rows(db, dataflow_id, 0)
            local rows, query_err = db:query("SELECT run_id FROM workflow_runs WHERE run_id=$1", { run_id })
            db:release()
            test.is_nil(query_err, tostring(query_err))
            test.eq(#rows, 0)
        end)

        test.it("drains expired unlinked publications while retaining live and linked rows", function()
            local flow, protected, trigger = uuid.v4(), uuid.v4(), uuid.v4()
            local db = assert(store.open_db())
            local _, gate_err = db:execute("INSERT INTO workflow_admission_gate(trigger_id) VALUES ($1)", { trigger })
            test.is_nil(gate_err)
            local _, seed_err = db:execute([[WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<125)
                INSERT INTO workflow_runs (run_id,workflow_id,version,trigger_id,status,started_at,
                    finished_at,terminal_event_pending)
                SELECT $1 || '-' || x,$1,1,$2,'failed','1900-01-01T00:00:00Z',
                    CASE WHEN x % 2=0 THEN '1900-01-02T00:00:00Z' END,TRUE FROM n]], { flow, trigger })
            test.is_nil(seed_err)
            local old = "1900-01-01T00:00:00Z"
            for _, spec in ipairs({
                { status = "running", started_at = old, finished_at = old },
                { status = "failed", started_at = "2999-01-01T00:00:00Z" },
                { status = "failed", started_at = old, finished_at = old, dataflow_id = uuid.v4() },
            }) do
                local _, insert_err = db:execute([[INSERT INTO workflow_runs
                    (run_id,workflow_id,version,status,started_at,finished_at,dataflow_id,terminal_event_pending)
                    VALUES ($1,$2,1,$3,$4,$5,$6,TRUE)]],
                    { uuid.v4(), protected, spec.status, spec.started_at, spec.finished_at or sql.NULL,
                        spec.dataflow_id or sql.NULL })
                test.is_nil(insert_err)
            end
            db:release()
            local blocked, blocker = store.purge(flow)
            test.is_false(blocked)
            test.is_true(errors.is(blocker, errors.CONFLICT))

            local first, first_err = maintenance.tick(100, "no-publication")
            test.is_nil(first_err)
            test.eq(first.pruned, 100)
            test.is_true(first.continue_immediately)
            db = assert(store.open_db())
            local remaining = assert(db:query("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { flow }))
            db:release()
            test.eq(#remaining, 25)
            local second, second_err = maintenance.tick(100, "no-publication")
            test.is_nil(second_err)
            test.eq(second.pruned, 25)
            test.is_true(second.continue_immediately)
            local _, final_err = maintenance.tick(100, "no-publication")
            test.is_nil(final_err)
            local purged, purge_err = store.purge(flow)
            test.is_nil(purge_err)
            test.is_true(purged)
            db = assert(store.open_db())
            local gates = assert(db:query("SELECT trigger_id FROM workflow_admission_gate WHERE trigger_id=$1", { trigger }))
            local live = assert(db:query("SELECT run_id FROM workflow_runs WHERE workflow_id=$1", { protected }))
            db:release()
            test.eq(#gates, 0)
            test.eq(#live, 3)
        end)

        test.it("removes terminal runs from a deleted trigger and orphan gates while preserving live gates", function()
            local flow = uuid.v4()
            local orphan, old, live = uuid.v4(), uuid.v4(), uuid.v4()
            local db, open_err = store.open_db()
            test.is_nil(open_err, tostring(open_err))
            for _, trigger in ipairs({ orphan, old, live }) do
                local _, gate_err = db:execute("INSERT INTO workflow_admission_gate(trigger_id) VALUES ($1)",
                    { trigger })
                test.is_nil(gate_err, tostring(gate_err))
            end
            for _, spec in ipairs({
                { trigger = old, kind = "binding", binding_id = old, binding_revision = 1,
                    status = "completed", finished = "2000-01-01T00:00:00Z" },
                { trigger = live, kind = "manual", status = "running", finished = "2000-01-01T00:00:00Z" },
            }) do
                local _, run_err = db:execute([[INSERT INTO workflow_runs
                    (run_id,workflow_id,version,trigger_kind,trigger_id,binding_id,binding_revision,
                     status,started_at,finished_at)
                    VALUES ($1,$2,1,$3,$4,$5,$6,$7,$8,$8)]],
                    { uuid.v4(), flow, spec.kind, spec.trigger, spec.binding_id, spec.binding_revision,
                      spec.status, spec.finished })
                test.is_nil(run_err, tostring(run_err))
            end
            db:release()
            local removed, prune_err = maintenance.prune_terminal(10)
            test.is_nil(prune_err, tostring(prune_err))
            test.eq(removed, 1)
            local next_page, next_err = maintenance.prune_terminal(10)
            test.is_nil(next_err, tostring(next_err))
            test.eq(next_page, 0)
            db, open_err = store.open_db()
            test.is_nil(open_err, tostring(open_err))
            local rows, query_err = db:query("SELECT trigger_id FROM workflow_admission_gate WHERE trigger_id IN ($1,$2,$3)",
                { orphan, old, live })
            local old_runs, old_run_err = db:query("SELECT run_id FROM workflow_runs WHERE trigger_id=$1", { old })
            db:release()
            test.is_nil(query_err, tostring(query_err))
            test.is_nil(old_run_err, tostring(old_run_err))
            test.eq(#old_runs, 0, "a removed binding cannot retain terminal run history")
            test.eq(#rows, 1)
            test.eq(rows[1].trigger_id, live)
        end)

        test.it("reclaims a gate held only by superseded history", function()
            local trigger, flow = uuid.v4(), uuid.v4()
            local db, open_err = store.open_db()
            test.is_nil(open_err, tostring(open_err))
            local _, gate_err = db:execute("INSERT INTO workflow_admission_gate(trigger_id) VALUES ($1)", { trigger })
            test.is_nil(gate_err, tostring(gate_err))
            local _, run_err = db:execute([[INSERT INTO workflow_runs
                (run_id,workflow_id,version,trigger_kind,trigger_id,status,started_at,finished_at,superseded_by)
                VALUES ($1,$2,1,'manual',$3,'failed','2999-01-01T00:00:00Z',
                    '2999-01-01T00:00:00Z','replacement')]], { uuid.v4(), flow, trigger })
            test.is_nil(run_err, tostring(run_err))
            db:release()
            local removed, prune_err = maintenance.prune_terminal(10)
            test.is_nil(prune_err, tostring(prune_err))
            test.eq(removed, 0)
            db, open_err = store.open_db()
            test.is_nil(open_err, tostring(open_err))
            local gates, read_err = db:query("SELECT trigger_id FROM workflow_admission_gate WHERE trigger_id=$1", { trigger })
            local runs, run_read_err = db:query("SELECT run_id FROM workflow_runs WHERE trigger_id=$1", { trigger })
            local dbtype, type_err = db:type()
            test.is_nil(type_err, tostring(type_err))
            local plan_tx, begin_err = db:begin()
            test.is_nil(begin_err, tostring(begin_err))
            if tostring(dbtype) == "postgres" then
                local _, config_err = plan_tx:execute("SET LOCAL enable_seqscan=off")
                test.is_nil(config_err, tostring(config_err))
            end
            local explain = tostring(dbtype) == "postgres" and "EXPLAIN " or "EXPLAIN QUERY PLAN "
            local plan, plan_err = plan_tx:query(explain .. [[SELECT 1 FROM workflow_runs
                WHERE trigger_id=$1 AND superseded_by IS NULL LIMIT 1]], { trigger })
            plan_tx:rollback()
            db:release()
            test.is_nil(read_err, tostring(read_err))
            test.is_nil(run_read_err, tostring(run_read_err))
            test.is_nil(plan_err, tostring(plan_err))
            local plan_text = ""
            for _, row in ipairs(plan) do
                for _, value in pairs(row) do plan_text = plan_text .. " " .. tostring(value) end
            end
            test.is_true(plan_text:find("idx_workflow_admission_count", 1, true) ~= nil, plan_text)
            test.eq(#gates, 0, "superseded history cannot retain its admission lock")
            test.eq(#runs, 1, "history itself remains until its retention window")
        end)

        test.it("prunes orphan workflow_undo_history rows while preserving active workflows", function()
            local orphan_wf, live_wf = uuid.v4(), uuid.v4()
            local db = assert(store.open_db())
            local _, live_state_err = db:execute([[INSERT INTO workflow_def_state
                (workflow_id,head_seq) VALUES ($1,1)]], { live_wf })
            test.is_nil(live_state_err, tostring(live_state_err))
            for _, wf in ipairs({ orphan_wf, live_wf }) do
                local _, hist_err = db:execute([[INSERT INTO workflow_undo_history (workflow_id,tracker)
                    VALUES ($1,'{"undo":[],"redo":[]}')]], { wf })
                test.is_nil(hist_err, tostring(hist_err))
            end
            db:release()

            local _, prune_err = maintenance.prune_terminal(10)
            test.is_nil(prune_err, tostring(prune_err))

            db = assert(store.open_db())
            local orphan_rows = assert(db:query("SELECT workflow_id FROM workflow_undo_history WHERE workflow_id=$1", { orphan_wf }))
            local live_rows = assert(db:query("SELECT workflow_id FROM workflow_undo_history WHERE workflow_id=$1", { live_wf }))
            db:execute("DELETE FROM workflow_undo_history WHERE workflow_id=$1", { live_wf })
            db:execute("DELETE FROM workflow_def_state WHERE workflow_id=$1", { live_wf })
            db:release()
            test.eq(#orphan_rows, 0, "orphan undo history is pruned")
            test.eq(#live_rows, 1, "live workflow undo history is preserved")
        end)
    end)
end

return test.run_cases(define_tests)
