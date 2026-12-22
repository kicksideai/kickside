-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local steps = require("steps")
local failure = require("failure")

type Request = {
    actor: string,
    action: string,
    args: unknown?,
    descriptor: string?,
    setup_action: string?,
}

-- run executes one Keeper step in its own function frame so first boot can
-- cancel the frame immediately when the supervisor stops the service.
local function run(request: Request): (unknown?, unknown?)
    local keeper = steps.keeper(request.actor)
    local action = request.action
    if action == "setup" then
        local value, err, cause = keeper.setup(request.descriptor :: string, request.setup_action :: string)
        local cause_data: unknown? = cause
        if type(cause) == "userdata" then cause_data = failure.inspect(cause) end
        return { ok = err == nil, value = value, err = err, cause = cause_data }, nil
    end

    local value: unknown? = nil
    local err: unknown? = nil
    if action == "installed" then
        value, err = keeper.installed()
    elseif action == "plan" then
        value, err = keeper.plan(request.args :: table)
    elseif action == "install" then
        value, err = keeper.install(request.args :: table)
    elseif action == "removable" then
        value, err = keeper.removable(request.args :: string)
    elseif action == "uninstall" then
        value, err = keeper.uninstall(request.args :: table)
    else
        return nil, errors.new({ kind = errors.INVALID, message = "unknown first-boot step: " .. tostring(action) })
    end

    if type(err) == "userdata" then return nil, err end
    if err ~= nil then return { ok = false, err = err }, nil end
    return { ok = true, value = value }, nil
end

return { run = run }
