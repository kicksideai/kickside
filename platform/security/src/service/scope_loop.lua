-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Supervised service that keeps the generated role entries up to date. It runs
-- one pass at boot, one after every registry commit it did not make and one
-- after a write whose own pass failed. A failed pass ends the service with a
-- retryable error: the supervisor shows it to administrators as failed and
-- starts it again until a pass succeeds.

local logger = require("logger"):named("kickside.security.scope_service")
local channel = require("channel")
local process = require("process")
local registry = require("registry")
local events = require("events")
local await = require("await")
local error_envelope = require("error_envelope")
local role_entries = require("role_entries")
local consts = require("security_consts")

local M = {}

local function migrations_applied(): (boolean?, error?)
    return await.wait({namespace = "kickside.security.migrations"})
end

local function exit_retryable(message: string, cause: error?): (nil, error)
    return nil, (errors.new({kind = errors.UNAVAILABLE, retryable = true, message = message,
        details = cause and {cause = error_envelope.encode(cause)} or nil}) :: error)
end

function M.run(dependencies: any?)
    local deps = type(dependencies) == "table" and dependencies or {}
    local process = deps.process or process
    local project = deps.project or role_entries.project
    local migrations_ready = deps.migrations_ready or migrations_applied
    local opted, options_err = process.set_options({ upgradable = true })
    if options_err or not opted then
        return exit_retryable("scope service upgrade opt-in failed: " .. tostring(options_err), options_err)
    end
    -- The subscription precedes every pass, so a commit that conflicts with a
    -- pass arrives as the next event.
    local subscription, subscribe_err = events.subscribe("registry", "registry.commit")
    if subscribe_err or not subscription then
        return exit_retryable("scope service registry subscription failed: " .. tostring(subscribe_err), subscribe_err)
    end
    local failures, listen_err = process.listen(consts.PASS_FAILED)
    if listen_err or not failures then
        subscription:close()
        return exit_retryable("scope service cannot listen for failed passes: " .. tostring(listen_err), listen_err)
    end
    local events_ch, commits = process.events(), subscription:channel()
    local function close(): ()
        subscription:close()
        process.unlisten(failures)
    end
    -- The name precedes the boot pass: a write that does not find it is covered
    -- by that pass.
    local registered, register_err = process.registry.register(consts.ROLE_ENTRIES_SERVICE, nil, process.registry.LOCAL)
    if register_err or not registered then
        close()
        return exit_retryable("scope service name registration failed: " .. tostring(register_err), register_err)
    end
    local ready, ready_err = migrations_ready()
    if ready_err or not ready then
        close()
        return exit_retryable("scope service migrations not applied: " .. tostring(ready_err), ready_err)
    end

    local left_at = nil
    -- The commit a pass conflicts with arrives as the next event.
    local function pass(): error?
        local version, err, changed = project()
        left_at = version and version:id() or nil
        if err and not errors.is(err, errors.CONFLICT) then
            logger:error("role entries pass failed", { error = err })
            return err
        end
        if (changed or 0) > 0 then logger:info("role entries updated", { changed = changed }) end
        return nil
    end
    local function failed_pass(err: error)
        close()
        return exit_retryable("role entries for older modules are not up to date: " .. tostring(err), err)
    end
    local boot_err = pass()
    if boot_err then return failed_pass(boot_err) end
    while true do
        local result = channel.select({ events_ch:case_receive(), commits:case_receive(), failures:case_receive() })
        if result.channel == events_ch then
            local event = result.value
            if not event or event.kind == process.event.CANCEL then
                close()
                return
            end
            if event.kind == process.event.OUTDATED then
                close()
                return process.upgrade()
            end
        else
            local current = registry.current_version()
            if result.channel == failures or not left_at or not current or current:id() ~= left_at then
                local pass_err = pass()
                if pass_err then return failed_pass(pass_err) end
            end
        end
    end
end

function M.main()
    return M.run({})
end

return M
