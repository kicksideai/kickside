-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local uuid = require("uuid")
local security = require("security")
local funcs = require("funcs")
local json = require("json")
local time = require("time")
local process = require("process")
local users = require("users")
local repo = require("repo")
local workflow = require("workflow")
local publish = require("publish")
local version_read = require("version_read")
local compiler = require("compiler")
local execution_identity = require("execution_identity")
local policy_config = require("policy_config")
local run_time = require("run_time")
local store = require("store")
local admission = require("admission")
local engine_api = require("engine_api")
local runs = require("runs")
local execution = require("execution")
local agent_tool = require("agent_tool")
local maintenance = require("maintenance")
local client = require("client")
local types = require("types")

type Map = { [string]: any }

local RUN_TOOL = "kickside.workflows.agent:flow_run_tool"

local function create_workflow(title: string, commands: { any }): string
    local created, create_err = repo.create(title)
    test.is_nil(create_err, tostring(create_err))
    test.not_nil(created)
    local id = tostring((created :: Map).id)
    local _, apply_err = workflow.apply(id, commands, "run-tool-status-test")
    test.is_nil(apply_err, tostring(apply_err))
    local published, pub_err = publish.publish(id, "run-tool-status-test")
    test.is_nil(pub_err, tostring(pub_err))
    test.is_true((published :: Map).ok, json.encode(published))
    return id
end

local function create_callable_workflow(title: string, step_node: Map, out_port: string?): string
    local step_id = tostring(step_node.id)
    local exit_edge: Map = { id = "e-finish", source_id = step_id, target_id = "finish" }
    if out_port then exit_edge.source_port = out_port end
    local commands = {
        { type = types.COMMAND.NODE_ADD, body = {
            id = "start",
            kind = "start",
            title = "Start",
            config = { input_schema = { type = "object", additionalProperties = true } },
        } },
        { type = types.COMMAND.NODE_ADD, body = step_node },
        { type = types.COMMAND.NODE_ADD, body = {
            id = "finish",
            kind = "finish",
            title = "Finish",
            config = { output_schema = { type = "object", additionalProperties = true } },
        } },
        { type = types.COMMAND.EDGE_ADD, body = { id = "e-start", source_id = "start", source_port = "out", target_id = step_id } },
        { type = types.COMMAND.EDGE_ADD, body = exit_edge },
    }
    return create_workflow(title, commands)
end

local function dataflow_id_for(run_id: string): string?
    local db, db_err = store.open_db()
    test.is_nil(db_err, tostring(db_err))
    local rows, read_err = (db :: any):query("SELECT dataflow_id FROM workflow_runs WHERE run_id=$1", { run_id })
    ;(db :: any):release()
    test.is_nil(read_err, tostring(read_err))
    return rows and rows[1] and tostring(rows[1].dataflow_id) or nil
end

local function cancel_run_flow(run_id: string): ()
    local df_id = dataflow_id_for(run_id)
    if not df_id or df_id == "" then return end
    local cli, cli_err = client.new()
    if cli_err or not cli then return end
    cli:cancel(df_id, "5s")
end

local function wait_terminal(cli: any, dataflow_id: string): string
    for _ = 1, 200 do
        local status, err = cli:get_status(dataflow_id)
        test.is_nil(err, tostring(err))
        if status == "completed" or status == "failed" then return status end
        time.sleep("10ms")
    end
    error("flow did not finish: " .. dataflow_id)
end

