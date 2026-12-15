local test = require("test")
local bridge = require("bridge")

type Options = {
    script: { any },
    report_failures: boolean?,
    resolve_error: any?,
    spawn_error: any?,
    send_error: any?,
}

-- drive runs one bridge over scripted selects and returns what its collaborators
-- recorded. A script step is {session=payload}, {message=text, proof=proof},
-- {event=kind} or {idle=true}; the bridge is cancelled after the last step.
local function drive(options: Options)
    local inbox, events, idle = {}, {}, {}
    for _, ch in ipairs({ inbox, events, idle }) do ch.case_receive = function() return ch end end
    local seen = { replies = {}, proofs = {}, hub = {}, dispatched = 0, resolved = 0, reply_events = {}, cancelled = {} }
    local step = 0
    local function message(topic, payload)
        return { channel = inbox, value = { topic = function() return topic end,
            payload = function() return { data = function() return payload end } end } }
    end
    local fixture = bridge.new({
        process = {
            event = { CANCEL = "cancel", EXIT = "exit", LINK_DOWN = "link_down", OUTDATED = "outdated" },
            set_options = function() end,
            registry = { register = function() return true, nil end, unregister = function() return true, nil end },
            cancel = function(pid) seen.cancelled[#seen.cancelled + 1] = pid; return true, nil end,
            inbox = function() return inbox end, events = function() return events end,
            upgrade = function() end,
        },
        channel = { select = function(cases)
            step = step + 1
            local item = options.script[step]
            if not item then return { channel = events, value = { kind = "cancel" } } end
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
            send_session_message = function()
                seen.dispatched = seen.dispatched + 1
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
        start = { agent_id = "agent-1" }, inbound = { text = "hello" }, reply_proof = "proof-1", thread = {},
        reply = { component_id = "conn-1", resource_id = "dm-1", report_failures = options.report_failures ~= false },
    } })
    seen.error = run_err
    return seen
end

local IDLE = { session = { type = "update", status = "idle" } }
local MODEL_DOWN = { session = { type = "error", code = "agent_error", message = "model unavailable" } }

local function hub_kinds(seen): { [string]: boolean }
    local kinds = {}
    for _, payload in ipairs(seen.hub) do kinds[payload.kind] = true end
    return kinds
end

local function define_tests()
    test.describe("conversation agent failures", function()
        test.it("records the turn and tells the sender when the agent cannot be resolved", function()
            local seen = drive({ script = {}, resolve_error = "No models found for class: fast" })
            test.is_nil(seen.error)
            test.is_true(hub_kinds(seen).appended)
            test.is_nil(hub_kinds(seen).startup_failed)
            test.eq(seen.dispatched, 0)
            test.eq(#seen.replies, 1)
            test.contains(seen.replies[1], "No models found for class: fast")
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
            test.contains(seen.replies[1], "process host is full")
        end)

        test.it("tells the sender when the session refuses the message", function()
            local seen = drive({ script = {}, send_error = "session process is gone" })
            test.eq(#seen.replies, 1)
            test.contains(seen.replies[1], "session process is gone")
        end)

        test.it("sends one notice when the model fails", function()
            local seen = drive({ script = { MODEL_DOWN, MODEL_DOWN, IDLE } })
            test.eq(#seen.replies, 1)
            test.contains(seen.replies[1], "model unavailable")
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

        test.it("keeps failures off a surface that does not request them", function()
            local seen = drive({ script = { MODEL_DOWN, IDLE }, report_failures = false })
            test.eq(#seen.replies, 0)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
