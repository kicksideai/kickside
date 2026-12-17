-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

-- Test-only probe that runs the chat-start agent list handler under the calling
-- actor against the real component service and agent resolver, and returns the
-- status and body the endpoint writes.

local http = require("http")
local list_agents = require("list_agents")

local function run(args: any): any
    args = type(args) == "table" and args or {}
    local query = type(args.query) == "table" and args.query or {}
    local status = http.STATUS.OK
    local body: any = nil
    local response = {
        set_content_type = function() end,
        set_header = function() end,
        set_status = function(_, value) status = value end,
        write_json = function(_, value) body = value end,
    }
    local request = {
        query = function(_, name) return query[name] end,
        param = function() return nil end,
    }
    local instance = list_agents.new({
        http = { request = function() return request end, response = function() return response end,
            CONTENT = http.CONTENT, STATUS = http.STATUS },
    })
    instance.handler()
    return { status = status, body = body }
end

return { run = run }