local function exercise_elsewhere(): ()
    local id = create_callable_workflow("Elsewhere workflow", {
        id = "step",
        kind = "block",
        ref = "app:block.engine_linear",
    })
    local flows: Map = {}
    local scoped_runs = runs.fork()
    scoped_runs._client_new = function()
        return {
            create_workflow = function(_self: any, _commands: any, options: Map)
                flows[tostring(options.dataflow_id)] = "pending"
                return tostring(options.dataflow_id), nil
            end,
            get_status = function(_self: any, dataflow_id: string)
                local status = flows[dataflow_id]
                if not status then return nil, "Workflow not found" end
                return status, nil
            end,
            activate = function(_self: any, dataflow_id: string)
                return { dataflow_id = dataflow_id, terminal = false, generation = 1 }, nil
            end,
            release = function() error("a waiting caller must not release its run") end,
            output = function() return {}, nil end,
            wait = function(_self: any, activation: any)
                local dataflow_id = activation.dataflow_id
                flows[dataflow_id] = "running"
                return {
                    success = true,
                    pending = true,
                    passivated = false,
                    dataflow_id = dataflow_id,
                    message = "Another orchestrator is already running for this workflow",
                }, nil
            end,
        }, nil
    end
    local scoped_exec = execution.new({
        runs_launch = function(workflow_id: string, opts: Map): (Map?, any?)
            return scoped_runs.launch(workflow_id, opts)
        end,
    })

    local real_execute = agent_tool._execute
    agent_tool._execute = function(flow_ref: any, input: any, opts: any): (Map?, error?)
        return scoped_exec.run(flow_ref, input, opts)
    end
    local ok, result, err = pcall(agent_tool.flow_run_handler, {
        flow_ref = { kind = "flow", id = id, version = 1 },
        input = {},
    })
    agent_tool._execute = real_execute
    test.is_true(ok, tostring(result))
    test.is_nil(err, tostring(err))
    test.not_nil(result)
    local out = result :: Map
    test.eq(out.status, "running")
    test.is_true(type(out.run_id) == "string" and out.run_id ~= "")
    local msg = string.lower(tostring(out.message or ""))
    test.is_nil(msg:find("person", 1, true), "running flow must not say person: " .. msg)
    test.is_nil(msg:find("inbox", 1, true), "running flow must not say inbox: " .. msg)
    test.contains(msg, "run_id")

    local already_running_runs = runs.fork()
    already_running_runs._client_new = function()
        return {
            create_workflow = function() error("already running flow must not recreate") end,
            get_status = function() return "running", nil end,
            activate = function() error("already running flow must not be activated") end,
            release = function() error("already running flow must not be released") end,
            wait = function() error("already running flow has no activation to wait for") end,
            output = function() return {}, nil end,
        }, nil
    end
    local already_exec = execution.new({
        runs_launch = function(workflow_id: string, opts: Map): (Map?, any?)
            return already_running_runs.launch(workflow_id, opts)
        end,
    })
    agent_tool._execute = function(flow_ref: any, input: any, opts: any): (Map?, error?)
        return already_exec.run(flow_ref, input, opts)
    end
    local ok2, res2, err2 = pcall(agent_tool.flow_run_handler, {
        flow_ref = { kind = "flow", id = id, version = 1 },
        input = {},
    })
    agent_tool._execute = real_execute
    test.is_true(ok2, tostring(res2))
    test.is_nil(err2, tostring(err2))
    test.eq((res2 :: Map).status, "running")
    local msg2 = string.lower(tostring((res2 :: Map).message or ""))
    test.is_nil(msg2:find("person", 1, true), "already-running flow must not say person: " .. msg2)
    test.contains(msg2, "run_id")

    local waiting_cli = {
        get_status = function() return "waiting", nil end,
        create_workflow = function() error("must not recreate") end,
        activate = function() error("must not restart") end,
        release = function() error("must not restart") end,
        wait = function() error("must not re-execute") end,
        output = function() return {}, nil end,
    }
    local observed, obs_err = engine_api.activate(waiting_cli,
        { dataflow_id = "df-waiting-direct", admission_state = "admitted" },
        { commands = {}, options = {}, start_options = {} })
    test.is_nil(obs_err, tostring(obs_err))
    test.eq((observed :: Map).status, "waiting")
end

local function exercise_answered_arm(): ()
    local id = create_callable_workflow("Inbox review workflow", {
        id = "review",
        kind = "block",
        ref = "kickside.inbox:block.review",
        config = { prompt = "Approve this request?" },
    }, "then")

    local result, err = funcs.call(RUN_TOOL, {
        flow_ref = { kind = "flow", id = id, version = 1 },
        input = {},
    })
    test.is_nil(err, tostring(err))
    test.not_nil(result)
    local out = result :: Map
    test.eq(out.status, "waiting")
    test.is_true(type(out.run_id) == "string" and out.run_id ~= "")
    local msg = string.lower(tostring(out.message or ""))
    test.contains(msg, "waiting for a person")
    test.contains(msg, "run_id")

    cancel_run_flow(tostring(out.run_id))
end

local function exercise_unanswered_arm(): ()
    local id = create_callable_workflow("Silent wait workflow", {
        id = "wait",
        kind = "block",
        ref = "app:block.test_silent_wait",
        config = {},
    }, "then")

    local result, err = funcs.call(RUN_TOOL, {
        flow_ref = { kind = "flow", id = id, version = 1 },
        input = {},
    })
    test.is_nil(err, tostring(err))
    test.not_nil(result)
    local out = result :: Map
    test.eq(out.status, "waiting")
    test.is_true(type(out.run_id) == "string" and out.run_id ~= "")
    local msg = string.lower(tostring(out.message or ""))
    test.contains(msg, "waiting to resume and continues on its own")
    test.is_nil(msg:find("person", 1, true), "unanswered arm must not say person: " .. msg)
    test.is_nil(msg:find("inbox", 1, true), "unanswered arm must not say inbox: " .. msg)
    test.is_nil(msg:find("timer", 1, true), "unanswered arm must not guess timer: " .. msg)
    test.contains(msg, "run_id")

    cancel_run_flow(tostring(out.run_id))
