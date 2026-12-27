local time = require("time")
local process = require("process")
local channel = require("channel")
local callback_names = require("callback_names")

local M = {}

local CALLBACK_TIMEOUT = "30s"
local CALLBACK_TOPIC = "oauth_callback"
local REPLY_TOPIC = "oauth_callback_response"
local LOOKUP_RETRY_BUDGET_MS = 2500
local LOOKUP_RETRY_BACKOFF_MS: { number } = { 25, 50, 100, 150, 200 }

type CallbackMessage = {
    code: string?,
    state: string?,
    iss: string?,
    error: string?,
    error_description: string?,
}

type LookupRetryOptions = {
    budget_ms: number?,
    backoff_ms: { number }?,
}

type CallbackRuntime = {
    lookup: ((name: string) -> (any?, any?)) | ((name: string) -> any),
    listen: (topic: string) -> any,
    send: (pid: string, topic: string, payload: CallbackMessage) -> any,
    unlisten: (channel_handle: any) -> (),
    after: (duration: string) -> any,
    select: (cases: { any }) -> any,
    sleep: ((duration: string) -> ())?,
    now: (() -> any)?,
    lookup_retry_budget_ms: number?,
    lookup_backoff_ms: { number }?,
}

local function default_runtime(): CallbackRuntime
    return {
        lookup = function(name: string): (any?, any?)
            return process.registry.lookup(name, process.registry.CONSISTENT)
        end,
        listen = function(topic: string): any
            return process.listen(topic)
        end,
        send = function(pid: string, topic: string, payload: CallbackMessage): any
            return process.send(pid, topic, payload)
        end,
        unlisten = function(channel_handle: any): ()
            process.unlisten(channel_handle)
        end,
        after = function(duration: string): any
            return time.after(duration)
        end,
        select = function(cases: { any }): any
            return channel.select(cases)
        end,
        sleep = function(duration: string): ()
            time.sleep(duration)
        end,
        now = function(): any
            return time.now()
        end,
    }
end

local function is_not_found_error(err: any): boolean
    return type(err) == "userdata" and errors.is(err, errors.NOT_FOUND)
end

local function is_retryable_lookup_miss(err: any): boolean
    if err == nil or is_not_found_error(err) then
        return true
    end
    if type(err) == "userdata" then
        local retryable = (err :: error):retryable()
        if retryable == false then
            return false
        end
        if retryable == true then
            return true
        end
        return errors.is(err, errors.UNAVAILABLE) or errors.is(err, errors.TIMEOUT)
    end
    return false
end

local function remaining_clock_ms(deadline: any, current: any): number?
    if not deadline or not current then
        return nil
    end
    if not current:before(deadline) then
        return 0
    end
    if type(deadline.sub) == "function" then
        local diff = deadline:sub(current)
        if diff and type(diff.nanoseconds) == "function" then
            local ns = tonumber(diff:nanoseconds())
            if ns then
                return math.ceil(ns / 1000000)
            end
        end
    end
    return nil
end

-- Wait briefly for cross-node Raft FSM replication when a callback lands on a
-- peer node right after oauth init registered the negotiator on another node.
local function lookup_negotiator(registry_name: string, rt: CallbackRuntime, opts: LookupRetryOptions?): (any?, any?)
    local budget_ms = (opts and opts.budget_ms) or rt.lookup_retry_budget_ms or LOOKUP_RETRY_BUDGET_MS
    local backoff_ms = (opts and opts.backoff_ms) or rt.lookup_backoff_ms or LOOKUP_RETRY_BACKOFF_MS
    local sleep_fn = rt.sleep
    local now_fn = rt.now
    local deadline = nil
    if now_fn and budget_ms > 0 then
        deadline = now_fn():add(budget_ms * time.MILLISECOND)
    end

    local attempt = 1
    local elapsed_ms = 0
    local last_err: any = nil

    while true do
        local negotiator_pid, err = rt.lookup(registry_name)
        if negotiator_pid then
            return negotiator_pid, nil
        end
        last_err = err
        if not is_retryable_lookup_miss(err) then
            break
        end
        if budget_ms <= 0 or #backoff_ms == 0 then
            break
        end

        local remaining_ms = budget_ms - elapsed_ms
        if remaining_ms <= 0 then
            break
        end

        if deadline and now_fn then
            local clock_ms = remaining_clock_ms(deadline, now_fn())
            if clock_ms ~= nil then
                if clock_ms <= 0 then
                    break
                end
                if clock_ms < remaining_ms then
                    remaining_ms = clock_ms
                end
            end
        end

        local idx = attempt <= #backoff_ms and attempt or #backoff_ms
        local delay_ms = backoff_ms[idx]
        if not delay_ms or delay_ms <= 0 then
            break
        end
        if delay_ms > remaining_ms then
            delay_ms = remaining_ms
        end

        local wait_ms = math.max(1, math.floor(delay_ms))
        if sleep_fn then
            sleep_fn(string.format("%dms", wait_ms))
        end
        elapsed_ms = elapsed_ms + wait_ms
        attempt = attempt + 1
    end

    return nil, last_err
end

function M.send_callback_and_wait(negotiator_pid: string, callback_message: CallbackMessage, runtime: CallbackRuntime): (any?, string?)
    local response_channel = runtime.listen(REPLY_TOPIC)
    local send_success = runtime.send(negotiator_pid, CALLBACK_TOPIC, callback_message)
    if not send_success then
        runtime.unlisten(response_channel)
        return nil, "communication_failed"
    end

    local timeout_channel = runtime.after(CALLBACK_TIMEOUT)
    local result = runtime.select({
        response_channel:case_receive(),
        timeout_channel:case_receive()
    })

    runtime.unlisten(response_channel)

    if result.channel == timeout_channel then
        return nil, "timeout"
    end
    return result.value, nil
end

function M.deliver(state: string, callback_message: CallbackMessage, runtime: CallbackRuntime?, opts: LookupRetryOptions?): (any?, string?)
    local rt = runtime or default_runtime()
    local negotiator_pid, lookup_err = lookup_negotiator(callback_names.NEGOTIATOR_PREFIX .. state, rt, opts)
    if not negotiator_pid then
        if lookup_err ~= nil and not is_not_found_error(lookup_err) then
            return nil, "communication_failed"
        end
        return nil, "session_not_found"
    end
    return M.send_callback_and_wait(tostring(negotiator_pid), callback_message, rt)
end

return M
