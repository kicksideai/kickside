-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local channel = require("channel")
local process = require("process")
local time = require("time")
local logger = require("logger")
local installer = require("installer")
local state = require("state")
local hub_service = require("hub_service")
local planner = require("planner")
local required_setup = require("required_setup")
local failure = require("failure")
local workspace_setup = require("workspace_setup")
local migrations = require("migrations")

local log = logger:named("kickside.hub.first_boot")
local RETRY_FIRST_SECONDS = 10
local RETRY_MAX_SECONDS = 300
type RetryValue = table | boolean

local function main(): number
    local lifecycle = process.events()
    local stop = channel.new(0)
    local stopping = false
    coroutine.spawn(function()
        while true do
            local event, open = lifecycle:receive()
            if not open or (type(event) == "table" and event.kind == process.event.CANCEL) then
                stopping = true
                stop:close()
                return
            end
        end
    end)

    local function retry(operation: () -> (RetryValue?, unknown?, string?)): (RetryValue?, unknown?)
        local delay = RETRY_FIRST_SECONDS
        while true do
            local result, err, retry_message = operation()
            if not retry_message then return result, err end
            if not stopping then
                log:warn("first boot will try again", { message = retry_message, delay_seconds = delay })
                local timer = time.after(tostring(delay) .. "s")
                channel.select({ stop:case_receive(), timer:case_receive() })
            end
            if stopping then return nil, errors.new({ kind = errors.CANCELED, message = "first boot is stopping" }) end
            delay = math.min(delay * 2, RETRY_MAX_SECONDS)
        end
    end

    local actor = "kickside.hub.first_boot:installer"
    local deps: installer.Dependencies = {
        env_modules = function(): (unknown, unknown?)
            return env.get("kickside.hub.first_boot:install_modules")
        end,
        read_state = function(): (table?, unknown?)
            local value, read_err = retry(function()
                local stored, err = state.read()
                local pending = failure.temporary(failure.inspect(err))
                return stored, err, pending and "Reading first-boot state." or nil
            end)
            return type(value) == "table" and value or nil, read_err
        end,
        write_state = function(value: installer.Run): (boolean, unknown?)
            value.updated_at = time.now():utc():format_rfc3339()
            local written, write_err = retry(function()
                local ok, err = state.write(value :: table)
                local pending = failure.temporary(failure.inspect(err))
                return ok, err, pending and "Recording first-boot progress." or nil
            end)
            return written == true, write_err
        end,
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
        now = function(): number return time.now():unix() end,
        stopping = function() return stopping end,
    }
    -- Whether first-run is a root of this deployment that no other root needs, which is what Keeper can uninstall.
    local function setup_removable(): (boolean?, unknown?)
        local inventory, list_err = hub_service.list_dependencies({ component = workspace_setup.COMPONENT,
            include_entries = false, include_migrations = false })
        if not inventory then return nil, list_err end
        local root = (inventory.dependencies or {})[1]
        return root ~= nil and root.used_by_count == 0, nil
    end
    local function uninstall(args: table): (unknown?, unknown?)
        return hub_service.uninstall(args, { actor_id = actor })
    end
    local migrated, migrated_err = migrations.ready()
    if migrated_err or not migrated then
        error(migrated_err or errors.new({ kind = errors.UNAVAILABLE, message = "first boot migrations not applied" }))
    end
    local _, setup_err = retry(function()
        local err = workspace_setup.ensure(workspace_setup.needed, deps.plan, deps.install)
        local pending = failure.temporary(failure.inspect(err))
        return err == nil, err, pending and "Installing workspace setup." or nil
    end)
    if setup_err then
        if failure.inspect(setup_err).kind == errors.CANCELED then return 0 end
        error(setup_err)
    end
    -- The chosen modules install whether or not the ended setup could be removed; a refused removal fails the service at its end.
    local _, removal_err = retry(function()
        local err = workspace_setup.remove(workspace_setup.ended, setup_removable, uninstall)
        local pending = failure.temporary(failure.inspect(err))
        return err == nil, err, pending and "Removing workspace setup." or nil
    end)
    if removal_err then
        local cause = failure.inspect(removal_err)
        if cause.kind == errors.CANCELED then return 0 end
        log:warn("workspace setup was not removed", { kind = cause.kind, code = cause.code })
    end
    local result, err = retry(function()
        local result, err = installer.run(deps)
        local pending = result and result.retryable == true
        local reviewing = result and installer.needs_review(result)
        local message = pending and "Retrying pending module work."
            or (reviewing and "Checking whether module setup has been resolved." or nil)
        return result :: table?, err, message
    end)
    local terminal = type(result) == "table" and result :: installer.Run or nil
    if err then
        local cause = failure.inspect(err)
        if cause.kind == errors.CANCELED then return 0 end
        log:warn("first boot module install did not finish", { kind = cause.kind, code = cause.code })
        error(err)
    elseif terminal and terminal.status == "failed" then
        log:warn("first boot module install needs review", { message = terminal.message })
    elseif terminal and terminal.status ~= "none" then
        log:info("first boot module install finished", { status = terminal.status })
    end
    if removal_err then error(removal_err) end
    return 0
end

return { main = main }
