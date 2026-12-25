-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local crypto = require("crypto")
local funcs = require("funcs")
local approval_inbox = require("approval_inbox")

-- on_resolve of the Inbox item type kickside.sessions:tool_approval. Inbox
-- calls it under the resolver's actor (the item's owner, who is the session
-- owner) before it records the decision. Approve and Reject go to
-- wippy.session.approval:decide, the chat's own decision path; the
-- resolution_id is the request_id, so a retried resolution replays the same
-- decision. When the session answers that the request no longer waits
-- (expired, already decided, changed), the item closes as resolved, never as
-- approved, and the person reads the session's message.
local M = {}

M.DECIDE = "wippy.session.approval:decide"
M.MAX_REQUEST_ID = 160

local DECISION = { approve = "approve", reject = "deny" }
local REQUEST_ID_NS = "kickside.sessions.approval_resolve"

-- Aggregate Inbox resolution_ids exceed wippy/session's 160-byte request_id
-- ceiling (171 bytes for resolve:aggregate:36:<actor>:36:<source>:<key>:<event>).
-- Hash long resolution_ids deterministically so retries keep the same receipt
-- key while staying within the session contract.
function M.request_id(resolution_id: any): string?
    if type(resolution_id) ~= "string" or resolution_id == "" then return nil end
    if #resolution_id <= M.MAX_REQUEST_ID then return resolution_id end
    return "inbox:" .. crypto.hmac.sha256(REQUEST_ID_NS, resolution_id)
end

-- Codes after which the item has nothing left to decide.
local CLOSED = {
    approval_expired = true,
    approval_not_pending = true,
    approval_stale = true,
    approval_not_found = true,
}

function M.on_resolve(args: any): (any, any)
    local item = type(args) == "table" and args.item or nil
    local meta = type(item) == "table" and type(item.metadata) == "table" and item.metadata or {}
    local decision = DECISION[args and args.action]
    if not decision then
        return { refusal = { code = "invalid_decision", message = "Choose Approve or Reject." } }, nil
    end
    local result, err = funcs.new():call(M.DECIDE, {
        session_id = meta.session_id,
        approval_id = meta.approval_id,
        decision = decision,
        intent_digest = meta.intent_digest,
        expected_revision = meta.revision,
        request_id = M.request_id(args.resolution_id),
    })
    if err then
        local details = err:details()
        local code = type(details) == "table" and details.code or nil
        if type(code) ~= "string" then return nil, err end
        if CLOSED[code] then
            local _, close_err = approval_inbox.close(meta.approval_id, "closed", { code = code, message = err:message() })
            if close_err then return nil, close_err end
        end
        return { refusal = { code = code, message = err:message() } }, nil
    end
    if type(result) ~= "table" or type(result.approval) ~= "table" then
        return nil, errors.new({ kind = errors.INTERNAL, message = "the session returned no decision" })
    end
    return { ok = true }, nil
end

return M
