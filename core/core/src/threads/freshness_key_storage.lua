-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local base64 = require("base64")
local secrets = require("secrets_document")

local M = {}

function M.is_encrypted(stored: string): boolean
    return stored:sub(1, #secrets.PREFIX) == secrets.PREFIX
end

function M.decode_material(encoded: unknown): (string?, error?)
    if type(encoded) == "string" then
        local key, err = base64.decode(encoded)
        if not err and type(key) == "string" and #key == 32 then return key, nil end
    end
    return nil, errors.new({kind = errors.INTERNAL, message = "Core freshness key is malformed"})
end

function M.seal(id: string, key: string): (string?, error?)
    local encoded, err = base64.encode(key)
    if err then return nil, err end
    -- The key ID is the immutable identity authenticated by the storage codec.
    return secrets.encode(id, {core_freshness_key = encoded}, {{path = {"core_freshness_key"}, type = "string"}}, 0, id)
end

function M.open(id: string, stored: string): (string?, error?)
    local value, err = secrets.decode(id, stored, 0, id)
    if err then return nil, err end
    return M.decode_material(value.core_freshness_key)
end

return M
