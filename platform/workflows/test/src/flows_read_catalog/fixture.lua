-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

local state = {
    block_calls = 0,
    flow_calls = 0,
    flow_catalog_calls = 0,
    flow_summary_calls = 0,
    flow_search_calls = 0,
    last_flow_args = nil,
    repo_list_calls = 0,
    last_repo_list_args = nil,
    require_access_calls = 0,
    version_get_calls = 0,
    version_get_source_calls = 0,
    repo_rows = {},
}

function M.reset(repo_rows)
    state.block_calls = 0
    state.flow_calls = 0
    state.flow_catalog_calls = 0
    state.flow_summary_calls = 0
    state.flow_search_calls = 0
    state.last_flow_args = nil
    state.repo_list_calls = 0
    state.last_repo_list_args = nil
    state.require_access_calls = 0
    state.version_get_calls = 0
    state.version_get_source_calls = 0
    if repo_rows ~= nil then
        state.repo_rows = repo_rows
    end
end

function M.repo_rows()
    return state.repo_rows
end

function M.stats()
    return {
        block_calls = state.block_calls,
        flow_calls = state.flow_calls,
        flow_catalog_calls = state.flow_catalog_calls,
        flow_summary_calls = state.flow_summary_calls,
        flow_search_calls = state.flow_search_calls,
        last_flow_args = state.last_flow_args,
        repo_list_calls = state.repo_list_calls,
        last_repo_list_args = state.last_repo_list_args,
        require_access_calls = state.require_access_calls,
        version_get_calls = state.version_get_calls,
        version_get_source_calls = state.version_get_source_calls,
    }
end

function M.record_blocks()
    state.block_calls = state.block_calls + 1
end

function M.record_flows(kind, opts)
    state.flow_calls = state.flow_calls + 1
    if kind == "catalog" then
        state.flow_catalog_calls = state.flow_catalog_calls + 1
    elseif kind == "summaries" then
        state.flow_summary_calls = state.flow_summary_calls + 1
    elseif kind == "search_summaries" then
        state.flow_search_calls = state.flow_search_calls + 1
    end
    state.last_flow_args = opts
end

function M.record_repo_list(opts)
    state.repo_list_calls = state.repo_list_calls + 1
    state.last_repo_list_args = opts
end

function M.record_require_access()
    state.require_access_calls = state.require_access_calls + 1
end

function M.record_version_get()
    state.version_get_calls = state.version_get_calls + 1
end

function M.record_version_get_source()
    state.version_get_source_calls = state.version_get_source_calls + 1
end

return M
