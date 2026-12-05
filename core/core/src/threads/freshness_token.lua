-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local crypto = require("crypto")
local base64 = require("base64")
local json = require("json")
local time = require("time")
local uuid = require("uuid")
local cipher = require("secret_cipher")
local funcs = require("funcs")
local security = require("security")
local sql = require("sql")
local core_db = require("core_db")
local envelope = require("error_envelope")

local M = {}
local CODEC = "kickside.core.threads:freshness_codec"
local DOMAIN = "kickside.core.threads.freshness:v1:"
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
local function load(create: boolean, requested: string?): (table?, error?)
    if cached and (not requested or cached.id == requested) then return cached, nil end
    local id, config_err = core_db.resolve()
    if config_err then return nil, config_err end
    local db, db_err = sql.get(id :: string)
    if db_err or not db then return nil, db_err end
    local key, err = read_key(db, create, requested)
    err = envelope.cleanup(function() return db:release() end, err, "release Core freshness key database")
    if err then return nil, err end
    cached = key
    return cached, nil
end

local function seal(claim: table): (string?, error?)
    local codec, key_err = load(true, nil)
    if key_err then return nil, key_err end
    local key = codec :: table
    claim.kid = key.id
    claim.exp = time.now():unix() + (claim.cursor_id and 900 or 86400)
    local payload, encode_err = json.encode(claim)
    if encode_err then return nil, encode_err end
    local sealed, seal_err = cipher.seal(payload :: string, key.key, DOMAIN .. key.id)
    if seal_err then return nil, seal_err end
    return key.id .. ":" .. (sealed :: string), nil
end

local function open(token: any): (table?, error?)
    if type(token) ~= "string" or #token > 4096 then return nil, M.invalid() end
    local id, cipher_text = token:match("^([%x%-]+):([%w+/=]+)$")
    if not id or not cipher_text or not uuid.validate(id) then return nil, M.invalid() end
    local codec, key_err = load(false, id)
    if key_err then return nil, key_err end
    local encoded = (cipher_text :: any) :: string
    local ciphertext, decode_err = base64.decode(encoded)
    if decode_err or not ciphertext then return nil, M.invalid() end
    local canonical, encode_err = base64.encode(ciphertext)
    if encode_err or canonical ~= encoded then return nil, M.invalid() end
    local opened, open_err = cipher.decrypt(ciphertext, (codec :: table).key, DOMAIN .. id)
    if open_err or not opened then return nil, M.invalid() end
    local claim, json_err = json.decode(opened)
    if json_err or type(claim) ~= "table" or claim.kid ~= id
        or type(claim.exp) ~= "number" or claim.exp <= time.now():unix() or type(claim.seq) ~= "number"
        or type(claim.thread_id) ~= "string" or type(claim.thread_incarnation) ~= "string"
        or type(claim.component_id) ~= "string" or type(claim.component_incarnation) ~= "string" then
        return nil, M.invalid()
    end
    return claim, nil
end

-- The codec executes with Core's database policy. Only the Threads entries
-- that issue or accept freshness tokens can invoke it.
function M.run(operation: string, value: any): (any?, error?)
    if security.can("threads.freshness.codec", CODEC) ~= true then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "Core freshness codec is internal"})
    end
    if operation == "seal" then return seal(value) end
    if operation == "open" then return open(value) end
    return nil, M.invalid()
end

function M.seal(claim: table): (string?, error?)
    return funcs.call(CODEC, "seal", claim)
end

function M.open(token: any): (table?, error?)
    return funcs.call(CODEC, "open", token)
end

function M.position(binding: table, seq: number): table
    return {thread_id = binding.id, thread_incarnation = binding.thread_incarnation,
        component_id = binding.component_id, component_incarnation = binding.freshness_component_incarnation,
        seq = seq}
end

return M
