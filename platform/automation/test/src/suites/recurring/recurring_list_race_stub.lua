-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Configurable stub for component.query and automations_lib (read_config/status)
-- used to deterministically exercise TOCTOU races in recurring_tasks list.
local M = {}

M.ACCESS = { READ = 1, WRITE = 2, DELETE = 4, ADMIN = 8 }

local state = {
    rows = {},
    failures = {},
    queries = {},
}

local function make_error(spec)
    if not spec then return nil end
    local message = spec.message
    local details = spec.details
    if spec.preset == "automation_not_found" then
        message = message or "automation not found"
        details = details or { reason = "automation_not_found" }
    elseif spec.preset == "automation_type_not_found" then
        message = message or "automation type not found"
        details = details or { reason = "automation_type_not_found" }
    elseif spec.preset == "component_access_denied" then
        -- Exact concealed not-found / access-loss contract from
        -- core/component/src/context.lua:M.get_access_context.
        message = message or "Component not found or access denied"
        details = details or { error_kind = "access" }
    end
    return errors.new({
        kind = spec.kind,
        message = message or "simulated failure",
        retryable = spec.retryable == true,
        details = details,
    })
end

local function remove_row(id)
    local kept = {}
    for _, row in ipairs(state.rows) do
        if row.component_id ~= id then
            kept[#kept + 1] = row
        end
    end
    state.rows = kept
end

function M.reset(scenario)
    state.rows = {}
    state.failures = {}
    state.queries = {}
    for _, id in ipairs(scenario.ids or {}) do
        state.rows[#state.rows + 1] = {
            component_id = id,
            impl_id = "kickside.automation.recurring:task",
            meta = { owner = scenario.owner or "race_owner", title = "Task " .. id },
        }
    end
    for id, failure in pairs(scenario.failures or {}) do
        state.failures[id] = failure
    end
end

function M.queries()
    return state.queries
end

function M.query(opts)
    local offset = opts.offset or 0
    local limit = opts.limit or #state.rows
    state.queries[#state.queries + 1] = { offset = offset, limit = limit }
    local out = {}
    for index = offset + 1, math.min(offset + limit, #state.rows) do
        out[#out + 1] = state.rows[index]
    end
    return out, nil
end

function M.read_config(id)
    local failure = state.failures[id]
    if failure and failure.stage == "read_config" then
        if failure.remove then remove_row(id) end
        return nil, make_error(failure)
    end
    return {
        title = "Task " .. id,
        schedule = { type = "interval", expression = "1h" },
        target = { kind = "action", port = "kickside.automation.recurring.fixture:action", input = { text = id } },
    }, nil
end

function M.status(id)
    local failure = state.failures[id]
    if failure and failure.stage == "status" then
        if failure.remove then remove_row(id) end
        return nil, make_error(failure)
    end
    return {
        drives = { { enabled = true, phase = "active" } },
        delivery_failures = { count = 0 },
    }, nil
end

return M
