-- Target-sequence waiters for projection cursors. Callers register with the
-- supervised broker before reading the cursor; writers notify it after commit.

local time = require("time")
local channel = require("channel")
local process = require("process")
local uuid = require("uuid")
local funcs = require("funcs")

local M = {}

local BROKER_NAME = "kickside.core.threads.cursor_waiter_broker"
local FRESHNESS_BROKER_NAME = BROKER_NAME .. ".freshness"
local REGISTER_TOPIC = "cursor_waiter.register"
local REMOVE_TOPIC = "cursor_waiter.remove"
local COMMIT_TOPIC = "cursor_waiter.commit"
local REPLY_PREFIX = "cursor_waiter.reply:"
local WAKE_IN_FLIGHT_NS = 2000000000
local SIGNAL = "kickside.core.threads:cursor_waiter_signal"
local SIGNAL_TOPICS: { [string]: boolean } = { [REGISTER_TOPIC] = true, [REMOVE_TOPIC] = true, [COMMIT_TOPIC] = true }

local function unavailable(message: string): error
    return (errors.new({ message = message, kind = errors.UNAVAILABLE, retryable = true }) :: error)
end

-- signal delivers one message to the registered broker. It runs as the
-- cursor_waiter_signal function under the threads service identity, so callers
-- and writers need no process messaging authority. Returns false when no broker
-- is registered.
function M.signal(topic: string, message: table): (boolean?, error?)
    if not require("security").can("threads.cursor_waiter.signal", SIGNAL) then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "cursor waiter signals are internal"})
    end
    if not SIGNAL_TOPICS[topic] then
        return false, (errors.new({ message = "unknown cursor waiter topic: " .. tostring(topic), kind = errors.INVALID }) :: error)
    end
    if type(message) ~= "table" or (topic == REGISTER_TOPIC and message.generation ~= nil) then
        return false, errors.new({kind = errors.INVALID, message = "invalid legacy cursor waiter signal"})
    end
    local broker_pid, lookup_err = process.registry.lookup(BROKER_NAME, process.registry.CONSISTENT)
    if lookup_err then
        if errors.is(lookup_err, errors.NOT_FOUND) then return false, nil end
        return false, (errors.wrap(lookup_err, "projection cursor waiter broker lookup failed") :: error)
    end
    if not broker_pid then return false, nil end
    local sent, send_err = process.send(tostring(broker_pid), topic, message)
    if send_err then
        return false, (errors.wrap(send_err, "projection cursor waiter broker delivery failed") :: error)
    end
    return sent == true, nil
end

local function send(topic: string, message: table): (boolean, error?)
    local sent, call_err = funcs.call(SIGNAL, topic, message)
    if call_err then return false, call_err end
    return sent == true, nil
end

local function remaining_ms(deadline_ns: number): integer
    local remaining = deadline_ns - time.now():unix_nano()
    if remaining <= 0 then return 0 end
    return math.ceil(remaining / 1000000) :: integer
end

function M.close_wait(waiter: table): ()
    if not waiter.reply_ch then return end
    if waiter.timer then waiter.timer:stop() end
    if not waiter.completed then
        local request = {request_id = waiter.request_id}
        send(REMOVE_TOPIC, request)
    end
    process.unlisten(waiter.reply_ch)
    waiter.reply_ch = nil
end

