local time = require("time")
local process = require("process")
local channel = require("channel")
local store = require("store")
local callback_names = require("callback_names")

local M = {}

local CALLBACK_TIMEOUT = "30s"
local CALLBACK_TOPIC = "oauth_callback"
local REPLY_TOPIC = "oauth_callback_response"

-- Raft AppendEntries replication in a healthy cluster takes ~5-150ms.
-- 1 initial lookup + at most 5 exponential retries (50+100+200+350+450 = 1150ms)
-- caps lookup amplification at 6 total lookups while leaving >1s for cross-node catch-up.
local LOOKUP_RETRY_BUDGET_MS = 1150
local LOOKUP_RETRY_BACKOFF_MS: { number } = { 50, 100, 200, 350, 450 }
local MAX_LOOKUP_ATTEMPTS = 6

-- Bounded per-node retry-miss concurrency cap: at most MAX_RETRY_SLOTS concurrent
-- misses may enter the sleep-retry loop at once. With oauth_callback pool size 16,
-- at least 14 workers always remain free for immediate legitimate hits and fast-fail
-- misses even under an unauthenticated bogus-state flood.
local RETRY_SLOTS_STORE_ID = "kickside.oauth.api.public:callback_retry_slots"
local RETRY_SLOT_PREFIX = "retry_slot:"
local MAX_RETRY_SLOTS = 2
-- Safety-net lease TTL (seconds) in case a worker terminates before explicit release.
local RETRY_SLOT_TTL_SECONDS = 5

M.LOOKUP_RETRY_BUDGET_MS = LOOKUP_RETRY_BUDGET_MS
M.LOOKUP_RETRY_BACKOFF_MS = LOOKUP_RETRY_BACKOFF_MS
M.MAX_LOOKUP_ATTEMPTS = MAX_LOOKUP_ATTEMPTS
M.RETRY_SLOTS_STORE_ID = RETRY_SLOTS_STORE_ID
M.MAX_RETRY_SLOTS = MAX_RETRY_SLOTS

local slot_token_seq = 0

type CallbackMessage = {
    code: string?,
    state: string?,
    iss: string?,
    error: string?,
    error_description: string?,
    callback_params: { [string]: string }?,
}

type LookupRetryOptions = {
    budget_ms: number?,
    backoff_ms: { number }?,
    max_attempts: number?,
}

type RetrySlotRelease = () -> ()
type RetrySlotAcquirer = () -> RetrySlotRelease?

type CallbackRuntime = {
    lookup: ((name: string) -> (any?, any?)) | ((name: string) -> any),
    listen: (topic: string) -> any,
    send: (pid: string, topic: string, payload: CallbackMessage) -> any,
    unlisten: (channel_handle: any) -> (),
    after: (duration: string) -> any,
    select: (cases: { any }) -> any,
    sleep: ((duration: string) -> ())?,
    now: (() -> any)?,
    acquire_retry_slot: RetrySlotAcquirer?,
    lookup_retry_budget_ms: number?,
    lookup_backoff_ms: { number }?,
    lookup_max_attempts: number?,
}

local function next_slot_token(): string
    slot_token_seq = slot_token_seq + 1
    local pid = process.pid() or "unknown"
    local now = time.now()
    local unix_sec = now and now:unix() or 0
    return string.format("%s:%s:%d", tostring(pid), tostring(unix_sec), slot_token_seq)
end

