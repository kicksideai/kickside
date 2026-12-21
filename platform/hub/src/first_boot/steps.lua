-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local hub_service = require("hub_service")
local planner = require("planner")
local required_setup = require("required_setup")
local installer = require("installer")

-- The Keeper calls behind the installer's per-module steps, shared by first boot and requested runs.
local M = {}

type Steps = {
    installed: () -> ({ [string]: boolean }?, unknown?),
    plan: (table) -> (installer.Plan?, unknown?),
    install: (table) -> (installer.InstallResult?, unknown?),
    setup: (string, string) -> (installer.SetupResult?, unknown?, unknown?),
    removable: (string) -> (boolean?, unknown?),
    uninstall: (table) -> (unknown?, unknown?),
}

-- keeper answers the steps that install as actor.
function M.keeper(actor: string): Steps
    return {
        installed = function(): ({ [string]: boolean }?, unknown?)
            local inventory, list_err = hub_service.list_dependencies({ include_entries = false, include_migrations = false })
            if not inventory then return nil, list_err end
            local set: { [string]: boolean } = {}
            for _, dependency in ipairs(inventory.dependencies or {}) do
                if dependency.component then set[dependency.component] = true end
            end
            for _, module in ipairs(inventory.modules or {}) do
                if module.name then set[module.name] = true end
            end
            return set
        end,
        plan = function(args: table): (installer.Plan?, unknown?)
            local plan, err = planner.plan_install(args)
            return plan :: installer.Plan?, err
        end,
        install = function(args: table): (installer.InstallResult?, unknown?)
            local result, err = hub_service.install(args, { actor_id = actor })
            return result :: installer.InstallResult?, err
        end,
        setup = function(descriptor: string, action: string): (installer.SetupResult?, unknown?, unknown?)
            local result, err, cause = required_setup.invoke(descriptor, action)
            return result :: installer.SetupResult?, err, cause
        end,
        -- Whether the component is a root of this deployment that no other root needs, which is what Keeper can uninstall.
        removable = function(component: string): (boolean?, unknown?)
            local inventory, list_err = hub_service.list_dependencies({ component = component,
                include_entries = false, include_migrations = false })
            if not inventory then return nil, list_err end
            local root = (inventory.dependencies or {})[1]
            return root ~= nil and root.used_by_count == 0, nil
        end,
        uninstall = function(args: table): (unknown?, unknown?)
            return hub_service.uninstall(args, { actor_id = actor })
        end,
    }
end

return M
