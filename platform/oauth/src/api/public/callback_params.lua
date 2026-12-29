local http = require("http")

local CONTENT = http.CONTENT

local MAX_EXTRA_PARAMS = 64
local MAX_EXTRA_KEY_LEN = 128
-- Cap forwarded values at 513 bytes so the negotiator mailbox stays bounded
-- while still allowing handle_callback to detect values exceeding 512 bytes.
local MAX_FORWARDED_VALUE_LEN = 513

local EXCLUDED_EXTRA_KEYS: { [string]: boolean } = {
    code = true,
    state = true,
    iss = true,
    error = true,
    error_description = true,
    error_uri = true,
    session_state = true,
    provider = true,
    access_token = true,
    refresh_token = true,
    id_token = true,
    client_secret = true,
    token = true,
}

local M = {}

local function collect_extra(source: any, into: { [string]: string }, count: integer, dup_req: any?): (integer?, string?)
    if source == nil then return count, nil end
    if type(source) ~= "table" then
        return nil, "Invalid callback parameters"
    end
    for key, value in pairs(source :: { [any]: any }) do
        if type(key) ~= "string" or key == "" or #key > MAX_EXTRA_KEY_LEN then
            return nil, "Invalid callback parameter name"
        end
        if not EXCLUDED_EXTRA_KEYS[key:lower()] then
            if type(value) ~= "string" then
                return nil, "Invalid callback parameter value"
            end
            -- Wippy's req:query_params() joins duplicate query keys with commas while
            -- req:query(key) returns the first occurrence; any mismatch on a non-empty
            -- value indicates duplicate keys (HPP).
            if dup_req and value ~= "" and type(dup_req.query) == "function" then
                if dup_req:query(key) ~= value then
                    return nil, "Duplicate callback query parameter"
                end
            end
            if into[key] == nil then
                if count >= MAX_EXTRA_PARAMS then
                    return nil, "Too many callback parameters"
                end
                into[key] = #value > MAX_FORWARDED_VALUE_LEN and value:sub(1, MAX_FORWARDED_VALUE_LEN) or value
                count = count + 1
            end
        end
    end
    return count, nil
end

function M.blank_to_nil(value: any): any?
    if value == nil or value == "" then
        return nil
    end
    return value
end

function M.normalize(values: any, dup_req: any?): (any?, string?)
    values = values or {}
    local extra: { [string]: string } = {}
    local count, extra_err = collect_extra(values.callback_params, extra, 0, dup_req)
    if extra_err then
        return nil, extra_err
    end
    return {
        code = M.blank_to_nil(values.code),
        state = M.blank_to_nil(values.state),
        iss = M.blank_to_nil(values.iss),
        error = M.blank_to_nil(values.error),
        error_description = M.blank_to_nil(values.error_description),
        callback_params = (count or 0) > 0 and extra or nil,
    }, nil
end

function M.extract(req: any): (any?, string?)
    local query_extra: any = nil
    if type(req.query_params) == "function" then
        query_extra = req:query_params()
    end
    local callback_data, norm_err = M.normalize({
        code = req:query("code"),
        state = req:query("state"),
        iss = req:query("iss"),
        error = req:query("error"),
        error_description = req:query("error_description"),
        callback_params = query_extra,
    }, req)
    if norm_err then
        return nil, norm_err
    end

    if req:method() == "POST" and req:is_content_type(CONTENT.JSON) then
        local body, err = req:body_json()
        if not err and body then
            local body_data, body_err = M.normalize(body)
            if body_err then
                return nil, body_err
            end
            callback_data.code = callback_data.code or body_data.code
            callback_data.state = callback_data.state or body_data.state
            callback_data.iss = callback_data.iss or body_data.iss
            callback_data.error = callback_data.error or body_data.error
            callback_data.error_description = callback_data.error_description or body_data.error_description
            if body_data.callback_params then
                if not callback_data.callback_params then
                    callback_data.callback_params = body_data.callback_params
                else
                    local count = 0
                    for _ in pairs(callback_data.callback_params) do count = count + 1 end
                    local _, merge_err = collect_extra(body_data.callback_params, callback_data.callback_params, count)
                    if merge_err then
                        return nil, merge_err
                    end
                end
            end
        end
    end

    return callback_data, nil
end

return M
