-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local sql = require("sql")
local reader = require("component_reader")
local component_types = require("component_types")
local context_policy = require("context_policy")
local envelope = require("envelope")
local jobs = require("jobs")
local ops = require("component_ops")
local placement = require("placement")

local M = {}
local MAX_DESCENDANTS = 1000

local function under(parent_id: string, id: string): (boolean, error?)
    local db, db_err = sql.get(ops.db_id())
    if db_err then return false, db_err end
    local inside, inside_err = placement.is_self_or_descendant(db, parent_id, id)
    local _, release_err = db:release()
    return inside, inside_err or release_err
end

-- Placement is distinct from lifecycle ownership. Preflight the complete tree,
-- including children hidden from the caller, before committing any delete intent.
function M.run(parent_id: string): (boolean?, error?)
    local deadline = time.now():add("10m")
    local removed = 0
    local user_id: string? = nil
    -- Grants can change while the deletion runs, so READ is checked when a blocker is named.
    local function readable(id: string): boolean
        if id == parent_id or not user_id then return false end
        local row, read_err = reader.new():with_components(id):with_user(user_id)
            :with_access_mask(component_types.ACCESS.READ):include_options({meta = false}):one()
        return row ~= nil and read_err == nil
    end
    local function blocked(id: string?, cause: any, hidden_message: string?): error
        local details: any = {deleted_count = removed}
        local message = hidden_message or "a component under this knowledge base cannot be deleted"
        local named = id ~= nil and readable(id)
        if named then
            message = "cannot delete child component " .. id .. ": " .. tostring(cause)
            details.component_id = id
        elseif not id then message = tostring(cause) end
        if named and type(cause) == "userdata" then
            for key, value in pairs(cause:details() or {}) do
                if details[key] == nil then details[key] = value end
            end
            return errors.new({kind = cause:kind(), retryable = cause:retryable(),
                message = message .. "; " .. removed .. " child components removed", details = details})
        end
        return errors.new({kind = errors.CONFLICT,
            message = message .. "; " .. removed .. " child components removed", details = details})
    end
    local function budget(): error?
        if not time.now():before(deadline) then
            return blocked(nil, "dependent deletion exceeds the 10-minute request limit; delete in parts")
        end
        return nil
    end
    local expired = budget()
    if expired then return nil, expired end
    local _, access_err = context_policy.validate_access(parent_id, component_types.ACCESS.DELETE)
    if access_err then return nil, access_err end
    local actor, _, identity_err = context_policy.current_runtime_identity()
    if identity_err then return nil, identity_err end
    user_id = (actor :: any):id()
    local order: {string} = {parent_id}
    local index = 1
    -- Parents precede descendants in this worklist; reverse order deletes every
    -- descendant before its parent without consuming the Lua call stack.
    while index <= #order do
        local id, offset = order[index], 0
        while true do
            expired = budget()
            if expired then return nil, expired end
            local page_size = math.min(100, MAX_DESCENDANTS + 2 - #order)
            local children, read_err = reader.new():with_parent(id):include_options({meta = false})
                :order_by("component_id", "ASC"):limit(page_size, offset):all()
            if read_err then return nil, blocked(id, read_err) end
            for _, child in ipairs(children or {}) do
                if #order > MAX_DESCENDANTS then
                    return nil, blocked(nil, "knowledge base has more than 1000 descendants; delete in parts")
                end
                local cid = child.component_id
                expired = budget()
                if expired then return nil, expired end
                local permitted, permission_err = reader.new():with_components(cid):with_user(user_id)
                    :with_access_mask(component_types.ACCESS.DELETE):include_options({meta = false}):one()
                if permission_err or not permitted then
                    return nil, blocked(cid, permission_err or "DELETE access is required",
                        "a component under this knowledge base cannot be deleted by you")
                end
                order[#order + 1] = cid
            end
            if #children < page_size then break end
            offset = offset + #children
        end
        index = index + 1
    end
    if #order == 1 then return true, nil end
    expired = budget()
    if expired then return nil, expired end
    local svc, service_err = context_policy.get_component_service()
    if service_err then return nil, service_err end
    for position = #order, 2, -1 do
        local id = order[position]
        expired = budget()
        if expired then return nil, expired end
        local inside, inside_err = under(parent_id, id)
        if inside_err then return nil, blocked(id, inside_err) end
        if not inside then return nil, blocked(nil, "a component has left this knowledge base during its deletion") end
        expired = budget()
        if expired then return nil, expired end
        local result, delete_err = (svc :: any):delete({component_id = id})
        local result_err = delete_err or envelope.error_of(result, "delete child")
        if result_err then return nil, blocked(id, result_err) end
        -- Normal deletion owns teardown and its lease. Observe its result rather
        -- than invoking the provider or deletion worker from this request frame.
        while true do
            expired = budget()
            if expired then return nil, expired end
            local row, read_err = reader.new():with_components(id):include_options({meta = false}):one()
            if read_err then return nil, blocked(id, read_err) end
            if not row then removed = removed + 1; break end
            expired = budget()
            if expired then return nil, expired end
            local job, job_err = jobs.get_job(result.job_id)
            if job_err then return nil, blocked(id, job_err) end
            if not job then return nil, blocked(id, "deletion job is absent") end
            if job.status == "dead" or job.status == "cancelled" then
                return nil, blocked(id, job.last_error or job.status)
            end
            time.sleep("10ms")
        end
    end
    return true, nil
end

return M
