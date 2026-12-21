-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Supervised service and only writer of the generated role entries. It runs one
-- pass at boot, after every registry commit it did not make and for every
-- request, and answers a request after its pass. A failed pass is logged and
-- returned to the request; the next commit, request or boot runs the next one.

local logger = require("logger"):named("kickside.security.scope_service")
local channel = require("channel")
local process = require("process")
local registry = require("registry")
local events = require("events")
local await = require("await")
local consts = require("security_consts")
local error_envelope = require("error_envelope")
local role_entries = require("role_entries")

local M = {}

local function migrations_applied(): (boolean?, error?)
    return await.wait({namespace = "kickside.security.migrations"})
end

local function exit_retryable(message: string, cause: error?): (nil, error)
    return nil, (errors.new({kind = errors.UNAVAILABLE, retryable = true, message = message,
        details = cause and {cause = error_envelope.encode(cause)} or nil}) :: error)
end

-- A caller that has left concerns that caller, never the service.
local function answer(message: any, err: error?): ()
    if type(message) ~= "table" or type(message.reply_pid) ~= "string" or type(message.reply_topic) ~= "string" then
        logger:warn("role entries request names no reply destination")
        return
    end
    local sent, send_err = process.send(message.reply_pid, message.reply_topic, err
        and {success = false, error = tostring(err), error_native = error_envelope.encode(err)} or {success = true})
    if not sent then
        logger:warn("role entries reply undelivered; the caller has left",
            {reply_pid = message.reply_pid, error = tostring(send_err)})
    end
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
    local registered, register_err = process.registry.register(consts.SCOPE_PROJECTION_TOPIC, nil, process.registry.LOCAL)
    if register_err or not registered then
        subscription:close()
        return exit_retryable("scope service name registration failed: " .. tostring(register_err), register_err)
    end
    local events_ch, commits = process.events(), subscription:channel()
    local requests = process.listen(consts.RECONCILE_TOPIC, { message = true })
    local ready, ready_err = migrations_ready()
    if ready_err or not ready then
        process.unlisten(requests)
        subscription:close()
        return exit_retryable("scope service migrations not applied: " .. tostring(ready_err), ready_err)
    end

    local left_at = nil
    local function pass(): error?
        local version, err, changed = project()
        left_at = version and version:id() or nil
        if err then
            logger:error("role entries pass failed", { error = err })
        elseif (changed or 0) > 0 then
            logger:info("role entries updated", { changed = changed })
        end
        return err
    end
    pass()
    while true do
        local result = channel.select({ events_ch:case_receive(), requests:case_receive(), commits:case_receive() })
        if result.channel == events_ch then
            local event = result.value
            if not event or event.kind == process.event.CANCEL then
                process.unlisten(requests)
                subscription:close()
                return
            end
            if event.kind == process.event.OUTDATED then
                -- Unread requests stay queued for the next generation.
                subscription:close()
                return process.upgrade()
            end
        elseif result.channel == requests then
            answer(result.value:payload():data(), pass())
        else
            local current = registry.current_version()
            if not left_at or not current or current:id() ~= left_at then pass() end
        end
    end
end

function M.main()
    return M.run({})
end

return M
