local ctx = require("ctx")
local component = require("component")

local M = {}

function M.get_status(args: any): (any, string?)
    local component_id = ctx.get("component_id")
    if not component_id or component_id == "" then
        return nil, "component_id not in scope"
    end
    return { success = true, status = "connected" }, nil
end

-- The stub refuses the key REFUSED_KEY, read from the stored component.
M.REFUSED_KEY = "refused-key"

function M.test_connection(args: any): (any, error?)
    local id = ctx.get("component_id")
    local stored, read_err = component.get_private_context(id)
    if read_err then return nil, read_err end
    if stored.token == M.REFUSED_KEY then return { success = false, error = "key refused" }, nil end
    return { success = true }, nil
end

function M.discover_resources(args: any): (any, nil)
    return { success = true, resources = {} }, nil
end

function M.delete(args: any): (any, nil)
    return { success = true }, nil
end

function M.send_reply(args: any): (any, nil)
    return { ok = true }, nil
end

function M.update_reply(args: any): (any, nil)
    return { success = true }, nil
end

function M.send_status(args: any): (any, nil)
    return { success = true, rendered = false }, nil
end

return M
