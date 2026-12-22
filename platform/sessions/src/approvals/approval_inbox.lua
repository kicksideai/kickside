-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local security = require("security")
local inbox_writer = require("inbox_writer")
local session_service = require("session_service")
local logger = require("logger"):named("kickside.sessions.approval_inbox")

-- The session's approval_delivery binding: a tool call that asks for
-- approval in a conversation no chat window shows (a bot, channel or
-- automation run) becomes an Approve / Reject item in the session owner's
-- own Inbox. It runs under the session's actor, so the item lands in that
-- person's Inbox; an owner without one (not a person) gets no item and the
-- session refuses the call plainly.
--
-- Events (wippy/session README, "Nobody is there to approve"):
--   { event = "requested", session_id, approval_id, intent_digest, revision,
--     expires_at, agent_id, display, arguments }  -> { delivered = true | false }
--   { event = "settled", session_id, approval_id, state } -> closes the item
--     as resolved (never approved) with the state as its outcome; the session
--     sends it when the request settled by expiry, Stop, steering, a decision
--     in a chat window, or an approval the run then did not carry out.
--
-- Call values (the sentence, who asks, the conversation title) travel only as
-- metadata strings, which the item renderer shows as text; the Markdown body
-- carries the author's note and the conversation link. `arguments` names the
-- call's arguments; the item reads their full values from the conversation.
local M = {}

M.ITEM_TYPE = "tool_approval"
M.CONVERSATION_PATH = "/sessions/"

local function text(value: any): string?
    if type(value) == "string" and value:match("%S") then return value end
    return nil
end

-- The title of the conversation as its owner sees it, or nil when it has none
-- yet. An unreadable session is logged and the item goes out without a title:
-- the request must still reach the person before its deadline.
local function conversation_title(session_id: string): string?
    local actor = security.actor()
    if not actor then return nil end
    local session, err = session_service.get({ session_id = session_id, user_id = actor:id() })
    if err or type(session) ~= "table" then
        logger:warn("conversation title is not readable for a tool approval", { session_id = session_id, error = tostring(err) })
        return nil
    end
    return text(session.title)
end

-- The Inbox item of one request. `conversation` is the conversation title, or nil.
function M.item(input: any, conversation: string?): any
    local display = type(input.display) == "table" and input.display or {}
    local tool = text(display.title) or "a tool"
    local sentence = text(display.summary)
    local agent = text(display.agent)
    local note = text(display.description)
    local link = M.CONVERSATION_PATH .. input.session_id

    local fields = {}
    if sentence then fields[#fields + 1] = { label = "Action", value = sentence } end
    if agent then fields[#fields + 1] = { label = "Asked by", value = agent } end
    if conversation then fields[#fields + 1] = { label = "Conversation", value = conversation } end

    local paragraphs = {}
    if note then paragraphs[#paragraphs + 1] = note end
    paragraphs[#paragraphs + 1] = "[Open the conversation](" .. link .. ")"
    return {
        item_type = M.ITEM_TYPE,
        title = "Approve: " .. tool,
        content = table.concat(paragraphs, "\n\n"),
        priority = "high",
        metadata = {
            fields = fields,
            preview = sentence or ("Run " .. tool .. "?"),
            session_id = input.session_id,
            approval_id = input.approval_id,
            intent_digest = input.intent_digest,
            revision = input.revision,
            expires_at = input.expires_at,
            agent_id = input.agent_id,
            agent = agent,
            tool = tool,
            summary = sentence,
            note = note,
            arguments = input.arguments,
            conversation = conversation,
            link = link,
        },
    }
end

local function invalid(message: string): any
    return errors.new({ kind = errors.INVALID, message = message, retryable = false })
end

-- The word the Inbox shows for how a request ended, by the outcome's state or
-- by the code of a decision the session refused.
local ENDED = {
    approved = "Approved",
    denied = "Rejected",
    expired = "Expired",
    cancelled = "Stopped",
    superseded = "Replaced",
    interrupted = "Interrupted",
    not_run = "Not run",
    approval_expired = "Expired",
    approval_not_pending = "Already answered",
    approval_stale = "Changed",
    approval_not_found = "Gone",
}

function M.closing_note(outcome: any): any
    return { outcome = outcome, status_label = ENDED[outcome.state or outcome.code] }
end

-- Closes the item of `approval_id` in the current actor's Inbox as resolved,
-- with `outcome` ({ state } from the session, or { code, message } of a
-- decision the session refused) as the item's closing note.
function M.close(approval_id: string, reason: string, outcome: any): (any, any)
    local source = inbox_writer.own_component_id()
    if not source then return nil, invalid("the actor has no Inbox") end
    return inbox_writer.resolve_aggregate({ source_id = source, aggregate_key = approval_id,
        idempotency_key = "tool-approval-" .. reason .. ":" .. approval_id, metadata = M.closing_note(outcome) })
end

function M.deliver(input: any): (any, any)
    if type(input) ~= "table" then return nil, invalid("an approval event is required") end
    if not text(input.approval_id) or not text(input.session_id) then
        return nil, invalid("session_id and approval_id are required")
    end
    if input.event == "requested" then
        local source = inbox_writer.own_component_id()
        if not source then return { delivered = false }, nil end
        local item = M.item(input, conversation_title(input.session_id))
        item.source_id = source
        item.aggregate_key = input.approval_id
        item.idempotency_key = "tool-approval-requested:" .. input.approval_id
        local created, err = inbox_writer.create(item)
        if err then
            logger:warn("approval request was not delivered to the Inbox", { session_id = input.session_id,
                approval_id = input.approval_id, error = tostring(err) })
            return { delivered = false }, nil
        end
        return { delivered = true, item_id = created.id }, nil
    end
    if input.event == "settled" then
        local state = text(input.state)
        if not state then return nil, invalid("a settled event names its state") end
        local _, err = M.close(input.approval_id, "settled", { state = state })
        if err then return nil, err end
        return { closed = true }, nil
    end
    return nil, invalid("unknown approval event: " .. tostring(input.event))
end

return M
