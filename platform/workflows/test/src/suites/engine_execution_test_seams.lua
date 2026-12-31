local test = require("test")
local uuid = require("uuid")
local uuid_v4 = uuid.v4
local json = require("json")
local funcs = require("funcs")
local security = require("security")
local time = require("time")
local workflow = require("workflow")
local version_publish = require("version_publish")
local runs = require("runs")
local workflow_repo = require("workflow_repo")
local published_catalog = require("published_catalog")
local agent_compiler = require("agent_compiler")
local component = require("component")
local types = require("types")
local client = require("client")
local consts = require("consts")
local data_reader = require("data_reader")
local node_reader = require("node_reader")
local commit_repo = require("commit_repo")
local engine_scaffold = require("engine_scaffold")
local run_state = require("run_state")
local maintenance = require("maintenance")
local sql = require("sql")

type Map = { [string]: any }

local sc = engine_scaffold.new({
    test = test,
    uuid = uuid,
    json = json,
    funcs = funcs,
    security = security,
    time = time,
    workflow = workflow,
    version_publish = version_publish,
    runs = runs,
    types = types,
    client = client,
    consts = consts,
    data_reader = data_reader,
    node_reader = node_reader,
    commit_repo = commit_repo,
})
local cmd = sc.cmd
local C = sc.C
local restore_real_engine = sc.restore_real_engine

-- A client whose waiting caller reaches its activation after the overseer has
-- reconciled it, the order a safety scan between activate and wait produces.
local function overseer_first_client(): (any, any?)
    local c, err = client.new()
    if err or not c then return nil, err end
    local wait = c.wait
    c.wait = function(self: any, activation: any): (any?, any?)
        process.send("dataflow.overseer", "dataflow.activation.changed", {
            dataflow_id = activation.dataflow_id, generation = activation.generation,
        })
        for _ = 1, 250 do
            if process.registry.lookup("dataflow." .. activation.dataflow_id) then return wait(self, activation) end
            time.sleep("20ms")
        end
        return nil, "the overseer does not start the workflow"
    end
    return c, nil
end

-- A client whose caller owns the run: the orchestrator holds the workflow's name
-- before the activation exists, so every safety scan finds the owner.
local function caller_first_client(): (any, any?)
    local c, err = client.new()
    if err or not c then return nil, err end
    local activate, answered = c.activate, channel.new(1)
    local ready = process.listen("engine_owned.ready")
    local owner: string? = nil
    c.activate = function(self: any, dataflow_id: string, options: any): (any?, any?)
        local caller = tostring(process.pid())
        coroutine.spawn(function()
            local result, call_err = funcs.new():call("app:engine_owned_orchestrator", {
                dataflow_id = dataflow_id, caller = caller,
            })
            answered:send({ result = result, err = call_err })
        end)
        local first = channel.select({ ready:case_receive(), answered:case_receive() })
        if first.channel ~= ready then return nil, first.value.err or "the orchestrator does not start" end
        if first.value.error then return nil, first.value.error end
        owner = first.value.pid
        return activate(self, dataflow_id, options)
    end
    local executor: any = {}
    executor.with_actor = function(self: any): any return self end
    executor.with_scope = executor.with_actor
    executor.call = function(_self: any, _id: string, args: any): (any?, any?)
        process.send(owner :: string, "engine_owned.start", args)
        local answer = answered:receive()
        return answer.result, answer.err
    end
    c._deps = setmetatable({ funcs = { new = function(): any return executor end } }, { __index = c._deps })
    return c, nil
end

