-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- One view of a run for the people and the agent in a chat: the run's status, timing
-- and result, and its steps with their status, timing and failure reason. It reads a
-- dataflow, so a workflow run and a delegated agent run share it; a workflow run adds
-- its run id, workflow and lifecycle status. The chat card reads it over HTTP
-- (run_state_api), the agent reads its text form (WorkflowsRead action run_state).

local json = require("json")
local security = require("security")
local registry = require("registry")
local types = require("types")
local store = require("store")
local workflow_repo = require("workflow_repo")
local dataflow_repo = require("dataflow_repo")
local node_reader = require("node_reader")
local data_reader = require("data_reader")
local client = require("client")
local consts = require("consts")
local node_types = require("node_types")
local run_time = require("run_time")
local runs_completion = require("runs_completion")

type Map = { [string]: any }

local M = {}

local TERMINAL: { [string]: boolean } = {
    completed = true, failed = true, cancelled = true, terminated = true, skipped = true,
}

local KIND_OF: { [string]: string } = {
    [node_types.NODE_TYPE.FUNC] = "step",
    [node_types.NODE_TYPE.AGENT] = "agent",
    [node_types.NODE_TYPE.CYCLE] = "loop",
    [node_types.NODE_TYPE.PARALLEL] = "each",
    [node_types.NODE_TYPE.STATE] = "join",
}

local function str(value: any): string
    if type(value) == "string" then return value end
    return ""
end

local function map(value: any): Map
    if type(value) == "table" then return value :: Map end
    return {}
end

local function decode(value: any): any
    if type(value) ~= "string" then return value end
    local decoded, err = json.decode(value)
    if err then return value end
    return decoded
end

-- Engine reads answer with strings; the run state answers with errors.
local function engine_error(err: any): error
    return errors.new({ kind = errors.UNAVAILABLE, message = tostring(err) })
end

local function not_found(): error
    return errors.new({ kind = errors.NOT_FOUND, message = "run not found" })
end

-- The human reason of a failure record: { message } or a plain sentence.
local function reason_of(value: any): string?
    local v = decode(value)
    if type(v) == "table" then
        local message = str((v :: Map).message)
        if message ~= "" then return message end
        return nil
    end
    local text = str(v):gsub("^Node%s+%[[^%]]+%]%s+failed:%s*", "")
    if text == "" then return nil end
    return text
end

-- The code of a failure record. The cause's own code names what went wrong; the record's
-- names the operation it stopped.
local function code_of(value: any): string?
    local record = map(decode(value))
    local cause = str(map(map(record.cause).details).code)
    if cause ~= "" then return cause end
    local code = str(record.code)
    if code ~= "" then return code end
    return nil
end

local function step_kind(node: Map): string
    return KIND_OF[str(node.type)] or "step"
end

-- A step of the run. The engine creates the nodes of a run together at its start, so a step
-- starts when its last input arrives (input_at); a node created by its parent while it runs
-- has none recorded and starts when it is created. A step that a finished run left at work
-- ended with the run.
local function step_of(node: Map, input_at: string?, ended: Map?): Map
    local meta = map(decode(node.metadata))
    local status = str(node.status)
    if status == "" then status = consts.STATUS.PENDING end
    local finished_at = TERMINAL[status] and str(node.updated_at) or ""
    if ended and (status == "running" or status == "waiting") then
        status = ended.status == "terminated" and "terminated" or "cancelled"
        finished_at = str(ended.at)
    end
    local started_at = status ~= consts.STATUS.PENDING and (input_at or str(node.created_at)) or ""
    local step: Map = {
        id = str(node.node_id),
        title = str(meta.title) ~= "" and meta.title or step_kind(node),
        kind = step_kind(node),
        status = status,
        started_at = started_at ~= "" and started_at or nil,
        finished_at = finished_at ~= "" and finished_at or nil,
        duration_ms = finished_at ~= "" and run_time.duration_ms(started_at, finished_at) or nil,
        iteration = tonumber(meta.iteration),
        steps = {},
    }
    if status == "failed" then
        step.reason = reason_of(meta.error) or reason_of(meta.status_message)
        step.code = code_of(meta.error)
    elseif str(meta.status_message) ~= "" then
        step.note = meta.status_message
    end
    return step
end

local function hidden(node: Map): boolean
    local meta = map(decode(node.metadata))
    return str(node.status) == consts.STATUS.TEMPLATE or map(meta.presentation).hidden == true
end

local function order_of(node: Map): number
    return tonumber(map(map(decode(node.metadata)).presentation).order) or 0
end

