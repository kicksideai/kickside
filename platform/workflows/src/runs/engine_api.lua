-- Workflows consumes the published Dataflow client only. Engine ownership and
-- duplicate start fencing belong to Dataflow, not to a workflow-side protocol.
local errors = require("errors")
local client = require("client")
local types = require("types")
local logger = require("logger")

local M = {}
local log = logger:named("workflows.runs.engine")
local RUN_HANDLER = "kickside.workflows.runs:resume"
M.RUN_HANDLERS = { RUN_HANDLER, types.RUN_COMPLETED_FUNC }
local REQUIRED = { "create_workflow", "activate", "wait", "release", "output", "get_status" }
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
-- The third value is the activation the caller passes to settle.
function M.activate(cli: any, row: any, payload: any): (any?, any?, any?)
    local id = tostring(row.dataflow_id)
    local current, read_err = read_status(cli, id)
    if not current then
        if row.admission_state == "admitted" then return nil, read_err, nil end
        local created, create_err = cli:create_workflow(payload.commands, payload.options)
        current, read_err = read_status(cli, id)
        if not current then return nil, create_err or read_err or "dataflow creation unavailable", nil end
        if not create_err and created ~= id then return nil, "create_workflow returned a different id", nil end
    end
    local activation: any = nil
    if current.status == "pending" then
        -- Admission records a durable activation. Status may lag it; observing
        -- an admitted run never activates it again.
        if row.admission_state == "admitted" then
            current.status = "running"
        else
            local activate_err: any
            activation, activate_err = cli:activate(id, payload.start_options)
            if activation then
                current.status = activation.terminal and activation.status or "running"
            else
                -- A lost response may have committed the activation or even completion.
                current, read_err = read_status(cli, id)
                if not current then return nil, read_err or activate_err, nil end
                if current.status == "pending" then
                    return nil, activate_err or "dataflow activation unavailable", nil
                end
            end
        end
    end
    if current.status ~= "running" and current.status ~= "waiting" and not TERMINAL[current.status] then
        return nil, "unexpected dataflow status: " .. tostring(current.status), nil
    end
    current, read_err = read_output(cli, id, current)
    return current, read_err, activation
end

-- Record an activated run through record(current), then start its engine: here
-- when wait is set, otherwise in the overseer. A run that is not recorded still
-- goes to the overseer; its completion or maintenance records it.
-- Returns the last record, the engine state and the result of the wait.
function M.settle(cli: any, row: any, current: any, activation: any, record: (any) -> (any?, any?),
    wait: boolean?): (any?, any?, any?, any?)
    local id = tostring(row.dataflow_id)
    local recorded, record_err = record(current)
    local admitted = not record_err and type(recorded) == "table" and recorded.admitted == true
    if not activation or activation.terminal then return recorded, record_err, current, nil end
    if not wait or not admitted then
        local _, release_err = cli:release(activation)
        if release_err then
            log:warn("workflow run waits for the engine's own scan", { dataflow_id = id, error = tostring(release_err) })
        end
        return recorded, record_err, current, nil
    end
    local execution, wait_err = cli:wait(activation)
    if not execution then
        log:warn("workflow run continues without its caller", { dataflow_id = id, error = tostring(wait_err) })
    end
    local observed, read_err = M.read(cli, id)
    if not observed then return nil, read_err, nil, execution end
    if observed.status == "pending" then observed.status = "running" end
    if type(execution) == "table" then observed.error = execution.error end
    if TERMINAL[observed.status] then
        recorded, record_err = record(observed)
    end
    return recorded, record_err, observed, execution
end

function M.run(cli: any, row: any, payload: any, record: (any) -> (any?, any?)): (any?, any?)
    local current, err, activation = M.activate(cli, row, payload)
    if err or not current then return nil, err or "dataflow start pending" end
    local recorded, record_err = M.settle(cli, row, current, activation, record)
    return recorded, record_err
end

return M
