-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")

-- The approval guard of a run (wippy.agent:approval_guard). Work that an agent started from a chat
-- can't ask a person, so a tool that asks for approval is refused in it. The engine takes the guard
-- from the context that creates the flow; the stored creation payload carries it for a flow that
-- maintenance creates later, outside that context.
local KEY = "tool_approval_guard"

local M = {}

function M.carry(metadata: { [string]: any }): { [string]: any }
    local guard = ctx.get(KEY)
    metadata[KEY] = guard
    return metadata
end

return M
