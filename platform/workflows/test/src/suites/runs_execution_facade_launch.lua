-- Run-plane fixtures against the migrated schema. The dataflow client and status reader
-- are seams so the read model, dedup, and idempotent completion logic are
-- exercised without a live engine. Launch loads a published version, remints, records the
-- run row, and (stub) creates+starts the dataflow.

local test = require("test")
local uuid_v4 = require("uuid").v4
local json = require("json")
local security = require("security")
local funcs = require("funcs")
local contract = require("contract")
local workflow = require("workflow")
local version_publish = require("version_publish")
local version_read = require("version_read")
local stub_flows: { [string]: any } = {}
local runs = require("runs").new({ dataflow_get = function(id: string): (any?, string?) return stub_flows[id], nil end })
local dedup_scaffold = require("dedup_scaffold")
local exec_api = require("exec_api")
local runner = require("runner")
local agent_tool = require("agent_tool")
local types = require("types")
local store = require("store")
local repo = require("workflow_repo")
local errors = require("errors")
local admission = require("admission")
local maintenance = require("maintenance")
local blocks = require("block_catalog")
local client = require("client")
local policy = require("policy")
local time = require("time")

type Map = { [string]: any }

local C = types.COMMAND
local RUN_STARTED = "kickside.workflows.runs.events:started"
local RUN_FINISHED = "kickside.workflows.runs.events:finished"
local RUN_FAILED = "kickside.workflows.runs.events:failed"

local function cmd(ctype: string, body: any): any
    if ctype == C.NODE_ADD and type(body) == "table" then
        local node = body :: any
        if node.kind == "block" and type(node.ref) ~= "string" then node.ref = "app:block.engine_linear" end
    end
    return { type = ctype, body = body }
end

local function wid(): string
    return uuid_v4()
end

local function unauthenticated_run_detail_response(): Map
    local captured: Map = {}
    local response: Map = {
        set_content_type = function(_self: any, content_type: any) captured.content_type = content_type end,
        set_status = function(_self: any, status: any) captured.status = status end,
        write_json = function(_self: any, body: any) captured.body = body end,
    }
    local fake_http: Map = {
        CONTENT = { JSON = "application/json" },
        STATUS = { UNAUTHORIZED = 401 },
        request = function()
            return {
                param = function(_self: any, name: string)
                    return name == "id" and "no-access" or "no-access-run"
                end,
            }
        end,
        response = function() return response end,
    }
    local scoped_api = exec_api.new({ http = fake_http,
        security = { actor = function() return nil end } })
    scoped_api.get_run()
    return captured
end

local function publishable(id: string)
    workflow.apply(id, {
        cmd(C.NODE_ADD, { id = "t", kind = "block", ref = "app:block.engine_linear", title = "Prepare" }),
        cmd(C.NODE_ADD, { id = "f", kind = "block", ref = "app:block.engine_linear" }),
        cmd(C.EDGE_ADD, { id = "e", source_id = "t", target_id = "f" }),
    }, "tester")
    version_publish.publish(id, "tester")
end

local function publishable_workflow(id: string)
    workflow.apply(id, {
        cmd(C.NODE_ADD, { id = "start", kind = "start", title = "Start", config = {
            input_schema = {
                type = "object",
                required = { "lead_id" },
                properties = { lead_id = { type = "string" }, source = { type = "string" } },
            },
        } }),
        cmd(C.NODE_ADD, { id = "worker", kind = "block", ref = "app:block.engine_item_or_fail", title = "Score" }),
        cmd(C.NODE_ADD, { id = "finish", kind = "finish", title = "Finish", config = {
            output_schema = {
                type = "object",
                required = { "score" },
                properties = { score = { type = "number" } },
            },
        } }),
        cmd(C.NODE_ADD, { id = "error", kind = "error", title = "Error", config = {
            error_schema = {
                type = "object",
                required = { "message" },
                properties = { message = { type = "string" } },
            },
        } }),
        cmd(C.EDGE_ADD, { id = "e1", source_id = "start", source_port = "out", target_id = "worker" }),
        cmd(C.EDGE_ADD, { id = "e2", source_id = "worker", target_id = "finish", target_port = "in" }),
        cmd(C.EDGE_ADD, { id = "e3", source_id = "worker", source_port = "failed", target_id = "error", target_port = "in" }),
    }, "tester")
    version_publish.publish(id, "tester")
end

