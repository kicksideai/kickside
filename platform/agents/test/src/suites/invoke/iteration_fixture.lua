-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local function generate(request)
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
    if completed < 9 then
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
