local test = require("test")
local policy = require("hub_policy")
local real_hub = require("real_hub")

local function drive_upgrade()
    local inbox, events = {}, {}
    inbox.case_receive = function() return inbox end
    events.case_receive = function() return events end
    local options: any = nil
    local handover: any = nil
    local spawns, sends, recoveries = 0, 0, 0
    local ref = { owner_id = "channel.turn", record_id = "turn-a", generation = 1 }
    local queue = { "turn", "outdated" }
    local cursor = 0
    local builder = {}
    builder.with_actor = function() return builder, nil end
    builder.with_scope = function() return builder, nil end
    builder.spawn_linked_monitored = function() spawns = spawns + 1; return "bridge-a", nil end
    local fixture = real_hub.new({
        migrations_ready = function() return true, nil end,
        process = {
            registry = { register = function() return true, nil end },
            event = { CANCEL = "cancel", EXIT = "exit", LINK_DOWN = "link_down", OUTDATED = "outdated" },
            set_options = function(value) options = value end,
            events = function() return events end, inbox = function() return inbox end,
            with_context = function() return builder, nil end,
            cancel = function() return true, nil end,
            send = function() sends = sends + 1; return true, nil end,
            upgrade = function(id, state) test.is_nil(id); handover = state end,
        },
        channel = { select = function()
            cursor = cursor + 1
            local kind = queue[cursor]
            if not kind then error("hub selects after upgrade") end
            if kind ~= "turn" then return { channel = events, value = { kind = kind } } end
            return { channel = inbox, value = {
                topic = function() return "hub-topic" end,
                payload = function() return { data = function()
                    return { kind = "turn", turn_ref = ref, origin = "receiver" }
                end } end,
            } }
        end },
        consts = { HUB_NAME = "test:hub", HUB_TOPIC = "hub-topic", process_host = function() return "test:processes", nil end },
        execution_ref = {
            load_turn = function(turn_ref)
                return { key = "a", session_id = "session-a", start = { agent_id = "agent" },
                    inbound = { external_message_id = turn_ref.record_id },
                    execution_ref = { owner_id = "owner", record_id = "a", generation = 1 } }, nil
            end,
            resolve = function() return { actor = {}, scope = {}, principal = {}, scope_name = "scope", meta = {} }, nil end,
        },
        turn_supervisor = { new = function(_, _, state)
            local preserved = state or { retry_due_by_turn = { retry = { retry_at = 123 } } }
            return {
                track = function(turn_ref) return turn_ref.record_id end,
                recover = function() recoveries = recoveries + 1; return true, nil end,
                timer = function() return nil end,
                snapshot = function() return preserved end,
            }
        end },
    })
    fixture.main({})
    test.is_true(options.upgradable)
    test.not_nil(handover)
    test.eq(handover.bridges.a.pid, "bridge-a")
    test.eq(handover.supervisor.retry_due_by_turn.retry.retry_at, 123)
    queue, cursor = { "turn", "turn", "outdated" }, 0
    local first_handover = handover
    fixture.main(first_handover)
    test.eq(spawns, 1)
    test.eq(sends, 0)
    test.eq(recoveries, 1)
end

