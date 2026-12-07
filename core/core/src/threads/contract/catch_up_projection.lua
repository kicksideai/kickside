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
    local limit = time.now():add(max_ticks * 1500 * time.MILLISECOND)
    if request.deadline ~= nil then
        local deadline, err
        if type(request.deadline) == "string" then deadline, err = time.parse(time.RFC3339, request.deadline) end
        if err or not deadline then return nil, invalid("deadline must be an RFC3339 instant") end
        if deadline:before(limit) then limit = deadline end
    end
    local target: integer? = nil
    if request.target_seq ~= nil then
        target = type(request.target_seq) == "number" and math.tointeger(request.target_seq) or nil
        if not target or target < 0 then return nil, invalid("target_seq must be a non-negative integer") end
    end

    -- Keep the released selection rules and event-read policy for this receipt.
    local thread_id = request.thread_id :: string
    local authorize = {}
    local selected, select_err = freshness.in_db(function(db: sql.DB): (table?, error?)
        return reader.select_projection_cursor(db, thread_id, request, authorize)
    end)
    if select_err or not selected then return nil, select_err end
    local current = selected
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
        return nil, errors.new({kind = errors.CONFLICT, retryable = true, message = "projection cursor changed",
            details = {reason = "cursor_changed"}})
    end
    local result, wait_err = await({thread_id = thread_id, token = observation.token,
        deadline = limit:utc():format("2006-01-02T15:04:05.999999999Z07:00")}, check_access)
    if wait_err or not result then return nil, wait_err end
    if not result.covered then
        return nil, errors.new({kind = errors.UNAVAILABLE, retryable = true,
            message = "projection catch-up reached the deadline before covering the requested sequence"})
    end
    local head = tonumber(snapshot.event_count) :: number
    local initial = tonumber(snapshot.last_seq) :: number
    local last = tonumber(current.last_seq) :: number
    return {
        thread_id = thread_id, projection_id = selected.projection_id, cursor_id = selected.id,
        event_count = head, target_seq = target, last_seq = last, status = current.status,
        ticks = initial >= (target or head) and 0 or 1, max_ticks = max_ticks, processed = last - initial, done = true,
    }, nil
end

return {catch_up_projection = catch_up_projection}
