-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local time = require("time")
local bridge = require("bridge")

type Options = {
    script: { any },
    role: string?,
    state: any?,
    resolve_error: any?,
    spawn_error: any?,
    send_error: any?,
    start: any?,
}

-- drive runs one bridge over scripted selects and returns what its collaborators
-- recorded. A script step is {session=payload}, {message=text, proof=proof},
-- {event=kind} or {idle=true}; the bridge is cancelled after the last step. The
-- session confirms a dispatched request before its first step that is not marked
-- opening. {refuse=code} refuses the dispatched request instead.
local function drive(options: Options)
    local inbox, events, idle = {}, {}, {}
    for _, ch in ipairs({ inbox, events, idle }) do ch.case_receive = function() return ch end end
    local seen = { replies = {}, proofs = {}, hub = {}, dispatched = 0, resolved = 0, reply_events = {}, cancelled = {}, sent = {}, texts = {} }
    local step = 0
    local unconfirmed: string? = nil
    local function message(topic, payload)
        return { channel = inbox, value = { topic = function() return topic end, from = function() return "session-pid" end,
            payload = function() return { data = function() return payload end } end } }
    end
    local fixture = bridge.new({
        process = {
            event = { CANCEL = "cancel", EXIT = "exit", LINK_DOWN = "link_down", OUTDATED = "outdated" },
            set_options = function() end,
            registry = { register = function() return true, nil end, unregister = function() return true, nil end },
            send = function(pid, topic, payload)
                seen.sent[#seen.sent + 1] = { pid = pid, topic = topic, payload = payload }
                return true, nil
            end,
            cancel = function(pid) seen.cancelled[#seen.cancelled + 1] = pid; return true, nil end,
            inbox = function() return inbox end, events = function() return events end,
            upgrade = function(_, handover) seen.handover = handover end,
        },
        channel = { select = function(cases)
            local following = options.script[step + 1]
            if unconfirmed and following and following.session and not following.opening then
                local id = unconfirmed
                unconfirmed = nil
                return message("session:session-1:message:1", { type = "received", request_id = id })
            end
            step = step + 1
            local item = following
            if not item then return { channel = events, value = { kind = "cancel" } } end
            if item.refuse then
                return message("session:session-1", { type = "error", code = item.refuse, request_id = unconfirmed, message = "refused" })
            end
            if item.activate then return message("session_attention_activate", item.activate) end
            if item.session then return message("session:session-1", item.session) end
            if item.message then
                return message("messages", { inbound = { text = item.message }, reply_proof = item.proof })
            end
            if item.idle then return { channel = cases[3] } end
            return { channel = events, value = { kind = item.event, from = "session-pid" } }
        end },
        support = {
            trim = function(v) return type(v) == "string" and v or "" end,
            canonical_provider = function(v) return v end,
            actor_id = function(actor) return actor:id() end,
            runtime_idle_ms = function() return 60000 end,
            resolve_active_traits = function()
                seen.resolved = seen.resolved + 1
                if options.resolve_error then return nil, nil, options.resolve_error end
                return nil, {}
            end,
            ensure_session = function() return true, nil end,
            spawn_session_process = function()
                if options.spawn_error then return nil, options.spawn_error end
                return "session-pid", nil
            end,
            send_session_message = function(_, text, _, _, request_id)
                seen.texts[#seen.texts + 1] = text
                seen.dispatched = seen.dispatched + 1
                unconfirmed = request_id
                return options.send_error == nil, options.send_error
            end,
            prepare_session_turn = function(args)
                return { body = args.inbound.text, attachments = {}, file_uuids = {} }, nil
            end,
            SESSION_ACTIVATED = "session.activated", SESSION_COMPLETED = "session.completed",
        },
        thread_bridge = {
            ensure_thread = function() return "thread-1", {}, nil end,
            emit_responder_event = function() return {}, nil end,
            append_reply_event = function(_, kind, body)
                seen.reply_events[#seen.reply_events + 1] = { kind = kind, status = body.status }
                return {}, nil
            end,
        },
        reply_sender = { send_reply = function(config, content)
            seen.replies[#seen.replies + 1] = content
            seen.proofs[#seen.proofs + 1] = config.reply_proof
            return { message_ref = "reply-1" }, nil
        end },
        hub = { send = function(payload) seen.hub[#seen.hub + 1] = payload; return true, nil end },
    })
    local _, run_err = pcall(fixture.main, { route = {
        key = "discord:conn-1:dm-1", session_id = "session-1", _turn_ref = { owner_id = "channel.turn", record_id = "turn-1", generation = 1 },
        start = options.start or { agent_id = "agent-1" }, inbound = { text = "hello" }, reply_proof = "proof-1", thread = { role = options.role or "dm" },
        reply = { component_id = "conn-1", resource_id = "dm-1" },
    }, state = options.state })
    seen.error = run_err
    return seen
end

local IDLE = { session = { type = "update", status = "idle" } }
local PREPARED = { opening = true, session = { type = "update", status = "idle" } }
local OPENED = { opening = true, session = { type = "update", status = "idle", agent = "agent-1" } }
local MODEL_DOWN = { session = { type = "error", code = "agent_error", message = "http://model.internal refused key sk-1" } }

-- A session activity while a tool call waits for approval in the owner's
-- Inbox, as wippy/session publishes it, with its deadline `seconds` from now.
local function awaiting(seconds: number, revision: number)
    local expires_at = time.now():add(tostring(seconds) .. "s"):utc():format(time.RFC3339)
    return { session = { type = "update", activity_revision = revision,
        activity = { kind = "awaiting_tool_approval", approval_ids = { "approval-1" }, expires_at = expires_at } } }
end

local function unix_ms(rfc3339: string): number
    local parsed = assert(time.parse(time.RFC3339, rfc3339))
    return parsed:unix_nano() // 1000000
end

local function now_ms(): number return time.now():unix_nano() // 1000000 end

local function hub_kinds(seen): { [string]: boolean }
    local kinds = {}
    for _, payload in ipairs(seen.hub) do kinds[payload.kind] = true end
    return kinds
end

local function define_tests()
    test.describe("conversation turn text", function()
        test.it("sends the session only what the person wrote", function()
            local seen = drive({ script = { IDLE, { message = "again", proof = "proof-2" }, IDLE },
                start = { agent_id = "agent-1", system_prompt = "Keep it terse.", context = "Support desk" } })
            test.is_nil(seen.error)
            test.eq(#seen.texts, 2)
            test.eq(seen.texts[1], "hello")
            test.eq(seen.texts[2], "again")
        end)
    end)

    test.describe("conversation agent failures", function()
        test.it("records the turn and tells the sender when the agent cannot be resolved", function()
            local seen = drive({ script = {}, resolve_error = "No models found for class: fast" })
            test.is_nil(seen.error)
            test.is_true(hub_kinds(seen).appended)
            test.is_nil(hub_kinds(seen).startup_failed)
            test.eq(seen.dispatched, 0)
            test.eq(#seen.replies, 1)
            test.contains(seen.replies[1], "could not start")
            test.eq(seen.proofs[1], "proof-1")
        end)

        test.it("tries the agent again on the next message", function()
            local seen = drive({ script = { { message = "again", proof = "proof-2" } }, resolve_error = "agent unavailable" })
            test.eq(seen.resolved, 2)
            test.eq(#seen.replies, 2)
            test.eq(seen.proofs[2], "proof-2")
        end)

        test.it("tells the sender when the session cannot start", function()
            local seen = drive({ script = {}, spawn_error = "process host is full" })
            test.eq(#seen.replies, 1)
            test.contains(seen.replies[1], "could not start")
        end)

        test.it("tells the sender when the session refuses the message", function()
            local seen = drive({ script = {}, send_error = "session process is gone" })
            test.eq(#seen.replies, 1)
            test.contains(seen.replies[1], "could not start")
        end)

        test.it("sends one notice when the model fails", function()
            local seen = drive({ script = { MODEL_DOWN, MODEL_DOWN, IDLE } })
            test.eq(#seen.replies, 1)
            test.contains(seen.replies[1], "model")
            test.eq(seen.proofs[1], "proof-1")
            test.eq(seen.reply_events[1].status, "failure_notice")
        end)

        test.it("sends the answer alone when the agent recovers after an error", function()
            local seen = drive({ script = { MODEL_DOWN, { session = { type = "content", content = "answer" } }, IDLE } })
            test.eq(#seen.replies, 1)
            test.eq(seen.replies[1], "answer")
        end)

        test.it("continues with the next message after a failed turn", function()
            local seen = drive({ script = { MODEL_DOWN, IDLE, { message = "again", proof = "proof-2" },
                { session = { type = "content", content = "answer" } }, IDLE } })
            test.eq(seen.dispatched, 2)
            test.eq(#seen.replies, 2)
            test.eq(seen.replies[2], "answer")
            test.eq(seen.proofs[2], "proof-2")
        end)

        test.it("tells every waiting sender turn when the session fails or exits", function()
            for _, ending in ipairs({ { session = { type = "update", status = "failed" } }, { event = "exit" } }) do
                local seen = drive({ script = { { message = "queued", proof = "proof-2" }, ending } })
                test.eq(#seen.replies, 2)
                test.eq(seen.proofs[1], "proof-1")
                test.eq(seen.proofs[2], "proof-2")
            end
        end)

        test.it("tells the sender when the agent outlives its idle window", function()
            local seen = drive({ script = { { idle = true } } })
            test.eq(#seen.replies, 1)
            test.eq(seen.cancelled[1], "session-pid")
        end)

        test.it("ends an idle conversation silently", function()
            local seen = drive({ script = { { session = { type = "content", content = "answer" } }, IDLE, { idle = true } } })
            test.eq(#seen.replies, 1)
            test.eq(seen.replies[1], "answer")
        end)

        test.it("answers the session's browser request at once", function()
            local seen = drive({ script = { { activate = { nonce = "nonce-1", request_id = "request-1", session_id = "session-1" } } } })
            test.eq(#seen.sent, 1)
            test.eq(seen.sent[1].pid, "session-pid")
            test.eq(seen.sent[1].topic, "session_attention_activated")
            test.eq(seen.sent[1].payload.nonce, "nonce-1")
            test.eq(seen.sent[1].payload.request_id, "request-1")
            test.is_nil(seen.sent[1].payload.runtime)
        end)

        test.it("keeps failures off a shared channel", function()
            local seen = drive({ script = { MODEL_DOWN, IDLE }, role = "channel" })
            test.eq(#seen.replies, 0)
        end)

        test.it("keeps internal error details out of the reply", function()
            for _, seen in ipairs({ drive({ script = { MODEL_DOWN, IDLE } }),
                drive({ script = {}, resolve_error = "http://model.internal refused key sk-1" }) }) do
                test.eq(#seen.replies, 1)
                test.is_nil(seen.replies[1]:find("sk-1", 1, true))
                test.is_nil(seen.replies[1]:find("http", 1, true))
            end
        end)

        test.it("waits through the session's opening announcements", function()
            local recovery = { opening = true, session = { type = "error", code = "recovery_incomplete", message = "The previous turn stopped." } }
            local seen = drive({ script = { PREPARED, recovery, OPENED, { session = { type = "content", content = "answer" } }, IDLE } })
            test.eq(#seen.replies, 1)
            test.eq(seen.replies[1], "answer")
            test.eq(seen.proofs[1], "proof-1")
        end)

        test.it("keeps the first message running while the session opens", function()
            local seen = drive({ script = { PREPARED, OPENED, { message = "queued", proof = "proof-2" }, { event = "exit" } } })
            test.eq(seen.dispatched, 1)
            test.eq(#seen.replies, 2)
            test.eq(seen.proofs[1], "proof-1")
            test.eq(seen.proofs[2], "proof-2")
        end)

        test.it("answers at once when the session refuses the request", function()
            local seen = drive({ script = { OPENED, { refuse = "invalid_file_references" }, { message = "again", proof = "proof-2" } } })
            test.eq(#seen.replies, 2)
            test.contains(seen.replies[1], "attach")
            test.eq(seen.dispatched, 2)
        end)

        test.it("suggests a new chat when the conversation exceeds the model", function()
            local seen = drive({ script = { { session = { type = "error", code = "context_window", message = "too long" } }, IDLE } })
            test.contains(seen.replies[1], "/clear")
        end)

        test.it("answers when the agent finishes without text", function()
            for _, content in ipairs({ "", "  \n" }) do
                local seen = drive({ script = { { session = { type = "content", content = content } }, IDLE } })
                test.eq(#seen.replies, 1)
                test.contains(seen.replies[1], "without")
            end
        end)

        test.it("tells the sender when a running message is interrupted", function()
            local seen = drive({ script = {} })
            test.eq(#seen.replies, 1)
            test.contains(seen.replies[1], "again")
        end)

        test.it("answers an interrupted run with the reason alone", function()
            for _, ending in ipairs({ { event = "exit" }, { event = "cancel" }, { idle = true } }) do
                local seen = drive({ script = { { session = { type = "content", content = "Looking it up." } }, ending } })
                test.eq(#seen.replies, 1)
                test.is_nil(seen.replies[1]:find("Looking it up.", 1, true))
                test.contains(seen.replies[1], "again")
            end
        end)

        test.it("keeps the reply of a run handed over while its session opens", function()
            local seen = drive({ script = { IDLE, { session = { type = "content", content = "answer" } }, IDLE }, state = {
                thread_id = "thread-1", session_pid = "session-pid", session_busy = true, pending = {},
                idle_due = 4102444800000, agent_options = {},
                reply_config = { component_id = "conn-1", resource_id = "dm-1", reply_proof = "proof-old" } } })
            test.eq(#seen.replies, 1)
            test.eq(seen.replies[1], "answer")
        end)

        test.it("sends an answer whose run the previous release marked idle", function()
            local seen = drive({ script = { { session = { type = "content", content = "answer" } }, IDLE }, state = {
                thread_id = "thread-1", session_pid = "session-pid", session_busy = false, pending = {},
                idle_due = 4102444800000, agent_options = {},
                reply_config = { component_id = "conn-1", resource_id = "dm-1", reply_proof = "proof-old" } } })
            test.eq(#seen.replies, 1)
            test.eq(seen.replies[1], "answer")
            test.eq(seen.proofs[1], "proof-old")
        end)

        test.it("reports the failure of a run the previous release marked idle", function()
            local seen = drive({ script = { MODEL_DOWN, IDLE }, state = { thread_id = "thread-1",
                session_pid = "session-pid", session_busy = false, pending = {}, idle_due = 4102444800000, agent_options = {},
                reply_config = { component_id = "conn-1", resource_id = "dm-1", reply_proof = "proof-old" } } })
            test.eq(#seen.replies, 1)
            test.eq(seen.proofs[1], "proof-old")
        end)

        test.it("ends a conversation handed over after its idle window", function()
            local seen = drive({ script = { { idle = true } }, state = {
                thread_id = "thread-1", session_pid = "session-pid", session_busy = false, pending = {},
                idle_due = 1000, agent_options = {},
                reply_config = { component_id = "conn-1", resource_id = "dm-1", reply_proof = "proof-old" } } })
            test.is_nil(seen.error)
            test.eq(seen.cancelled[1], "session-pid")
        end)

        test.it("keeps a conversation whose tool call waits for an Inbox approval past its idle window", function()
            local waiting = awaiting(3600, 1)
            local before = now_ms()
            local seen = drive({ script = { OPENED, waiting, { event = "outdated" } } })
            test.is_nil(seen.error)
            local handover = assert(seen.handover and seen.handover.state, "the bridge hands its state over")
            local deadline = unix_ms(waiting.session.activity.expires_at)
            test.is_true(handover.idle_due >= deadline + 60000, "held until the approval deadline, then the idle window")
            test.is_true(handover.idle_due > before + 3600000, "longer than the plain idle window")
            test.eq(#seen.cancelled, 0)
            test.eq(#seen.replies, 0)
        end)

        test.it("returns to the plain idle window once the approval no longer waits", function()
            local before = now_ms()
            local cleared = { session = { type = "update", activity_revision = 2 } }
            local seen = drive({ script = { OPENED, awaiting(3600, 1), cleared, { event = "outdated" } } })
            local handover = assert(seen.handover and seen.handover.state, "the bridge hands its state over")
            test.is_true(handover.idle_due >= before + 60000, "the idle window restarts")
            test.is_true(handover.idle_due < before + 3600000, "the passed approval deadline no longer holds the session")
        end)

        test.it("keeps its idle window for updates that carry no activity", function()
            local seen = drive({ script = { OPENED, { session = { type = "update", status = "running" } }, { event = "outdated" } } })
            local handover = assert(seen.handover and seen.handover.state, "the bridge hands its state over")
            test.is_true(handover.idle_due <= now_ms() + 60000)
        end)

        test.it("reports a failure carried over from the previous release", function()
            local seen = drive({ script = { IDLE }, state = { thread_id = "thread-1", session_pid = "session-pid",
                session_busy = true, agent_failed = true, pending = {}, idle_due = 4102444800000,
                reply_config = { component_id = "conn-1", resource_id = "dm-1", reply_proof = "proof-old" } } })
            test.eq(#seen.replies, 1)
            test.eq(seen.proofs[1], "proof-old")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
