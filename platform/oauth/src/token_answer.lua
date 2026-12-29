-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- What a provider declares about its token answers and callback redirects, beyond the OAuth fields.
local M = {}

local MAX_CALLBACK_PARAM_NAME_LEN = 128
local MAX_CALLBACK_PARAM_VALUE_LEN = 512

local RESERVED_CALLBACK_PARAMS: { [string]: boolean } = {
    code = true,
    state = true,
    error = true,
    error_description = true,
    error_uri = true,
    iss = true,
    session_state = true,
    provider = true,
    access_token = true,
    refresh_token = true,
    id_token = true,
    client_secret = true,
    token = true,
}

M.MAX_CALLBACK_PARAM_VALUE_LEN = MAX_CALLBACK_PARAM_VALUE_LEN

local function has_control_char(value: string): boolean
    for i = 1, #value do
        local b = string.byte(value, i)
        if b < 32 or b == 127 then
            return true
        end
    end
    return false
end

local function is_list(value: any): boolean
    if type(value) ~= "table" then return false end
    local count = 0
    for k in pairs(value :: { [any]: any }) do
        if type(k) ~= "number" or k < 1 or k % 1 ~= 0 then
            return false
        end
        count = count + 1
    end
    if count ~= #(value :: { any }) then
        return false
    end
    for i = 1, count do
        if (value :: { any })[i] == nil then
            return false
        end
    end
    return true
end

function M.is_reserved_callback_param(name: any): boolean
    if type(name) ~= "string" then return false end
    return RESERVED_CALLBACK_PARAMS[(name :: string):lower()] == true
end

function M.validate_callback_params_declaration(declared: any): ({ string }?, string?)
    if declared == nil then return nil, nil end
    if not is_list(declared) then
        return nil, "oauth_callback_params must be a list of parameter names"
    end
    local names: { string } = {}
    for _, field in ipairs(declared :: { any }) do
        if type(field) ~= "string" or field == "" or #field > MAX_CALLBACK_PARAM_NAME_LEN or has_control_char(field) then
            return nil, "oauth_callback_params must be a list of valid parameter names"
        end
        if RESERVED_CALLBACK_PARAMS[field:lower()] then
            return nil, "oauth_callback_params cannot include reserved parameter: " .. field
        end
        names[#names + 1] = field
    end
    return names, nil
end

-- The declared fields (oauth_token_fields) the answer carries.
function M.kept(token_data: any, declared: any): ({ [string]: any }?, string?)
    if declared == nil then return nil, nil end
    if type(declared) ~= "table" then return nil, "oauth_token_fields must be a list of field names" end
    local kept: { [string]: any } = {}
    for _, field in ipairs(declared) do
        if type(field) ~= "string" then return nil, "oauth_token_fields must be a list of field names" end
        kept[field] = token_data[field]
    end
    return kept, nil
end

-- The declared callback query parameters (oauth_callback_params) carried on the redirect.
function M.callback_params(raw_params: any, declared: any): ({ [string]: string }?, string?)
    local names, decl_err = M.validate_callback_params_declaration(declared)
    if decl_err then return nil, decl_err end
    if names == nil then return nil, nil end
    if raw_params == nil then return {}, nil end
    if type(raw_params) ~= "table" then
        return nil, "callback_params must be a map of parameter values"
    end
    local kept: { [string]: string } = {}
    for _, field in ipairs(names) do
        local value = (raw_params :: { [string]: any })[field]
        if value ~= nil then
            if type(value) ~= "string" or value == "" then
                return nil, "oauth_callback_params value for " .. field .. " must be a non-empty string"
            end
            if #value > MAX_CALLBACK_PARAM_VALUE_LEN then
                return nil, "oauth_callback_params value for " .. field .. " exceeds maximum length"
            end
            if has_control_char(value) then
                return nil, "oauth_callback_params value for " .. field .. " contains invalid control characters"
            end
            kept[field] = value
        end
    end
    return kept, nil
end

-- Combines declared token answer fields and declared callback query parameters.
-- Token answer fields take precedence over callback query parameters for any shared key.
function M.provider_specific(token_data: any, token_fields: any, callback_data: any, callback_fields: any): ({ [string]: any }?, string?)
    local token_kept, token_err = M.kept(token_data, token_fields)
    if token_err then return nil, token_err end
    local cb_kept, cb_err = M.callback_params(callback_data, callback_fields)
    if cb_err then return nil, cb_err end
    if token_kept == nil and cb_kept == nil then return nil, nil end

    local token_owned: { [string]: boolean } = {}
    if type(token_fields) == "table" then
        for _, field in ipairs(token_fields :: { any }) do
            if type(field) == "string" then
                token_owned[field] = true
            end
        end
    end

    local merged: { [string]: any } = {}
    if cb_kept then
        for key, value in pairs(cb_kept) do
            if not token_owned[key] then
                merged[key] = value
            end
        end
    end
    if token_kept then
        for key, value in pairs(token_kept) do
            merged[key] = value
        end
    end
    return merged, nil
end

-- Seconds an unused refresh token lives (oauth_idle_lifetime_seconds).
function M.idle_lifetime(declared: any): (number?, string?)
    if declared == nil then return nil, nil end
    if type(declared) ~= "number" or declared <= 0 then
        return nil, "oauth_idle_lifetime_seconds must be a positive number"
    end
    return declared, nil
end

return M
