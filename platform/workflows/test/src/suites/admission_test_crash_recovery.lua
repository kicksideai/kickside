local test = require("test")
local uuid = require("uuid")
local writable_module = require("run_writable")
local maintenance_module = require("maintenance")
local admission = require("admission")
local store = require("store")
local admission_scaffold = require("admission_scaffold")

local sc = admission_scaffold.new({
    test = test,
    uuid = uuid,
    run_writable = writable_module,
    maintenance = maintenance_module,
    admission = admission,
    store = store,
})
local writable = sc.writable
local maintenance = sc.maintenance

local function define_tests()
    test.describe("workflow admission and recovery", function()
        local new_engine = sc.new_engine
        local new_appender = sc.new_appender
        local install = sc.install
        local build_request = sc.build_request
        local query_row = sc.query_row
        local dataflow_of = sc.dataflow_of
        local mark_terminal = sc.mark_terminal
        local force_due = sc.force_due
        local pending_count = sc.pending_count
        local old_repo, old_version_read, old_compiler = writable._repo, writable._version_read, writable._compiler
        local old_writer_client, old_checker_client = writable._client_new, maintenance._client_new
        local old_identity_loader = writable._load_identity
        local old_append = maintenance._append_event
        local old_notify = admission._notify_wake
        test.after_all(function()
            writable._repo, writable._version_read, writable._compiler = old_repo, old_version_read, old_compiler
            writable._client_new, maintenance._client_new = old_writer_client, old_checker_client
            writable._load_identity = old_identity_loader
            maintenance._append_event = old_append
            admission._notify_wake = old_notify
        end)

        for _, observed in ipairs({"completed", "failed", "cancelled", "terminated", "running"}) do
            test.it("stale " .. observed .. " observation leaves an unadmitted run unchanged", function()
                local reserved, reserve_err = sc.reserve_fixture({
                    workflow_id = uuid.v4(), trigger_id = "automation-" .. uuid.v4(),
                    dedup_key = uuid.v4(), version = 1, trigger_kind = "binding", automation_revision = 1,
                    execution_identity_json = sc.TEST_IDENTITY_JSON,
                })
                test.is_nil(reserve_err)
                local row = reserved.row or reserved
                sc.exec("UPDATE workflow_runs SET completion_check_token=$1 WHERE run_id=$2",
                    {"current-check", row.run_id})
                local before = query_row("SELECT * FROM workflow_runs WHERE run_id=$1", {row.run_id})
                local merged, merge_err = admission.merge(row, {status = observed, error = "terminal outcome"}, "old-check")
                test.is_nil(merge_err)
                test.eq(merged.changed, false)
                local after = query_row("SELECT * FROM workflow_runs WHERE run_id=$1", {row.run_id})
                test.eq(after.admission_state, before.admission_state)
                test.eq(after.status, before.status)
                test.eq(after.finished_at, before.finished_at)
                test.eq(after.error, before.error)
                test.eq(after.terminal_event_pending, before.terminal_event_pending)
                test.eq(after.terminal_event_check_at, before.terminal_event_check_at)
                test.eq(after.completion_check_at, before.completion_check_at)
                test.eq(after.completion_check_token, before.completion_check_token)
            end)
        end

        test.it("a current terminal observation records admission after a callback wins", function()
            local reserved, reserve_err = sc.reserve_fixture({workflow_id = uuid.v4(),
                trigger_id = "automation-" .. uuid.v4(), dedup_key = uuid.v4(), version = 1,
                trigger_kind = "binding", automation_revision = 1,
                execution_identity_json = sc.TEST_IDENTITY_JSON})
            test.is_nil(reserve_err)
            local row = reserved.row or reserved
            sc.exec("UPDATE workflow_runs SET status='failed',finished_at=$1,error='callback outcome',"
                .. "completion_check_token='current-check' WHERE run_id=$2", {admission.now(), row.run_id})
            local before = query_row("SELECT * FROM workflow_runs WHERE run_id=$1", {row.run_id})
            local merged, merge_err = admission.merge(row, {status = "completed", error = "checker outcome"}, "current-check")
            test.is_nil(merge_err)
            test.eq(merged.admitted, true)
            local after = query_row("SELECT * FROM workflow_runs WHERE run_id=$1", {row.run_id})
            test.eq(after.admission_state, "admitted")
            test.eq(after.status, before.status)
            test.eq(after.finished_at, before.finished_at)
            test.eq(after.error, before.error)
            test.eq(after.terminal_event_pending, before.terminal_event_pending)
        end)

        test.it("commit before start: recovery uses the committed id once", function()
            local engine, calls, faults, cli = new_engine()
            local _, append = new_appender()
            install(cli, append)
            local trigger, flow = "automation-" .. uuid.v4(), "flow-" .. uuid.v4()
            faults.start_once = true
            local req = build_request(trigger, flow, "commit-before-start")
            local first = writable.write(req)
            test.eq(first.success, false)
            local row = query_row("SELECT * FROM workflow_runs WHERE trigger_id=$1", { trigger })
            test.eq(row.admission_state, "unadmitted")
            test.eq(engine[row.dataflow_id].status, "pending")
            force_due(trigger)
            local tick, tick_err = maintenance.tick(1, row.run_id)
            test.is_nil(tick_err)
            test.eq(tick.failures, 0, tostring(tick.last_error))
            local duplicate = writable.write(req)
            test.eq(duplicate.success, true)
            test.eq(duplicate.dest_ref.run_id, row.run_id)
            test.eq(calls.create, 1)
            test.eq(engine[row.dataflow_id].starts, 1)
        end)

        test.it("create before admission commit: retry reuses the created flow", function()
            local engine, calls, faults, cli = new_engine()
            local _, append = new_appender()
            install(cli, append)
            local trigger, flow = "automation-" .. uuid.v4(), "flow-" .. uuid.v4()
            faults.create_after = true
            faults.start_once = true
            local req = build_request(trigger, flow, "create-before-admission")
            test.eq(writable.write(req).success, false)
            local row = query_row("SELECT * FROM workflow_runs WHERE trigger_id=$1", { trigger })
            test.eq(engine[row.dataflow_id].status, "pending")
            local retry = writable.write(req)
            test.eq(retry.success, true)
            test.eq(retry.dest_ref.run_id, row.run_id)
            test.eq(calls.create, 1)
            test.eq(engine[row.dataflow_id].starts, 1)
        end)

        test.it("start before admission commit: a running flow is never started twice", function()
            local engine, calls, faults, cli = new_engine()
            local _, append = new_appender()
            install(cli, append)
            local trigger, flow = "automation-" .. uuid.v4(), "flow-" .. uuid.v4()
            faults.start_after = true
            local req = build_request(trigger, flow, "start-before-admission")
            writable.write(req)
            local row = query_row("SELECT * FROM workflow_runs WHERE trigger_id=$1", { trigger })
            local retry = writable.write(req)
            test.eq(retry.success, true)
            test.eq(retry.dest_ref.run_id, row.run_id)
            test.eq(calls.start, 1)
            test.eq(calls.create, 1)
        end)

        test.it("completion output read crash leaves the run due and never restarts it", function()
            local engine, calls, faults, cli = new_engine()
            local appender, append = new_appender()
            install(cli, append)
            local trigger, flow = "automation-" .. uuid.v4(), "flow-" .. uuid.v4()
            local req = build_request(trigger, flow, "completion-output")
            local result = writable.write(req)
            test.eq(result.success, true)
            local run_id = result.dest_ref.run_id
            mark_terminal(engine, run_id)
            force_due(trigger)
            faults.output_once = true
            local crashed, crash_err = maintenance.tick(1, run_id)
            test.is_nil(crash_err)
            test.eq(crashed.failures, 1)
            test.eq(query_row("SELECT status FROM workflow_runs WHERE run_id=$1", { run_id }).status, "running")
            force_due(trigger)
            local recovered, recover_err = maintenance.tick(1, run_id)
            test.is_nil(recover_err)
            test.eq(recovered.failures, 0)
            test.eq(query_row("SELECT status FROM workflow_runs WHERE run_id=$1", { run_id }).status, "completed")
            test.eq(appender.physical[run_id], 1)
            test.eq(calls.start, 1)
            test.eq(writable.write(req).dest_ref.run_id, run_id)
        end)

        test.it("a terminal output error never retries creation or start", function()
            local engine, calls, faults, cli = new_engine()
            local _, append = new_appender()
            install(cli, append)
            local trigger, flow = "automation-" .. uuid.v4(), "flow-" .. uuid.v4()
            local req = build_request(trigger, flow, "terminal-before-admission")
            local result = writable.write(req)
            test.eq(result.success, true)
            local run_id = result.dest_ref.run_id
            -- Simulate a caller lost after the engine completed, before its
            -- workflow admission transaction could commit.
            sc.exec("UPDATE workflow_runs SET admission_state='unadmitted',status='pending' WHERE run_id=$1", { run_id })
            mark_terminal(engine, run_id)
            faults.output_once = true
            local crashed = writable.write(req)
            test.eq(crashed.success, false)
            test.eq(crashed.error.retriable, true)
            test.eq(calls.create, 1)
            test.eq(calls.start, 1)
            local recovered = writable.write(req)
            test.eq(recovered.success, true)
            test.eq(recovered.dest_ref.run_id, run_id)
            test.eq(query_row("SELECT status FROM workflow_runs WHERE run_id=$1", { run_id }).status, "completed")
            test.eq(calls.create, 1)
            test.eq(calls.start, 1)
        end)

        for _, status in ipairs({ "completed", "failed", "cancelled", "terminated" }) do
            test.it("preserves selected Start correlation on " .. status .. " and recovered publication", function()
                local engine, _, _, cli = new_engine()
                local events = {}
                install(cli, function(_id, event)
                    events[#events + 1] = event
                    return nil, "crash between terminal state and publication receipt"
                end)
                local trigger, flow = "automation-" .. uuid.v4(), "flow-" .. uuid.v4()
                local req = build_request(trigger, flow, "selected-" .. status)
                req.config.correlation_fields = { "board_id", "item", "visit", "attempt", "flag", "run_id", "status" }
                req.input = { board_id = "board-1", item = "item-1", visit = 3, attempt = 2, flag = false,
                    run_id = "untrusted", status = "untrusted", secret = "never publish" }
                -- Failure may already be terminal when the activation returns, before any node executes.
                local activate = cli.activate
                if status == "failed" then
                    function cli:activate(id, options)
                        local result, err = activate(self, id, options)
                        engine[id].status = "failed"
                        return result, err
                    end
                end
                local result = writable.write(req)
                test.is_true(result.success, tostring(result.error and result.error.message))
                local run_id = result.dest_ref.run_id
                engine[dataflow_of(run_id)].status = status
                force_due(trigger)
                local crashed, crash_err = maintenance.tick(1, run_id)
                test.is_nil(crash_err)
                test.eq(crashed.failures, 1)
                test.eq(query_row("SELECT status FROM workflow_runs WHERE run_id=$1", {run_id}).status, status)
                test.eq(pending_count(trigger), 1)
                -- No original input/config is available to the recovering publisher.
                req.input.item = "changed"
                req.config.correlation_fields = { "secret" }
                force_due(trigger)
                local recovered = maintenance_module.new({ client_new = function() return cli, nil end,
                    append_event = function(_id, event)
                    events[#events + 1] = event
                    return { success = true }, nil
                end })
                local tick, tick_err = recovered.tick(1, run_id)
                test.is_nil(tick_err)
                test.eq(tick.failures, 0, tostring(tick.last_error))
                test.eq(tick.published, 1)
                test.eq(#events, 2)
                for _, event in ipairs(events) do
                    test.eq(event.body.run_id, run_id)
                    test.eq(event.body.status, status)
                    test.eq(event.type, status == "completed" and "kickside.workflows.runs.events:finished"
                        or "kickside.workflows.runs.events:failed")
                    local correlation = event.body.correlation
                    test.not_nil(correlation)
                    test.eq(correlation.board_id, "board-1")
                    test.eq(correlation.item, "item-1")
                    test.eq(correlation.visit, 3)
                    test.eq(correlation.attempt, 2)
                    test.eq(correlation.flag, false)
                    test.eq(correlation.run_id, "untrusted")
                    test.eq(correlation.status, "untrusted")
                    test.is_nil(correlation.secret)
                    test.is_nil(event.body.input)
                end
                test.eq(pending_count(trigger), 0)
            end)
        end

        test.it("omits correlation without a selection even when input carries correlation", function()
            local engine, _, _, cli = new_engine()
            local emitted
            install(cli, function(_id, event) emitted = event; return { success = true }, nil end)
            local trigger = "automation-" .. uuid.v4()
            local req = build_request(trigger, "flow-" .. uuid.v4(), "no-selection")
            req.input.correlation = { secret = "private" }
            local result = writable.write(req)
            test.is_true(result.success)
            mark_terminal(engine, result.dest_ref.run_id)
            force_due(trigger)
            local tick, tick_err = maintenance.tick(1, result.dest_ref.run_id)
            test.is_nil(tick_err)
            test.eq(tick.failures, 0, tostring(tick.last_error))
            test.is_nil(emitted.body.correlation)
        end)

        test.it("refuses missing composite and oversized correlation values before reservation", function()
            local _, _, _, cli = new_engine()
            install(cli, function() error("invalid correlation published") end)
            for _, input in ipairs({ {}, { item = { secret = true } }, { item = string.rep("x", 4096) } }) do
                local trigger = "automation-" .. uuid.v4()
                local req = build_request(trigger, "flow-" .. uuid.v4(), "invalid-value")
                req.config.correlation_fields = { "item" }
                req.input = input
                local result = writable.write(req)
                test.is_false(result.success)
                test.eq(result.error.code, "invalid_request")
                test.is_nil(query_row("SELECT * FROM workflow_runs WHERE trigger_id=$1", {trigger}))
            end
        end)

        test.it("completion publication crash retries one durable event", function()
            local engine, _, _, cli = new_engine()
            local appender, append = new_appender()
            install(cli, append)
            local trigger, flow = "automation-" .. uuid.v4(), "flow-" .. uuid.v4()
            local result = writable.write(build_request(trigger, flow, "completion-publication"))
            test.eq(result.success, true)
            local run_id = result.dest_ref.run_id
            mark_terminal(engine, run_id)
            force_due(trigger)
            appender.fail_for[run_id] = true
            local crashed, crash_err = maintenance.tick(1, run_id)
            test.is_nil(crash_err)
            test.eq(crashed.failures, 1)
            local row = query_row("SELECT status,finished_at FROM workflow_runs WHERE run_id=$1", { run_id })
            test.eq(row.status, "completed")
            test.eq(pending_count(trigger), 1)
            force_due(trigger)
            local recovered, recover_err = maintenance.tick(1, run_id)
            test.is_nil(recover_err)
            test.eq(recovered.published, 1)
            test.eq(appender.physical[run_id], 1)
            test.eq(pending_count(trigger), 0)
            test.eq(query_row("SELECT finished_at FROM workflow_runs WHERE run_id=$1", { run_id }).finished_at, row.finished_at)
        end)

        test.it("post-commit wake tolerates unavailable owner during failover but propagates auth errors", function()
            local calls = 0
            local workflow_id = uuid.v4()
            local trigger_id = "automation-" .. uuid.v4()
            local dedup_key = uuid.v4()
            local saved_notify = admission._notify_wake
            local ok, test_err = pcall(function()
                admission._notify_wake = function(): (boolean?, error?)
                    calls = calls + 1
                    return nil, (errors.new({
                        kind = errors.UNAVAILABLE,
                        retryable = true,
                        message = "workflow maintenance wake failed: process not found",
                    }) :: error)
                end

                local reserved, reserve_err = sc.reserve_fixture({
                    workflow_id = workflow_id,
                    trigger_id = trigger_id,
                    dedup_key = dedup_key,
                    version = 1,
                    trigger_kind = "binding",
                    automation_revision = 1,
                    execution_identity_json = sc.TEST_IDENTITY_JSON,
                })
                test.is_nil(reserve_err, tostring(reserve_err))
                local row = reserved.row or reserved
                test.eq(calls, 1)

                local found, find_err = admission.find(workflow_id, trigger_id, dedup_key)
                test.is_nil(find_err, tostring(find_err))
                test.eq(found.row.run_id, row.run_id)
                test.eq(calls, 2)

                local merged, merge_err = admission.merge(row, { status = "running" })
                test.is_nil(merge_err, tostring(merge_err))
                test.eq(merged.admitted, true)
                test.eq(calls, 3)

                local stored = query_row("SELECT status,admission_state FROM workflow_runs WHERE run_id=$1", { row.run_id })
                test.eq(stored.status, "running")
                test.eq(stored.admission_state, "admitted")

                -- Non-UNAVAILABLE wake errors (e.g. authorization/wiring defects) must still propagate.
                admission._notify_wake = function(): (boolean?, error?)
                    return nil, (errors.new({
                        kind = errors.PERMISSION_DENIED,
                        message = "wake denied",
                    }) :: error)
                end
                local _, denied_find = admission.find(workflow_id, trigger_id, dedup_key)
                test.is_true(errors.is(denied_find, errors.PERMISSION_DENIED), tostring(denied_find))
                local _, denied_reserve = sc.reserve_fixture({
                    workflow_id = workflow_id,
                    trigger_id = trigger_id,
                    dedup_key = uuid.v4(),
                    version = 1,
                    trigger_kind = "binding",
                    automation_revision = 1,
                    execution_identity_json = sc.TEST_IDENTITY_JSON,
                })
                test.is_true(errors.is(denied_reserve, errors.PERMISSION_DENIED), tostring(denied_reserve))
                local _, denied_merge = admission.merge(row, { status = "completed", error = "done" })
                test.is_true(errors.is(denied_merge, errors.PERMISSION_DENIED), tostring(denied_merge))
            end)
            admission._notify_wake = saved_notify
            if not ok then error(test_err, 0) end
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options: any): any return run_cases(options) end }
