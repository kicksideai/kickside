-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local funcs = require("funcs")
local time = require("time")
local hub_service = require("hub_service")
local planner = require("planner")
local required_setup = require("required_setup")
local installer = require("installer")

-- The Keeper calls behind the installer's per-module steps, shared by first boot and requested runs.
local M = {}

local DEFAULT_RUNNER = "kickside.hub.first_boot:step_runner"
local CANCEL_DRAIN_WAIT = "2s"

type Steps = {
    installed: () -> ({ [string]: boolean }?, unknown?),
    plan: (table) -> (installer.Plan?, unknown?),
    install: (table) -> (installer.InstallResult?, unknown?),
    setup: (string, string) -> (installer.SetupResult?, unknown?, unknown?),
    removable: (string) -> (boolean?, unknown?),
    uninstall: (table) -> (unknown?, unknown?),
}

local function canceled(): error
    return errors.new({ kind = errors.CANCELED, message = "first boot is stopping" })
end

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

-- cancellable runs each Keeper step through an async function frame and cancels
-- it as soon as stop closes, so service shutdown never waits out a slow Hub or
-- Keeper call.
function M.cancellable(actor: string, stop: any, stopping: () -> boolean, runner_id: string?): Steps
    local target = runner_id or DEFAULT_RUNNER
    local function invoke(action: string, args: unknown?, descriptor: string?, setup_action: string?): (unknown?, unknown?, unknown?)
        if stopping() then return nil, canceled(), nil end
        local future, start_err = funcs.async(target, {
            actor = actor,
            action = action,
            args = args,
            descriptor = descriptor,
            setup_action = setup_action,
        })
        if start_err or not future then
            return nil, start_err or errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                message = "first-boot step could not start" }), nil
        end
        local response = future:response()
        local picked = channel.select({ stop:case_receive(), response:case_receive() })
        if picked.channel == stop then
            future:cancel()
            local drain = time.after(CANCEL_DRAIN_WAIT)
            channel.select({ response:case_receive(), drain:case_receive() })
            return nil, canceled(), nil
        end
        if picked.ok == false or picked.value == nil then
            return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                message = "first-boot step response channel closed" }), nil
        end
        local data, data_err = picked.value:data()
        if data_err then return nil, data_err, nil end
        if type(data) ~= "table" then return data, nil, nil end
        local envelope = data :: { ok: boolean?, value: unknown?, err: unknown?, cause: unknown? }
        if action == "setup" then return envelope.value, envelope.err, envelope.cause end
        if envelope.ok == false then return nil, envelope.err, nil end
        return envelope.value, nil, nil
    end

    return {
        installed = function(): ({ [string]: boolean }?, unknown?)
            local value, err = invoke("installed")
            return value :: { [string]: boolean }?, err
        end,
        plan = function(args: table): (installer.Plan?, unknown?)
            local value, err = invoke("plan", args)
            return value :: installer.Plan?, err
        end,
        install = function(args: table): (installer.InstallResult?, unknown?)
            local value, err = invoke("install", args)
            return value :: installer.InstallResult?, err
        end,
        setup = function(descriptor: string, action: string): (installer.SetupResult?, unknown?, unknown?)
            local value, err, cause = invoke("setup", nil, descriptor, action)
            return value :: installer.SetupResult?, err, cause
        end,
        removable = function(component: string): (boolean?, unknown?)
            local value, err = invoke("removable", component)
            return value :: boolean?, err
        end,
        uninstall = function(args: table): (unknown?, unknown?)
            local value, err = invoke("uninstall", args)
            return value, err
        end,
    }
end

return M
