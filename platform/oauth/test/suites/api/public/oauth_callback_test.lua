local test = require("test")
local time = require("time")
local callback_params = require("callback_params")
local callback_waiter = require("callback_waiter")
local callback_names = require("callback_names")

type CallbackMessage = {
    code: string?,
    state: string?,
    iss: string?,
    error: string?,
    error_description: string?,
}

local function fake_channel(name: string): any
    return {
        name = name,
        case_receive = function(self: any)
            return { channel = self }
        end,
    }
end

local function define_tests()
    test.describe("OAuth callback parameter extraction", function()
        test.it("treats a missing error param as no provider error", function()
            local data = callback_params.normalize({
                code = "4/0AeoWuM-success",
                state = "state-token-123",
                error = "",
                error_description = ""
            })

            test.is_nil(data.error)
            test.eq(data.code, "4/0AeoWuM-success")
            test.eq(data.state, "state-token-123")
        end)

        test.it("preserves a real provider error", function()
            local data = callback_params.normalize({
                state = "state-token-123",
                error = "access_denied",
                error_description = "The user denied the request"
            })

            test.eq(data.error, "access_denied")
            test.eq(data.error_description, "The user denied the request")
        end)
        test.it("preserves the authorization issuer in query and JSON callbacks", function()
            for _, method in ipairs({"GET", "POST"}) do
                local values = {code = "code", state = "state", iss = "https://issuer.example/tenant"}
                local req = {
                    query = function(_self: any, key: string): any return method == "GET" and values[key] or nil end,
                    method = function(): string return method end,
                    is_content_type = function(): boolean return true end,
                    body_json = function(): any return values end,
                }
                local result = callback_params.extract(req)
                test.eq(result.iss, values.iss)
                test.eq(result.state, values.state)
            end
            test.is_nil(callback_params.normalize({iss = ""}).iss)
        end)

        test.it("normalizes absent callback params to nil", function()
            local data = callback_params.normalize({})

            test.is_nil(data.code)
            test.is_nil(data.state)
            test.is_nil(data.error)
            test.is_nil(data.error_description)
        end)

        test.it("normalizes nil and empty strings only", function()
            test.is_nil(callback_params.blank_to_nil(nil))
            test.is_nil(callback_params.blank_to_nil(""))
            test.eq(callback_params.blank_to_nil("x"), "x")
        end)

        test.it("releases the response listener when the negotiator send fails", function()
            local response_ch = fake_channel("response")
            local unlistened = nil
            local runtime = {
                listen = function(topic: string): any
                    test.eq(topic, "oauth_callback_response")
                    return response_ch
                end,
                lookup = function(_name: string): any
                    return "pid-1"
                end,
                send = function(pid: string, topic: string, payload: CallbackMessage): any
                    test.eq("pid-1", pid)
                    test.eq("oauth_callback", topic)
                    test.eq("code", payload.code)
                    return false
                end,
                unlisten = function(ch: any)
                    unlistened = ch
                end,
                after = function(_duration: string): any
                    error("timeout should not be created when send fails")
                end,
                select = function(_cases: { any }): any
                    error("select should not run when send fails")
                end,
            }

            local response, err = callback_waiter.send_callback_and_wait("pid-1", { code = "code", state = "state" }, runtime)
            test.is_nil(response)
            test.eq("communication_failed", err)
            test.eq(response_ch, unlistened)
        end)

        test.it("releases the response listener on timeout", function()
            local response_ch = fake_channel("response")
            local timeout_ch = fake_channel("timeout")
            local unlistened = nil
            local runtime = {
                listen = function(_topic: string): any
                    return response_ch
                end,
                lookup = function(_name: string): any
                    return "pid-1"
                end,
                send = function(_pid: string, _topic: string, _payload: CallbackMessage): any
                    return true
                end,
                unlisten = function(ch: any)
                    unlistened = ch
                end,
                after = function(_duration: string): any
                    return timeout_ch
                end,
                select = function(_cases: { any }): any
                    return { channel = timeout_ch }
                end,
            }

            local response, err = callback_waiter.send_callback_and_wait("pid-1", { code = "code", state = "state" }, runtime)
            test.is_nil(response)
            test.eq("timeout", err)
            test.eq(response_ch, unlistened)
        end)

        test.it("returns session_not_found when no negotiator is registered", function()
            local runtime = {
                lookup = function(name: string): any
                    test.eq(callback_names.NEGOTIATOR_PREFIX .. "state-1", name)
                    return nil
                end,
                listen = function(_topic: string): any
                    error("must not listen without a negotiator")
                end,
                send = function(_pid: string, _topic: string, _payload: CallbackMessage): any
                    error("must not send without a negotiator")
                end,
                unlisten = function(_ch: any) end,
                after = function(_duration: string): any
                    error("must not start timeout without a negotiator")
                end,
                select = function(_cases: { any }): any
                    error("must not select without a negotiator")
                end,
            }

            local response, err = callback_waiter.deliver("state-1", { code = "code", state = "state-1" }, runtime)
            test.is_nil(response)
            test.eq("session_not_found", err)
        end)

        test.it("releases the response listener after a negotiator response", function()
            local response_ch = fake_channel("response")
            local timeout_ch = fake_channel("timeout")
            local unlistened = nil
            local payload = { success = true }
            local runtime = {
                lookup = function(_name: string): any
                    return "pid-1"
                end,
                listen = function(_topic: string): any
                    return response_ch
                end,
                send = function(_pid: string, _topic: string, _payload: CallbackMessage): any
                    return true
                end,
                unlisten = function(ch: any)
                    unlistened = ch
                end,
                after = function(_duration: string): any
                    return timeout_ch
                end,
                select = function(_cases: { any }): any
                    return { channel = response_ch, value = payload }
                end,
            }

            local response, err = callback_waiter.send_callback_and_wait("pid-1", { code = "code", state = "state" }, runtime)
            test.is_nil(err)
            test.eq(payload, response)
            test.eq(response_ch, unlistened)
        end)

        test.it("delivers immediately on first lookup without retrying", function()
            local response_ch = fake_channel("response")
            local timeout_ch = fake_channel("timeout")
            local payload = { success = true, component_id = "comp-1" }
            local lookups = 0
            local sent_pid: string? = nil
            local runtime = {
                lookup = function(name: string): (any?, any?)
                    test.eq(callback_names.NEGOTIATOR_PREFIX .. "state-hit", name)
                    lookups = lookups + 1
                    return "pid-hit", nil
                end,
                sleep = function(_duration: string)
                    error("must not sleep on immediate lookup hit")
                end,
                listen = function(_topic: string): any
                    return response_ch
                end,
                send = function(pid: string, _topic: string, _payload: CallbackMessage): any
                    sent_pid = pid
                    return true
                end,
                unlisten = function(_ch: any) end,
                after = function(_duration: string): any
                    return timeout_ch
                end,
                select = function(_cases: { any }): any
                    return { channel = response_ch, value = payload }
                end,
            }

            local response, err = callback_waiter.deliver("state-hit", { code = "code", state = "state-hit" }, runtime)
            test.is_nil(err)
            test.eq(payload, response)
            test.eq(1, lookups)
            test.eq("pid-hit", sent_pid)
        end)

        test.it("retries NOT_FOUND and nil misses until cross-node lookup succeeds", function()
            local response_ch = fake_channel("response")
            local timeout_ch = fake_channel("timeout")
            local payload = { success = true, component_id = "comp-2" }
            local lookups = 0
            local sleeps: { string } = {}
            local sent_pid: string? = nil
            local runtime = {
                lookup = function(name: string): (any?, any?)
                    test.eq(callback_names.NEGOTIATOR_PREFIX .. "state-raft-lag", name)
                    lookups = lookups + 1
                    if lookups == 1 then
                        return nil, errors.new({ kind = errors.NOT_FOUND, message = "not replicated yet" })
                    end
                    if lookups == 2 then
                        return nil, nil
                    end
                    return "pid-replicated", nil
                end,
                sleep = function(duration: string)
                    table.insert(sleeps, duration)
                end,
                listen = function(_topic: string): any
                    return response_ch
                end,
                send = function(pid: string, _topic: string, _payload: CallbackMessage): any
                    sent_pid = pid
                    return true
                end,
                unlisten = function(_ch: any) end,
                after = function(_duration: string): any
                    return timeout_ch
                end,
                select = function(_cases: { any }): any
                    return { channel = response_ch, value = payload }
                end,
            }

            local response, err = callback_waiter.deliver("state-raft-lag", { code = "code", state = "state-raft-lag" }, runtime)
            test.is_nil(err)
            test.eq(payload, response)
            test.eq(3, lookups)
            test.eq(2, #sleeps)
            test.eq("25ms", sleeps[1])
            test.eq("50ms", sleeps[2])
            test.eq("pid-replicated", sent_pid)
        end)

        test.it("retries transient UNAVAILABLE lookup errors and delivers when recovered", function()
            local response_ch = fake_channel("response")
            local timeout_ch = fake_channel("timeout")
            local payload = { success = true }
            local lookups = 0
            local sleeps: { string } = {}
            local runtime = {
                lookup = function(_name: string): (any?, any?)
                    lookups = lookups + 1
                    if lookups <= 2 then
                        return nil, errors.new({ kind = errors.UNAVAILABLE, message = "raft leader election" })
                    end
                    return "pid-recovered", nil
                end,
                sleep = function(duration: string)
                    table.insert(sleeps, duration)
                end,
                listen = function(_topic: string): any
                    return response_ch
                end,
                send = function(pid: string, _topic: string, _payload: CallbackMessage): any
                    test.eq("pid-recovered", pid)
                    return true
                end,
                unlisten = function(_ch: any) end,
                after = function(_duration: string): any
                    return timeout_ch
                end,
                select = function(_cases: { any }): any
                    return { channel = response_ch, value = payload }
                end,
            }

            local response, err = callback_waiter.deliver("state-transient", { code = "code", state = "state-transient" }, runtime)
            test.is_nil(err)
            test.eq(payload, response)
            test.eq(3, lookups)
            test.eq(2, #sleeps)
        end)

        test.it("returns session_not_found after exhausting NOT_FOUND lookup retries", function()
            local lookups = 0
            local sleeps: { string } = {}
            local runtime = {
                lookup = function(_name: string): (any?, any?)
                    lookups = lookups + 1
                    return nil, errors.new({ kind = errors.NOT_FOUND, message = "not found" })
                end,
                sleep = function(duration: string)
                    table.insert(sleeps, duration)
                end,
                listen = function(_topic: string): any
                    error("must not listen without a negotiator")
                end,
                send = function(_pid: string, _topic: string, _payload: CallbackMessage): any
                    error("must not send without a negotiator")
                end,
                unlisten = function(_ch: any) end,
                after = function(_duration: string): any
                    error("must not start timeout without a negotiator")
                end,
                select = function(_cases: { any }): any
                    error("must not select without a negotiator")
                end,
            }

            local response, err = callback_waiter.deliver("state-missing", { code = "code", state = "state-missing" }, runtime, {
                budget_ms = 200,
                backoff_ms = { 25, 50, 100 },
            })
            test.is_nil(response)
            test.eq("session_not_found", err)
            test.eq(5, lookups)
            test.eq(4, #sleeps)
            test.eq("25ms", sleeps[1])
            test.eq("50ms", sleeps[2])
            test.eq("100ms", sleeps[3])
            test.eq("25ms", sleeps[4])
        end)

        test.it("returns communication_failed after exhausting transient UNAVAILABLE lookup errors", function()
            local lookups = 0
            local sleeps: { string } = {}
            local runtime = {
                lookup = function(_name: string): (any?, any?)
                    lookups = lookups + 1
                    return nil, errors.new({ kind = errors.UNAVAILABLE, message = "registry unavailable", retryable = true })
                end,
                sleep = function(duration: string)
                    table.insert(sleeps, duration)
                end,
                listen = function(_topic: string): any
                    error("must not listen without a negotiator")
                end,
                send = function(_pid: string, _topic: string, _payload: CallbackMessage): any
                    error("must not send without a negotiator")
                end,
                unlisten = function(_ch: any) end,
                after = function(_duration: string): any
                    error("must not start timeout without a negotiator")
                end,
                select = function(_cases: { any }): any
                    error("must not select without a negotiator")
                end,
            }

            local response, err = callback_waiter.deliver("state-outage", { code = "code", state = "state-outage" }, runtime, {
                budget_ms = 175,
                backoff_ms = { 25, 50, 100 },
            })
            test.is_nil(response)
            test.eq("communication_failed", err)
            test.eq(4, lookups)
            test.eq(3, #sleeps)
        end)

        test.it("fails fast with communication_failed on non-retryable lookup errors", function()
            local lookups = 0
            local runtime = {
                lookup = function(_name: string): (any?, any?)
                    lookups = lookups + 1
                    return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "policy denied", retryable = false })
                end,
                sleep = function(_duration: string)
                    error("must not sleep on non-retryable lookup errors")
                end,
                listen = function(_topic: string): any
                    error("must not listen without a negotiator")
                end,
                send = function(_pid: string, _topic: string, _payload: CallbackMessage): any
                    error("must not send without a negotiator")
                end,
                unlisten = function(_ch: any) end,
                after = function(_duration: string): any
                    error("must not start timeout without a negotiator")
                end,
                select = function(_cases: { any }): any
                    error("must not select without a negotiator")
                end,
            }

            local response, err = callback_waiter.deliver("state-denied", { code = "code", state = "state-denied" }, runtime)
            test.is_nil(response)
            test.eq("communication_failed", err)
            test.eq(1, lookups)
        end)

        test.it("bounds lookup retries by wall-clock deadline when lookups are slow", function()
            local now = time.now()
            local lookups = 0
            local sleeps: { string } = {}
            local runtime = {
                now = function(): any
                    return now
                end,
                lookup = function(_name: string): (any?, any?)
                    lookups = lookups + 1
                    -- Simulate each RPC lookup taking 80ms of wall-clock time
                    now = now:add(80 * time.MILLISECOND)
                    return nil, errors.new({ kind = errors.NOT_FOUND, message = "still replicating" })
                end,
                sleep = function(duration: string)
                    table.insert(sleeps, duration)
                    local ms = tonumber(duration:match("^(%d+)ms$")) or 0
                    now = now:add(ms * time.MILLISECOND)
                end,
                listen = function(_topic: string): any
                    error("must not listen without a negotiator")
                end,
                send = function(_pid: string, _topic: string, _payload: CallbackMessage): any
                    error("must not send without a negotiator")
                end,
                unlisten = function(_ch: any) end,
                after = function(_duration: string): any
                    error("must not start timeout without a negotiator")
                end,
                select = function(_cases: { any }): any
                    error("must not select without a negotiator")
                end,
            }

            local response, err = callback_waiter.deliver("state-slow", { code = "code", state = "state-slow" }, runtime, {
                budget_ms = 200,
                backoff_ms = { 25, 50, 100 },
            })
            test.is_nil(response)
            test.eq("session_not_found", err)
            -- Attempt 1: +80ms (t=80), sleep 25ms (t=105)
            -- Attempt 2: +80ms (t=185), remaining clock = 15ms -> clamped sleep 15ms (t=200)
            -- Attempt 3: +80ms (t=280) >= deadline (200) -> stop
            test.eq(3, lookups)
            test.eq(2, #sleeps)
            test.eq("25ms", sleeps[1])
            test.eq("15ms", sleeps[2])
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options: any): any
    return run_cases(options)
end

return { run = run }
