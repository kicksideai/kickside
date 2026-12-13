-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local time = require("time")

local function handler(args: any)
    time.sleep("5s")
    local messages = json.encode(args.messages) or ""
    local task_received = messages:find("Run the slow fixture.", 1, true) ~= nil
    return {
        success = true,
        result = {
            content = task_received and "The slow agent finished." or "The task was missing.",
            tool_calls = {},
            finish_reason = "stop",
            tokens = { prompt_tokens = 1, completion_tokens = 1, total_tokens = 2 },
        },
    }
end

return { handler = handler }
