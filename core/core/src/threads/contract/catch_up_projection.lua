-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local common = require("contract_common")
local freshness = require("freshness_common")
local reader = require("proj_reader")
local observe = require("observe_projection").observe
local await = require("await_projection").await

local function invalid(message: string): error
    return errors.new({kind = errors.INVALID, message = message})
end

local function catch_up_projection(args: unknown): (table?, error?)
    local request = type(args) == "table" and args or {}
    if not common.is_str(request.thread_id) then return nil, invalid("thread_id is required") end
    if not common.is_str(request.kind) then return nil, invalid("kind is required") end
    local max_ticks, ticks_err = common.normalize_int_arg(request.max_ticks, "max_ticks", 1, 1000)
    if ticks_err then return nil, ticks_err end
    max_ticks = max_ticks or 20
    local deadline, deadline_err
    if request.deadline ~= nil then
        if type(request.deadline) == "string" then deadline, deadline_err = time.parse(time.RFC3339, request.deadline) end
        if deadline_err or not deadline then return nil, invalid("deadline must be an RFC3339 instant") end
    end
    local target_seq: integer? = nil
    if request.target_seq ~= nil then
        target_seq = type(request.target_seq) == "number" and math.tointeger(request.target_seq) or nil
        if not target_seq or target_seq < 0 then return nil, invalid("target_seq must be a non-negative integer") end
    end

    -- Select the receipt and the target under the Threads event-read policy.
    local thread_id = request.thread_id :: string
    local authorize = {}
    local head: integer = 0
    local selected, select_err = freshness.in_db(function(db: sql.DB): (table?, error?)
        local row, err, event_count = reader.select_projection_cursor(db, thread_id, request, authorize)
        head = math.floor(event_count or 0) :: integer
        return row, err
    end)
    if select_err or not selected then return nil, select_err end
    if target_seq and target_seq > head then return nil, invalid("target_seq exceeds the thread head") end
    if selected.status ~= "active" then
        return nil, errors.new({kind = errors.CONFLICT, message = "projection cursor is not active"})
    end
    if not common.is_str(selected.job_id) then
        return nil, errors.new({kind = errors.INTERNAL, message = "projection cursor has no jobs slot"})
    end
    local initial = tonumber(selected.last_seq)
    if not initial then return nil, errors.new({kind = errors.INTERNAL, message = "projection cursor sequence missing"}) end

    local target = target_seq or head
    local position = target_seq and "the target sequence" or "the thread head"
    local function deadline_passed(): error
        return errors.new({kind = errors.UNAVAILABLE, retryable = true,
            message = "projection catch-up reached the caller's deadline before the cursor reached " .. position})
    end
    local now = time.now()
    local bound_ms = max_ticks * 1500
    local remaining_ms = deadline and math.floor(deadline:sub(now):milliseconds()) or bound_ms
    if remaining_ms < 1 then return nil, deadline_passed() end
    local at = now:unix_nano() + math.min(bound_ms, remaining_ms) * 1000000
    local current, ticks = selected, 0
    local function receipt(): table
        local last = tonumber(current.last_seq) or 0
        return {
            thread_id = thread_id, projection_id = selected.projection_id, cursor_id = selected.id,
            event_count = head, target_seq = target_seq, last_seq = last, status = current.status,
            ticks = ticks, max_ticks = max_ticks, processed = last - (initial :: number), done = true,
        }
    end
    if initial >= target then return receipt(), nil end

    local function check_access(_component_id: string): error?
        local row, err = freshness.in_db(function(db: sql.DB): (table?, error?)
            return reader.catch_up_progress(db, thread_id, selected, authorize)
        end)
        if row then current = row end
        return err
    end
    local observation, observe_err, snapshot = observe({
        thread_id = thread_id, kind = request.kind, through = "head",
        projection_key = selected.projection_key, cursor_key = selected.cursor_key,
    }, target, check_access)
    if observe_err or not observation or not snapshot then return nil, observe_err end
    if snapshot.cursor_id ~= selected.id or snapshot.generation ~= selected.generation then
        return nil, errors.new({kind = errors.CONFLICT, retryable = true, message = "projection catch-up cursor changed"})
    end
    local function on_progress(changed: boolean): (boolean?, error?)
        if changed then ticks = ticks + 1 end
        local access_err = check_access(snapshot.component_id)
        if access_err then return nil, access_err end
        if (tonumber(current.last_seq) or 0) >= target then return true, nil end
        if current.status ~= "active" then
            return nil, errors.new({kind = errors.CONFLICT, message = "projection cursor stopped before reaching " .. position})
        end
        if ticks >= max_ticks then
            return nil, errors.new({kind = errors.INTERNAL, retryable = true,
                message = "projection cursor did not reach " .. position .. " within the observation bound"})
        end
        return false, nil
    end
    local result, wait_err = await({thread_id = thread_id, token = observation.token}, check_access,
        {deadline = at, on_progress = on_progress})
    if wait_err then
        local details = wait_err:details()
        if errors.is(wait_err, errors.CONFLICT) and details and details.reason == "cursor_inactive" then
            return nil, errors.new({kind = errors.CONFLICT, message = "projection cursor stopped before reaching " .. position})
        end
        return nil, wait_err
    end
    if not result then return nil, nil end
    if not result.covered then
        if remaining_ms < bound_ms then return nil, deadline_passed() end
        return nil, errors.new({kind = errors.INTERNAL, retryable = true,
            message = "projection cursor did not reach " .. position .. " within the wait bound"})
    end
    if result.waited then ticks = math.max(ticks, 1) end
    return receipt(), nil
end

return {catch_up_projection = catch_up_projection}
