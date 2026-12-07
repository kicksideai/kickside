local env = require("env")
local crypto = require("crypto")
local secret_cipher = require("secret_cipher")
local base64 = require("base64")
local json = require("json")

local READ_PURPOSE = "upload.read"
local DEFAULT_READ_TTL_SECONDS = 300
local MAX_READ_TTL_SECONDS = 3600

-- Get encryption key from environment
local function get_encryption_key(): string
    local variable, variable_err = env.get("kickside.uploads.env:encryption_key")
    if variable_err then error(variable_err, 0) end
    local key, err = secret_cipher.load_key(variable)
    if err then error(err, 0) end
    return key :: string
end

local function base64url_encode(raw: string): (string?, string?)
    local encoded, err = base64.encode(raw)
    if err or not encoded then
        return nil, "Base64 encode failed: " .. tostring(err)
    end
    return ((encoded :: string):gsub("%+", "-"):gsub("/", "_"):gsub("=", "")), nil
end

local function base64url_decode(token_part: any): (string?, string?)
    if type(token_part) ~= "string" or token_part == "" then
        return nil, "Invalid token format"
    end
    local encoded = (token_part :: string):gsub("-", "+"):gsub("_", "/")
    local rem = #encoded % 4
    if rem == 2 then
        encoded = encoded .. "=="
    elseif rem == 3 then
        encoded = encoded .. "="
    elseif rem ~= 0 then
        return nil, "Invalid token format"
    end
    local decoded, err = base64.decode(encoded)
    if err or not decoded then
        return nil, "Invalid token format"
    end
    return decoded :: string, nil
end

local function constant_time_eq(a: any, b: any): boolean
    if type(a) ~= "string" or type(b) ~= "string" then return false end
    if #a ~= #b then return false end
    local diff = 0
    for i = 1, #a do
        diff = diff + math.abs(string.byte(a, i) - string.byte(b, i))
    end
    return diff == 0
end

local function sign(value: string): string
    return crypto.hmac.sha256(get_encryption_key(), value)
end

-- Pack a short-lived bearer capability for reading one upload, optionally one
-- artifact. The token is URL-safe and signed, not stored; uploads endpoints remain
-- the authority that turns it into bytes.
local function pack_read(params)
    if type(params) ~= "table" then
        return nil, "Parameters must be provided as a table"
    end
    if type(params.upload_id) ~= "string" or params.upload_id == "" then
        return nil, "upload_id is required"
    end
    local ttl = tonumber(params.expires_in or params.ttl_seconds or DEFAULT_READ_TTL_SECONDS) or DEFAULT_READ_TTL_SECONDS
    ttl = math.floor(ttl)
    if ttl <= 0 then return nil, "expires_in must be positive" end
    if ttl > MAX_READ_TTL_SECONDS then ttl = MAX_READ_TTL_SECONDS end

    local upload, lookup_err = require("upload_query_repo").get_read_ref(params.upload_id)
    if lookup_err then return nil, lookup_err end
    local read_policy = require("original_read")
    local _, access_err
    if params.artifact_id ~= nil then
        _, access_err = read_policy.authorize_container(upload.actor_id :: string)
    else
        _, access_err = read_policy.authorize({uuid = params.upload_id, actor_id = upload.actor_id :: string})
    end
    if access_err then return nil, access_err end

    local now = os.time()
    local payload = {
        purpose = READ_PURPOSE,
        upload_id = params.upload_id,
        artifact_id = params.artifact_id,
        audience = params.audience,
        issued_at = now,
        expires_at = now + ttl,
    }
    local payload_json, jerr = json.encode(payload)
    if jerr or not payload_json then
        return nil, "Failed to encode payload: " .. tostring(jerr)
    end
    local encoded, berr = base64url_encode(payload_json :: string)
    if not encoded then return nil, berr end
    return encoded .. "." .. sign(encoded), nil
end

local function unpack_read(token: string?, expected: any?)
    if type(token) ~= "string" or token == "" then return nil, "No token provided" end
    local payload_part, sig_part = token:match("^([A-Za-z0-9_-]+)%.([0-9a-fA-F]+)$")
    if not payload_part or not sig_part then
        return nil, "Invalid token format"
    end
    if not constant_time_eq(string.lower(sig_part), string.lower(sign(payload_part))) then
        return nil, "Invalid upload token signature"
    end
    local payload_json, derr = base64url_decode(payload_part)
    if not payload_json then return nil, derr end
    local payload, jerr = json.decode(payload_json)
    if jerr or type(payload) ~= "table" then
        return nil, "Malformed token payload: " .. tostring(jerr)
    end
    if payload.purpose ~= READ_PURPOSE then
        return nil, "Invalid upload token purpose"
    end
    if type(payload.upload_id) ~= "string" or payload.upload_id == "" then
        return nil, "Invalid upload token upload_id"
    end
    local expires_at = tonumber(payload.expires_at) or 0
    if expires_at <= os.time() then
        return nil, "Token expired"
    end
    if type(expected) == "table" then
        if type(expected.upload_id) == "string" and expected.upload_id ~= "" and expected.upload_id ~= payload.upload_id then
            return nil, "Upload token does not match upload"
        end
        if expected.artifact_id == false and payload.artifact_id ~= nil then
            return nil, "Upload token does not match artifact"
        end
        if type(expected.artifact_id) == "string" and expected.artifact_id ~= "" and payload.artifact_id ~= expected.artifact_id then
            return nil, "Upload token does not match artifact"
        end
    end
    return payload, nil
