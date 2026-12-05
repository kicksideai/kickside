local http_client = require("http_client")
local json = require("json")
local common = require("discovery_common")
local mapper = require("model_mapper")

local M = {}
local OPENAI_BASE = "https://api.openai.com/v1"
local NON_GENERATION_OPERATIONS: { [string]: boolean } = {
    image = true, tts = true, transcribe = true, transcription = true, whisper = true,
    realtime = true, moderation = true, instruct = true,
}

type GenerationMode = "responses" | "chat_completions"
type ModelMetadata = { [string]: unknown }
type ProviderProfile = {
    provider_id: string?,
    config: { [string]: unknown }?,
    secret_config: { [string]: unknown }?,
}
type ProbeResult = {
    success: boolean, mode: GenerationMode | "models", message: string,
    model: string?, count: integer?, status_code: number?,
}
type TestOptions = { model: string?, generation: boolean? }
type ChatProbeRequest = {
    model: string,
    messages: { { role: string, content: string } },
    stream: boolean,
    max_completion_tokens: number?,
    max_tokens: number?,
}

M.provider_ids = {
    common.PROVIDERS.OPENAI,
    common.PROVIDERS.OPENAI_COMPAT,
    common.PROVIDERS.OPENAI_COMPAT_PLAIN,
}

local function openai_generation_mode(provider_id: string, base_url: string): GenerationMode?
    if provider_id == common.PROVIDERS.OPENAI then return "responses" end
    if provider_id == common.PROVIDERS.OPENAI_COMPAT or provider_id == common.PROVIDERS.OPENAI_COMPAT_PLAIN then
        if base_url:lower() == OPENAI_BASE then return "chat_completions" end
    end
    return nil
end

-- First-party ids describe endpoint families; compatible endpoints can assign
-- these names to arbitrary models and use their own metadata instead.
local function is_reasoning_family(model_id: string): boolean
    local id = model_id:lower()
    if id:find("chat", 1, true) then return false end
    if id:match("^o%d") then return true end
    local generation = tonumber(id:match("^gpt%-(%d+)") or "")
    return generation ~= nil and generation >= 5
end

local function supports_generation(model_id: string, mode: GenerationMode): boolean
    local id = model_id:lower()
    if mode == "responses" then
        -- These search models generate through Chat Completions only.
        if id:find("gpt-4o-search-preview", 1, true) == 1
            or id:find("gpt-4o-mini-search-preview", 1, true) == 1 then return false end
    else
        -- The separator also matches dated snapshots of Responses-only models.
        local family = id .. "-"
        if family:match("^o%d+%-pro%-") or family:match("^gpt%-%d[%d.]*%-pro%-")
            or family:match("^o%d+.*%-deep%-research%-") or family:match("^gpt%-%d[%d.]*%-codex%-")
            or family:match("^codex%-mini%-") or family:match("^computer%-use%-preview%-") then
            return false
        end
    end
    for segment in id:gmatch("[^%-]+") do
        if NON_GENERATION_OPERATIONS[segment] or (segment == "audio" and mode == "responses") then
            return false
        end
    end
    if id:match("^dall%-e") or id == "sora" or id:match("^sora%-") then return false end
    for _, family in ipairs({ "ada", "babbage", "curie", "davinci", "cushman" }) do
        if id == family or id:find(family .. "-", 1, true) == 1
            or id:find("text-" .. family, 1, true) == 1
            or id:find("code-" .. family, 1, true) == 1 then
            return false
        end
    end
    return true
end

local function generation_capabilities(model_id: string, item: ModelMetadata, mode: GenerationMode?): { string }
    if not mode then return mapper.infer_capabilities(model_id, item) end

    local out = mapper.declared_capabilities(item)
    local declared = item.capabilities ~= nil or item.capability ~= nil
        or item.outputModalities ~= nil or item.output_modalities ~= nil
    local supported = supports_generation(model_id, mode)
    if mode == "chat_completions" and not supported then
        for i = #out, 1, -1 do
            if out[i] == "generate" or out[i] == "tool_use" then table.remove(out, i) end
        end
    elseif not declared and supported then
        out = mapper.infer_capabilities(model_id, item)
    end
    if common.table_has(out, "generate") and is_reasoning_family(model_id) then
        common.add_unique(out, "reasoning")
    end
    return out
end

function M.capabilities(model_id: string, item: ModelMetadata, profile: ProviderProfile): { string }
    local provider_id = type(profile) == "table" and tostring(profile.provider_id or "") or ""
    local base_url = common.configured_base_url(profile, OPENAI_BASE)
    return generation_capabilities(model_id, item, openai_generation_mode(provider_id, base_url))
