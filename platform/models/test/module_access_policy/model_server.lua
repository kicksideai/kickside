-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")

-- Answers any provider call that carries the expected credential: a chat
-- completion for an OpenAI-compatible chat, a named refusal for other APIs.
local ANSWER = "fixture-model-authenticated"
local CREDENTIAL = "fixture%-provider%-key"

local function authenticated(req: any): boolean
    for _, name in ipairs({"Authorization", "X-Api-Key", "X-Goog-Api-Key"}) do
        local value = req:header(name)
        if value and tostring(value):find(CREDENTIAL) then return true end
    end
    return false
end

local function handler()
    local req = assert(http.request())
    local res = assert(http.response())
    res:set_content_type(http.CONTENT.JSON)
    if not authenticated(req) then
        res:set_status(401)
        res:write_json({error = {message = "fixture-model-rejected"}, message = "fixture-model-rejected"})
    elseif tostring(req:path()):find("/chat/completions", 1, true) then
        res:write_json({id = "fixture", model = "fixture",
            choices = {{index = 0, finish_reason = "stop", message = {role = "assistant", content = ANSWER}}},
            usage = {prompt_tokens = 1, completion_tokens = 1, total_tokens = 2}})
    else
        res:set_status(422)
        res:write_json({error = {message = ANSWER}, message = ANSWER})
    end
end

return {handler = handler}
