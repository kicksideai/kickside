-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local security = require("security")
local component = require("component")

local M = {}

-- Pauses or resumes the actor's Inbox projection through the public thread contract.
function M.run(args: any): (any?, any?)
    local actor, scope = security.actor(), security.scope()
    if not actor or not scope then return nil, "authenticated actor and scope are required" end
    local thread_id = component.singleton_component_id(tostring(actor:id()), "kickside.inbox")
    if not thread_id then return nil, "inbox thread id is unavailable" end
    local definition, definition_err = contract.get("kickside.core:threads")
    if definition_err or not definition then return nil, definition_err or "threads contract is unavailable" end
    local threads, open_err = (definition :: any):with_actor(actor):with_scope(scope):open()
    if open_err or not threads then return nil, open_err or "threads contract did not open" end
    local address = { thread_id = thread_id, kind = "kickside.inbox:items" }
    if args.op == "pause" then return threads:pause_projection(address) end
    if args.op == "resume" then return threads:resume_projection(address) end
    return nil, "unknown projection control " .. tostring(args.op)
end

return M
