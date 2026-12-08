-- Workflows consumes the published Dataflow client only. Engine ownership and
-- duplicate start fencing belong to Dataflow, not to a workflow-side protocol.
local errors = require("errors")
local client = require("client")
local types = require("types")

local M = {}
local RUN_HANDLER = "kickside.workflows.runs:resume"
M.RUN_HANDLERS = { RUN_HANDLER, types.RUN_COMPLETED_FUNC }
local REQUIRED = { "create_workflow", "start", "execute", "output", "get_status" }
local TERMINAL = { completed = true, failed = true, cancelled = true, terminated = true }

function M.delete_finished(rows: { any }, handler: string?): error?
    local cli: any = nil
    for _, row in ipairs(rows) do
        if type(row.dataflow_id) == "string" and row.dataflow_id ~= "" then
            if not cli then
                local opened, open_err = client.new()
                if open_err then return errors.wrap(open_err, "Open Dataflow retention client") end
                cli = opened
            end
            local _, err = cli:delete_finished(row.dataflow_id, handler or RUN_HANDLER)
            -- A run row carries only the flow ID. Let Dataflow check the legacy
            -- handler when its ownership check rejects the current handler.
            if not handler and err and errors.is(err, errors.PERMISSION_DENIED) then
                _, err = cli:delete_finished(row.dataflow_id, types.RUN_COMPLETED_FUNC)
            end
            if err then return err end
        end
    end
    return nil
end

function M.list_finished(handler: string, after: string?, limit: integer): ({ any }?, error?)
    local cli, err = client.new()
    if err then return nil, errors.wrap(err, "Open Dataflow retention client") end
    return cli:list_finished(handler, after, limit)
end

function M.require_methods(client_instance: any): (any?, any?)
    for _, name in ipairs(REQUIRED) do
        if type(client_instance[name]) ~= "function" then
            return nil, errors.new({ kind = errors.INTERNAL, retryable = false,
                message = "Dataflow client does not support " .. name,
                details = { error_kind = "deployment" } })
        end
    end
    return client_instance, nil
end

local function read_status(cli: any, id: string): (any?, any?)
    local status, err = cli:get_status(id)
    if err or type(status) ~= "string" then return nil, err or "dataflow status unavailable" end
    return { status = status }, nil
end

local function read_output(cli: any, id: string, current: any): (any?, any?)
    if TERMINAL[current.status] then
        local output, output_err = cli:output(id)
        if output_err then return nil, output_err end
        current.output = output
    end
    return current, nil
end

function M.read(cli: any, id: string): (any?, any?)
    local current, read_err = read_status(cli, id)
    if not current then return nil, read_err end
    return read_output(cli, id, current)
end

-- The reservation and its exact creation payload commit before this function.
-- A failed/ambiguous create can only retry the same unique Dataflow primary key.
-- An admitted run with a missing engine is never recreated.
function M.run(cli: any, row: any, payload: any, sync: boolean?): (any?, any?, any?)
    local id = tostring(row.dataflow_id)
    local current, read_err = read_status(cli, id)
    if not current then
        if row.admission_state == "admitted" then return nil, read_err, nil end
        local created, create_err = cli:create_workflow(payload.commands, payload.options)
        current, read_err = read_status(cli, id)
        if not current then return nil, create_err or read_err or "dataflow creation unavailable", nil end
        if not create_err and created ~= id then return nil, "create_workflow returned a different id", nil end
    end
    local execution: any = nil
    -- Admission records a successful durable activation request. Status may
    -- still lag that request; observing an admitted run never starts it again.
    if current.status == "pending" and row.admission_state == "admitted" then
        current.status = "running"
    end
    if current.status == "pending" then
        local started, start_err: any
        if sync then
            execution, start_err = cli:execute(id, payload.start_options)
            started = execution
        else
            started, start_err = cli:start(id, payload.start_options)
        end
        -- A lost response may have committed start or even completion. Read
        -- the same persisted flow before deciding whether admission is pending.
        current, read_err = read_status(cli, id)
        if not current then return nil, read_err or start_err, execution end
        if current.status == "pending" then
            if start_err or not started then return nil, start_err or "dataflow start unavailable", execution end
            -- start's successful response means durable execution was requested;
            -- the orchestrator may not have written running yet, or may be parked.
            current.status = "running"
        end
        if type(execution) == "table" then current.error = execution.error end
    end
    -- A passivated Dataflow persists waiting; its own signal/timer wake resumes it.
    if current.status == "waiting" then current.status = "running" end
    if current.status ~= "running" and not TERMINAL[current.status] then
        return nil, "unexpected dataflow status: " .. tostring(current.status), execution
    end
    current, read_err = read_output(cli, id, current)
    return current, read_err, execution
end

return M