end

local function auth_headers(profile: ProviderProfile): { [string]: string }
    local api_key = common.resolve_value(
        profile,
        "api_key",
        profile.provider_id == common.PROVIDERS.OPENAI and "OPENAI_API_KEY" or "OPENAI_COMPAT_API_KEY"
    )
    local headers: { [string]: string } = { ["Content-Type"] = "application/json" }
    if api_key and api_key ~= "" then headers["Authorization"] = "Bearer " .. tostring(api_key) end

    local organization = common.resolve_value(
        profile,
        "organization",
        profile.provider_id == common.PROVIDERS.OPENAI and "OPENAI_ORGANIZATION" or "OPENAI_COMPAT_ORGANIZATION"
    )
    if organization and organization ~= "" then headers["OpenAI-Organization"] = organization end
    return headers
end

function M.fetch(profile: ProviderProfile, require_list: boolean?): ({ unknown }?, string?, common.ProbeDiagnostics?)
    local headers = auth_headers(profile)

    local base_url = common.configured_base_url(profile, OPENAI_BASE)
    local response, err = http_client.get(common.join_endpoint(base_url, "/models"), {
        headers = headers,
        timeout = common.timeout(profile, 30),
    })
    if err then return nil, common.transport_error(err) end

    local parsed, perr, diagnostics = common.decode_response(response, "model list failed", require_list)
    if not parsed then return nil, perr, diagnostics end
    return common.model_rows(parsed)
end

local function test_model(profile: ProviderProfile, opts: TestOptions?): string
    if type(opts) == "table" and type(opts.model) == "string" and opts.model ~= "" then
        return opts.model
    end
    local config = type(profile) == "table" and profile.config or {}
    if type(config.test_model) == "string" and config.test_model ~= "" then return config.test_model end
    return ""
end

local function auto_test_model(rows: { unknown }?, mode: GenerationMode?): string
    local fallback = ""
    for _, item in ipairs(rows or {}) do
        local metadata: ModelMetadata = type(item) == "table" and item or {}
        local id = type(item) == "string" and item or mapper.provider_model_id(metadata)
        if id and id ~= "" then
            if mode then
                if common.table_has(generation_capabilities(id, metadata, mode), "generate") then return id end
            else
                if fallback == "" then fallback = id end
                if not id:lower():find("embed", 1, true) then return id end
            end
        end
    end
    return fallback
end

function M.test(profile: ProviderProfile, opts: TestOptions?): (ProbeResult?, string?, common.ProbeDiagnostics?)
    local base_url = common.configured_base_url(profile, OPENAI_BASE)
    local openai_mode = openai_generation_mode(tostring(profile.provider_id or ""), base_url)
    local model = test_model(profile, opts)
    if model == "" then
        local rows, err, diagnostics = M.fetch(profile)
        if err then return nil, err, diagnostics end
        model = auto_test_model(rows, openai_mode)
        if model == "" then
            local message = "Authenticated model-list request succeeded. Generation remains unverified for this endpoint."
            if type(opts) == "table" and opts.generation == true then
                return nil, message, { code = "generation_unavailable", retryable = false }
            end
            return {
                success = true,
                mode = "models",
                count = #(rows or {}),
                message = message,
            }
        end
    end

    local endpoint, failure, body
    local mode: GenerationMode = openai_mode or "chat_completions"
    if mode == "responses" then
        -- The native OpenAI provider generates through Responses, including reasoning models.
        endpoint, failure = "/responses", "responses probe failed"
        body = json.encode({ model = model, input = "ping", max_output_tokens = 16, store = false })
    else
        endpoint, failure = "/chat/completions", "chat completion probe failed"
        local openai_chat = openai_mode == "chat_completions"
        local request: ChatProbeRequest = {
            model = model,
            messages = { { role = "user", content = "ping" } },
            stream = false,
            max_completion_tokens = openai_chat and 16 or nil,
            max_tokens = not openai_chat and 1 or nil,
        }
        body = json.encode(request)
    end
    local response, err = http_client.post(common.join_endpoint(base_url, endpoint), {
        headers = auth_headers(profile),
        timeout = common.timeout(profile, 30),
        body = body,
    })
    if err then return nil, common.transport_error(err, failure) end
    local status = tonumber(response and response.status_code)
    if not status or status < 200 or status >= 300 then
        return nil, common.response_error(response, failure)
    end

    return {
        success = true,
        mode = mode,
        model = model,
        message = "Generation probe succeeded for " .. model,
        status_code = status,
    }
end

return M
