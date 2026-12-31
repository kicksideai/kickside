-- Domain policy for model provider profiles and cards: input cleaning,
-- config/secret separation, sensitive-field scrubbing, provider validation and
-- normalization hooks, and the public/read projections. Pure over its inputs --
-- no SQL, no cache. The persistence layer composes these before it writes.

local json = require("json")
local canonical_json = require("canonical_json")
local registry = require("registry")
local models_types = require("models_types")
local llm_transport = require("llm_transport")
local models_secrets = require("models_secrets")

local M = {}

local function decode_json(raw: any, fallback: any): (any?, any?)
    if raw == nil or raw == "" then return fallback end
    local decoded, err = json.decode(tostring(raw))
    if err then return nil, err end
    if type(decoded) ~= "table" then return nil, "stored model configuration must be a table" end
    return decoded
end

local function encode_json(value: any): string
    return json.encode(value or {})
end

local function bool_int(value: any): integer
    if value == false or value == 0 or value == "0" then return 0 end
    return 1
end

local function table_has(list: any, value: string): boolean
    if type(list) ~= "table" then return false end
    for _, item in ipairs(list) do
        if item == value then return true end
    end
    return false
end

local function normalize_list(value: any, fallback: { string }): { string }
    if type(value) == "string" and value ~= "" then return { value } end
    if type(value) ~= "table" then return fallback end
    local out: { string } = {}
    for _, item in ipairs(value) do
        if type(item) == "string" and item ~= "" and not table_has(out, item) then
            table.insert(out, item)
        end
    end
    if #out == 0 then return fallback end
    return out
end

-- Like normalize_list, but an explicitly provided table (even empty) is honored
-- rather than falling back -- so a caller can clear a list (e.g. remove the last
-- class) instead of having the previous value merged back in.
local function explicit_list(value: any, fallback: { string }): { string }
    if type(value) == "string" and value ~= "" then return { value } end
    if type(value) ~= "table" then return fallback end
    local out: { string } = {}
    for _, item in ipairs(value) do
        if type(item) == "string" and item ~= "" and not table_has(out, item) then
            table.insert(out, item)
        end
    end
    return out
end

local SECRET_KEYS = {
    api_key = true,
    access_key = true,
    secret_key = true,
    session_token = true,
    google_credentials = true,
    access_token = true,
}

local TOKEN_QUANTITIES = {
    budget = true,
    limit = true,
    count = true,
    usage = true,
    cost = true,
    rate = true,
    length = true,
    window = true,
    quota = true,
    size = true,
}

local function key_words(key: any): string
    -- Preserve acronym and camel-case boundaries before folding case.
    return tostring(key or ""):gsub("(%u)(%u%l)", "%1_%2"):gsub("(%l)(%u)", "%1_%2")
        :lower():gsub("[^%a]+", "_"):gsub("^_", ""):gsub("_$", "")
end

local function sensitive_key(key: any): boolean
    local k = tostring(key or ""):lower()
    if k == "headers"
        or k:find("secret", 1, true) ~= nil
        or k:find("api_key", 1, true) ~= nil
        or k:find("api-key", 1, true) ~= nil
        or k:find("apikey", 1, true) ~= nil
        or k:find("authorization", 1, true) ~= nil
        or k:find("password", 1, true) ~= nil
        or k:find("credential", 1, true) ~= nil then
        return true
    end
    if not k:find("token", 1, true) then return false end
    -- Token quantities are public only when no other credential marker exists.
    local words = key_words(key)
    local previous = ""
    for word in words:gmatch("%a+") do
        if word == "tokens" or (previous == "token" and TOKEN_QUANTITIES[word]) then
            return false
        end
        previous = word
    end
    return true
end

local function env_ref_key(key: any): boolean
    return tostring(key or ""):lower():match("_env$") ~= nil
end

local function sensitive_config_key(key: any): boolean
    return (SECRET_KEYS[key] == true or sensitive_key(key)) and not env_ref_key(key)
end

-- An empty table for a copy of value that encodes to the same JSON kind, object or list.
local function empty_copy(value: any): any
    local first = next(value)
    if type(first) == "string" or (first == nil and json.encode(value) == "{}") then
        return canonical_json.object({})
    end
    return {}
end

local function scrub_sensitive(value: any): any
    if type(value) ~= "table" then return value end
    local out = empty_copy(value)
    for k, v in pairs(value) do
        if not sensitive_key(k) then
            out[k] = scrub_sensitive(v)
        end
    end
    return out
end

local function has_fields(value: any): boolean
    if type(value) ~= "table" then return false end
    for _, _ in pairs(value) do
        return true
    end
    return false
end