end

local function exercise_timer(): ()
    local id = create_callable_workflow("Timer retry workflow", {
        id = "step",
        kind = "block",
        ref = "app:block.retry_step",
        retry_policy = { maximum_attempts = 2, initial_interval = "30s" },
        start_to_close_timeout = "2s",
        schedule_to_close_timeout = "60s",
    })

    local result, err = funcs.call(RUN_TOOL, {
        flow_ref = { kind = "flow", id = id, version = 1 },
        input = { fail_attempts = 1, retryable = true, value = "after-timer" },
    })
    test.is_nil(err, tostring(err))
    test.not_nil(result)
    local out = result :: Map
    test.eq(out.status, "waiting")
    test.is_true(type(out.run_id) == "string" and out.run_id ~= "")
    local msg = string.lower(tostring(out.message or ""))
    test.contains(msg, "waiting to resume and continues on its own")
    test.is_nil(msg:find("person", 1, true), "timer wait must not say person: " .. msg)
    test.is_nil(msg:find("inbox", 1, true), "timer wait must not say inbox: " .. msg)
    test.is_nil(msg:find("timer", 1, true), "wait message must not guess timer: " .. msg)
    test.contains(msg, "run_id")

    cancel_run_flow(tostring(out.run_id))
end

local function exercise_reservation_race_and_pickup(): ()
    local id = create_callable_workflow("Linear completion workflow", {
        id = "step",
        kind = "block",
        ref = "app:block.engine_linear",
    })
    local version, version_err = version_read.get(id, 1)
    test.is_nil(version_err, tostring(version_err))
    test.not_nil(version)
    local settings, settings_err = policy_config.policy()
    test.is_nil(settings_err, tostring(settings_err))

    -- Reserve without starting, simulating a starter that dies between storing and starting.
    local run_id, dataflow_id = uuid.v4(), uuid.v4()
    local reminted, _, remint_err = compiler.remint((version :: Map).compiled_commands, uuid.v4,
        { text = "picked-up", count = 3 }, {
            run_id = run_id,
            dataflow_id = dataflow_id,
            version = 1,
            workflow_stack = { id },
            depth = 0,
        })
    test.is_nil(remint_err, tostring(remint_err))
    local identity, identity_err = execution_identity.capture_workload()
    test.is_nil(identity_err, tostring(identity_err))
    local identity_row, row_err = execution_identity.to_row(identity)
    test.is_nil(row_err, tostring(row_err))
    local payload_json = select(1, json.encode({
        version = 1,
        input = { text = "picked-up", count = 3 },
        commands = reminted,
        options = {
            dataflow_id = dataflow_id,
            type = "workflow",
            metadata = { run_id = run_id, origin = "published", flow_ref = { kind = "flow", id = id, version = 1 } },
        },
        start_options = {},
    }))
    local reserved, reserve_err = admission.reserve({
        run_id = run_id,
        dataflow_id = dataflow_id,
        workflow_id = id,
        version = 1,
        trigger_kind = "agent_flow",
        trigger_id = "agent_flow",
        origin = "published",
        execution_identity_json = (identity_row :: Map).actor_context,
        creation_payload_json = payload_json,
    })
    test.is_nil(reserve_err, tostring(reserve_err))
    test.not_nil(reserved)

    local reserved_row = (reserved :: Map).row :: Map
    local delay_ms, delay_err = run_time.delta_ms(reserved_row.started_at, reserved_row.completion_check_at)
    test.is_nil(delay_err, tostring(delay_err))
    test.is_true((delay_ms or 0) >= ((settings :: Map).admission_timeout_ms :: integer) - 1000,
        "completion_check_at must wait for admission_timeout: got " .. tostring(delay_ms))

    -- Maintenance leaves the fresh reservation alone before the admission timeout expires.
    local early_tick, early_err = maintenance.tick(10, run_id)
    test.is_nil(early_err, tostring(early_err))
    test.eq((early_tick :: Map).checked, 0, "maintenance must not claim a freshly reserved run")

    -- Once the admission timeout elapses, maintenance picks up and runs the abandoned reservation.
    local db, db_err = store.open_db()
    test.is_nil(db_err, tostring(db_err))
    local _, due_err = (db :: any):execute(
        "UPDATE workflow_runs SET completion_check_at='2000-01-01T00:00:00Z' WHERE run_id=$1", { run_id })
    ;(db :: any):release()
    test.is_nil(due_err, tostring(due_err))

    local pickup_tick, pickup_err = maintenance.tick(10, run_id)
    test.is_nil(pickup_err, tostring(pickup_err))
    test.eq((pickup_tick :: Map).checked, 1)
    test.eq((pickup_tick :: Map).failures, 0, tostring((pickup_tick :: Map).last_error))

    local cli, cli_err = client.new()
    test.is_nil(cli_err, tostring(cli_err))
    test.eq(wait_terminal(cli, dataflow_id), "completed")

    db, db_err = store.open_db()
    test.is_nil(db_err, tostring(db_err))
    _, due_err = (db :: any):execute(
        "UPDATE workflow_runs SET completion_check_at='2000-01-01T00:00:00Z' WHERE run_id=$1", { run_id })
    ;(db :: any):release()
    test.is_nil(due_err, tostring(due_err))

    local finish_tick, finish_err = maintenance.tick(10, run_id)
    test.is_nil(finish_err, tostring(finish_err))
    test.eq((finish_tick :: Map).failures, 0, tostring((finish_tick :: Map).last_error))

    db, db_err = store.open_db()
    test.is_nil(db_err, tostring(db_err))
    local rows, read_err = (db :: any):query("SELECT status, admission_state FROM workflow_runs WHERE run_id=$1", { run_id })
    ;(db :: any):release()
    test.is_nil(read_err, tostring(read_err))
    test.eq(rows[1].status, "completed")
    test.eq(rows[1].admission_state, "admitted")

    -- With the live maintenance process running, a synchronous tool call finishes its own run.
    local service_pid, spawn_err = process.spawn_monitored(
        "kickside.workflows.runs:maintenance_process", "app:processes", {})
    test.is_nil(spawn_err, tostring(spawn_err))
    test.not_nil(service_pid)
    time.sleep("100ms")

    local ok, result, call_err = pcall(funcs.call, RUN_TOOL, {
        flow_ref = { kind = "flow", id = id, version = 1 },
        input = { text = "sync-complete", count = 2 },
    })
    process.cancel(tostring(service_pid), "5s")
    test.is_true(ok, tostring(result))
    test.is_nil(call_err, tostring(call_err))
    test.not_nil(result)
    local out = result :: Map
    test.eq(out.kind, "linear", "sync run must return Finish output, got: " .. json.encode(out))
    test.eq(out.text, "sync-complete")
