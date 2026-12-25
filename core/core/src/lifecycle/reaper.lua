-- The lifecycle reaper settles deletion reports in source order.

local component = require("component")
local component_teardown = require("component_teardown")
local consts = require("lifecycle_consts")
local persisted_json = require("persisted_json")
local registry = require("registry")
local funcs = require("funcs")
local security = require("security")
local execution_identity = require("execution_identity")
local component_envelope = require("component_envelope")
local time = require("time")

local M = {}

-- Bound on nested-ownership recursion: a guard against a pathological ownership cycle,
-- far above any real component tree depth.
local MAX_DEPTH = 64
local MAX_COMPONENTS_PER_TICK = 50
local CLEANUP_META_TYPE = "kickside.lifecycle.principal_cleanup"

local function cleanup_error(message: string, cause: any?): error
    if type(cause) == "userdata" then
        return (errors.wrap(cause, message) :: error)
    end
    return (errors.new({message = message, kind = errors.INTERNAL, retryable = true}) :: error)
end

type Budget = {remaining: integer, admitted: integer, assignment_error: error?}

local function owner_rows(owner_id: string, limit: integer): ({ any }?, error?)
    local rows, err = component.list_system({
        meta = { [consts.OWNER_META_KEY] = owner_id }, include = { meta = false },
        limit = limit, order_by = { field = "component_id", direction = "ASC" },
    })
    if err or type(rows) ~= "table" then return nil, cleanup_error("component owner scan failed", err) end
    return rows, nil
end

-- Follow ownership to its leaves before admitting a delete.
local function reap_owner(owner_id: string, depth: integer, budget: Budget): (string?, error?)
    if depth > MAX_DEPTH then return nil, cleanup_error("component ownership depth exceeds " .. tostring(MAX_DEPTH)) end
    local rows, list_err = owner_rows(owner_id, math.max(1, budget.remaining))
    if list_err then return nil, list_err end
    if #rows == 0 then return nil, nil end
    local wait: string? = nil
    for _, row in ipairs(rows) do
        if budget.remaining == 0 then break end
        local id = row.component_id
        if type(id) ~= "string" or id == "" then return nil, cleanup_error("component owner scan returned an invalid id") end
        local nested, nested_err = reap_owner(id, depth + 1, budget)
        if nested_err then return nil, nested_err end
        if not nested then
            if budget.remaining == 0 then break end
            local absent, delete_err, outcome = component.system_delete(id, "reparent_root", owner_id)
            budget.remaining = budget.remaining - 1
            if outcome == "enrolled" then budget.admitted = budget.admitted + 1 end
            if delete_err then
                local details = delete_err:details()
                local failure = cleanup_error("component owner delete failed for " .. id, delete_err)
                if type(details) ~= "table" or details.code ~= "component_delete_assignment"
                    or (details.status ~= "dead" and details.status ~= "missing") then return nil, failure end
                budget.assignment_error = budget.assignment_error or failure
                nested = "wait"
            elseif absent or outcome == "has_children" or outcome == "owner_changed" then
                nested = "scan"
            elseif outcome == "enrolled" or outcome == "waiting" then
                nested = "wait"
            else
                return nil, cleanup_error("component owner delete returned no outcome for " .. id)
            end
        end
        if nested == "scan" or wait == nil then wait = nested end
    end
    if budget.remaining == 0 then
        local more, more_err = owner_rows(owner_id, 1)
        if more_err then return nil, more_err end
        if #more == 0 then return nil, nil end
        if budget.admitted > 0 then return "scan", nil end
    end
    return wait or "wait", nil
end

local function cleanup_target(entry: any): string
    if type(entry) ~= "table" then return "" end
    if type((entry :: any).target) == "string" and (entry :: any).target ~= "" then
        return (entry :: any).target :: string
    end
    if type((entry :: any).id) == "string" then return (entry :: any).id :: string end
    return ""
end