-- begin_wait installs the broker waiter and receives its acknowledgment before
-- returning. The caller must do its initial cursor read only after this point.
function M.begin_wait(cursor_id: string, target_seq: integer, timeout_ms: integer, caller_deadline_ns: integer?): (table?, error?)
    if type(cursor_id) ~= "string" or cursor_id == "" or type(target_seq) ~= "number"
        or target_seq < 0 or target_seq ~= math.floor(target_seq)
        or type(timeout_ms) ~= "number" or timeout_ms < 1 or timeout_ms ~= math.floor(timeout_ms) then
        return nil, (errors.new({ message = "cursor waiter requires a cursor, target sequence, and positive deadline", kind = errors.INVALID }) :: error)
    end
    local request_id = uuid.v7()
    local reply_topic = REPLY_PREFIX .. request_id
    local reply_ch, listen_err = process.listen(reply_topic)
    if listen_err then
        return nil, (errors.wrap(listen_err, "projection cursor waiter listener failed") :: error)
    end
    if not reply_ch then return nil, unavailable("projection cursor waiter listener returned no channel") end
    local events_ch = process.events()
    local deadline_ns = time.now():unix_nano() + timeout_ms * 1000000
    if caller_deadline_ns then deadline_ns = math.min(deadline_ns, caller_deadline_ns) end
    local request = {
        request_id = request_id,
        cursor_id = cursor_id,
        target_seq = target_seq,
        reply_pid = tostring(process.pid()),
        reply_topic = reply_topic,
        deadline_ns = deadline_ns,
    }
    local sent, send_err = send(REGISTER_TOPIC, request)
    if send_err or not sent then
        process.unlisten(reply_ch)
        if send_err then
            return nil, (errors.wrap(send_err, "projection cursor waiter registration failed") :: error)
        end
        return nil, unavailable("projection cursor waiter broker is not registered")
    end
    local waiter = {
        request_id = request_id,
        cursor_id = cursor_id,
        target_seq = target_seq,
        reply_topic = reply_topic,
        reply_ch = reply_ch,
        events_ch = events_ch,
        deadline_ns = deadline_ns,
    }
    local remaining = remaining_ms(deadline_ns)
    if remaining == 0 then
        M.close_wait(waiter)
        return nil, unavailable("projection cursor waiter registration exceeded its deadline")
    end
    local timer, timer_err = time.timer(tostring(remaining) .. "ms")
    if timer_err or not timer then
        M.close_wait(waiter)
        return nil, timer_err or unavailable("projection cursor waiter timer returned no timer")
    end
    local timer_ch = timer:response()
    waiter.timer, waiter.timer_ch = timer, timer_ch
    local cases = { reply_ch:case_receive(), events_ch:case_receive(), timer_ch:case_receive() }
    while true do
        local registered = channel.select(cases)
        if registered.channel == timer_ch then
            M.close_wait(waiter)
            return nil, unavailable("projection cursor waiter registration exceeded its deadline")
        elseif registered.channel == events_ch then
            local event = registered.value
            if type(event) == "table" and ((event :: any).kind == process.event.CANCEL
                or (event :: any).kind == process.event.OUTDATED) then
                M.close_wait(waiter)
                return nil, unavailable("projection cursor waiter caller is stopping")
            end
        else
            local reply = registered.value
            if type(reply) == "table" and (reply :: any).request_id == request_id
                and (reply :: any).kind == "registered" then
                return waiter, nil
            end
            M.close_wait(waiter)
            return nil, unavailable("projection cursor waiter registration was rejected")
        end
    end
end

-- wait_until_reached returns (notice, timed_out, error). Its absolute deadline
-- is inherited from begin_wait, so work before the wait consumes the same bound.
function M.wait_until_reached(waiter: table): (table?, boolean, error?)
    if remaining_ms(waiter.deadline_ns) == 0 then
        M.close_wait(waiter)
        return nil, true, nil
    end
    if not waiter.reply_ch then return nil, false, unavailable("projection cursor waiter listener closed") end
    local cases = {
        waiter.reply_ch:case_receive(),
        waiter.events_ch:case_receive(),
        waiter.timer_ch:case_receive(),
    }
    while true do
        local selected = channel.select(cases)
        if selected.channel == waiter.timer_ch then
            M.close_wait(waiter)
            return nil, true, nil
        elseif selected.channel == waiter.reply_ch then
            local message = selected.value
            if type(message) == "table" and (message :: any).request_id == waiter.request_id then
                waiter.completed = (message :: any).terminal == true
                return message, false, nil
            end
            if selected.ok == false then
                M.close_wait(waiter)
                return nil, false, unavailable("projection cursor waiter listener closed")
            end
        else
            local event = selected.value
            if type(event) == "table" and ((event :: any).kind == process.event.CANCEL
                or (event :: any).kind == process.event.OUTDATED) then
                M.close_wait(waiter)
                return nil, false, unavailable("projection cursor waiter caller is stopping")
            end
        end
    end
end

-- The transaction owner sends this hint after the cursor change commits.
function M.notify_cursor(cursor_id: string, last_seq: number?, status: string?, generation: number?): (boolean, error?)
    local sent, err = send(COMMIT_TOPIC, {cursor_id = cursor_id, last_seq = last_seq, status = status,
        generation = generation})
    if errors.is(err, errors.NOT_FOUND) then return false, nil end
    return sent, err
