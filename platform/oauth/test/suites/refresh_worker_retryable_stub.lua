-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Configurable stubs for isolated refresh_worker retryability tests.
local M = {}

local state = {
    completed = {},
    canceled = 0,
    run_as_result = nil,
    run_as_err = nil,
    open_instance = nil,
    open_err = nil,
    deadline = "2000-01-01T00:00:00Z",
    generation = 1,
}

function M.reset()
    state.completed = {}
    state.canceled = 0
    state.run_as_result = nil
    state.run_as_err = nil
    state.open_instance = nil
    state.open_err = nil
    state.deadline = "2000-01-01T00:00:00Z"
    state.generation = 1
end

function M.set_run_as(res, err) state.run_as_result, state.run_as_err = res, err end
function M.set_open(inst, err) state.open_instance, state.open_err = inst, err end
function M.completed() return state.completed end

-- jobs interface
function M.lease_valid() return true, nil end
function M.complete(id, lease, opts)
    state.completed[#state.completed + 1] = { id = id, lease = lease, opts = opts }
    return { ok = true }, nil
end
function M.cancel()
    state.canceled = state.canceled + 1
    return { ok = true }, nil
end

-- refresh_schedule interface
function M.read() return { refresh_wake_generation = state.generation }, nil end
function M.connection_deadline() return state.deadline, nil end
function M.dispatch() return { rearm = nil }, nil end

-- execution_identity interface
M.CONTEXT_KEY = "_execution_identity"
function M.run_as() return state.run_as_result, state.run_as_err end

-- component interface
M.ACCESS = { WRITE = 2 }
function M.get_private_context() return { _execution_identity = { version = 2 } }, nil end
function M.open() return state.open_instance, state.open_err end

-- refresh_once interface
function M.refresh() return { success = true }, nil end

return M