-- Where a parked step is answered. The function that opened the wait (its arm) declares the
-- way in meta.answer_route, with {dataflow_id} and {signal_id} in place of the wait's ids.
local function answer_route(declared: any, dataflow_id: string, signal_id: string): string?
    local route = str(declared)
    if route == "" then return nil end
    local ids: { [string]: string } = { dataflow_id = dataflow_id, signal_id = signal_id }
    return (route:gsub("{([%w_]+)}", ids))
end

-- fold(input) -> state. input = { flow, nodes, inputs?, run?, title?, output?, answers? }; inputs
-- are the nodes' input rows, oldest first; answers is where the caller answers a step, by its
-- node id. Pure.
function M.fold(input: Map): Map
    local flow = map(input.flow)
    local run = input.run and map(input.run) or nil
    local nodes: { Map } = {}
    for _, raw in ipairs(type(input.nodes) == "table" and input.nodes or {}) do
        if not hidden(raw :: Map) then nodes[#nodes + 1] = raw :: Map end
    end
    table.sort(nodes, function(a: Map, b: Map): boolean
        if str(a.parent_node_id) == "" and str(b.parent_node_id) == "" and order_of(a) ~= order_of(b) then
            return order_of(a) < order_of(b)
        end
        if str(a.created_at) ~= str(b.created_at) then return str(a.created_at) < str(b.created_at) end
        return str(a.node_id) < str(b.node_id)
    end)
    local status = run and str(run.status) or str(flow.status)
    if run and not types.RUN_TERMINAL[status] and str(flow.status) == "waiting" then status = "waiting" end
    if status == "" then status = "pending" end
    -- The engine's timestamps are the precise ones (run rows keep whole seconds); a run row
    -- without its engine flow yet keeps its own.
    local engine_started = str(flow.created_at)
    local started_at = engine_started ~= "" and engine_started or (run and str(run.started_at) or "")
    local finished_at = TERMINAL[str(flow.status)] and str(flow.updated_at)
        or (run and types.RUN_TERMINAL[status] and str(run.finished_at) or "")
    local by_id: { [string]: Map } = {}
    local input_at: { [string]: string } = {}
    for _, row in ipairs(type(input.inputs) == "table" and input.inputs or {}) do
        input_at[str((row :: Map).node_id)] = str((row :: Map).created_at)
    end
    local ended: Map? = TERMINAL[status] and finished_at ~= "" and { status = status, at = finished_at } or nil
    for _, node in ipairs(nodes) do
        local id = str(node.node_id)
        local step = step_of(node, input_at[id], ended)
        if step.status == "waiting" then step.answer_route = map(input.answers)[id] end
        by_id[id] = step
    end
    local steps: { Map } = {}
    local counts: Map = { total = 0, done = 0, failed = 0, running = 0 }
    for _, node in ipairs(nodes) do
        local step = by_id[str(node.node_id)]
        local parent = by_id[str(node.parent_node_id)]
        if parent then
            local children = parent.steps :: { Map }
            children[#children + 1] = step
        else
            steps[#steps + 1] = step
            counts.total = counts.total + 1
            if step.status == "completed" or step.status == "skipped" then counts.done = counts.done + 1 end
            if step.status == "failed" then counts.failed = counts.failed + 1 end
            if step.status == "running" or step.status == "waiting" then counts.running = counts.running + 1 end
        end
    end

    local state: Map = {
        dataflow_id = str(flow.dataflow_id),
        title = str(input.title) ~= "" and input.title or (str(map(decode(flow.metadata)).title) ~= "" and map(decode(flow.metadata)).title or "Run"),
        status = status,
        started_at = started_at ~= "" and started_at or nil,
        finished_at = finished_at ~= "" and finished_at or nil,
        duration_ms = finished_at ~= "" and run_time.duration_ms(started_at, finished_at) or nil,
        counts = counts,
        steps = steps,
    }
    if run then
        state.run_id = run.run_id
        local ref = map(run.flow_ref or run.draft_ref)
        state.workflow_id = ref.id
        state.version = ref.version
    end
    if status == "failed" or status == "cancelled" or status == "terminated" then
        state.reason = run and reason_of(run.error) or nil
        state.code = run and code_of(run.error) or nil
        for _, step in ipairs(steps) do
            if step.reason then
                state.reason, state.code = state.reason or step.reason, state.code or step.code
                break
            end
        end
    end
    if status == "completed" and input.output ~= nil then state.result = input.output end
    return state
end

local function run_for(dataflow_id: string): (Map?, error?)
    local db, db_err = store.open_db()
    if not db then return nil, db_err end
    local rows, err = db:query("SELECT * FROM " .. types.TABLES.RUNS .. " WHERE dataflow_id = $1 LIMIT 1", { dataflow_id })
    db:release()
    if err then return nil, engine_error(err) end
    local row = type(rows) == "table" and rows[1] or nil
    if not row then return nil, nil end
    local version = tonumber(row.version) or 0
    local out: Map = {
        run_id = row.run_id, status = row.status, error = row.error,
        started_at = row.started_at, finished_at = row.finished_at,
    }
    if version > 0 then out.flow_ref = { kind = "flow", id = row.workflow_id, version = version }
    else out.draft_ref = { kind = "flow", id = row.workflow_id } end
    return out, nil
end

-- The dataflow, its workflow run and title, after the caller's access is checked: a
-- workflow run needs READ on its workflow, any other dataflow must be the caller's own.
local function load(dataflow_id: any): (Map?, error?)
    if type(dataflow_id) ~= "string" or dataflow_id == "" then return nil, not_found() end
    local actor = security.actor()
    if not actor then return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "authentication required" }) end
    local flow, flow_err = dataflow_repo.get(dataflow_id)
    if flow_err or type(flow) ~= "table" then return nil, not_found() end
    if str((flow :: Map).parent_dataflow_id) ~= "" then return nil, not_found() end
    local run, run_err = run_for(dataflow_id)
    if run_err then return nil, run_err end
    local title: string? = nil
    if run then
        local workflow_id = map(run.flow_ref or run.draft_ref).id
        if workflow_repo.require_access(workflow_id, workflow_repo.ACCESS.READ :: number) then return nil, not_found() end
        local rows = workflow_repo.list({ id = workflow_id, limit = 1 })
        local row = type(rows) == "table" and rows[1] or nil
        if row and str(row.title) ~= "" then title = row.title end
    elseif str((flow :: Map).actor_id) ~= tostring(actor:id()) then
        return nil, not_found()
    end
    return { flow = flow, run = run, title = title }, nil
end

-- Answer routes of parked nodes whose arm declares meta.answer_route, keyed by node id.
function M.waiting_answers(dataflow_id: string, node_ids: { string }?, reader: any?): (Map?, error?)
    local out: Map = {}
    if node_ids and #node_ids == 0 then return out, nil end
    local query, query_err = (reader or node_reader).with_dataflow(dataflow_id)
    if query_err or not query then return out, engine_error(query_err or "node reader unavailable") end
    if node_ids then
        query = query:with_nodes(node_ids)
    else
        query = query:with_statuses("waiting")
    end
    local rows, err = query:fetch_options({ config = true, metadata = false }):all()
    if err then return out, engine_error(err) end
    for _, row in ipairs(rows or {}) do
        local config = map(decode((row :: Map).config))
        local node_id = str((row :: Map).node_id)
        if str(config.arm_id) ~= "" then
            local arm, arm_err = registry.get(config.arm_id)
            if arm_err and not errors.is(arm_err, errors.NOT_FOUND) then return out, engine_error(arm_err) end
            local signal_id = str(config.signal_id) ~= "" and str(config.signal_id) or node_id
            out[node_id] = answer_route(map(map(arm).meta).answer_route, dataflow_id, signal_id)
        end
    end
    return out, nil
end

-- Where the caller answers the run's parked steps, by node id. The person who started the run
-- answers them; anyone else who can read the run gets none.
local function answers_for(flow: Map, nodes: { Map }): (Map, error?)
    local actor = security.actor()
    if not actor or str(flow.actor_id) ~= tostring(actor:id()) then return {}, nil end
    local waiting: { string } = {}
    for _, node in ipairs(nodes) do
        if str(node.status) == "waiting" then waiting[#waiting + 1] = str(node.node_id) end
    end
    if #waiting == 0 then return {}, nil end
    local answers, err = M.waiting_answers(str(flow.dataflow_id), waiting)
    return answers or {}, err
end

function M.read(dataflow_id: any): (Map?, error?)
    local loaded, err = load(dataflow_id)
    if err or not loaded then return nil, err end
    local id = tostring(dataflow_id)
    local nodes, nodes_err = node_reader.with_dataflow(id):fetch_options({ config = false, metadata = true }):all()
    if nodes_err then return nil, engine_error(nodes_err) end
    local inputs, inputs_err = data_reader.with_dataflow(id):with_data_types(consts.DATA_TYPE.NODE_INPUT)
        :fetch_options({ content = false, metadata = false, resolve_references = false }):all()
    if inputs_err then return nil, engine_error(inputs_err) end
    local answers, answers_err = answers_for(loaded.flow :: Map, nodes or {})
    if answers_err then return nil, answers_err end
    local status = loaded.run and str(loaded.run.status) or str(loaded.flow.status)
    local output: any = nil
    if status == "completed" then
        local c, client_err = client.new()
        if client_err or not c then return nil, engine_error(client_err) end
        local out, out_err = c:output(id)
        if out_err then return nil, engine_error(out_err) end
        output = out
    end
    return M.fold({ flow = loaded.flow, run = loaded.run, title = loaded.title, nodes = nodes or {}, inputs = inputs, output = output, answers = answers }), nil
end

-- step(dataflow_id, node_id) -> { output? } for one step, read on demand.
function M.step(dataflow_id: any, node_id: any): (Map?, error?)
    local loaded, err = load(dataflow_id)
    if err or not loaded then return nil, err end
    if type(node_id) ~= "string" or node_id == "" then return nil, not_found() end
    local id = tostring(dataflow_id)
    local node, node_err = node_reader.with_dataflow(id):with_nodes(node_id):fetch_options({ config = false, metadata = true }):one()
    if node_err or type(node) ~= "table" then return nil, not_found() end
    -- The step's result row names its output rows; the run inspector's hydration reads them.
    local rows, rows_err = data_reader.with_dataflow(id):with_nodes(node_id)
        :with_data_types(consts.DATA_TYPE.NODE_RESULT):order_by("data_id", "ASC"):all()
    if rows_err then return nil, engine_error(rows_err) end
    local status = loaded.run and str(loaded.run.status) or str(loaded.flow.status)
    local hydrate_err = runs_completion.hydrate_step_outputs({ status = status, dataflow_id = id }, rows, data_reader)
    if hydrate_err then return nil, hydrate_err end
    local out: Map = { id = node_id, status = str((node :: Map).status) }
    for _, row in ipairs(rows or {}) do
        local content = (row :: Map).content
        if type(content) == "table" and content.output ~= nil then out.output = content.output end
    end
    return out, nil
end

local function duration_text(ms: any): string
    local n = tonumber(ms)
    if not n then return "" end
    if n < 1000 then return string.format(" in %dms", math.floor(n)) end
    if n < 60000 then return string.format(" in %.1fs", n / 1000) end
    return string.format(" in %dm %ds", math.floor(n / 60000), math.floor((n % 60000) / 1000))
end

local function step_lines(lines: { string }, steps: { Map }, depth: number): ()
    for index, step in ipairs(steps) do
        local line = string.rep("  ", depth) .. tostring(index) .. ". " .. str(step.title)
            .. (step.iteration and (" (item " .. tostring(math.floor(step.iteration)) .. ")") or "")
            .. ": " .. str(step.status) .. duration_text(step.duration_ms)
        if step.reason then line = line .. " - " .. str(step.reason) end
        lines[#lines + 1] = line
        if depth < 2 then step_lines(lines, step.steps or {}, depth + 1) end
    end
end

-- The same facts as compact text for a model.
function M.text(state: Map): string
    local counts = map(state.counts)
    local lines: { string } = {
        "Run \"" .. str(state.title) .. "\": " .. str(state.status) .. duration_text(state.duration_ms)
            .. ", " .. tostring(counts.done or 0) .. " of " .. tostring(counts.total or 0) .. " steps done.",
    }
    if state.run_id then lines[#lines + 1] = "Run id: " .. str(state.run_id) end
    if state.reason then lines[#lines + 1] = "Failed because: " .. str(state.reason) end
    lines[#lines + 1] = "Steps:"
    step_lines(lines, state.steps or {}, 1)
    if state.result ~= nil then
        local encoded = json.encode(state.result)
        local text = type(state.result) == "string" and state.result or (encoded or "")
        if #text > 2000 then text = text:sub(1, 2000) .. "..." end
        lines[#lines + 1] = "Result: " .. text
    end
    return table.concat(lines, "\n")
end

-- The run state of a workflow run by its run id, for the agent.
function M.read_run(run_id: any): (Map?, error?)
    if type(run_id) ~= "string" or run_id == "" then return nil, not_found() end
    local db, db_err = store.open_db()
    if not db then return nil, db_err end
    local rows, err = db:query("SELECT dataflow_id FROM " .. types.TABLES.RUNS .. " WHERE run_id = $1 LIMIT 1", { run_id })
    db:release()
    if err then return nil, engine_error(err) end
    local row = type(rows) == "table" and rows[1] or nil
    if not row or str(row.dataflow_id) == "" then return nil, not_found() end
    return M.read(row.dataflow_id)
end

return M