local function split_config(config: any): (any, any)
    if type(config) ~= "table" then return {}, {} end
    local public, secret = empty_copy(config), {}
    for k, v in pairs(config) do
        if sensitive_config_key(k) then
            secret[k] = v
        elseif type(v) == "table" then
            local nested_public, nested_secret = split_config(v)
            public[k] = nested_public
            if has_fields(nested_secret) then secret[k] = nested_secret end
        else
            public[k] = v
        end
    end
    return public, secret
end

local function public_config(config: any): any
    local public = split_config(config)
    return public
end

local function merge_config(base: any, patch: any): any
    local out = {}
    for k, v in pairs(base or {}) do
        out[k] = type(v) == "table" and merge_config(v, {}) or v
    end
    for k, v in pairs(patch or {}) do
        if type(v) == "table" and not sensitive_config_key(k) then
            out[k] = merge_config(type(out[k]) == "table" and out[k] or {}, v)
        else
            out[k] = type(v) == "table" and merge_config(v, {}) or v
        end
    end
    return out
end

-- A URL carries credentials when it has userinfo or a secret-named query
-- parameter (`key`, or any name the sensitive-key rule matches).
local function url_has_credentials(value: string): boolean
    local rest = value:match("^%a[%w+.-]*://(.*)$")
    if not rest then return false end
    local authority = rest:match("^([^/?#]*)") or ""
    if authority:find("@", 1, true) then return true end
    local query = rest:match("^[^?#]*%?([^#]*)")
    if not query then return false end
    for pair in query:gmatch("[^&;]+") do
        local name = (pair:match("^([^=]*)") or ""):gsub("%%(%x%x)", function(hex: string): string
            return string.char(tonumber(hex, 16) :: integer)
        end):lower()
        if name == "key" or sensitive_key(name) then return true end
    end
    return false
end

local function credential_url_path(config: any, prefix: string): string?
    if type(config) ~= "table" then return nil end
    for k, v in pairs(config) do
        local path = prefix .. tostring(k)
        if type(v) == "string" and url_has_credentials(v) then return path end
        local nested = type(v) == "table" and credential_url_path(v, path .. ".") or nil
        if nested then return nested end
    end
    return nil
end

-- Profile config is stored and exported in plain text, so a URL in it must not
-- carry a credential. Returns the refusal, or nil.
local function config_credential_error(config: any): string?
    local path = credential_url_path(config, "")
    if not path then return nil end
    return "config " .. path .. " carries a credential in its URL; store the credential as a profile secret or an *_env pointer"
end

local function same_value(a: any, b: any): boolean
    if type(a) ~= "table" or type(b) ~= "table" then return a == b end
    for k, v in pairs(a) do
        if not same_value(v, b[k]) then return false end
    end
    for k, _ in pairs(b) do
        if a[k] == nil then return false end
    end
    return true
end

local function clear_headers(secret: any)
    for k, v in pairs(secret) do
        if tostring(k):lower() == "headers" then secret[k] = nil
        elseif type(v) == "table" then clear_headers(v) end
    end
end

local function public_profile(profile: any): any
    local config = public_config(profile.config)
    local secret_fields = profile.secret_fields or {}
    if type(profile.secret_config) == "table" then
        for k, v in pairs(profile.secret_config) do
            local present = v ~= nil
                and not (type(v) == "string" and v == "")
                and not (type(v) == "table" and not has_fields(v))
            if present then
                table.insert(secret_fields, tostring(k))
            end
        end
        table.sort(secret_fields)
    end
    return {
        id = profile.id,
        name = profile.name,
        provider_id = profile.provider_id,
        icon = profile.icon or "",
        config = canonical_json.object(config),
        enabled = profile.enabled ~= false,
        error = profile.error,
        status = profile.status or "unknown",
        message = profile.message or "",
        last_discovered_at = profile.last_discovered_at,
        created_at = profile.created_at,
        updated_at = profile.updated_at,
        has_api_key = profile.has_api_key == true or type(profile.secret_config) == "table" and type(profile.secret_config.api_key) == "string" and profile.secret_config.api_key ~= "",
        has_api_key_env = type(config.api_key_env) == "string" and config.api_key_env ~= "",
        secret_fields = secret_fields,
    }
end

-- A profile in the export document: its public settings and the names of the
-- stored secrets the document leaves out.
local function export_profile(profile: any): any
    local public = public_profile(profile)
    return {
        id = public.id,
        name = public.name,
        provider_id = public.provider_id,
        icon = public.icon,
        enabled = public.enabled,
        config = public.config,
        secret_fields = #public.secret_fields > 0 and public.secret_fields or nil,
    }
end

local function decrypt_secret(raw: any): (any?, any?)
    if raw == nil or raw == "" then return {} end
    local plain, err = models_secrets.decrypt(raw)
    if err then return nil, err end
    local secret, decode_err = json.decode(plain :: string)
    if decode_err then return nil, decode_err end
    if type(secret) ~= "table" then return nil, "model provider secret must be an object" end
    return secret
