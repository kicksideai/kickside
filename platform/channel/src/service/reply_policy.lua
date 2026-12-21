local M = {}

local DEFAULT_LAZY_WAIT_SECONDS = 8
local DEFAULT_ASSESSOR_MODEL = "class:fast"
local DEFAULT_ASSESSOR_TIMEOUT_SECONDS = 30

type Map = { [string]: any }

local function trim(value: any): string
    if type(value) ~= "string" then return "" end
    return (value:gsub("^%s*(.-)%s*$", "%1"))
end

function M.config(start: any): Map
    local cfg = type((start :: any).response_policy) == "table" and (start :: any).response_policy or {}
    return cfg :: Map
end

function M.lazy_enabled(start: any): boolean
    return trim(M.config(start).mode) == "lazy"
end

function M.should_assess(start: any, session_active: boolean): boolean
    return M.lazy_enabled(start) and session_active ~= true
end

function M.lazy_wait_ms(start: any): number
    local wait = tonumber(M.config(start).wait_seconds) or DEFAULT_LAZY_WAIT_SECONDS
    if wait < 1 then wait = 1 end
    if wait > 120 then wait = 120 end
    return math.floor(wait * 1000)
end

function M.assessor_model(start: any): string
    local model = trim(M.config(start).assessor_model)
    if model == "" then return DEFAULT_ASSESSOR_MODEL end
    return model
end

function M.assessor_timeout_seconds(start: any): number
    local timeout = tonumber(M.config(start).assessor_timeout_seconds) or DEFAULT_ASSESSOR_TIMEOUT_SECONDS
    if timeout < 1 then timeout = 1 end
    if timeout > 30 then timeout = 30 end
    return math.floor(timeout)
end

function M.assessor_options(start: any): Map
    return {
        model = M.assessor_model(start),
        temperature = 0,
        max_tokens = 8,
        timeout = tostring(M.assessor_timeout_seconds(start)) .. "s",
    }
end

function M.should_send_reply(start: any, content: string): boolean
    return type(content) == "string" and content:find("%S") ~= nil
end

-- instructions joins the configured prompt and context of a conversation for its
-- agent, "" when neither is set.
function M.instructions(start: any): string
    local blocks: { string } = {}
    local prompt_text = trim((start :: any).system_prompt)
    if prompt_text ~= "" then blocks[#blocks + 1] = prompt_text end
    local context_text = trim((start :: any).context)
    if context_text ~= "" then blocks[#blocks + 1] = "Context:\n" .. context_text end
    return table.concat(blocks, "\n\n")
end

-- idle_due returns when the bridge may end an idle session. While a tool call
-- waits for approval in the owner's Inbox (activity awaiting_tool_approval with
-- expires_at), the session is busy until that deadline, then the normal idle
-- window applies. approval_expires_ms is the deadline in Unix milliseconds, or
-- nil when nothing waits.
function M.idle_due(approval_expires_ms: number?, now_ms: number, ttl_ms: number): number
    local due = now_ms + ttl_ms
    if type(approval_expires_ms) == "number" and approval_expires_ms + ttl_ms > due then
        return approval_expires_ms + ttl_ms
    end
    return due
end

local FAILURE_TEXT: { [string]: string } = {
    agent_start_failed = "I could not start your agent. Check its model in KickSide, then try again.",
    agent_timed_out = "Your agent did not finish in time. Please try again.",
    agent_empty_reply = "Your agent finished without a text answer.",
    context_window = "This chat is too long for your agent's model. Send /clear to start a new one.",
    conversation_restarted = "This chat restarted before I could answer. Please send your message again.",
    invalid_file_references = "I could not read an attached file. Please attach it again.",
    tool_approval_unavailable = "This needs an approval that no one can give for this chat, so it did not run.",
    tool_approval_expired = "No one approved this in time, so it did not run.",
    tool_approval_denied = "This was not approved, so it did not run.",
}

-- failure_text returns the fixed reply for a failure code. Error details stay in
-- the session and the logs because the reply leaves the instance.
function M.failure_text(code: string): string
    return FAILURE_TEXT[code] or "Your agent or its model failed before it could answer. Open this chat in KickSide for details, or try again."
end

local function tool_label(function_name: any): string
    local name = trim(function_name)
    if name == "" or name == "Capabilities" then return "" end
    return (name:gsub("([a-z])([A-Z])", "%1 %2"):gsub("_", " "))
end

function M.tool_status_text(event_type: string, function_name: any): string?
    local label = tool_label(function_name)
    if label == "" then return nil end
    if event_type == "function_call" then
        return "Using " .. label .. "."
    end
    if event_type == "function_error" then
        return label .. " failed."
    end
    return nil
end

return M
