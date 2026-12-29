-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

local state = {
    block_calls = 0,
    flow_calls = 0,
    last_flow_args = nil,
}

function M.reset()
    state.block_calls = 0
    state.flow_calls = 0
    state.last_flow_args = nil
end

function M.stats()
    return {
        block_calls = state.block_calls,
        flow_calls = state.flow_calls,
        last_flow_args = state.last_flow_args,
    }
end

function M.record_blocks()
    state.block_calls = state.block_calls + 1
end

function M.record_flows(opts)
    state.flow_calls = state.flow_calls + 1
    state.last_flow_args = opts
end

return M