end

local function encrypt_secret(secret_config: any): (string?, string?)
    if type(secret_config) ~= "table" or not has_fields(secret_config) then return "" end
    return models_secrets.encrypt(encode_json(secret_config))
end

local CONFIG_KEYS = {
    "base_url",
    "organization",
    "timeout",
    "api_key_env",
    "headers",
    "retry",
    "api_version",
    "beta_features",
    "region",
    "region_env",
    "access_key_env",
    "secret_key_env",
    "session_token_env",
    "project",
    "project_env",
    "location",
    "location_env",
    "google_credentials_env",
    "access_token_env",
    "client_id",
    "model_list_url",
    "test_model",
    "bedrock_provider",
    "discovery_method",
}

local function normalize_retry_config(raw: any): any?
    if type(raw) ~= "table" then return nil end

    local attempts = math.floor(tonumber(raw.attempts) or 0)
    if attempts <= 0 then return nil end
    if attempts > 10 then attempts = 10 end

    local retry: any = { attempts = attempts }
    local backoff_ms = tonumber(raw.backoff_ms)
    if backoff_ms ~= nil then
        backoff_ms = math.floor(backoff_ms)
        if backoff_ms < 0 then backoff_ms = 0 end
        if backoff_ms > 60000 then backoff_ms = 60000 end
        retry.backoff_ms = backoff_ms
    end

    return retry
end

local function secret_value(value: any): any
    if type(value) == "string" then
        if value ~= "" then return value end
        return nil
    end
    if type(value) == "table" and has_fields(value) then
        return value
    end
    return nil
end

local function copy_config(input: any, existing_config: any?): any
    local config = {}
    if type(existing_config) == "table" then
        for k, v in pairs(public_config(existing_config)) do
            config[k] = v
        end
    end
    if type(input.config) == "table" then
        for k, v in pairs(public_config(input.config)) do
            local key = tostring(k)
            if not sensitive_config_key(key) then
                config[key] = type(v) == "table" and public_config(v) or v
            end
        end
    end
    for _, key in ipairs(CONFIG_KEYS) do
        local v = input[key]
        if v ~= nil and not sensitive_config_key(key) then
            config[key] = type(v) == "table" and public_config(v) or v
        end
    end
    for k, v in pairs(config) do
        if v == "" or v == nil then config[k] = nil end
    end
    return config
end

local function invalid_number(field: string, expected: string): any
    return errors.new({
        kind = errors.INVALID,
        message = field .. " must be " .. expected,
        retryable = false,
        details = {field = field},
    })
end

local function copy_secret_config(input: any, existing_secret: any?): any
    local _, submitted = split_config(input.config)
    for key, _ in pairs(SECRET_KEYS) do submitted[key] = nil end
    local secret_config = merge_config(existing_secret, {})
    for key, _ in pairs(type(input.config) == "table" and input.config or {}) do
        if not SECRET_KEYS[key] then secret_config[key] = submitted[key] end
    end
    for _, key in ipairs(CONFIG_KEYS) do
        if input[key] ~= nil and not sensitive_config_key(key) then secret_config[key] = nil end
    end
    if input.headers ~= nil then secret_config.headers = input.headers end
    if input.clear_headers == true then clear_headers(secret_config) end
    for key, _ in pairs(SECRET_KEYS) do
        local clear_key = "clear_" .. key
        if input[clear_key] == true then
            secret_config[key] = nil
        else
            local direct = secret_value(input[key])
            local nested = type(input.config) == "table" and secret_value(input.config[key]) or nil
            if direct ~= nil then
                secret_config[key] = direct
            elseif nested ~= nil then
                secret_config[key] = nested
            end
        end
    end
    return secret_config
end

local function provider_exists(provider_id: string): boolean
    local entry, err = registry.get(provider_id)
    if err or not entry then return false end
    local meta = entry.meta or {}
    return meta.type == models_types.PROVIDER_TYPE
end

-- A provider declares custom server-side profile behavior on its editor entry
-- (kickside.models:provider_profile_editor). provider_hook returns the declared
-- function id for a hook key (validate_func / on_change_func), or nil when the
-- provider declares none -- generic machinery then does nothing provider-specific.
local function provider_hook(provider_id: string, key: string): string?
    local entries = registry.find({
        [".kind"] = "registry.entry",
        ["meta.type"] = models_types.PROVIDER_EDITOR_TYPE,
    }) or {}
    for _, entry in ipairs(entries) do
        local data = entry.data or {}
        if data.provider_id == provider_id then
            local fn = data[key]
            if type(fn) == "string" and fn ~= "" then return fn :: string end
            return nil
        end
    end
    return nil
end