local function seam(args: any): any
    local a = type(args) == "table" and (args :: Map) or {}
    if a.op == "workflow_component_create" then
        local created, create_err = workflow_repo.create(a.title)
        if create_err or not created then return { success = false, error = tostring(create_err or "create failed") } end
        return { success = true, workflow_id = tostring((created :: Map).id or "") }
    elseif a.op == "workflow_component_grant" or a.op == "workflow_component_revoke" then
        local service, service_err = component.get_service()
        if service_err or not service then return { success = false, error = tostring(service_err or "component service unavailable") } end
        local subject = {
            subject_id = tostring(a.subject_id or ""),
            subject_type = tostring(a.subject_type or "user"),
        }
        local request = { root_component_id = tostring(a.workflow_id or ""), subject = subject }
        local result, access_err
        if a.op == "workflow_component_grant" then
            request.access_mask = tonumber(a.access_mask) or component.ACCESS.READ
            result, access_err = (service :: any):grant_subtree(request)
        else
            result, access_err = (service :: any):revoke_subtree(request)
        end
        return {
            success = access_err == nil and type(result) == "table" and (result :: Map).success == true,
            error = access_err or (type(result) == "table" and (result :: Map).error or nil),
        }
    elseif a.op == "agent_tool_create" or a.op == "workflow_trait_create" then
        local created, create_err = workflow_repo.create(a.title)
        if create_err or not created then return { success = false, error = tostring(create_err or "create failed") } end
        local id = tostring((created :: Map).id or "")
        local actor = security.actor()
        local actor_id = actor and tostring(actor:id() or "") or "engine-test"
        local _, apply_err = workflow.apply(id, {
            cmd(C.NODE_ADD, { id = "start", kind = "start", title = "Start", config = {
                input_schema = {
                    type = "object",
                    required = { "text" },
                    properties = { text = { type = "string" }, count = { type = "number" } },
                },
            } }),
            cmd(C.NODE_ADD, { id = "work", kind = "block", ref = "app:block.engine_linear", title = "Work" }),
            cmd(C.NODE_ADD, { id = "finish", kind = "finish", title = "Finish", config = {
                output_schema = { type = "object", properties = { kind = { type = "string" }, text = { type = "string" } } },
            } }),
            cmd(C.EDGE_ADD, { id = "start-work", source_id = "start", target_id = "work" }),
            cmd(C.EDGE_ADD, { id = "work-finish", source_id = "work", target_id = "finish" }),
        }, actor_id)
        if apply_err then return { success = false, error = tostring(apply_err) } end
        if a.op == "agent_tool_create" or a.publish == true then
            local published, publish_err = version_publish.publish(id, actor_id)
            if publish_err or type(published) ~= "table" or (published :: Map).ok ~= true then
                return { success = false, error = tostring(publish_err or "publish failed") }
            end
        end
        return { success = true, workflow_id = id }
    elseif a.op == "workflow_create_and_publish" then
        local created, create_err = workflow_repo.create(a.title)
        if create_err or not created then return { success = false, error = tostring(create_err or "create failed") } end
        local id = tostring((created :: Map).id or "")
        local actor = security.actor()
        local actor_id = actor and tostring(actor:id() or "") or "engine-test"
        local commands: { any } = {}
        for _, node in ipairs(type(a.nodes) == "table" and (a.nodes :: { any }) or {}) do
            commands[#commands + 1] = cmd(C.NODE_ADD, node)
        end
        for _, edge in ipairs(type(a.edges) == "table" and (a.edges :: { any }) or {}) do
            commands[#commands + 1] = cmd(C.EDGE_ADD, edge)
        end
        local _, apply_err = workflow.apply(id, commands, actor_id)
        if apply_err then return { success = false, error = tostring(apply_err) } end
        local published, publish_err = version_publish.publish(id, actor_id)
        if publish_err or type(published) ~= "table" or (published :: Map).ok ~= true then
            return { success = false, error = tostring(publish_err or "publish failed") }
        end
        return { success = true, workflow_id = id }
    elseif a.op == "workflow_trait_publish" then
        local actor = security.actor()
        local actor_id = actor and tostring(actor:id() or "") or "engine-test"
        local published, publish_err = version_publish.publish(tostring(a.workflow_id or ""), actor_id)
        return { success = publish_err == nil and type(published) == "table" and (published :: Map).ok == true, error = publish_err }
    elseif a.op == "workflow_trait_grant_read" then
        local service, service_err = component.get_service()
        if service_err or not service then return { success = false, error = tostring(service_err or "component service unavailable") } end
        local result, grant_err = (service :: any):grant_subtree({
            root_component_id = tostring(a.workflow_id or ""),
            subject = { subject_id = tostring(a.subject_id or ""), subject_type = "user" },
            access_mask = workflow_repo.ACCESS.READ,
        })
        return { success = grant_err == nil and type(result) == "table" and (result :: Map).success == true, error = grant_err or (type(result) == "table" and (result :: Map).error or nil) }
    elseif a.op == "workflow_traits_compile" then
        local compiled, compile_err = agent_compiler.compile({
            id = "workflow-traits",
            model = "class:fast",
            prompt = "test",
            tools = {},
            traits = {
                "kickside.workflows:flow_access_trait",
            },
        })
        if compile_err or not compiled then return { success = false, error = tostring(compile_err or "agent compile failed") } end
        local tools: { Map } = {}
        for _, tool in pairs((compiled :: Map).tools or {}) do
            local item = tool :: Map
            tools[#tools + 1] = { id = item.registry_id, schema = item.schema, context = item.context }
        end
        return { success = true, tools = tools, prompt = (compiled :: Map).prompt }
    elseif a.op == "workflow_traits_invoke" then
        restore_real_engine()
        local actor = security.actor()
        local scope = security.scope()
        if not actor or not scope then return { success = false, error = "actor and scope are required" } end
        local result, invoke_err = funcs.new()
            :with_actor(actor)
            :with_scope(scope)
            :call("kickside.workflows.agent:flow_run_tool", {
                flow_ref = { kind = "flow", id = tostring(a.workflow_id or ""), version = tonumber(a.version) or 1 },
                input = type(a.input) == "table" and a.input or {},
            })
        return { success = invoke_err == nil, result = result, error = invoke_err }
    elseif a.op == "workflow_traits_invoke_raw" then
        restore_real_engine()
        local actor = security.actor()
        local scope = security.scope()
        if not actor or not scope then return { success = false, error = "actor and scope are required" } end
        local result, invoke_err = funcs.new()
            :with_actor(actor)
            :with_scope(scope)
            :call("kickside.workflows.agent:flow_run_tool", a.args)
        return { success = invoke_err == nil, result = result, error = invoke_err }
    elseif a.op == "workflow_published_catalog" then
        local items, list_err = published_catalog.bindable_items()
        return { success = list_err == nil, items = items or {}, error = list_err }
    elseif a.op == "agent_tool_delete" then
        local ok, delete_err = workflow_repo.delete(tostring(a.workflow_id or ""))
        return { success = ok == true, error = delete_err }
    elseif a.op == "launch" then
        restore_real_engine()
        if a.owner == "overseer" then runs._client_new = overseer_first_client end
        if a.owner == "caller" then runs._client_new = caller_first_client end
        local result, err = runs.launch(tostring(a.workflow_id or ""), {
            version = tonumber(a.version) or 1,
            input = type(a.input) == "table" and a.input or {},
            mode = a.mode,
        })
        restore_real_engine()
        if err then return { success = false, error = tostring(err) } end
        return { success = true, result = result }
    elseif a.op == "simulate" then
        restore_real_engine()
        local result, err = runs.simulate(tostring(a.workflow_id or ""), { input = type(a.input) == "table" and a.input or {} })
        if err then return { success = false, error = tostring(err) } end
        return { success = true, result = result }
    elseif a.op == "run_state" or a.op == "run_state_run" then
        local state, err
        if a.op == "run_state" then state, err = run_state.read(a.dataflow_id)
        else state, err = run_state.read_run(a.run_id) end
        if err then return { success = false, error = tostring(err), not_found = errors.is(err, errors.NOT_FOUND) } end
        return { success = true, state = state, text = run_state.text(state :: Map) }
    elseif a.op == "run_state_step" then
        local step, err = run_state.step(a.dataflow_id, a.node_id)
        if err then return { success = false, error = tostring(err), not_found = errors.is(err, errors.NOT_FOUND) } end
        return { success = true, step = step }
    elseif a.op == "get_status" then
        local c, err = client.new()
        if err then return { success = false, error = tostring(err) } end
        local result, status_err = c:get_status(tostring(a.dataflow_id or ""))
        if status_err then return { success = false, error = tostring(status_err) } end
        return { success = true, result = result }
    elseif a.op == "cancel" or a.op == "terminate" then
        local c, err = client.new()
        if err then return { success = false, error = tostring(err) } end
        local stopped, stop_err = c[a.op](c, tostring(a.dataflow_id or ""))
        return { success = stopped == true, error = stop_err }
    elseif a.op == "observe_run" then
        -- The resident maintenance service is off in this harness; one tick observes the run.
        local db, db_err = sql.get("app:db")
        if db_err then return { success = false, error = tostring(db_err) } end
        local _, due_err = db:execute("UPDATE workflow_runs SET completion_check_at='2000-01-01T00:00:00Z'"
            .. " WHERE run_id=$1", { a.run_id })
        db:release()
        if due_err then return { success = false, error = tostring(due_err) } end
        local tick, tick_err = maintenance.tick(1, tostring(a.run_id))
        if tick_err then return { success = false, error = tostring(tick_err) } end
        return { success = tick.failures == 0, error = tick.last_error }
    elseif a.op == "output" then
        local c, err = client.new()
        if err then return { success = false, error = tostring(err) } end
        local result, output_err = c:output(tostring(a.dataflow_id or ""))
        if output_err then return { success = false, error = tostring(output_err) } end
        return { success = true, result = result }
    elseif a.op == "signal" then
        local c, err = client.new()
        if err then return { success = false, error = tostring(err) } end
        local result, signal_err = c:signal(
            tostring(a.dataflow_id or ""),
            tostring(a.signal_id or ""),
            type(a.payload) == "table" and a.payload or {}
        )
        if signal_err then return { success = false, error = tostring(signal_err) } end
        return { success = true, result = result }
    end
    return { success = false, error = "unknown op" }
end

local function await_arm(_args: any): Map
    return { success = true }
end

return { seam = seam, await_arm = await_arm }
