-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")
local channel = require("channel")
local process = require("process")
local uuid = require("uuid")

local FRESHNESS_BROKER_NAME = "kickside.core.threads.cursor_waiter_broker.freshness"
local REGISTER_TOPIC = "cursor_waiter.register"
local REMOVE_TOPIC = "cursor_waiter.remove"
local REPLY_PREFIX = "cursor_waiter.reply:"
local LOOKUP_SLICE_MS = 100
local STALE_BROKER_DELAY = "25ms"

local function stopping(event: any): boolean
    return type(event) == "table" and (event.kind == process.event.CANCEL or event.kind == process.event.OUTDATED)
end

local function unavailable(message: string): error
    return (errors.new({ message = message, kind = errors.UNAVAILABLE, retryable = true }) :: error)
end

local function remaining_ms(deadline_ns: number): integer
    local remaining = deadline_ns - time.now():unix_nano()
    if remaining <= 0 then return 0 end
    return math.ceil(remaining / 1000000) :: integer
end

-- The caller monitors the broker. The broker owns the shared progress checks
-- and expires registrations even when a caller cannot send its removal.
local function wait(cursor: table, target: number, deadline_ns: number, observed: boolean,
    expedite: boolean, wake: (number) -> error?, on_progress: ((boolean) -> (boolean?, error?))?): (table?, error?)
    local remaining = remaining_ms(deadline_ns)
    if remaining == 0 then return {kind = "timeout"}, nil end
    local timer, timer_err = time.timer(tostring(remaining) .. "ms")
    if timer_err or not timer then return nil, timer_err or unavailable("projection cursor waiter timer returned no timer") end
    local request_id = uuid.v7()
    local topic = REPLY_PREFIX .. request_id
    local replies, listen_err = process.listen(topic)
    if listen_err or not replies then
        timer:stop()
        return nil, listen_err or unavailable("projection cursor waiter listener returned no channel")
    end

    local request = {
        request_id = request_id, cursor_id = cursor.cursor_id, generation = cursor.generation,
        thread_id = cursor.id, thread_incarnation = cursor.freshness_thread_incarnation, component_id = cursor.component_id,
        component_incarnation = cursor.component_incarnation, target_seq = target,
        reply_pid = tostring(process.pid()), reply_topic = topic, deadline_ns = deadline_ns, observed = observed,
        expedite = expedite, track_progress = on_progress ~= nil,
    }
    local events = process.events()
    local clock = timer:response()
    local cases = {replies:case_receive(), events:case_receive(), clock:case_receive()}
    local broker: string? = nil
    local function finish(result: table?, err: error?): (table?, error?)
        timer:stop()
        if broker then
            if not result or not result.terminal then process.send(broker, REMOVE_TOPIC, {request_id = request_id}) end
            process.unmonitor(broker)
        end
        process.unlisten(replies)
        return result, err
    end

    local function stop_waiting(): (table?, error?)
        return finish(nil, unavailable("projection cursor waiter caller is stopping"))
    end

    while remaining_ms(deadline_ns) > 0 do
        local pending = channel.select({events:case_receive(), default = true})
        if stopping(pending.value) then return stop_waiting() end
        local slice = math.min(remaining_ms(deadline_ns), LOOKUP_SLICE_MS)
        local pid, lookup_err = process.registry.lookup(FRESHNESS_BROKER_NAME, process.registry.EVENTUAL,
            {timeout = tostring(slice) .. "ms"})
        if lookup_err and not errors.is(lookup_err, errors.NOT_FOUND)
            and not errors.is(lookup_err, errors.TIMEOUT) then
            return finish(nil, lookup_err)
        end
        if pid then
            broker = tostring(pid)
            local monitored, monitor_err = process.monitor(broker)
            if monitor_err and not errors.is(monitor_err, errors.NOT_FOUND) then return finish(nil, monitor_err) end
            if monitored then
                local sent, send_err = process.send(broker, REGISTER_TOPIC, request)
                if send_err and not errors.is(send_err, errors.NOT_FOUND) then return finish(nil, send_err) end
                while sent do
                    local selected = channel.select(cases)
                    if selected.channel == clock then return finish({kind = "timeout"}, nil) end
                    local message = selected.value
                    if selected.channel == events then
                        if stopping(message) then return stop_waiting() end
                        if type(message) == "table" and message.kind == process.event.EXIT
                            and tostring(message.from) == broker then break end
                    elseif selected.ok == false then
                        return finish({kind = "timeout"}, nil)
                    elseif type(message) == "table" and message.request_id == request_id then
                        local registered = message.kind == "registered" and on_progress ~= nil
                        if message.kind == "wake" then
                            local offered_deadline = message.deadline_ns
                            if type(offered_deadline) ~= "number" then
                                return finish(nil, errors.new({kind = errors.INTERNAL, message = "projection wake has no deadline"}))
                            end
                            local wake_deadline = math.min(offered_deadline, deadline_ns)
                            if remaining_ms(wake_deadline) > 0 then
                                local err = wake(wake_deadline)
                                if err and remaining_ms(deadline_ns) > 0
                                    and not (errors.is(err, errors.TIMEOUT) and remaining_ms(wake_deadline) == 0) then
                                    return finish(nil, err)
                                end
                            end
                        elseif registered then
                            local err = wake(deadline_ns)
                            if err and remaining_ms(deadline_ns) > 0 then return finish(nil, err) end
                        elseif message.terminal then
                            return finish(message, nil)
                        end
                        if on_progress and (registered or message.kind == "progress") then
                            local covered, err = on_progress(not registered)
                            if err then return finish(nil, err) end
                            if covered then return finish({kind = "covered", checked_on_register = registered}, nil) end
                        end
                    end
                end
                process.unmonitor(broker)
            end
            broker = nil
        end
        -- Allow the registry to drop a stale address before retrying.
        if pid or errors.is(lookup_err, errors.NOT_FOUND) then
            local retry = time.after(STALE_BROKER_DELAY)
            local selected = channel.select({events:case_receive(), clock:case_receive(), retry:case_receive()})
            if selected.channel == clock then return finish({kind = "timeout"}, nil) end
            if selected.channel == events and stopping(selected.value) then return stop_waiting() end
        end
    end
    return finish({kind = "timeout"}, nil)
end

return {wait = wait}
