-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

local function invalid(message: string): any
    return errors.new({ message = message, kind = errors.INVALID, retryable = false,
        details = {code = "invalid_storage_path"} })
end

function M.parse(storage_id: string, path: any): (any?, any?)
    if type(path) ~= "string" then return nil, invalid("Storage path must be a string") end
    local separator = path:find("://", 1, true)
    if not separator then
        return { scheme = "fs", authority = storage_id, key = path }, nil
    end
    local scheme = path:sub(1, separator - 1)
    if scheme ~= "fs" and scheme ~= "s3" then
        return nil, invalid("Unsupported storage scheme: " .. scheme)
    end
    local slash = path:find("/", separator + 3, true)
    if not slash or slash == separator + 3 or slash == #path then
        return nil, invalid("Packed storage path requires an entry id and path")
    end
    return {
        scheme = scheme,
        authority = path:sub(separator + 3, slash - 1),
        key = path:sub(slash + 1),
    }, nil
end

-- The stored path with another object key under the same storage authority.
function M.at_key(path: any, key: any): any
    if type(key) ~= "string" or key == "" then return path end
    local authority = type(path) == "string" and path:match("^.-://[^/]+/") or nil
    return authority and (authority .. key) or key
end

function M.packed(location: any): string
    return location.scheme .. "://" .. location.authority .. "/" .. location.key
end

return M
