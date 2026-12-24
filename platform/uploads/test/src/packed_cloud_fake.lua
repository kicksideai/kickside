-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}
local objects = {}
local last_upload_type = nil
M.denied = errors.new({message = "native cloud denied", kind = errors.PERMISSION_DENIED, retryable = false})
M.failed = errors.new({message = "native download failure", kind = errors.UNAVAILABLE, retryable = true})
local sign_failure = false
function M.fail_sign(value) sign_failure = value end
local download_failure = false
function M.fail_download(value) download_failure = value end
local upload_failure = false
function M.fail_upload(value) upload_failure = value end
function M.count()
    local n = 0
    for _ in pairs(objects) do n = n + 1 end
    return n
end
function M.has_key(key) return objects[key] ~= nil end
function M.get_bytes(key) return objects[key] end
function M.last_upload_type() return last_upload_type end
function M.get(id)
    if id == "app:denied" then return nil, M.denied end
    local storage = {}
    function storage:upload_object(key, content)
        if upload_failure then return nil, M.failed end
        last_upload_type = type(content)
        if type(content) == "string" then
            objects[key] = content
            return true, nil
        end
        if content and content.read then
            local chunks = {}
            while true do
                local chunk, read_err = content:read(65536)
                if read_err then
                    if errors.is(read_err, errors.NOT_FOUND) then break end
                    return nil, read_err
                end
                if not chunk or #chunk == 0 then break end
                chunks[#chunks + 1] = chunk
            end
            objects[key] = table.concat(chunks)
            return true, nil
        end
        return nil, errors.new({message = "unsupported upload_object content", kind = errors.INVALID})
    end
    function storage:head_object(key)
        if not objects[key] then return nil, errors.new({message = "missing object", kind = errors.NOT_FOUND}) end
        return {size = #objects[key], etag = '"version"'}, nil
    end
    function storage:download_object(key, writer, options)
        if download_failure then return nil, M.failed end
        assert(options.if_match == '"version"')
        local bytes = objects[key]
        if options.range then
            local last = assert(tonumber(options.range:match("^bytes=0%-(%d+)$")))
            bytes = bytes:sub(1, last + 1)
        end
        return writer:write(bytes)
    end
    function storage:delete_objects(keys)
        for _, key in ipairs(keys) do objects[key] = nil end
        return true, nil
    end
    function storage:presigned_get_url(key, options)
        if sign_failure then return nil, M.failed end
        return "https://objects.example/" .. key .. "?expiration=" .. options.expiration, nil
    end
    function storage:release() end
    return storage, nil
end
return M