local SINK_KIND = {
    ["test.blocks:sink"] = {
        id = "test.blocks:sink",
        kind = "block",
        config_schema = {
            type = "object",
            required = { "kb_id" },
            properties = { kb_id = { type = "string", minLength = 2 } },
        },
        ports = { { id = "result", direction = "out" } },
        execution = { kind = "function", function_id = "m:sink" },
        declaration = {
            id = "test.blocks:sink", kind = "registry.entry", meta = { type = "kickside.block" },
            data = { block = {
                api_version = "kickside.block/v1",
                input = { type = "object", additionalProperties = true },
                config = { type = "object", required = { "kb_id" }, properties = { kb_id = { type = "string", minLength = 2 } } },
                output = { type = "object", additionalProperties = true },
                ports = { { id = "result", direction = "out" } },
                execution = { kind = "function", function_id = "m:sink" },
            } },
        },
    },
}

local function with_sink_catalog(fn: any)
    local sink_publish = version_publish.new({ block_catalog = function()
        local catalog, catalog_err = blocks.catalog()
        if catalog_err or type(catalog) ~= "table" then return catalog, catalog_err end
        local copied: Map = {}
        for id, declaration in pairs(catalog :: Map) do copied[id] = declaration end
        for id, declaration in pairs(SINK_KIND) do copied[id] = declaration end
        return copied, nil
    end })
    fn(sink_publish, runs.new({ version_publish = sink_publish }))
end

local function publishable_sink(id: string, version_repo: any)
    local _, apply_err = workflow.apply(id, {
        cmd(C.NODE_ADD, { id = "entry", kind = "block", ref = "app:block.engine_linear" }),
        cmd(C.NODE_ADD, { id = "knowledge_sink", kind = "block", ref = "test.blocks:sink", config = { kb_id = "kb-live" } }),
        cmd(C.EDGE_ADD, { id = "to_sink", source_id = "entry", target_id = "knowledge_sink" }),
    }, "tester")
    test.is_nil(apply_err)
    local published = select(1, version_repo.publish(id, "tester"))
    test.is_true((published :: Map).ok)
end

-- Records what the stub engine was asked to create/start.
local function stub_client(sink: Map): (any?, string?)
    return dedup_scaffold.stub_client(sink, stub_flows)
end

local function complete_stub(target: any, args: Map): (any?, any?)
    local statuses: Map = { completed = "completed", failed = "failed",
        cancelled = "cancelled", terminated = "terminated" }
    local status = statuses[args.status]
    if status then
        local dataflow_id = args.dataflow_id
        if not dataflow_id and args.run_id then
            local db = select(1, store.open_db())
            local rows = (db :: any):query("SELECT dataflow_id FROM workflow_runs WHERE run_id=$1", { args.run_id })
            ;(db :: any):release()
            dataflow_id = rows and rows[1] and rows[1].dataflow_id or nil
        end
        if dataflow_id then
            stub_flows[tostring(dataflow_id)] = { status = status }

        end
    end
    return target.run_completed(args)
end

