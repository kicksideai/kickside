-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local json = require("json")
local store = require("store")

local STORE_ID = "app:refusing_agent_store"

local function calls(key)
    local s, err = store.get(STORE_ID)
    if err then return nil, err end
    local count = s:get(key) or 0
    s:release()
    return count
end

-- Refuses the first REFUSALS calls of a KEY the way a provider without capacity does.
local function handler(args)
    local text = json.encode(args.messages)
    local refusals, key = text:match("REFUSALS=(%d+) KEY=([^;]+);")
    if not refusals or not key then
        return nil, errors.new({kind = errors.INVALID, message = "The prompt needs REFUSALS=<count> KEY=<key>;"})
    end
    local s, err = store.get(STORE_ID)
    if err then return nil, err end
    local count = (s:get(key) or 0) + 1
    local _, set_err = s:set(key, count)
    s:release()
    if set_err then return nil, set_err end
    if count <= tonumber(refusals) then
        return nil, errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "The model has no ready replica"})
    end
    return funcs.new():call("app:inline_agent_generate", args)
end

return {handler = handler, calls = calls}