function M.new_retry_slot_acquirer(store_id: string?, max_slots: number?, ttl_seconds: number?): RetrySlotAcquirer
    local target_store = store_id or RETRY_SLOTS_STORE_ID
    local slot_limit = max_slots or MAX_RETRY_SLOTS
    local lease_ttl = ttl_seconds or RETRY_SLOT_TTL_SECONDS

    return function(): RetrySlotRelease?
        if slot_limit <= 0 then
            return nil
        end
        local s, err = store.get(target_store)
        if err or not s then
            -- Fail closed on retry admission so an unavailable store can never
            -- open the door to unbounded retry sleeps. Immediate hits bypass this.
            return nil
        end

        local token = next_slot_token()
        local acquired_key: string? = nil
        local acquired_version: any = nil

        for slot = 1, slot_limit do
            local key = RETRY_SLOT_PREFIX .. tostring(slot)
            local ent, perr = s:put(key, token, {
                only_if_absent = true,
                ttl = lease_ttl,
            })
            if not perr then
                acquired_key = key
                acquired_version = ent and ent.version
                break
            end
            if not errors.is(perr, errors.ALREADY_EXISTS) then
                break
            end
        end
        s:release()

        if not acquired_key then
            return nil
        end

        local released = false
        local key_to_release = acquired_key
        return function(): ()
            if released then
                return
            end
            released = true
            local rs, rerr = store.get(target_store)
            if rerr or not rs then
                return
            end
            local cur, eerr = rs:entry(key_to_release)
            if not eerr and cur and cur.value == token and (acquired_version == nil or cur.version == acquired_version) then
                rs:delete(key_to_release)
            end
            rs:release()
        end
    end
end

local default_retry_slot_acquirer = M.new_retry_slot_acquirer(
    RETRY_SLOTS_STORE_ID,
    MAX_RETRY_SLOTS,
    RETRY_SLOT_TTL_SECONDS
)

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
        acquire_retry_slot = default_retry_slot_acquirer,
    }
end

local function is_not_found_error(err: any): boolean
    return type(err) == "userdata" and errors.is(err, errors.NOT_FOUND)
end

-- Wippy's process.registry.lookup sets retryable() == false on errors.NOT_FOUND
-- because a missing process name is normally terminal. On cross-node OAuth callbacks,
-- however, a brief NOT_FOUND (or nil) can happen while Raft FSM replication catches up,
-- so nil and errors.NOT_FOUND remain eligible for bounded lookup retries while every
-- other error with retryable() == false fails fast immediately.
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
    local max_attempts = (opts and opts.max_attempts) or rt.lookup_max_attempts or MAX_LOOKUP_ATTEMPTS
    local sleep_fn = rt.sleep
    local now_fn = rt.now
    local deadline = nil
    if now_fn and budget_ms > 0 then
        deadline = now_fn():add(budget_ms * time.MILLISECOND)
    end

    -- Fast path: always perform the initial lookup before touching retry slots.
    -- Legitimate callback hits succeed here in <5ms even under a bogus-state flood.
    local negotiator_pid, last_err = rt.lookup(registry_name)
    if negotiator_pid then
        return negotiator_pid, nil
    end
    if not is_retryable_lookup_miss(last_err) then
        return nil, last_err
    end
    if budget_ms <= 0 or #backoff_ms == 0 or max_attempts <= 1 then
        return nil, last_err
    end

    -- Bound concurrent retry-miss sleepers so bogus-state floods cannot exhaust
    -- the callback worker pool. Saturated misses fail fast (1 lookup, 0ms sleep).
    local release_slot: RetrySlotRelease? = nil
    if rt.acquire_retry_slot then
        release_slot = rt.acquire_retry_slot()
        if not release_slot then
            return nil, last_err
        end
    end

    local function run_retries(): (any?, any?)
        local attempt = 1
        local elapsed_ms = 0
        local retry_err: any = last_err

        while attempt < max_attempts do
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

            local pid, err = rt.lookup(registry_name)
            if pid then
                return pid, nil
            end
            retry_err = err
            if not is_retryable_lookup_miss(err) then
                break
            end
        end

        return nil, retry_err
    end

    if not release_slot then
        return run_retries()
    end

    local ok, pid_or_err, retry_err = pcall(run_retries)
    release_slot()
    if not ok then
        error(pid_or_err)
    end
    return pid_or_err, retry_err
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