local function with_lifecycle(recorder: Map, fn: any)
    local scoped_runs = runs.fork()
    recorder.events = {}
    scoped_runs._append_event = function(thread_id: string, event: Map): (any?, string?)
        (recorder.events :: { any })[#(recorder.events :: { any }) + 1] = { thread_id = thread_id, event = event }
        return { success = true }, nil
    end
    fn(scoped_runs)
    for _, emitted in ipairs(recorder.events :: { any }) do
        local event = emitted.event :: Map
        if event.type == RUN_STARTED then
            local run_id = tostring((event.body :: Map).run_id)
            local db = select(1, store.open_db())
            local rows = (db :: any):query("SELECT terminal_event_pending FROM workflow_runs WHERE run_id=$1", { run_id })
            local pending = rows and rows[1] and rows[1].terminal_event_pending
            if pending == true or pending == 1 then
                local _, due_err = (db :: any):execute("UPDATE workflow_runs SET terminal_event_check_at=$1"
                    .. " WHERE run_id=$2", { "2000-01-01T00:00:00Z", run_id })
                test.is_nil(due_err)
                ;(db :: any):release()
                local checker = maintenance.new({
                    client_new = function() return stub_client({ created = 0, started = 0 }), nil end,
                    append_event = function(thread_id: string, terminal_event: Map)
                        return scoped_runs._append_event(thread_id, terminal_event)
                    end,
                })
                local tick, tick_err = checker.tick(1, run_id)
                test.is_nil(tick_err)
                test.eq(tick.failures, 0, tostring(tick.last_error))
            else
                (db :: any):release()
            end
        end
    end
end

local function with_threads_contract(recorder: Map, fn: any)
    local scoped_runs = runs.fork()
    local actor = { id = function() return "lifecycle-actor" end }
    local scope = { id = "lifecycle-scope" }
    scoped_runs._security_actor = function() return actor end
    scoped_runs._security_scope = function() return scope end
    scoped_runs._threads_contract = function()
        return {
            with_actor = function(_self: any, actor: any)
                recorder.actor = actor
                return {
                    with_scope = function(_scoped: any, scope: any)
                        recorder.scope = scope
                        return {
                            open = function()
                                return {
                                    emit = function(_inst: any, args: Map)
                                        recorder.emit = args
                                        return { success = true }, nil
                                    end,
                                }, nil
                            end,
                        }
                    end,
                }
            end,
        }, nil
    end
    fn(scoped_runs)
end

local function count_runs(id: string): number
    local list = select(1, runs.list_runs(id, { limit = 200 }))
    return #(list :: { any })
end

local function count_versions(id: string): number
    local list = select(1, version_read.list(id))
    return #(list :: { any })
end

local function encode_json(v: any): string
    local out, err = json.encode(type(v) == "table" and v or {})
    if err or type(out) ~= "string" then return "{}" end
    return out
end

local function insert_run_row(run: Map)
    local db = select(1, store.open_db())
    if not db then error("db unavailable") end
    local _, err = db:execute(
        "INSERT INTO " .. types.TABLES.RUNS ..
        " (run_id, workflow_id, version, dataflow_id, trigger_kind, origin, status, started_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)",
        {
            run.run_id,
            run.workflow_id,
            tonumber(run.version) or 1,
            run.dataflow_id,
            run.trigger_kind or "manual",
            run.origin or "published",
            run.status or "running",
            run.started_at or "2026-01-01T00:00:00Z",
        })
    db:release()
    if err then error("insert run: " .. tostring(err)) end
end

local function suite_scope(): any
    local policy, policy_err = security.policy("app:workflows_suite_policy")
    if policy_err or not policy then error("suite policy: " .. tostring(policy_err)) end
    local scope, scope_err = security.new_scope({ policy })
    if scope_err or not scope then error("suite scope: " .. tostring(scope_err)) end
    return scope
end

local function call_as(actor_id: string, args: any): (any, any?)
    local actor, actor_err = security.new_actor(actor_id, {})
    if actor_err or not actor then return nil, actor_err end
    return funcs.new()
        :with_actor(actor)
        :with_scope(suite_scope())
        :call("app:runs_simulate_seam", args or {})
end

local function define_tests()




    test.describe("Workflow execution facade", function()
        test.it("executes a published workflow directly and emits the existing lifecycle event", function()
            local id = wid()
            publishable(id)
            local sink: Map = { created = 0, started = 0 }

            local direct_res, direct_err = runner.run({ kind = "flow", id = id, version = 1 },
                { hello = "direct" }, { trigger_kind = "direct_test", trigger_id = "direct_case" })
            test.is_nil(direct_err)
            test.eq((direct_res :: Map).status, "running")
            test.not_nil((direct_res :: Map).run_id)
            local direct_run = select(1, runs.get_run(id, (direct_res :: Map).run_id))
            test.not_nil(direct_run)
            test.eq((direct_run :: Map).trigger_kind, "direct_test")
            test.eq((direct_run :: Map).trigger_id, "direct_case")

            local refused, inline_err = runner.run({ kind = "flow", id = id, version = 1 }, {}, {
                mode = "detached",
            })
            test.is_nil(refused)
            test.contains(tostring(inline_err), "detached")

            local recorder: Map = {}
            runs._client_new = function() return stub_client(sink) end
            runs._update_public_meta = function(_c, _p) end
            with_lifecycle(recorder, function(scoped_runs: any)
                local scoped_runner = runner.new({ runs_launch = function(workflow_id: string, opts: Map): (Map?, any?)
                    local launched, launch_err = scoped_runs.launch(workflow_id, opts)
                    return type(launched) == "table" and (launched :: Map) or nil, launch_err
                end })
                local res, err = scoped_runner.run({ kind = "flow", id = id, version = 1 },
                    { hello = "workflow" }, { trigger_kind = "direct_test", trigger_id = "workflow_case" })
                test.is_nil(err)
                test.eq((res :: Map).status, "running")
                test.not_nil((res :: Map).run_id)
                test.eq(sink.created, 1)
                test.eq(sink.started, 1)

                local seen_started = false
                for _, row in ipairs((recorder.events or {}) :: { Map }) do
                    local ev = row.event :: Map
                    if tostring(ev.type) == RUN_STARTED and tostring((ev.body :: Map).run_id) == tostring((res :: Map).run_id) then
                        seen_started = true
                    end
                end
                test.is_true(seen_started, "workflow execution emits run.started keyed by run_id")
            end)

        end)

        -- One synchronous launch over a scripted engine: change(cli, flows) adjusts
        -- the stub, on_wait runs while the caller waits.
        local function launch_sync(id: string, options: Map): (Map?, any?, { string })
            local flows: Map, emitted: { string } = {}, {}
            local cli = select(1, dedup_scaffold.stub_client({ created = 0, started = 0 }, flows)) :: any
            options.change(cli, flows)
            local scoped = runs.new({
                client_new = function() return cli, nil end,
                update_public_meta = function() end,
                launch_policy = options.launch_policy,
                append_event = function(_id: string, event: Map): (any?, string?)
                    emitted[#emitted + 1] = tostring(event.type)
                    return { success = true }, nil
                end,
            })
            local result, err = scoped.launch(id, { version = 1, input = {}, mode = "sync" })
            return result, err, emitted
        end

        local function short_budget(): (any?, any?)
            local settings, settings_err = policy.policy()
            if settings_err or not settings then return nil, settings_err end
            settings.admission_timeout_ms = 1000
            return settings, nil
        end

        local function run_status(id: string): (string, string)
            local db = select(1, store.open_db())
            local rows = (db :: any):query("SELECT status, admission_state FROM workflow_runs WHERE workflow_id=$1", { id })
            ;(db :: any):release()
            test.eq(#rows, 1)
            return tostring(rows[1].status), tostring(rows[1].admission_state)
        end

        test.it("records a synchronous run before its caller waits and emits one start", function()
            local id = wid()
            publishable(id)
            local status, admitted
            local result, err, emitted = launch_sync(id, { change = function(cli: any, flows: Map)
                local wait = cli.wait
                cli.wait = function(self: any, activation: any): (any?, any?)
                    status, admitted = run_status(id)
                    return wait(self, activation)
                end
            end })
            test.is_nil(err)
            test.eq(status, "running")
            test.eq(admitted, "admitted")
            test.eq((result :: Map).status, "completed")
            test.eq(#emitted, 1)
            test.eq(emitted[1], RUN_STARTED)
            test.eq((run_status(id)), "completed")
        end)

        test.it("emits one start for a synchronous run that parks", function()
            local id = wid()
            publishable(id)
            local result, err, emitted = launch_sync(id, { change = function(cli: any, flows: Map)
                cli.wait = function(_self: any, activation: any): (any?, any?)
                    flows[tostring(activation.dataflow_id)] = { status = "waiting" }
                    return { success = true, passivated = true, dataflow_id = activation.dataflow_id }, nil
                end
            end })
            test.is_nil(err)
            test.eq((result :: Map).status, "waiting")
            test.eq((result :: Map).passivated, true)
            test.eq(#emitted, 1)
            test.eq(emitted[1], RUN_STARTED)
            test.eq((run_status(id)), "running")
        end)

        test.it("returns the result of a synchronous run that outlasts the admission budget", function()
            local id = wid()
            publishable(id)
            local result, err = launch_sync(id, { launch_policy = short_budget, change = function(cli: any)
                local wait = cli.wait
                cli.wait = function(self: any, activation: any): (any?, any?)
                    time.sleep("1200ms")
                    return wait(self, activation)
                end
            end })
            test.is_nil(err)
            test.eq((result :: Map).success, true)
            test.eq((result :: Map).status, "completed")
        end)

        test.it("keeps an activation that the engine accepts after the admission budget ends", function()
            local id = wid()
            publishable(id)
            local result, err = launch_sync(id, { launch_policy = short_budget, change = function(cli: any)
                local activate = cli.activate
                cli.activate = function(self: any, dataflow_id: any, options: any): (any?, any?)
                    time.sleep("1200ms")
                    return activate(self, dataflow_id, options)
                end
            end })
            test.is_nil(err)
            test.eq((result :: Map).status, "completed")
            test.eq((run_status(id)), "completed")
        end)

        test.it("stops before activation once the admission budget ends", function()
            local id = wid()
            publishable(id)
            local activated = 0
            local result, err = launch_sync(id, { launch_policy = short_budget, change = function(cli: any)
                local create, activate = cli.create_workflow, cli.activate
                cli.create_workflow = function(self: any, commands: any, options: any): (any?, any?)
                    time.sleep("1200ms")
                    return create(self, commands, options)
                end
                cli.activate = function(self: any, dataflow_id: any, options: any): (any?, any?)
                    activated = activated + 1
                    return activate(self, dataflow_id, options)
                end
            end })
            test.is_nil(result)
            test.contains(tostring((err :: any).message), "configured time budget")
            test.eq(activated, 0)
        end)

        test.it("reports a run whose waiting call fails as still running", function()
            local id = wid()
            publishable(id)
            local result, err, emitted = launch_sync(id, { change = function(cli: any)
                cli.wait = function(): (any?, any?) return nil, "orchestrator call failed" end
            end })
            test.is_nil(err)
            test.eq((result :: Map).pending, true)
            test.eq((result :: Map).status, "running")
            test.eq(#emitted, 1)
            test.eq((run_status(id)), "running")
        end)

        test.it("preserves structured failure details from the workflow launcher", function()
            local details = { { node_id = "test_node", error = { code = "EXEC_FAILED",
                cause = { kind = "PermissionDenied", retryable = false,
                    details = { error_type = "payment_required", provider = "test_provider", model = "test_model" } } } } }
            local scoped_runner = runner.new({ runs_launch = function()
                return { run_id = "test_run", status = "failed", success = false,
                    error = "Model request failed", error_details = details }, nil
            end })
            local result, err = scoped_runner.run({ kind = "flow", id = "test_workflow", version = 1 }, {}, { mode = "sync" })
            test.is_nil(err)
            test.eq(result.error, "Model request failed")
            test.eq(result.error_details, details)
        end)

        test.it("seeds Start from the native input object", function()
            local captured: Map = {}
            local scoped_runner = runner.new({ runs_launch = function(workflow_id: string, opts: Map): (Map?, string?)
                captured.workflow_id = workflow_id
                captured.input = opts.input
                captured.session_id = opts.session_id
                return { run_id = "run-recovered-input", dataflow_id = "df-recovered-input" }, nil
            end })

            local result, err = scoped_runner.run({ kind = "flow", id = "wf-recovered-input", version = 1 },
                { email = "paulo@example.test", source = "candidate.promoted" }, {
                    trigger_kind = "binding",
                    trigger_id = "binding-recovered-input",
                    automation_ref = { kind = "automation", id = "binding-recovered-input", revision = 1 },
                    session_id = "session-chat-1",
                })
            test.is_nil(err)
            test.eq((result :: Map).run_id, "run-recovered-input")
            test.eq((captured.input :: Map).email, "paulo@example.test")
            test.eq((captured.input :: Map).source, "candidate.promoted")
            test.eq(captured.session_id, "session-chat-1")
        end)

        test.it("requires a native input object", function()
            local result, err = runner.run({ kind = "flow", id = "wf-no-input", version = 1 }, "invalid", {})
            test.is_nil(result)
            test.contains(tostring(err), "input must be an object")
        end)

        test.it("rejects obsolete parallel launch shapes", function()
            for _, opts in ipairs({
                { idempotency_key = "old-key" },
                { invocation = { binding_id = "old-binding" } },
                { resolved_runnable = { kind = "flow", id = "old" } },
                { runnable_portable_key = "old/flow" },
                { workflow_stack = { "old-parent" }, depth = 1 },
            }) do
                local result, err = runner.run({ kind = "flow", id = "wf-canonical", version = 1 }, {}, opts)
                test.is_nil(result)
                test.contains(tostring(err), "unsupported Flow launch option")
            end
        end)




    end)



end

local run_cases = test.run_cases(define_tests)

local function run(options)
    local actor, actor_err = security.new_actor("runs-test", {})
    if actor_err or not actor then error("runs suite actor: " .. tostring(actor_err)) end
    local result, err = funcs.new():with_actor(actor):with_scope(suite_scope())
        :call("app:tsplit_runs_test_workflow_execution_facade_1_actor_run", options or {})
    if err then error("runs suite: " .. tostring(err)) end
    return result
end

local function actor_run(options)
    return run_cases(options)
end

local function seam(args: any): any
    local a = type(args) == "table" and (args :: Map) or {}
    if a.op == "create" then
        local r, err = repo.create(a.title)
        return { id = r and (r :: Map).id or nil, error = err }
    elseif a.op == "simulate" then
        local access_err = repo.require_access(tostring(a.id or ""), repo.ACCESS.WRITE :: number)
        if access_err then return { success = false, error = "access denied" } end
        local res, err = runs.simulate(tostring(a.id or ""), a.opts or {})
        if err then return { success = false, error = tostring(err) } end
        if type(res) ~= "table" or (res :: Map).ok ~= true then
            return { success = false, error = tostring((res :: Map).error or "simulate failed") }
        end
        return { success = true, run_id = (res :: Map).run_id }
    end
    return { success = false, error = "unknown op" }
end

return { run = run, actor_run = actor_run, seam = seam }
