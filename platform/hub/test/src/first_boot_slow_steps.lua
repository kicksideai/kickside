-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local steps = require("steps")

local M = {}

function M.keeper(actor: string)
    return {
        installed = function() return {}, nil end,
        plan = function(args: table)
            return funcs.call("app:first_boot_slow_step_runner", { actor = actor, action = "plan", args = args })
        end,
        install = function(args: table)
            return funcs.call("app:first_boot_slow_step_runner", { actor = actor, action = "install", args = args })
        end,
        setup = function() return { success = true, ready = true, status = "ready" }, nil, nil end,
        removable = function() return false, nil end,
        uninstall = function() return nil, nil end,
    }
end

function M.cancellable(actor: string, stop: any, stopping: () -> boolean)
    if steps.cancellable then
        return steps.cancellable(actor, stop, stopping, "app:first_boot_slow_step_runner")
    end
    return M.keeper(actor)
end

return M
