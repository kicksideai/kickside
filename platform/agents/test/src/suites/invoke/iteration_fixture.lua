-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local json = require("json")

local function generate(request)
    local messages = json.encode(request.messages) or ""
    if messages:find("Report the user name", 1, true) then
        return {
            success = true,
            result = { content = "Running for " .. tostring(messages:match('User: \\"([^\\]*)\\"')), tool_calls = {} },
            finish_reason = "stop",
            tokens = { prompt_tokens = 10, completion_tokens = 5, total_tokens = 15 },
        }
    end
    local target = tonumber(messages:match("Fixture turn target (%d+)"))
    assert(target == 12 or target == 60, "expected a target turn of 12 or 60")
    local completed = 0
    for _, message in ipairs(request.messages or {}) do
        if message.role == "function_result" then completed = completed + 1 end
    end
    local response = {
        success = true,
        result = { content = "Completed " .. completed .. " tool rounds.", tool_calls = {} },
        finish_reason = "stop",
        tokens = { prompt_tokens = 10, completion_tokens = 5, total_tokens = 15 },
    }
    if completed + 1 < target then
        response.result.tool_calls[1] = { id = "round-" .. (completed + 1), name = "RecordIteration",
            arguments = { number = completed + 1 } }
        response.finish_reason = "tool_call"
    end
    return response
end

local function tool(input)
    return { recorded = input.number }
end

return { generate = generate, tool = tool }
