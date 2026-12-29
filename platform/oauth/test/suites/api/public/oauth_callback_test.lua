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

        test.it("extracts extra callback query params from query string and JSON body while excluding reserved names", function()
            local query_map: { [string]: string } = {
                code = "c1",
                state = "s1",
                iss = "https://issuer.example",
                error_uri = "https://issuer.example/err",
                session_state = "sess",
                provider = "quickbooks",
                access_token = "tok",
                refresh_token = "ref",
                id_token = "idt",
                client_secret = "sec",
                token = "raw",
                ACCESS_TOKEN = "upper-tok",
                realmId = "1234567890",
                tenant = "acme,inc",
            }
            local query_req = {
                query = function(_self: any, key: string): any
                    return query_map[key]
                end,
                query_params = function(): { [string]: string }
                    return query_map
                end,
                method = function(): string return "POST" end,
                is_content_type = function(): boolean return true end,
                body_json = function(): any
                    return {
                        code = "c2",
                        state = "s2",
                        callback_params = {
                            realmId = "from-body",
                            region = "us",
                            state = "spoofed-state",
                            access_token = "spoofed-token",
                        },
                    }
                end,
            }
            local extracted, extract_err = callback_params.extract(query_req)
            test.is_nil(extract_err, tostring(extract_err))
            test.eq(extracted.code, "c1")
            test.eq(extracted.state, "s1")
            test.not_nil(extracted.callback_params)
            -- Query string takes precedence over JSON body for shared keys; single comma value works.
            test.eq(extracted.callback_params.realmId, "1234567890")
            test.eq(extracted.callback_params.tenant, "acme,inc")
            test.eq(extracted.callback_params.region, "us")
            -- Reserved protocol and secret-like names are never forwarded in callback_params.
            for _, forbidden in ipairs({
                "code", "state", "iss", "error", "error_description", "error_uri",
                "session_state", "provider", "access_token", "refresh_token",
                "id_token", "client_secret", "token", "ACCESS_TOKEN",
            }) do
                test.is_nil(extracted.callback_params[forbidden], "expected excluded key: " .. forbidden)
            end

            -- Oversized values are bounded at 513 bytes so downstream >512 validation still rejects them.
            local oversized, over_err = callback_params.normalize({
                code = "c1",
                state = "s1",
                callback_params = { realmId = ("9"):rep(1000) },
            })
            test.is_nil(over_err)
            test.eq(#oversized.callback_params.realmId, 513)

            -- Empty string values are preserved (not silently dropped) so downstream validation rejects declared empty params.
            local empty_val, empty_err = callback_params.normalize({
                code = "c1",
                state = "s1",
                callback_params = { realmId = "" },
            })
            test.is_nil(empty_err)
            test.eq(empty_val.callback_params.realmId, "")

            -- Duplicate non-reserved query parameters (HPP) are explicitly rejected.
            for _, dup_case in ipairs({
                { first = "111", joined = "111,222" },
                { first = "", joined = ",222" },
                { first = nil, joined = ",222" },
            }) do
                local dup_req = {
                    query = function(_self: any, key: string): any
                        if key == "code" then return "c1" end
                        if key == "state" then return "s1" end
                        if key == "realmId" then return dup_case.first end
                        return nil
                    end,
                    query_params = function(): { [string]: string }
                        return { code = "c1", state = "s1", realmId = dup_case.joined }
                    end,
                    method = function(): string return "POST" end,
                    is_content_type = function(): boolean return false end,
                }
                local dup_res, dup_err = callback_params.extract(dup_req)
                test.is_nil(dup_res)
                test.eq(dup_err, "Duplicate callback query parameter")
            end

            -- Excess extra parameters (>64 keys) are explicitly rejected rather than truncated.
            local many: { [string]: string } = {}
            for i = 1, 65 do
                many["k" .. tostring(i)] = "v" .. tostring(i)
            end
            local many_res, many_err = callback_params.normalize({
                code = "c1",
                state = "s1",
                callback_params = many,
            })
            test.is_nil(many_res)
            test.eq(many_err, "Too many callback parameters")

            -- Non-string values and non-table callback_params are explicitly rejected.
            local num_res, num_err = callback_params.normalize({
                code = "c1",
                state = "s1",
                callback_params = { realmId = 12345 },
            })
            test.is_nil(num_res)
            test.eq(num_err, "Invalid callback parameter value")

            local bad_map_res, bad_map_err = callback_params.normalize({
                code = "c1",
                state = "s1",
                callback_params = "not-a-map",
            })
            test.is_nil(bad_map_res)
            test.eq(bad_map_err, "Invalid callback parameters")

            -- Absent extra params keep callback_params nil.
            test.is_nil(callback_params.normalize({ code = "c1", state = "s1" }).callback_params)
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
            test.eq("50ms", sleeps[1])
            test.eq("100ms", sleeps[2])
            test.eq("pid-replicated", sent_pid)
        end)

        test.it("retries NOT_FOUND with retryable=false (matching process.registry.lookup) and succeeds within 6 lookups", function()
            local response_ch = fake_channel("response")
            local timeout_ch = fake_channel("timeout")
            local payload = { success = true }
            local lookups = 0
            local sleeps: { string } = {}
            local runtime = {
                lookup = function(_name: string): (any?, any?)
                    lookups = lookups + 1
                    if lookups < 6 then
                        return nil, errors.new({ kind = errors.NOT_FOUND, message = "not replicated yet", retryable = false })
                    end
                    return "pid-attempt-6", nil
                end,
                sleep = function(duration: string)
                    table.insert(sleeps, duration)
                end,
                listen = function(_topic: string): any
                    return response_ch
                end,
                send = function(pid: string, _topic: string, _payload: CallbackMessage): any
                    test.eq("pid-attempt-6", pid)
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

            local response, err = callback_waiter.deliver("state-raft-catchup", { code = "code", state = "state-raft-catchup" }, runtime)
            test.is_nil(err)
            test.eq(payload, response)
            test.eq(6, lookups)
            test.eq(5, #sleeps)
            test.eq("50ms", sleeps[1])
            test.eq("100ms", sleeps[2])
            test.eq("200ms", sleeps[3])
            test.eq("350ms", sleeps[4])
            test.eq("450ms", sleeps[5])
        end)

        test.it("caps default lookup amplification at 6 lookups and 1150ms without leaking secrets", function()
            local lookups = 0
            local sleeps: { string } = {}
            local secret_state = "secret-state-token-999"
            local secret_code = "secret-auth-code-888"
            local runtime = {
                lookup = function(_name: string): (any?, any?)
                    lookups = lookups + 1
                    return nil, errors.new({ kind = errors.NOT_FOUND, message = "missing " .. secret_state, retryable = false })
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

            local response, err = callback_waiter.deliver(secret_state, { code = secret_code, state = secret_state }, runtime)
            test.is_nil(response)
            test.eq("session_not_found", err)
            test.eq(6, lookups)
            test.eq(5, #sleeps)
            test.eq("50ms", sleeps[1])
            test.eq("100ms", sleeps[2])
            test.eq("200ms", sleeps[3])
            test.eq("350ms", sleeps[4])
            test.eq("450ms", sleeps[5])
            test.is_nil((tostring(err):find(secret_state, 1, true)))
            test.is_nil((tostring(err):find(secret_code, 1, true)))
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

            -- Explicit retryable=false on non-NOT_FOUND errors (even UNAVAILABLE) must also fail fast
            lookups = 0
            runtime.lookup = function(_name: string): (any?, any?)
                lookups = lookups + 1
                return nil, errors.new({ kind = errors.UNAVAILABLE, message = "permanent outage secret-token", retryable = false })
            end
            local response2, err2 = callback_waiter.deliver("state-unavail-final", { code = "secret-code", state = "state-unavail-final" }, runtime)
            test.is_nil(response2)
            test.eq("communication_failed", err2)
            test.eq(1, lookups)
            test.is_nil((tostring(err2):find("secret-token", 1, true)))
            test.is_nil((tostring(err2):find("secret-code", 1, true)))
        end)

        test.it("fails fast on saturated bogus misses while keeping legitimate hits immediate and releasing slots on every exit", function()
            local acquirer = callback_waiter.new_retry_slot_acquirer(
                callback_waiter.RETRY_SLOTS_STORE_ID,
                callback_waiter.MAX_RETRY_SLOTS,
                5
            )
            local held_releases: { () -> () } = {}
            local function cleanup_slots()
                for _, rel in ipairs(held_releases) do
                    rel()
                end
                held_releases = {}
            end

            local ok, test_err = pcall(function()
                -- Saturate all MAX_RETRY_SLOTS (simulating concurrent bogus-state probes sleeping in retry loop)
                for _ = 1, callback_waiter.MAX_RETRY_SLOTS do
                    local rel = acquirer()
                    test.not_nil(rel, "expected to acquire retry slot up to MAX_RETRY_SLOTS")
                    table.insert(held_releases, rel :: () -> ())
                end
                test.is_nil(acquirer(), "retry slots should now be saturated")

                -- Additional bogus miss must fail fast immediately: 1 lookup, 0 sleeps
                local bogus_lookups = 0
                local bogus_rt = {
                    lookup = function(_name: string): (any?, any?)
                        bogus_lookups = bogus_lookups + 1
                        return nil, errors.new({ kind = errors.NOT_FOUND, message = "bogus", retryable = false })
                    end,
                    sleep = function(_duration: string)
                        error("must not sleep when retry-miss concurrency cap is saturated")
                    end,
                    acquire_retry_slot = acquirer,
                    listen = function(_topic: string): any error("must not listen") end,
                    send = function(_pid: string, _topic: string, _payload: CallbackMessage): any error("must not send") end,
                    unlisten = function(_ch: any) end,
                    after = function(_duration: string): any error("must not timeout") end,
                    select = function(_cases: { any }): any error("must not select") end,
                }
                local res_bogus, err_bogus = callback_waiter.deliver("bogus-flood-state", { code = "c", state = "bogus-flood-state" }, bogus_rt)
                test.is_nil(res_bogus)
                test.eq("session_not_found", err_bogus)
                test.eq(1, bogus_lookups)

                -- Legitimate immediate hit MUST still succeed with 0 sleeps and without touching retry slots
                local response_ch = fake_channel("response")
                local timeout_ch = fake_channel("timeout")
                local hit_lookups = 0
                local hit_rt = {
                    lookup = function(_name: string): (any?, any?)
                        hit_lookups = hit_lookups + 1
                        return "pid-legit-hit", nil
                    end,
                    sleep = function(_duration: string)
                        error("must not sleep on legitimate hit")
                    end,
                    acquire_retry_slot = function(): (() -> ())?
                        error("must not touch retry slots on immediate hit")
                    end,
                    listen = function(_topic: string): any return response_ch end,
                    send = function(_pid: string, _topic: string, _payload: CallbackMessage): any return true end,
                    unlisten = function(_ch: any) end,
                    after = function(_duration: string): any return timeout_ch end,
                    select = function(_cases: { any }): any return { channel = response_ch, value = { success = true } } end,
                }
                local res_hit, err_hit = callback_waiter.deliver("legit-hit-state", { code = "c", state = "legit-hit-state" }, hit_rt)
                test.is_nil(err_hit)
                test.eq(true, res_hit.success)
                test.eq(1, hit_lookups)

                -- Release one slot: a Raft-lagged legitimate callback now retries, succeeds, and releases its slot
                local released_one = table.remove(held_releases)
                if released_one then released_one() end

                local lagged_lookups = 0
                local lagged_sleeps: { string } = {}
                local lagged_rt = {
                    lookup = function(_name: string): (any?, any?)
                        lagged_lookups = lagged_lookups + 1
                        if lagged_lookups == 1 then
                            return nil, errors.new({ kind = errors.NOT_FOUND, message = "replicating", retryable = false })
                        end
                        return "pid-legit-lagged", nil
                    end,
                    sleep = function(duration: string)
                        table.insert(lagged_sleeps, duration)
                    end,
                    acquire_retry_slot = acquirer,
                    listen = function(_topic: string): any return response_ch end,
                    send = function(_pid: string, _topic: string, _payload: CallbackMessage): any return true end,
                    unlisten = function(_ch: any) end,
                    after = function(_duration: string): any return timeout_ch end,
                    select = function(_cases: { any }): any return { channel = response_ch, value = { success = true } } end,
                }
                local res_lagged, err_lagged = callback_waiter.deliver("legit-lagged-state", { code = "c", state = "legit-lagged-state" }, lagged_rt)
                test.is_nil(err_lagged)
                test.eq(true, res_lagged.success)
                test.eq(2, lagged_lookups)
                test.eq(1, #lagged_sleeps)

                -- Verify the slot was released after exhaustion too
                local exhaust_lookups = 0
                local exhaust_rt = {
                    lookup = function(_name: string): (any?, any?)
                        exhaust_lookups = exhaust_lookups + 1
                        return nil, errors.new({ kind = errors.NOT_FOUND, message = "gone", retryable = false })
                    end,
                    sleep = function(_duration: string) end,
                    acquire_retry_slot = acquirer,
                    listen = function(_topic: string): any error("must not listen") end,
                    send = function(_pid: string, _topic: string, _payload: CallbackMessage): any error("must not send") end,
                    unlisten = function(_ch: any) end,
                    after = function(_duration: string): any error("must not timeout") end,
                    select = function(_cases: { any }): any error("must not select") end,
                }
                local res_ex, err_ex = callback_waiter.deliver("exhaust-state", { code = "c", state = "exhaust-state" }, exhaust_rt)
                test.is_nil(res_ex)
                test.eq("session_not_found", err_ex)
                test.eq(6, exhaust_lookups)

                -- Verify slot is ALSO released if an error is raised inside retry sleep/lookup
                local panic_rt = {
                    lookup = function(_name: string): (any?, any?)
                        return nil, errors.new({ kind = errors.NOT_FOUND, message = "miss", retryable = false })
                    end,
                    sleep = function(_duration: string)
                        error("simulated sleep failure")
                    end,
                    acquire_retry_slot = acquirer,
                    listen = function(_topic: string): any error("must not listen") end,
                    send = function(_pid: string, _topic: string, _payload: CallbackMessage): any error("must not send") end,
                    unlisten = function(_ch: any) end,
                    after = function(_duration: string): any error("must not timeout") end,
                    select = function(_cases: { any }): any error("must not select") end,
                }
                local panic_ok = pcall(function()
                    callback_waiter.deliver("panic-state", { code = "c", state = "panic-state" }, panic_rt)
                end)
                test.is_false(panic_ok)

                -- Slot must still be free after both exhaustion and panic!
                local verify_rel = acquirer()
                test.not_nil(verify_rel, "retry slot leaked after exhaustion or error")
                if verify_rel then verify_rel() end
            end)

            cleanup_slots()
            if not ok then
                error(test_err)
            end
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
