local env = require("env")
-- Secret settings retain the shared AES/base64 storage format.
local secret_cipher = require("secret_cipher")

local M = {}

M.KEY_MISSING = "ENCRYPTION_KEY environment variable not set"

local function key(): (string?, string?)
    local variable, variable_err = env.get("kickside.settings.env:encryption_key")
    if variable_err then return nil, tostring(variable_err) end
    local key, err = secret_cipher.load_key(variable)
    if err then return nil, tostring(err) end
    return key
end

local AAD_PREFIX = "v2:"

local function setting_aad(namespace: any?, key_name: any?): string?
    if type(namespace) ~= "string" or namespace == "" or type(key_name) ~= "string" or key_name == "" then
        return nil
    end
    return "kickside.settings:" .. namespace .. ":" .. key_name
end

-- encrypt returns the AES ciphertext of a plaintext string, or (nil, error).
-- When namespace and key_name are provided, binds them as AES-GCM AAD.
function M.encrypt(plaintext: any, namespace: any?, key_name: any?): (string?, string?)
    local k, kerr = key()
    if not k then return nil, kerr end
    local aad = setting_aad(namespace, key_name)
    local enc, err = secret_cipher.seal(tostring(plaintext), k, aad)
    if err then return nil, "encrypt failed: " .. tostring(err) end
    if aad then return AAD_PREFIX .. (enc :: string), nil end
    return enc
end

-- decrypt returns the plaintext for an AES ciphertext, or (nil, error).
-- Enforces matching AAD on v2 values while preserving legacy raw base64 reads.
function M.decrypt(ciphertext: any, namespace: any?, key_name: any?): (string?, string?)
    if ciphertext == nil or ciphertext == "" then return "" end
    local k, kerr = key()
    if not k then return nil, kerr end
    local raw = tostring(ciphertext)
    local dec, err
    if raw:sub(1, #AAD_PREFIX) == AAD_PREFIX then
        local aad = setting_aad(namespace, key_name)
        if not aad then return nil, "decrypt failed: setting identity is required" end
        dec, err = secret_cipher.open(raw:sub(#AAD_PREFIX + 1), k, aad)
    else
        dec, err = secret_cipher.open(raw, k)
    end
    if err then return nil, "decrypt failed: " .. tostring(err) end
    return dec
end

return M
