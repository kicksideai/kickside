local security = require("security")
local execution_identity = require("execution_identity")

type Map = { [string]: any }

local function run(args: any): (Map?, error?)
    if security.can("manual.effect", "app:await_bot_effect") ~= true then
        return nil, (errors.new({ kind = errors.PERMISSION_DENIED, message = "effect authority is required" }) :: error)
    end
    local captured, capture_err = execution_identity.capture()
    if capture_err or not captured then
        return nil, capture_err or (errors.new({ kind = errors.INTERNAL, message = "execution identity unavailable" }) :: error)
    end
    local actor = security.actor()
    if not actor then
        return nil, (errors.new({ kind = errors.PERMISSION_DENIED, message = "actor is required" }) :: error)
    end
    local meta = actor:meta()
    local carried = type(meta) == "table" and (meta :: Map).execution_identity or nil
    if type(carried) ~= "table"
        or not execution_identity.same_principal(captured.principal, (carried :: Map).principal)
        or not execution_identity.same_principal(captured.authorized_by, (carried :: Map).authorized_by) then
        return nil, (errors.new({ kind = errors.INTERNAL, message = "captured identity differs from carried identity" }) :: error)
    end
    local input = type(args) == "table" and (args :: Map).input or {}
    return {
        actor_id = tostring(actor:id()),
        identity = carried,
        source = input,
    }, nil
end

return { run = run }
