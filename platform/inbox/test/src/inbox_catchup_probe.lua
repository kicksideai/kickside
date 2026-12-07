local contract = require("contract")
local security = require("security")
local component = require("component")

local M = {}

function M.run(): (any?, any?)
    local actor, scope = security.actor(), security.scope()
    if not actor or not scope then return nil, "authenticated actor and scope are required" end
    local thread_id = component.singleton_component_id(tostring(actor:id()), "kickside.inbox")
    if not thread_id then return nil, "inbox thread id is unavailable" end
    local definition, definition_err = contract.get("kickside.core:threads")
    if definition_err or not definition then return nil, definition_err or "threads contract is unavailable" end
    local threads, open_err = (definition :: any):with_actor(actor):with_scope(scope):open()
    if open_err or not threads then return nil, open_err or "threads contract did not open" end
    local observation, observe_err = threads:observe_projection({
        thread_id = thread_id, kind = "kickside.inbox:items", through = "head",
    })
    if observe_err then return nil, observe_err end
    local result, wait_err = threads:await_projection({thread_id = thread_id, token = observation.token})
    if wait_err then return nil, wait_err end
    if not result.covered then
        return nil, errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "Inbox projection is behind"})
    end
    return result, nil
end

return M