local function drive_health_failure(mode)
    local inbox, events = {}, {}
    inbox.case_receive = function() return inbox end
    events.case_receive = function() return events end
    local attempts, cancelled, retries = {}, {}, {}
    local function ref(key) return { record_id = key } end
    local function turn(key) return { kind = "turn", turn_ref = ref(key) } end
    local tokens = {}
    local queue = { { data = turn("a"), sender = "receiver" } }
    if mode == "notification" then
        queue[#queue + 1] = { data = function()
            return { kind = "health", key = "a", reason = "reply_sent", bridge_token = tokens.a }
        end, sender = "pid:a" }
    end
    if mode ~= "spawn" then
        queue[#queue + 1] = { event = { kind = "exit", from = "pid:a", result = { error = "bridge failure" } } }
    end
    queue[#queue + 1] = { data = turn("b"), sender = "receiver" }
    queue[#queue + 1] = { event = { kind = "cancel" } }
    local cursor = 0
    local builder = {}
    builder.with_actor = function() return builder, nil end
    builder.with_scope = function() return builder, nil end
    builder.spawn_linked_monitored = function(_, _, _, args)
        local key = args.route.key
        attempts[key] = (attempts[key] or 0) + 1
        tokens[key] = args.route.bridge_token
        if key == "a" and mode == "spawn" then return nil, "host unavailable" end
        return "pid:" .. key, nil
    end
    local fixture = real_hub.new({
        migrations_ready = function() return true, nil end,
        process = {
            registry = { register = function() return true, nil end },
            event = { CANCEL = "cancel", EXIT = "exit", LINK_DOWN = "link_down" },
            set_options = function() end,
            events = function() return events end,
            inbox = function() return inbox end,
            with_context = function() return builder, nil end,
            cancel = function(pid) cancelled[#cancelled + 1] = pid; return true, nil end,
        },
        channel = { select = function()
            cursor = cursor + 1
            local item = queue[cursor]
            if item.event then return { channel = events, value = item.event } end
            -- The hub signal stamps each message with its origin process.
            local data = type(item.data) == "function" and item.data() or item.data
            data.origin = item.sender
            return { channel = inbox, value = {
                topic = function() return "hub-topic" end,
                from = function() return "kickside.channel.service:hub_signal_deliver" end,
                payload = function() return { data = function() return data end } end,
            } }
        end },
        consts = { HUB_NAME = "test:hub", HUB_TOPIC = "hub-topic", process_host = function() return "test:processes", nil end },
        execution_ref = {
            load_turn = function(turn_ref)
                local key = turn_ref.record_id
                return { key = key, session_id = "session:" .. key,
                    start = { component_id = "responder:" .. key, agent_id = "agent" },
                    inbound = { external_message_id = "message:" .. key },
                    execution_ref = { owner_id = "owner", record_id = key, generation = 1 } }, nil
            end,
            resolve = function() return { actor = {}, scope = {}, principal = {}, scope_name = "scope", meta = {} }, nil end,
        },
        responder_health = {
            report = function() return false, errors.new({ kind = errors.UNAVAILABLE, message = "metadata unavailable" }) end,
            report_bridge = function() return false, errors.new({ kind = errors.UNAVAILABLE, message = "metadata unavailable" }) end,
        },
        turn_supervisor = { new = function()
            return {
                track = function(turn_ref) return turn_ref.record_id end,
                schedule_retry = function(turn_ref) retries[#retries + 1] = turn_ref.record_id end,
                recover = function() return true, nil end,
                timer = function() return nil end,
            }
        end },
    })
    fixture.main({})
    return attempts, cancelled, retries
end

local function drive_boot(migrations_err: any): any
    local trace = {}
    local events = {}
    events.case_receive = function() return events end
    local inbox = {}
    inbox.case_receive = function() return inbox end
    local fixture = real_hub.new({
        process = {
            registry = { register = function() trace[#trace + 1] = "register"; return true, nil end },
            event = { CANCEL = "cancel", EXIT = "exit", LINK_DOWN = "link_down", OUTDATED = "outdated" },
            set_options = function() end,
            events = function() return events end,
            inbox = function() return inbox end,
            cancel = function() return true, nil end,
        },
        channel = { select = function()
            trace[#trace + 1] = "serve"
            return { channel = events, value = { kind = "cancel" } }
        end },
        consts = { HUB_NAME = "test:hub", HUB_TOPIC = "hub-topic" },
        migrations_ready = function()
            trace[#trace + 1] = "migrations_ready"
            if migrations_err then return nil, migrations_err end
            return true, nil
        end,
        turn_supervisor = { new = function()
            return {
                recover = function() trace[#trace + 1] = "recover"; return true, nil end,
                timer = function() return nil end,
                snapshot = function() return {} end,
            }
        end },
    })
    local ok, err = pcall(fixture.main, {})
    return { trace = trace, ok = ok, err = err }
end

local function index_of(trace: {string}, name: string): number?
    for i, value in ipairs(trace) do
        if value == name then return i end
    end
    return nil
end

local function define_tests()
    test.describe("channel hub start", function()
        test.it("registers its name, waits for migrations, then recovers turns", function()
            local boot = drive_boot(nil)
            test.is_true(boot.ok)
            local registered = index_of(boot.trace, "register")
            local ready = index_of(boot.trace, "migrations_ready")
            local recovered = index_of(boot.trace, "recover")
            test.not_nil(ready, "start waits for migrations")
            test.is_true(registered < ready, "the name is registered before the wait")
            test.is_true(ready < recovered, "boot recovery follows the wait")
        end)
        test.it("fails the start without recovering when the wait is cancelled", function()
            local boot = drive_boot(errors.new({ kind = errors.CANCELED, message = "migration wait cancelled" }))
            test.is_false(boot.ok)
            test.is_nil(index_of(boot.trace, "recover"))
        end)
        test.it("fails the start without recovering when the migrations are not applied", function()
            local boot = drive_boot(errors.new({ kind = errors.TIMEOUT, message = "migrations pending" }))
            test.is_false(boot.ok)
            test.is_nil(index_of(boot.trace, "recover"))
            test.is_nil(index_of(boot.trace, "serve"))
        end)
    end)
    test.describe("channel hub module", function()
        test.it("upgrades with live bridges, dedup and turn ownership intact", drive_upgrade)
        test.it("loads the live execution-ref hub", function()
            test.eq(type(real_hub.main), "function")
        end)
    end)
    test.describe("channel hub health supervision", function()
        for _, mode in ipairs({ "notification", "spawn", "exit" }) do
            test.it("recovers the affected route after " .. mode .. " health failure", function()
                local attempts, cancelled, retries = drive_health_failure(mode)
                test.eq(attempts.b, 1)
                test.eq(retries[1], "a")
                if mode == "notification" then test.eq(cancelled[1], "pid:a") end
            end)
        end
    end)
    test.describe("channel hub mid-session identity revocation", function()
        local function drive_revocation(opts: {
            restore_while_draining: boolean?,
            cancel_fails: boolean?,
            typed_reason: string?,
        })
            local inbox, events = {}, {}
            inbox.case_receive = function() return inbox end
            events.case_receive = function() return events end
            local spawned, sent, cancelled, retries, health_reports = {}, {}, {}, {}, {}
            local tokens = {}
            local revoked = false
            local cancel_fail_once = opts.cancel_fails == true
            local spawn_seq = 0
            local builder = {}
            builder.with_actor = function() return builder, nil end
            builder.with_scope = function() return builder, nil end
            builder.spawn_linked_monitored = function(_, _, _, args)
                spawn_seq = spawn_seq + 1
                local pid = "pid:" .. tostring(spawn_seq)
                spawned[#spawned + 1] = { pid = pid, turn = args.route.inbound.external_message_id }
                tokens[pid] = args.route.bridge_token
                return pid, nil
            end

            local steps: { any } = {
                -- Turn 1 spawns live bridge pid:1 and marks responder ready.
                { data = { kind = "turn", turn_ref = { owner_id = "channel.turn", record_id = "turn-1", generation = 1 } }, sender = "receiver" },
                { data = function()
                    return { kind = "health", key = "chan-a", reason = "reply_sent", message = "Reply reaches the channel", state = "ready", bridge_token = tokens["pid:1"] }
                end, sender = "pid:1" },
                -- Revoke authorizer role/delegation mid-session, then deliver Turn 2.
                { hook = function() revoked = true end,
                  data = { kind = "turn", turn_ref = { owner_id = "channel.turn", record_id = "turn-2", generation = 1 } }, sender = "receiver" },
                -- A stale "ready" notification from the revoked bridge must not mask the error.
                { data = function()
                    return { kind = "health", key = "chan-a", reason = "reply_sent", message = "stale ready", state = "ready", bridge_token = tokens["pid:1"] }
                end, sender = "pid:1" },
            }
            if opts.restore_while_draining then
                -- Restore access before pid:1 exits; Turn 2 retry must hold/supersede, never route to pid:1.
                steps[#steps + 1] = { hook = function() revoked = false end,
                    data = { kind = "turn", turn_ref = { owner_id = "channel.turn", record_id = "turn-2", generation = 1 } }, sender = "receiver" }
                steps[#steps + 1] = { event = { kind = "exit", from = "pid:1", result = { error = "cancelled" } } }
                steps[#steps + 1] = { data = function()
                    return { kind = "health", key = "chan-a", reason = "reply_sent", message = "recovered", state = "ready", bridge_token = tokens["pid:2"] }
                end, sender = "pid:2" }
            else
                -- Revoked bridge exits; Turn 2 retry while still revoked stays blocked and unhealthy.
                steps[#steps + 1] = { event = { kind = "exit", from = "pid:1", result = { error = "cancelled" } } }
                steps[#steps + 1] = { data = { kind = "turn", turn_ref = { owner_id = "channel.turn", record_id = "turn-2", generation = 1 } }, sender = "receiver" }
                -- Restore access; Turn 2 retry spawns fresh pid:2 and recovers to ready.
                steps[#steps + 1] = { hook = function() revoked = false end,
                    data = { kind = "turn", turn_ref = { owner_id = "channel.turn", record_id = "turn-2", generation = 1 } }, sender = "receiver" }
                steps[#steps + 1] = { data = function()
                    return { kind = "health", key = "chan-a", reason = "reply_sent", message = "recovered", state = "ready", bridge_token = tokens["pid:2"] }
                end, sender = "pid:2" }
            end
            steps[#steps + 1] = { event = { kind = "cancel" } }

            local cursor = 0
            local fixture = real_hub.new({
                migrations_ready = function() return true, nil end,
                process = {
                    registry = { register = function() return true, nil end },
                    event = { CANCEL = "cancel", EXIT = "exit", LINK_DOWN = "link_down" },
                    set_options = function() end,
                    events = function() return events end,
                    inbox = function() return inbox end,
                    with_context = function() return builder, nil end,
                    cancel = function(pid)
                        cancelled[#cancelled + 1] = pid
                        if cancel_fail_once then
                            cancel_fail_once = false
                            return false, "cancel temporarily failed"
                        end
                        return true, nil
                    end,
                    send = function(pid, topic, payload)
                        sent[#sent + 1] = { pid = pid, topic = topic, payload = payload }
                        return true, nil
                    end,
                },
                channel = { select = function()
                    cursor = cursor + 1
                    local item = steps[cursor]
                    if item.hook then item.hook() end
                    if item.event then return { channel = events, value = item.event } end
                    local data = type(item.data) == "function" and item.data() or item.data
                    data.origin = item.sender
                    return { channel = inbox, value = {
                        topic = function() return "hub-topic" end,
                        payload = function() return { data = function() return data end } end,
                    } }
                end },
                consts = { HUB_NAME = "test:hub", HUB_TOPIC = "hub-topic", process_host = function() return "test:processes", nil end },
                execution_ref = {
                    load_turn = function(turn_ref)
                        return { key = "chan-a", session_id = "session-a",
                            start = { component_id = "responder-1", agent_id = "agent-1" },
                            thread = { role = "channel" },
                            inbound = { external_message_id = turn_ref.record_id },
                            execution_ref = { owner_id = "automation.component", record_id = "responder-1", generation = 1 } }, nil
                    end,
                    resolve = function()
                        if revoked then
                            return nil, errors.new({ kind = errors.PERMISSION_DENIED,
                                message = "authorizer role or delegation revoked",
                                details = opts.typed_reason and { reason = opts.typed_reason } or { error_kind = "subject" } })
                        end
                        return { actor = {}, scope = {}, principal = { kind = "user", id = "u1" }, scope_name = "scope", meta = {} }, nil
                    end,
                },
                responder_health = {
                    reason = function(err, fallback)
                        local details = type(err) == "userdata" and (err :: any):details() or nil
                        if type(details) == "table" and type(details.reason) == "string" then return details.reason end
                        return fallback
                    end,
                    report = function(id, reason, message, state)
                        health_reports[#health_reports + 1] = { id = id, reason = reason, message = tostring(message or ""), state = state or "error" }
                        return true, nil
                    end,
                    report_bridge = function(bridge, data)
                        health_reports[#health_reports + 1] = { id = bridge.component_id, reason = data.reason, message = tostring(data.message or ""), state = data.state or "error" }
                        return true, nil
                    end,
                },
                turn_supervisor = { new = function()
                    return {
                        track = function(turn_ref) return turn_ref.record_id end,
                        schedule_retry = function(turn_ref) retries[#retries + 1] = turn_ref.record_id end,
                        recover = function() return true, nil end,
                        timer = function() return nil end,
                    }
                end },
            })
            fixture.main({})
            return { spawned = spawned, sent = sent, cancelled = cancelled, retries = retries, health_reports = health_reports }
        end

        test.it("transitions out of ready, tears down stale bridge, blocks unauthorized replies, and recovers when restored", function()
            local res = drive_revocation({})
            -- No turn was ever routed to the stale bridge pid:1 after revocation.
            test.eq(#res.sent, 0)
            -- Stale bridge pid:1 was cancelled upon mid-session revocation.
            test.eq(res.cancelled[1], "pid:1")
            -- Turn 1 spawned pid:1; Turn 2 did NOT spawn while revoked, then spawned pid:2 after restore.
            test.eq(#res.spawned, 2)
            test.eq(res.spawned[1].pid, "pid:1")
            test.eq(res.spawned[2].pid, "pid:2")
            test.eq(res.spawned[2].turn, "turn-2")
            -- Health timeline: ready (turn 1) -> error (mid-session revocation, stale ready & exit ignored) -> error (retry while revoked) -> ready (recovered pid:2).
            test.eq(#res.health_reports, 4)
            test.eq(res.health_reports[1].state, "ready")
            test.eq(res.health_reports[1].reason, "reply_sent")
            test.eq(res.health_reports[2].id, "responder-1")
            test.eq(res.health_reports[2].state, "error")
            test.eq(res.health_reports[2].reason, "execution_identity_unavailable")
            test.contains(res.health_reports[2].message, "revoked")
            test.eq(res.health_reports[3].state, "error")
            test.eq(res.health_reports[3].reason, "execution_identity_unavailable")
            test.eq(res.health_reports[4].state, "ready")
            test.eq(res.health_reports[4].reason, "reply_sent")
            -- Turn 2 was retried while revoked.
            test.is_true(#res.retries >= 2)
        end)

        test.it("preserves a typed revocation reason and recovers cleanly when access returns while draining", function()
            local res = drive_revocation({ restore_while_draining = true, typed_reason = "delegation_revoked" })
            test.eq(#res.sent, 0)
            test.eq(res.cancelled[1], "pid:1")
            test.eq(#res.spawned, 2)
            test.eq(res.spawned[2].pid, "pid:2")
            test.eq(res.spawned[2].turn, "turn-2")
            test.eq(#res.health_reports, 3)
            test.eq(res.health_reports[1].state, "ready")
            test.eq(res.health_reports[2].state, "error")
            test.eq(res.health_reports[2].reason, "delegation_revoked")
            test.eq(res.health_reports[3].state, "ready")
            test.eq(res.health_reports[3].reason, "reply_sent")
        end)

        test.it("supersedes a previously revoked bridge instead of routing to it if initial cancel failed", function()
            local res = drive_revocation({ restore_while_draining = true, cancel_fails = true })
            -- Even though initial cancel failed, the restored turn superseded pid:1 instead of routing to it.
            test.eq(#res.sent, 0)
            test.eq(#res.cancelled, 3)
            test.eq(res.cancelled[1], "pid:1")
            test.eq(res.cancelled[2], "pid:1")
            test.eq(res.cancelled[3], "pid:2")
            test.eq(#res.spawned, 2)
            test.eq(res.spawned[2].pid, "pid:2")
            test.eq(res.health_reports[2].state, "error")
            test.eq(res.health_reports[3].state, "ready")
        end)
    end)
    test.describe("channel hub bridge-lifecycle policy", function()
        test.it("spawns when no bridge is recorded", function()
            test.eq(policy.decide_route(nil, "s1", "a1"), "spawn")
        end)

        test.it("routes to a live bridge on the same session and agent", function()
            test.eq(policy.decide_route({ session_id = "s1", agent_id = "a1" }, "s1", "a1"), "route")
        end)

        test.it("supersedes on a session change", function()
            test.eq(policy.decide_route({ session_id = "s1", agent_id = "a1" }, "s2", "a1"), "supersede")
        end)

        test.it("supersedes on an agent change", function()
            test.eq(policy.decide_route({ session_id = "s1", agent_id = "a1" }, "s1", "a2"), "supersede")
        end)

        -- The invariant that fixes the duplicate: while a bridge is draining, every
        -- turn -- whether a change or the same session -- is held, never routed and
        -- never used to spawn a second concurrent bridge.
        test.it("holds a superseding turn while the bridge is draining", function()
            test.eq(policy.decide_route({ session_id = "s1", agent_id = "a1", draining = true }, "s2", "a1"), "hold")
        end)

        test.it("holds a same-session turn while the bridge is draining", function()
            test.eq(policy.decide_route({ session_id = "s1", agent_id = "a1", draining = true }, "s1", "a1"), "hold")
        end)

        test.it("respawns on exit only when a turn was held for the successor", function()
            test.eq(policy.decide_exit({ pending = { key = "k" } }), "respawn")
        end)

        test.it("drops on exit when nothing was held", function()
            test.eq(policy.decide_exit({}), "drop")
            test.eq(policy.decide_exit(nil), "drop")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
