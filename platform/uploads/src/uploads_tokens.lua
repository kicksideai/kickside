local logger = require("logger")
local upload_record_repo = require("upload_record_repo")
local upload_tokens = require("upload_tokens")
local log = logger:named("upload_lib")
type TokenError = string | error

local function upload_token(metadata: any): string?
    if type(metadata) ~= "table" then return nil end
    if type(metadata.__upload_token) ~= "string" or metadata.__upload_token == "" then return nil end
    return metadata.__upload_token
end

local function first_completion_token(metadata: any): string?
    local token = upload_token(metadata)
    if token then return token end
    if type(metadata) == "table" and type(metadata.__upload_tokens) == "table" then
        for _, value in ipairs(metadata.__upload_tokens) do
            if type(value) == "string" and value ~= "" then return value end
        end
    end
    return nil
end

local function bound_token_upload_id(metadata: any): (string?, error?)
    if type(metadata) ~= "table" then return nil, nil end
    local bound: string? = nil
    local function admit(token)
        if type(token) ~= "string" or token == "" then return token, nil end
        local payload, err, admitted = upload_tokens.admit(token)
        if err or not payload then
            if type(err) == "userdata" then return nil, err end
            -- Historical metadata may carry an opaque, unreadable hint. It
            -- supplies neither an upload binding nor callback authority.
            return token, nil
        end
        if bound and bound ~= payload.upload_id then
            return nil, errors.new({ message = "callback tokens target different uploads", kind = errors.INVALID,
                retryable = false, details = { error_kind = "declaration" } })
        end
        bound = payload.upload_id
        return admitted, nil
    end
    local first, err = admit(metadata.__upload_token)
    if err then return nil, err end
    metadata.__upload_token = first
    if type(metadata.__upload_tokens) == "table" then
        for index, token in ipairs(metadata.__upload_tokens) do
            local admitted, item_err = admit(token)
            if item_err then return nil, item_err end
            metadata.__upload_tokens[index] = admitted
        end
    end
    return bound, nil
end

local function rebind_child_tokens(metadata: any, upload_id: string): TokenError?
    local function rebind(token: any): (any, TokenError?)
        if type(token) ~= "string" or token == "" then return token, nil end
        local payload = upload_tokens.unpack(token)
        if type(payload) ~= "table" then return token, nil end
        local rebound, rebound_err = upload_tokens.pack({
            upload_id = upload_id, function_id = payload.function_id,
            on_error_id = payload.on_error_id, params = payload.params,
            actor_id = payload.actor_id, actor_context = payload.actor_context,
            trace_context = payload.trace_context, issued_at = payload.issued_at,
        })
        return rebound, rebound_err
    end
    local token, token_err = rebind(metadata.__upload_token)
    if token_err then return token_err end
    metadata.__upload_token = token
    if type(metadata.__upload_tokens) == "table" then
        local rebound_tokens: { any } = {}
        for i, value in ipairs(metadata.__upload_tokens) do
            local rebound, err = rebind(value)
            if err then return err end
            rebound_tokens[i] = rebound
        end
        metadata.__upload_tokens = rebound_tokens
    end
    return nil
end

local function token_trace_context(metadata: any): any?
    local token = first_completion_token(metadata)
    if not token then return nil end
    local payload, err = upload_tokens.unpack(token)
    if err then
        log:warn("upload token trace unpack failed", { error = tostring(err) })
        return nil
    end
    return type(payload) == "table" and type((payload :: any).trace_context) == "table" and (payload :: any).trace_context or nil
end

local function take_trace_context(metadata: any, multipart_payload: any?): (any?, string?)
    if type(metadata) ~= "table" then return nil, nil end
    local raw = metadata.trace_context
    if raw == nil then
        if multipart_payload == nil then
            raw = token_trace_context(metadata)
        elseif type(multipart_payload.trace_context) == "table" then
            raw = multipart_payload.trace_context
        end
    end
    metadata.trace_context = nil
    if raw == nil then return nil, nil end
    if type(raw) ~= "table" then return nil, "trace_context must be an object" end
    return raw, nil
end

local function fill_missing_trace_context(upload: any, trace_context: any): ()
    if type(upload) ~= "table" or type(trace_context) ~= "table" or upload.trace_context then
        return
    end
    local _, err = upload_record_repo.update_trace_context(tostring(upload.uuid), trace_context)
    if err then
        log:warn("failed to attach trace_context to dedup upload", { upload_id = upload.uuid, error = tostring(err) })
    else
        upload.trace_context = trace_context
    end
end

return {
    bound_token_upload_id = bound_token_upload_id,
    rebind_child_tokens = rebind_child_tokens,
    take_trace_context = take_trace_context,
    fill_missing_trace_context = fill_missing_trace_context,
}
