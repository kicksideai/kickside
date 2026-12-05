-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local crypto = require("crypto")
local base64 = require("base64")
local json = require("json")
local time = require("time")
local uuid = require("uuid")
local cipher = require("secret_cipher")
local sql = require("sql")

local M = {}
local DOMAIN = "kickside.core.threads.freshness:v2:"
-- Encode address strings before JSON so escaping cannot expand the 120-byte
-- projection keys past the fixed token payload bound.
local PAYLOAD_BYTES = 1024
local ADDRESS_FIELDS = {"kind", "projection_key", "cursor_key"}
local cached: {id: string, key: string}? = nil

function M.invalid(): error
    return errors.new({kind = errors.INVALID, retryable = false, message = "invalid projection token"})
end

local function read_key(db: sql.DB, create: boolean, requested: string?): (table?, error?)
    local statement = "SELECT key_id,key_material FROM kickside_thread_freshness_key WHERE singleton=1"
    local rows, err = db:query(statement, {})
    if err then return nil, errors.wrap(err, "read Core freshness key") end
    if not rows[1] and create then
        local bytes, random_err = crypto.random.bytes(32)
        if random_err then return nil, random_err end
        local encoded, encode_err = base64.encode(bytes)
        if encode_err then return nil, encode_err end
        local _, insert_err = db:execute([[INSERT INTO kickside_thread_freshness_key(singleton,key_id,key_material)
            VALUES(1,$1,$2) ON CONFLICT(singleton) DO NOTHING]], {uuid.v4(), encoded})
        if insert_err then return nil, errors.wrap(insert_err, "initialize Core freshness key") end
        rows, err = db:query(statement, {})
        if err then return nil, errors.wrap(err, "read initialized Core freshness key") end
    end
    local row = rows[1]
    if not row or (requested and requested ~= row.key_id) then
        if not create then return nil, M.invalid() end
        return nil, errors.new({kind = errors.INTERNAL, message = "Core freshness key initialization returned no key"})
    end
    local key, decode_err = base64.decode(row.key_material)
    if decode_err or type(key) ~= "string" or #key ~= 32 then
        return nil, errors.new({kind = errors.INTERNAL, message = "Core freshness key is malformed"})
    end
    return {id = row.key_id, key = key}, nil
end

-- Nodes share the persistent key. A cache hit does not acquire a connection.
local function load(db: sql.DB, create: boolean, requested: string?): (table?, error?)
    if cached and (not requested or cached.id == requested) then return cached, nil end
    local key, err = read_key(db, create, requested)
    if err then return nil, err end
    cached = key
    return cached, nil
end

function M.seal(db: sql.DB, claim: table): (string?, error?)
    local codec, key_err = load(db, true, nil)
    if key_err then return nil, key_err end
    local key = codec :: table
    claim.kid = key.id
    claim.exp = time.now():unix() + (claim.cursor_id and 900 or 86400)
    if claim.cursor_id then
        for _, field in ipairs(ADDRESS_FIELDS) do
            local encoded, encode_err = base64.encode(claim[field])
            if encode_err then return nil, encode_err end
            claim[field] = encoded
        end
    end
    local payload, encode_err = json.encode(claim)
    if encode_err then return nil, encode_err end
    local encoded = payload :: string
    if #encoded > PAYLOAD_BYTES then
        return nil, errors.new({kind = errors.INTERNAL, message = "Core freshness claim exceeds its encoding bound"})
    end
    local sealed, seal_err = cipher.seal(encoded .. string.rep(" ", PAYLOAD_BYTES - #encoded), key.key, DOMAIN .. key.id)
    if seal_err then return nil, seal_err end
    return key.id .. ":" .. (sealed :: string), nil
end

function M.open(db: sql.DB, token: any): (table?, error?)
    if type(token) ~= "string" or #token > 4096 then return nil, M.invalid() end
    local id, cipher_text = token:match("^([%x%-]+):([%w+/=]+)$")
    if not id or not cipher_text or not uuid.validate(id) then return nil, M.invalid() end
    local codec, key_err = load(db, false, id)
    if key_err then return nil, key_err end
    local encoded = (cipher_text :: any) :: string
    local ciphertext, decode_err = base64.decode(encoded)
    if decode_err or not ciphertext then return nil, M.invalid() end
    local canonical, encode_err = base64.encode(ciphertext)
    if encode_err or canonical ~= encoded then return nil, M.invalid() end
    local opened, open_err = cipher.decrypt(ciphertext, (codec :: table).key, DOMAIN .. id)
    if open_err or not opened or #opened ~= PAYLOAD_BYTES then return nil, M.invalid() end
    local claim, json_err = json.decode(opened)
    if json_err or type(claim) ~= "table" or claim.kid ~= id
        or type(claim.exp) ~= "number" or claim.exp <= time.now():unix() or type(claim.seq) ~= "number"
        or type(claim.thread_id) ~= "string" or type(claim.thread_incarnation) ~= "string"
        or type(claim.component_id) ~= "string" or type(claim.component_incarnation) ~= "string" then
        return nil, M.invalid()
    end
    if claim.cursor_id then
        for _, field in ipairs(ADDRESS_FIELDS) do
            if type(claim[field]) ~= "string" then return nil, M.invalid() end
            local decoded, decode_err = base64.decode(claim[field])
            if decode_err or not decoded then return nil, M.invalid() end
            claim[field] = decoded
        end
    end
    return claim, nil
end

function M.position(binding: table, seq: number): table
    return {thread_id = binding.id, thread_incarnation = binding.freshness_thread_incarnation,
        component_id = binding.component_id, component_incarnation = binding.component_incarnation,
        seq = seq}
end

return M