end

-- Both indexes use the same heap. Positions allow every exit to remove its
-- entry immediately, including a caller leaving ahead of its deadline.
type Waiter = {
    request_id: string,
    cursor_id: string,
    reply_pid: string,
    reply_topic: string,
    target_seq: number,
    deadline_ns: number,
    generation: number?,
    thread_id: unknown?,
    thread_incarnation: unknown?,
    component_id: unknown?,
    component_incarnation: unknown?,
    observed: unknown?,
    expedite: unknown?,
}
type Heap<T> = {field: string, entries: {T}, positions: {[string]: integer}}
type WaiterIndex = Heap<Waiter>
type Cohort = {
    field: string,
    entries: {Waiter},
    positions: {[string]: integer},
    writes: WaiterIndex,
    stalled: {[string]: Waiter},
    wake_until: number?,
    wake_at_seq: number?,
    wake_leader: string?,
}
type FreshnessCursor = {
    id: string,
    thread_id: string,
    request_id: string,
    cohorts: {[number]: Cohort},
    deadlines: WaiterIndex,
    check_at: number?,
}

local function index<T>(field: string): Heap<T>
    return {field = field, entries = {}, positions = {}}
end

local function place(heap: table, at: integer, waiter: table): ()
    heap.entries[at] = waiter
    heap.positions[waiter.request_id] = at
end

local function before(heap: table, a: table, b: table): boolean
    return a[heap.field] < b[heap.field]
end

local function rise(heap: table, at: integer, waiter: table): ()
    while at > 1 do
        local parent = at // 2
        local prior = heap.entries[parent]
        if not before(heap, waiter, prior) then break end
        place(heap, at, prior)
        at = parent
    end
    place(heap, at, waiter)
end