local function run_principal_cleanups(owner_id: string): (string?, error?)
    local entries, find_err = registry.find({ ["meta.type"] = CLEANUP_META_TYPE })
    if find_err then
        return nil, (errors.wrap(find_err, "principal cleanup discovery failed") :: error)
    end
    for _, entry in ipairs(entries or {}) do
        local target = cleanup_target(entry)
        if target ~= "" then
            local result, call_err = funcs.call(target, {
                principal_id = owner_id,
                user_id = owner_id,
            })
            local hook_err = call_err
            if not hook_err and type(result) == "table" then
                if type((result :: any).error) == "userdata" then
                    hook_err = (result :: any).error
                elseif (result :: any).success == false then
                    hook_err = component_envelope.error_of(result :: any, target)
                end
            end
            if hook_err then
                local _, committed_page = component_teardown.cleanup_pending(hook_err)
                if committed_page and errors.is(hook_err, errors.CONFLICT)
                    and type(hook_err) == "userdata" and hook_err:retryable() == true then
                    return "scan", nil
                end
                return nil, errors.wrap(hook_err, "principal cleanup failed (" .. target .. ")")
            end
        end
    end
    return nil, nil
end

local function run(input: table): (table?, error?)
    local input_tbl: table = type(input) == "table" and input or {}
    local actor = security.actor()
    if actor == nil or not execution_identity.is_maintenance_key(actor:id()) then
        return nil, (errors.new({ message = "lifecycle reaper requires a framework caller",
            kind = errors.PERMISSION_DENIED }) :: error)
    end
    if input_tbl.thread_id ~= consts.thread_id() then
        return nil, (errors.new({ message = "lifecycle reaper input is not from the system lifecycle thread",
            kind = errors.PERMISSION_DENIED }) :: error)
    end
    local events: { any } = type(input_tbl.events) == "table" and input_tbl.events or {}
    local cursor: table = type(input_tbl.cursor) == "table" and input_tbl.cursor or {}
    local settled = tonumber(cursor.last_seq)
    if not settled then return nil, cleanup_error("lifecycle reaper requires a cursor position") end
    local projection: table = type(input_tbl.projection) == "table" and input_tbl.projection or {}
    local body: table = type(projection.body) == "table" and projection.body or {}

    local stats: table = type(body.stats) == "table" and body.stats or {}
    stats.reaped = tonumber(stats.reaped) or 0
    body.stats = stats

    local budget: Budget = {remaining = MAX_COMPONENTS_PER_TICK, admitted = 0}
    for _, ev in ipairs(events) do
        local seq = tonumber(ev.seq)
        if not seq or seq <= settled then return nil, cleanup_error("lifecycle event position is invalid") end
        local etype = ev.type
        if etype == consts.EVENT.PRINCIPAL_DELETED or etype == consts.EVENT.COMPONENT_DELETED then
            local payload, decode_err = persisted_json.decode_table(ev.body, "lifecycle.event.body")
            if decode_err then return nil, decode_err end
            local owner_id = payload.subject_id
            if type(owner_id) ~= "string" or owner_id == "" then
                return nil, (errors.new({ message = "lifecycle event subject_id must be a non-empty string",
                    kind = errors.INVALID }) :: error)
            end
            local pending, reap_err = reap_owner(owner_id, 0, budget)
            if reap_err then return nil, reap_err end
            if budget.assignment_error then return nil, budget.assignment_error end
            if not pending and etype == consts.EVENT.PRINCIPAL_DELETED then
                pending, reap_err = run_principal_cleanups(owner_id)
                if reap_err then return nil, reap_err end
                if not pending then
                    local more, probe_err = owner_rows(owner_id, 1)
                    if probe_err then return nil, probe_err end
                    if #more > 0 then pending = "scan" end
                end
            end
            if pending then
                local due = time.now():utc()
                if pending == "wait" then due = due:add(math.random(750, 1250) * time.MILLISECOND) end
                return {body = body, last_seq = settled, rearm = due:format(time.RFC3339NANO)}
            end
        end
        settled = seq
    end
    return {body = body, last_seq = settled}
end

M.run = run

return M
