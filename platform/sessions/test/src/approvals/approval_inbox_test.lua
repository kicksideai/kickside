-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local time = require("time")
local approval_inbox = require("approval_inbox")
local approval_resolve = require("approval_resolve")

-- The Inbox item of a tool approval request and the decision it sends back.

local function requested(overrides)
    local value = {
        event = "requested",
        session_id = "0199aaaa-0000-7000-8000-000000000001",
        approval_id = "0199aaaa-0000-7000-8000-0000000000a1",
        intent_digest = "sha256:abc",
        revision = 1,
        expires_at = time.now():add(time.parse_duration("15m")):format_rfc3339(),
        agent_id = "app:billing",
        display = { title = "Send mail", summary = "Send mail to ana@example.com: <b>Invoice</b>",
            description = "Mail leaves the workspace and cannot be recalled.", agent = "Billing agent" },
    }
    for key, v in pairs(overrides or {}) do value[key] = v end
    return value
end

local function field(item, label)
    for _, f in ipairs(item.metadata.fields) do
        if f.label == label then return f.value end
    end
    return nil
end

local function define_tests()
    test.describe("Tool approval Inbox item", function()
        test.it("receives the approval requests of every session as soon as the module is installed", function()
            local bound = assert(registry.get("wippy.session.env:approval_delivery_func_id"))
            test.eq(bound.data.default, "kickside.sessions:approval_inbox")
            test.eq(assert(registry.get(bound.data.default)).kind, "function.lua")
        end)

        test.it("reads Approve: tool, with the sentence, who asks, where, and a link to the conversation", function()
            local item = approval_inbox.item(requested({ expires_at = "2026-12-20T15:15:00Z" }), "Telegram: invoices")
            test.eq(item.item_type, "tool_approval")
            test.eq(item.title, "Approve: Send mail")
            test.eq(item.metadata.preview, "Send mail to ana@example.com: <b>Invoice</b>",
                "the list shows the sentence as plain text")
            test.eq(item.metadata.summary, "Send mail to ana@example.com: <b>Invoice</b>")
            test.eq(field(item, "Action"), "Send mail to ana@example.com: <b>Invoice</b>",
                "the sentence is a field value, which the renderer escapes, never Markdown")
            test.eq(field(item, "Asked by"), "Billing agent")
            test.eq(field(item, "Conversation"), "Telegram: invoices")
            test.eq(item.metadata.tool, "Send mail")
            test.eq(item.metadata.agent, "Billing agent")
            test.eq(item.metadata.conversation, "Telegram: invoices")
            test.eq(item.metadata.note, "Mail leaves the workspace and cannot be recalled.")
            test.eq(item.metadata.link, "/sessions/0199aaaa-0000-7000-8000-000000000001")
            test.contains(item.content, "Mail leaves the workspace and cannot be recalled.")
            test.contains(item.content, "[Open the conversation](/sessions/0199aaaa-0000-7000-8000-000000000001)")
            test.eq(item.content:find("ana@example.com", 1, true), nil, "call values stay out of the Markdown body")
            test.eq(item.metadata.approval_id, "0199aaaa-0000-7000-8000-0000000000a1")
            test.eq(item.metadata.intent_digest, "sha256:abc")
            test.eq(item.metadata.revision, 1)
            test.eq(item.metadata.expires_at, "2026-12-20T15:15:00Z")
        end)

        test.it("carries every value of the call in full for the item to list", function()
            local body = string.rep("A long line of the mail.\n", 500)
            local arguments = {
                { name = "to", label = "Recipients", value = { "ana@example.com", "bob@example.com", "eve@example.com" } },
                { name = "body", label = "body", value = body },
            }
            local item = approval_inbox.item(requested({ arguments = arguments }), nil)
            test.eq(#item.metadata.arguments, 2)
            test.eq(item.metadata.arguments[1].value[3], "eve@example.com")
            test.eq(item.metadata.arguments[2].value, body)
            test.eq(item.content:find("eve@example.com", 1, true), nil, "call values stay out of the Markdown body")
        end)

        test.it("names a tool without a title plainly and leaves out what the card does not carry", function()
            local item = approval_inbox.item(requested({ display = {} }), nil)
            test.eq(item.title, "Approve: a tool")
            test.eq(item.metadata.preview, "Run a tool?")
            test.eq(#item.metadata.fields, 0)
            test.is_nil(item.metadata.conversation)
        end)

        test.it("closes every request with one word for how it ended", function()
            local words = {
                [{ state = "expired" }] = "Expired", [{ state = "approved" }] = "Approved", [{ state = "denied" }] = "Rejected",
                [{ state = "cancelled" }] = "Stopped", [{ state = "superseded" }] = "Replaced",
                [{ state = "interrupted" }] = "Interrupted", [{ state = "not_run" }] = "Not run",
                [{ code = "approval_expired" }] = "Expired", [{ code = "approval_not_pending" }] = "Already answered",
                [{ code = "approval_stale" }] = "Changed", [{ code = "approval_not_found" }] = "Gone",
            }
            for outcome, word in pairs(words) do
                local note = approval_inbox.closing_note(outcome)
                test.eq(note.status_label, word, outcome.state or outcome.code)
                test.eq(note.outcome, outcome)
            end
            test.is_nil(approval_inbox.closing_note({ code = "something_else" }).status_label)
        end)

        test.it("refuses a settled event that does not name how the request ended", function()
            local _, err = approval_inbox.deliver(requested({ event = "settled", state = "" }))
            test.not_nil(err)
        end)

        test.it("refuses an unknown event and an event without its ids", function()
            local _, unknown = approval_inbox.deliver(requested({ event = "other" }))
            test.not_nil(unknown)
            local _, missing = approval_inbox.deliver(requested({ approval_id = "" }))
            test.not_nil(missing)
        end)

        test.it("answers a choice other than Approve or Reject with a refusal", function()
            local result = approval_resolve.on_resolve({ action = "dismiss", item = { metadata = {} } })
            test.eq(result.refusal.code, "invalid_decision")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