end

local function legacy_context(context)
    local decoded = context
    if type(context) == "string" then decoded = json.decode(context) end
    return type(decoded) == "table" and decoded.credential_id ~= nil
end

-- Pack upload completion token from parameters
local function pack(params)
    if type(params) ~= "table" then
        return nil, "Parameters must be provided as a table"
    end

    if type(params.upload_id) ~= "string" or params.upload_id == "" then
        return nil, errors.new({ message = "upload_id is required", kind = errors.INVALID,
            retryable = false, details = { error_kind = "declaration" } })
    end

    if not params.function_id then return nil, "function_id is required" end
    if not params.actor_id then return nil, "actor_id is required" end
    if not params.actor_context then return nil, "actor_context is required" end

    if legacy_context(params.actor_context) then return nil, "callback requires an admitted workload identity" end

    local issued_at = os.time()
    if params.issued_at ~= nil then
        if type(params.issued_at) ~= "number" or params.issued_at % 1 ~= 0 then
            return nil, "Invalid upload token issuance time"
        end
        issued_at = math.min(issued_at, params.issued_at)
    end

    local payload = {
        upload_id = params.upload_id,
        function_id = params.function_id,
        on_error_id = params.on_error_id,
        params = params.params,
        actor_id = params.actor_id,
        actor_context = params.actor_context,
        trace_context = params.trace_context or (type(params.params) == "table" and params.params.trace_context or nil),
        issued_at = issued_at,
    }

    local json_data, err = json.encode(payload)
    if err then
        return nil, "Failed to encode payload: " .. err
    end

    local encryption_key = get_encryption_key()

    local encrypted, err = secret_cipher.seal(json_data, encryption_key :: string)
    if err then
        return nil, "Encryption error: " .. tostring(err)
    end

    return encrypted
end

-- Unpack and validate upload completion token
local function unpack(token: string?)
    if not token then return nil, "No token provided" end

    local encryption_key = get_encryption_key()

    local json_data, err = secret_cipher.open(token, encryption_key :: string)
    if err then
        return nil, "Invalid upload token: " .. tostring(err)
    end

    local payload, err = json.decode(json_data :: string)
    if err then
        return nil, "Malformed token payload: " .. err
    end
    if type(payload) ~= "table" or type(payload.upload_id) ~= "string" or payload.upload_id == "" then
        return nil, errors.new({ message = "upload token is missing upload_id", kind = errors.INVALID,
            retryable = false, details = { error_kind = "declaration" } })
    end

    local current_time = os.time()
    local issued_at = payload.issued_at or 0
    if type(issued_at) ~= "number" then return nil, "Invalid upload token issuance time" end
    local token_age = current_time - issued_at

    if token_age > 86400 then
        return nil, "Token expired"
    end

    return payload
end

-- A still-valid callback issued before the upgrade can arrive for the first
-- time after migrations finish. Authenticate it before reading legacy scope.
local function admit(token)
    local payload, err = unpack(token)
    if err or not payload or not legacy_context(payload.actor_context) then
        return {value = payload, error = err}
    end
    local identity = require("execution_identity")
    local prior, prior_err = identity.from_row(payload.actor_id, payload.actor_context)
    if prior_err then return {error = prior_err} end
    local resources = require("uploads_resources")
    local db, open_err = resources.get_db()
    if open_err then return {error = open_err} end
    local ok, restored = pcall(function()
        return require("legacy_workload").page(db, resources.get_db_id())(prior)
    end)
    local _, release_err = db:release()
    if not ok or release_err then
        return {error = errors.new({kind = errors.UNAVAILABLE, retryable = true,
            message = "legacy callback admission unavailable", details = {error_kind = "infrastructure"}})}
    end
    local row, row_err = identity.to_row(restored)
    if row_err then return {error = row_err} end
    payload.actor_context = row.actor_context
    local upgraded, pack_err = pack(payload)
    return {value = payload, token = upgraded, error = pack_err}
end

return {
    pack_entry = function(params)
        local value, err = pack(params)
        return { value = value, error = err }
    end,
    unpack_entry = function(token, for_admission)
        if for_admission == true then return admit(token) end
        local value, err = unpack(token)
        return { value = value, error = err }
    end,
    pack_read_entry = function(params)
        local value, err = pack_read(params)
        return { value = value, error = err }
    end,
    unpack_read_entry = function(token, expected)
        local value, err = unpack_read(token, expected)
        return { value = value, error = err }
    end,
}