local function unindex(heap: table, waiter: table): ()
    local at = heap.positions[waiter.request_id] :: integer
    local entries = heap.entries
    local tail = entries[#entries]
    entries[#entries] = nil
    heap.positions[waiter.request_id] = nil
    if at > #entries then return end
    if at > 1 and before(heap, tail, entries[at // 2]) then
        rise(heap, at, tail)
        return
    end
    while at * 2 <= #entries do
        local child = at * 2
        if entries[child + 1] and before(heap, entries[child + 1], entries[child]) then child = child + 1 end
        if not before(heap, entries[child], tail) then break end
        place(heap, at, entries[child])
        at = child
    end
    place(heap, at, tail)
end

local function reply(waiter: Waiter, body: table): boolean
    body.request_id = waiter.request_id
    local sent, send_err = process.send(waiter.reply_pid, waiter.reply_topic, body)
    return send_err == nil and sent == true
end

local function live_at_handover(waiter: Waiter, at: number): boolean
    if waiter.deadline_ns <= at then return false end
    local sent, err = process.send(waiter.reply_pid, waiter.reply_topic .. ":handover", {})
    return err == nil and sent == true
end

local function broker_main(handover: {waiters: {[string]: Waiter}?}?): (any?, error?)
    process.set_options({ trap_links = true, upgradable = true })
    local events_ch = process.events()
    local register_ch = process.listen(REGISTER_TOPIC)
    local remove_ch = process.listen(REMOVE_TOPIC)
    local commit_ch = process.listen(COMMIT_TOPIC)
    local registered, cancelled, register_err, stop_kind = require("proc_supervisor").claim_singleton(BROKER_NAME, events_ch,
        { process = process, channel = channel })
    if cancelled or register_err or not registered then
        process.unlisten(register_ch)
        process.unlisten(remove_ch)
        process.unlisten(commit_ch)
        if cancelled then
            if stop_kind == process.event.OUTDATED then return process.upgrade(nil, handover) end
            return nil, nil
        end
        if register_err then
            return nil, errors.wrap(register_err, "projection cursor waiter broker registration failed")
        end
        return nil, unavailable("projection cursor waiter broker registration returned no ownership")
    end

    -- The runtime can wait for an EVENTUAL address while the owner restarts.
    local advertised, advertise_err = process.registry.register(FRESHNESS_BROKER_NAME, nil, process.registry.EVENTUAL)
    if not advertised then
        process.registry.unregister(BROKER_NAME, process.registry.CONSISTENT)
        return nil, advertise_err or unavailable("projection cursor waiter address was not registered")
    end

    local waiters: { [string]: Waiter } = {}
    local legacy: { [string]: { [string]: Waiter } } = {}
    local freshness: { [string]: { [string]: FreshnessCursor } } = {}
    local deadlines: WaiterIndex = index("deadline_ns")
    local checks = index("check_at")

    local function refresh_at(now: number, deadline: number): number
        return math.min(deadline, now + math.max(25000000, math.min(250000000, (deadline - now) // 2)))
    end

    local function cursor_for(waiter: Waiter): FreshnessCursor?
        local threads = freshness[waiter.cursor_id]
        return threads and threads[waiter.thread_id :: string] or nil
    end

    local function schedule(cursor: FreshnessCursor, at: number): ()
        if cursor.check_at and cursor.check_at <= at then return end
        if cursor.check_at then unindex(checks, cursor) end
        cursor.check_at = at
        rise(checks, #checks.entries + 1, cursor)
    end

    local function add(waiter: Waiter, now: number): ()
        waiters[waiter.request_id] = waiter
        rise(deadlines, #deadlines.entries + 1, waiter)
        local id, gen = waiter.cursor_id, waiter.generation
        if not gen then
            legacy[id] = legacy[id] or {}
            legacy[id][waiter.request_id] = waiter
            return
        end
        local cursor = cursor_for(waiter)
        if not cursor then
            local thread_id = waiter.thread_id :: string
            local cursor_deadlines: WaiterIndex = index("deadline_ns")
            cursor = {request_id = id .. ":" .. thread_id, id = id, thread_id = thread_id,
                cohorts = {}, deadlines = cursor_deadlines}
            freshness[id] = freshness[id] or {}
            freshness[id][thread_id] = cursor
        end
        local existing = cursor.cohorts[gen]
        local cohort: Cohort
        if existing then
            cohort = existing
        else
            local targets: WaiterIndex = index("target_seq")
            local writes: WaiterIndex = index("target_seq")
            targets.writes = writes
            targets.stalled = {}
            -- The target heap also owns the cohort's wake state.
            cohort = targets :: Cohort
            cursor.cohorts[gen] = cohort
        end
        if waiter.expedite then rise(cohort.writes, #cohort.writes.entries + 1, waiter) end
        rise(cohort, #cohort.entries + 1, waiter)
        rise(cursor.deadlines, #cursor.deadlines.entries + 1, waiter)
        local at = cursor.check_at and refresh_at(now, waiter.deadline_ns) or math.min(waiter.deadline_ns, now + 10000000)
        schedule(cursor, at)
    end

    local function remove(request_id: string): ()
        local waiter = waiters[request_id]
        if not waiter then return end
        waiters[request_id] = nil
        unindex(deadlines, waiter)
        local id, gen = waiter.cursor_id, waiter.generation
        if gen then
            local cursor = cursor_for(waiter) :: FreshnessCursor
            local cohort = cursor.cohorts[gen] :: Cohort
            unindex(cohort, waiter)
            if cohort.wake_leader == request_id then
                cohort.wake_leader, cohort.wake_until = nil, nil
            end
            if cohort.writes.positions[request_id] then unindex(cohort.writes, waiter) end
            cohort.stalled[request_id] = nil
            unindex(cursor.deadlines, waiter)
            if #cohort.entries == 0 then cursor.cohorts[gen] = nil end
            if #cursor.deadlines.entries == 0 then
                if cursor.check_at then unindex(checks, cursor) end
                freshness[id][cursor.thread_id] = nil
                if next(freshness[id]) == nil then freshness[id] = nil end
            end
        else
            legacy[id][request_id] = nil
            if next(legacy[id]) == nil then legacy[id] = nil end
        end
        if #deadlines.entries == 0 then
            waiters, legacy, freshness = {}, {}, {}
            deadlines, checks = index("deadline_ns"), index("check_at")
        end
    end

    if type(handover) == "table" then
        local now = time.now():unix_nano()
        for _, waiter in pairs(handover.waiters or {}) do
            if waiter.deadline_ns > now then add(waiter, now) end
        end
    end

    local function register(request: table, now: number): ()
        if type(request.request_id) ~= "string" or type(request.cursor_id) ~= "string"
            or type(request.reply_pid) ~= "string" or type(request.reply_topic) ~= "string"
            or type(request.target_seq) ~= "number" or request.target_seq < 0
            or type(request.deadline_ns) ~= "number" or request.deadline_ns <= now
            or (request.generation ~= nil and (type(request.generation) ~= "number"
                or type(request.thread_id) ~= "string")) then return end
        local request = request :: Waiter
        local bound = request.generation and 30000000000 or 1500000000000
        request.deadline_ns = math.min(request.deadline_ns, now + bound)
        if waiters[request.request_id] then return end
        add(request, now)
        if not reply(request, {kind = "registered", broker_pid = tostring(process.pid())}) then
            remove(request.request_id)
        end
    end

    local function notify_legacy(id: string, seq: number?, status: string): ()
        if status == "active" and seq == nil then return end
        for request_id, waiter in pairs(legacy[id] or {}) do
            local sent = reply(waiter, {kind = "changed", last_seq = seq, status = status})
            if not sent or status ~= "active" or (seq and seq >= waiter.target_seq) then
                remove(request_id)
            end
        end
    end

    local function read_progress(cursor: FreshnessCursor): (table?, error?)
        local resource, config_err = require("threads_env").resolve()
        if config_err then return nil, config_err end
        local db, open_err = require("sql").get(resource :: string)
        if open_err then return nil, open_err end
        local snapshot, read_err = require("projection_reader").freshness_snapshot(db, cursor.thread_id,
            {id = cursor.id})
        local err = require("error_envelope").cleanup(function(): (any, error?)
            return db:release()
        end, read_err, "release projection waiter database")
        if err then return nil, err end
        return snapshot, nil
    end

    local function verify(cursor: FreshnessCursor): ()
        if cursor.check_at then
            unindex(checks, cursor)
            cursor.check_at = nil
        end
        -- Only a read that starts at or after a deadline can prove expiry.
        local checked_at = time.now():unix_nano()
        local current, err = read_progress(cursor)
        local now = time.now():unix_nano()
        local failure = err and require("error_envelope").encode(err) or nil
        for gen, cohort in pairs(cursor.cohorts) do
            while cohort.entries[1] do
                local waiter = cohort.entries[1]
                local kind
                if failure then
                    kind = "failure"
                elseif not current or current.freshness_thread_incarnation ~= waiter.thread_incarnation
                    or current.component_id ~= waiter.component_id
                    or current.component_incarnation ~= waiter.component_incarnation then
                    kind = "invalid"
                elseif current.cursor_id ~= waiter.cursor_id or current.generation ~= gen then
                    kind = waiter.observed and "cursor_changed" or "rebind"
                elseif tonumber(current.last_seq) >= waiter.target_seq then
                    kind = "covered"
                elseif current.status ~= "active" then
                    kind = "inactive"
                else
                    break
                end
                reply(waiter, {kind = kind, terminal = true, failure = failure})
                remove(waiter.request_id)
            end
        end
        local first = cursor.deadlines.entries[1]
        while first and first.deadline_ns <= checked_at do
            reply(first, {kind = "uncovered", terminal = true})
            remove(first.request_id)
            first = cursor.deadlines.entries[1]
        end
        if not first then return end
        if current and current.generation then
            local cohort = cursor.cohorts[current.generation]
            local covered_through = tonumber(current.last_seq)
            if cohort and cohort.wake_at_seq ~= covered_through then
                for _, waiter in pairs(cohort.stalled) do
                    rise(cohort.writes, #cohort.writes.entries + 1, waiter)
                end
                cohort.stalled = {}
                cohort.wake_leader, cohort.wake_until = nil, nil
                cohort.wake_at_seq = covered_through
            end
            if cohort and cohort.wake_until and cohort.wake_until <= now then
                local stalled = waiters[cohort.wake_leader :: string] :: Waiter
                unindex(cohort.writes, stalled)
                cohort.stalled[stalled.request_id] = stalled
                cohort.wake_leader, cohort.wake_until = nil, nil
            end
            if cohort and not cohort.wake_until then
                local writer = cohort.writes.entries[1]
                while writer and require("projection_reader").freshness_wake_needed(current, writer.target_seq) do
                    local deadline = math.min(writer.deadline_ns, now + WAKE_IN_FLIGHT_NS)
                    if reply(writer, {kind = "wake", deadline_ns = deadline}) then
                        cohort.wake_leader, cohort.wake_until = writer.request_id, deadline
                        break
                    end
                    remove(writer.request_id)
                    writer = cohort.writes.entries[1]
                end
            end
        end
        first = cursor.deadlines.entries[1]
        if first then schedule(cursor, refresh_at(now, first.deadline_ns)) end
    end

    local function notify_freshness(id: string, data: table, seq: number?, status: string): ()
        for _, cursor in pairs(freshness[id] or {}) do
            for gen, cohort in pairs(cursor.cohorts) do
                if status ~= "active" or (data.generation and data.generation ~= gen)
                    or (seq and seq >= cohort.entries[1].target_seq) then
                    -- Notices only schedule a read. Replies prove committed state.
                    verify(cursor)
                    break
                end
            end
        end
    end

    local timer: any = nil
    local timer_at: number? = nil
    local function cleanup(primary: error?, retain_listeners: boolean?): error?
        if timer then timer:stop() end
        for request_id in pairs(waiters) do remove(request_id) end
        if not retain_listeners then
            process.unlisten(register_ch)
            process.unlisten(remove_ch)
            process.unlisten(commit_ch)
        end
        local envelope = require("error_envelope")
        local err = envelope.cleanup(function(): (any, error?)
            return process.registry.unregister(FRESHNESS_BROKER_NAME, process.registry.EVENTUAL)
        end, primary, "unregister freshness broker")
        return envelope.cleanup(function(): (any, error?)
            return process.registry.unregister(BROKER_NAME, process.registry.CONSISTENT)
        end, err, "unregister cursor waiter broker")
    end

    while true do
        local now = time.now():unix_nano()
        local next_check = checks.entries[1]
        while next_check and next_check.check_at <= now do
            verify(next_check :: FreshnessCursor)
            now = time.now():unix_nano()
            next_check = checks.entries[1]
        end
        while deadlines.entries[1] and deadlines.entries[1].deadline_ns <= now do
            local waiter = deadlines.entries[1]
            if waiter.generation then
                verify(cursor_for(waiter) :: FreshnessCursor)
                now = time.now():unix_nano()
            else
                remove(waiter.request_id)
            end
        end
        local first = deadlines.entries[1]
        local check = checks.entries[1]
        local earliest = first and first.deadline_ns or nil
        if check and (not earliest or check.check_at < earliest) then earliest = check.check_at end
        if timer_at ~= earliest then
            if timer then timer:stop() end
            timer, timer_at = nil, earliest
            if earliest then
                local timer_err
                timer, timer_err = time.timer(tostring(math.max(1, remaining_ms(earliest))) .. "ms")
                if timer_err or not timer then
                    return nil, cleanup(timer_err or unavailable("projection cursor waiter timer returned no timer"))
                end
            end
        end
        local cases = {events_ch:case_receive(), register_ch:case_receive(), remove_ch:case_receive(),
            commit_ch:case_receive()}
        local timer_ch = timer and timer:response() or nil
        if timer_ch then cases[#cases + 1] = timer_ch:case_receive() end
        local selected = channel.select(cases)
        local value = selected.value
        if selected.channel == timer_ch then
            timer, timer_at = nil, nil
        elseif type(value) == "table" then
            local data = value :: table
            if selected.channel == events_ch then
                if data.kind == process.event.CANCEL then
                    return nil, cleanup(nil)
                elseif data.kind == process.event.OUTDATED then
                    local live = {}
                    local at = time.now():unix_nano()
                    for request_id, waiter in pairs(waiters) do
                        if live_at_handover(waiter, at) then
                            live[request_id] = waiter
                        end
                    end
                    local err = cleanup(nil, true)
                    if err then return nil, err end
                    return process.upgrade(nil, {waiters = live})
                end
            elseif selected.channel == register_ch then
                register(data, time.now():unix_nano())
            elseif selected.channel == remove_ch and type(data.request_id) == "string" then
                remove(data.request_id)
            elseif selected.channel == commit_ch and type(data.cursor_id) == "string" then
                local status, seq = data.status or "active", tonumber(data.last_seq)
                notify_legacy(data.cursor_id, seq, status)
                notify_freshness(data.cursor_id, data, seq, status)
            end
        end
    end
end

M.main = broker_main
return M