-- Run a provider's declared on_change hook before a profile is persisted. The
-- hook receives the resolved config/secret_config and may return a { config = {} }
-- patch of derived values (e.g. Vertex deriving project from service-account
-- credentials); the patch is merged into config.
local function apply_provider_normalization(provider_id: string, config: any, secret_config: any): any
    local fn = provider_hook(provider_id, "on_change_func")
    if not fn then return config end
    local funcs = require("funcs")
    local res, cerr = funcs.call(fn, {
        provider_id = provider_id, config = config, secret_config = secret_config })
    if cerr or type(res) ~= "table" then return config end
    local patch = (res :: any).config
    if type(patch) == "table" then
        for k, v in pairs(patch) do
            if v ~= nil and v ~= "" then config[k] = v end
        end
    end
    return config
end

local function validate_profile_config(provider_id: string, config: any, secret_config: any): string?
    if not provider_exists(provider_id) then
        return "provider_id is not a registered llm.provider"
    end

    local fn = provider_hook(provider_id, "validate_func")
    if fn then
        local funcs = require("funcs")
        local res, cerr = funcs.call(fn, {
            provider_id = provider_id, config = config, secret_config = secret_config })
        if cerr then return "validation failed: " .. tostring(cerr) end
        if type(res) == "table" then
            local r = res :: { valid: any, error: any }
            if r.valid == false then
                return (type(r.error) == "string") and (r.error :: string) or "invalid provider configuration"
            end
        end
    end

    return nil
end

local function provider_context(profile: any): any
    if type(profile) ~= "table" then return {} end
    local config = profile.config or {}
    local secret = profile.secret_config or {}
    return merge_config(config, secret)
end

-- Public imports supply the stored secret context without editing it.
local function clean_profile_input(input: any, existing: any?, secret_config: any?): (any?, any?)
    if type(input) ~= "table" then return nil, "profile body must be an object" end
    local name = input.name or (existing and existing.name)
    if type(name) ~= "string" or name == "" then return nil, "name is required" end
    local provider_id = input.provider_id or (existing and existing.provider_id) or models_types.DEFAULT_PROVIDER
    if type(provider_id) ~= "string" or provider_id == "" then return nil, "provider_id is required" end

    local icon = existing and existing.icon or ""
    if input.icon ~= nil then
        if input.icon ~= "" and not models_types.icon_name(input.icon) then
            return nil, "icon must be an icon set name such as tabler:cloud, or empty"
        end
        icon = input.icon
    end

    local config = copy_config(input, existing and existing.config or {})
    if secret_config == nil then
        secret_config = copy_secret_config(input, existing and existing.secret_config or {})
    end
    config = apply_provider_normalization(provider_id, config, secret_config)
    if config.timeout ~= nil then
        local timeout = llm_transport.timeout_seconds(config.timeout)
        if not timeout then return nil, invalid_number("timeout", "positive seconds or a positive duration") end
        config.timeout = timeout
    end
    local retry = config.retry
    config.retry = nil
    if type(retry) == "table" then
        if retry.attempts ~= nil and not models_types.is_nonnegative_number(retry.attempts) then
            return nil, invalid_number("retry.attempts", "a nonnegative number")
        end
        if retry.backoff_ms ~= nil and not models_types.is_nonnegative_number(retry.backoff_ms) then
            return nil, invalid_number("retry.backoff_ms", "a nonnegative number")
        end
        if retry.attempts ~= nil or retry.backoff_ms ~= nil then
            config.retry = {attempts = retry.attempts, backoff_ms = retry.backoff_ms}
        end
    end
    local url_err = config_credential_error(config)
    if url_err then return nil, url_err end
    local verr = validate_profile_config(provider_id, config, secret_config)
    if verr then return nil, verr end

    -- Explicit branch: `a ~= nil and a or b` would turn a literal `false` into the
    -- fallback, so a disabled profile could never be saved.
    local enabled: boolean
    if input.enabled ~= nil then
        enabled = input.enabled == true
    elseif existing ~= nil then
        enabled = existing.enabled ~= false
    else
        enabled = true
    end

    return {
        name = name,
        provider_id = provider_id,
        icon = icon,
        config = config,
        secret_config = secret_config,
        enabled = enabled,
    }
end


M.table_has = table_has
M.split_config = split_config
M.merge_config = merge_config
M.decode_json = decode_json
M.normalize_list = normalize_list
M.explicit_list = explicit_list
M.scrub_sensitive = scrub_sensitive
M.normalize_retry_config = normalize_retry_config
M.encode_json = encode_json
M.bool_int = bool_int
M.encrypt_secret = encrypt_secret
M.decrypt_secret = decrypt_secret
M.secret_keys = SECRET_KEYS
M.provider_context = provider_context
M.public_profile = public_profile
M.export_profile = export_profile
M.same_value = same_value
M.url_has_credentials = url_has_credentials
M.public_config = public_config
M.config_credential_error = config_credential_error
M.clean_profile_input = clean_profile_input

return M