end

local function exercise(args: any): ()
    local case = type(args) == "table" and tostring((args :: Map).case or "") or ""
    if case == "elsewhere" then
        exercise_elsewhere()
    elseif case == "answered_arm" then
        exercise_answered_arm()
    elseif case == "unanswered_arm" then
        exercise_unanswered_arm()
    elseif case == "timer" then
        exercise_timer()
    elseif case == "reservation_race" then
        exercise_reservation_race_and_pickup()
    else
        error("unknown case: " .. case)
    end
end

local function run_case(case: string): ()
    local owner = "run-tool-status-" .. uuid.v4()
    local _, user_err = users.create_passwordless({
        user_id = owner,
        email = owner .. "@test.local",
        full_name = owner,
        status = "active",
    })
    test.is_nil(user_err, tostring(user_err))
    local actor = assert(security.new_actor(owner, {}))
    local scope = assert(security.new_scope({ assert(security.policy("app:workflows_suite_policy")) }))
    local _, err = funcs.new()
        :with_actor(actor)
        :with_scope(scope)
        :call("app:run_tool_status_exercise", { case = case })
    test.is_nil(err, tostring(err))
end

local function define_tests(): ()
    test.describe("Run Workflow tool status", function()
        test.it("reports running when another orchestrator executes the flow", function()
            run_case("elsewhere")
        end)
        test.it("reports waiting for a person when the waiting arm declares answer_route", function()
            run_case("answered_arm")
        end)
        test.it("reports waiting without naming a person when the waiting arm has no answer_route", function()
            run_case("unanswered_arm")
        end)
        test.it("reports waiting without naming a person when parked on a timer", function()
            run_case("timer")
        end)
        test.it("defers maintenance until admission timeout and picks up an abandoned reservation after it", function()
            run_case("reservation_race")
        end)
    end)
end

return {
    exercise = exercise,
    run = test.run_cases(define_tests),
}
