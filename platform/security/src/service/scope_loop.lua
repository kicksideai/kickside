-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Supervised service that projects DB-backed custom scopes into security.scope
-- descriptors and native policy groups. The DB is authoritative. Registry commits
-- reconcile module updates; admin save/delete requests acknowledge their projection.

local logger = require("logger"):named("kickside.security.scope_service")
local channel = require("channel")
local process = require("process")
local time = require("time")
local pg = require("pg")
local consts = require("security_consts")
local projection = require("scope_projection")
local group_sets = require("group_sets")
local registry = require("registry")
local events = require("events")
local error_envelope = require("error_envelope")
local await = require("await")

local M = {}

local MIGRATIONS_NAMESPACE = "kickside.security.migrations"
local PG_SCOPE = "kickside.security.service:scope_changes"
local PG_GROUP = "kickside.security.projectors"
local PG_SYNC_TOPIC = "kickside.security.scope.sync"

local function migrations_applied(): (boolean?, error?)
    return await.wait({namespace = MIGRATIONS_NAMESPACE})
end

-- The service exits with a retryable error only when it cannot start serving.
local function exit_retryable(message: string, cause: error?): (nil, error)
    return nil, (errors.new({kind = errors.UNAVAILABLE, retryable = true, message = message,
        details = cause and {cause = error_envelope.encode(cause)} or nil}) :: error)
end

local function failed_reply(err: error): { [string]: any }
    return {success = false, error = tostring(err), error_native = error_envelope.encode(err)}
end

-- A request names its reply destination; its caller may have left by the time
-- the projection completes, which concerns that caller, never the service.
local function reply_to(message: any, reply: { [string]: any }): ()
    local sent, send_err = process.send(message.reply_pid, message.reply_topic, reply)
    if not sent then
        logger:warn("scope reconcile reply undelivered; the requesting caller has left", {
            reply_pid = message.reply_pid, error = tostring(send_err), success = reply.success })
    end
end

function M.run(dependencies: any?)
    local deps = type(dependencies) == "table" and dependencies or {}
    local migrations_ready = deps.migrations_ready or migrations_applied
    local projection = deps.projection or projection
    local events = deps.events or events
    local process = deps.process or process
    local channel = deps.channel or channel
    local opted, options_err = process.set_options({ upgradable = true })
    if options_err or not opted then
        return exit_retryable("scope projection upgrade opt-in failed: " .. tostring(options_err), options_err)
    end
    local subscription, subscribe_err = events.subscribe("registry", "registry.commit")
    if subscribe_err or not subscription then
        return exit_retryable("scope registry subscription failed: " .. tostring(subscribe_err), subscribe_err)
    end
    local registry_ch = subscription:channel()
    local registered, register_err = process.registry.register(consts.SCOPE_PROJECTION_TOPIC, nil, process.registry.LOCAL)
    if register_err or not registered then
        subscription:close()
        return exit_retryable("scope projection name registration failed: " .. tostring(register_err), register_err)
    end
    local events_ch = process.events()
    local msg_ch = process.listen(consts.RECONCILE_TOPIC, { message = true })
    local pg_mod = deps.pg or pg
    local pg_scope: any = nil
    local pg_membership: any = nil
    local sync_ch: any = nil
    if pg_mod and type(pg_mod.open) == "function" then
        local opened, pg_err = pg_mod.open(PG_SCOPE)
        if opened and not pg_err then
            local joined, jerr = opened:join(PG_GROUP)
            if joined and not jerr then
                pg_scope = opened
                sync_ch = process.listen(PG_SYNC_TOPIC)
                local mon, _, merr = opened:monitor(PG_GROUP)
                if mon and not merr then pg_membership = mon end
            else
                opened:release()
                logger:warn("scope projection pg join failed; peer sync degraded", { error = tostring(jerr) })
            end
        else
            logger:debug("scope projection pg scope unavailable", { error = tostring(pg_err) })
        end
    end
    local function cleanup_pg()
        if pg_membership then pcall(function() pg_membership:close() end); pg_membership = nil end
        if sync_ch then pcall(process.unlisten, sync_ch); sync_ch = nil end
        if pg_scope then
            pcall(function() pg_scope:leave(PG_GROUP) end)
            pcall(function() pg_scope:release() end)
            pg_scope = nil
        end
    end
    local ready, ready_err = migrations_ready()
    if ready_err or not ready then
        cleanup_pg()
        process.unlisten(msg_ch)
        subscription:close()
        return exit_retryable("scope projection migrations not applied: " .. tostring(ready_err), ready_err)
    end
    logger:info("scope projection service starting after bootloader completion; reconciling at boot")
    -- The subscription precedes every pass, so a commit that conflicts with a
    -- pass arrives as the next registry event and is projected then. A failed
    -- pass returns its error to the requests it answers; the service keeps
    -- serving, so every request reaches a pass.
    local _, err, projected = projection.reconcile()
    if err then
        projected = nil
        logger:error("boot reconcile failed", { error = err })
    end

    local self_pid = type(process.pid) == "function" and tostring(process.pid()) or ""
    while true do
        local select_cases = {
            events_ch:case_receive(),
            msg_ch:case_receive(),
            registry_ch:case_receive(),
        }
        if sync_ch then select_cases[#select_cases + 1] = sync_ch:case_receive() end
        if pg_membership then select_cases[#select_cases + 1] = pg_membership:channel():case_receive() end
        local result = channel.select(select_cases)
        if result.channel == events_ch then
            local event = result.value
            if event.kind == process.event.CANCEL or event.kind == process.event.OUTDATED then
                cleanup_pg()
                subscription:close()
                -- Upgrade keeps unread requests for the next generation; an explicit unlisten discards them.
                if event.kind == process.event.OUTDATED then return process.upgrade() end
                process.unlisten(msg_ch)
                logger:info("scope projection service stopping")
                return
            end
        elseif sync_ch and result.channel == sync_ch then
            local notice = result.value
            if type(notice) == "table" and tostring(notice.origin or "") ~= self_pid then
                local _, peer_err, peer_applied = projection.reconcile(nil, notice.scope_slugs)
                if peer_err then
                    projected = nil
                    logger:error("peer scope sync reconcile failed", { error = peer_err })
                elseif peer_applied then
                    projected = peer_applied
                end
            end
        elseif pg_membership and result.channel == pg_membership:channel() then
            local ev = result.value
            if type(ev) == "table" and ev.kind == "member.joined" then
                local _, join_err, join_applied = projection.reconcile()
                if join_err then
                    projected = nil
                    logger:error("member.joined scope reconcile failed", { error = join_err })
                elseif join_applied then
                    projected = join_applied
                end
            end
        else
            -- One projection pass answers every request and commit queued so far:
            -- the pass starts after each of them arrived, so it reflects them all.
            local requests = {}
            local function take(selected: any): ()
                if selected.channel == msg_ch then
                    requests[#requests + 1] = selected.value:payload():data()
                end
            end
            take(result)
            -- Queued messages reach their channels only when this process yields,
            -- so the drain waits on the shortest timer: every queued message is
            -- taken first, and the timer ends the drain once none remain.
            while true do
                local drained, timer_err = time.after("1ms")
                if timer_err or not drained then
                    process.unlisten(msg_ch)
                    subscription:close()
                    return exit_retryable("scope request drain timer failed: " .. tostring(timer_err), timer_err)
                end
                local queued = channel.select({ msg_ch:case_receive(), registry_ch:case_receive(), drained:case_receive() })
                if queued.channel == drained then break end
                take(queued)
            end

            local answered, fences, scope_slugs = {}, {}, {}
            for _, message in ipairs(requests) do
                if type(message) ~= "table" or type(message.reply_pid) ~= "string" or type(message.reply_topic) ~= "string" then
                    logger:warn("scope reconcile request rejected: it names no reply destination")
                elseif message.plan == true then
                    local planned, plan_err = projection.plan(message.planned)
                    if plan_err then
                        reply_to(message, failed_reply(plan_err))
                    else
                        reply_to(message, { success = true, ops = planned.ops, deferred = planned.deferred })
                    end
                elseif message.groups ~= nil then
                    local set, set_err = projection.group_set(message.groups)
                    if not set then
                        reply_to(message, failed_reply(set_err))
                    elseif set.current then
                        reply_to(message, { success = true, created = 0, updated = 0, deleted = 0, scope_name = set.scope_name })
                    else
                        local _, save_err = group_sets.save(message.groups)
                        if save_err then
                            reply_to(message, failed_reply(save_err))
                        else
                            answered[#answered + 1] = { message = message, scope_name = set.scope_name,
                                require_pass = true }
                        end
                    end
                else
                    for _, group in ipairs(message.fence_groups or {}) do fences[#fences + 1] = group end
                    if type(message.slug) == "string" and message.slug ~= "" then
                        scope_slugs[#scope_slugs + 1] = message.slug
                    end
                    -- Registry-only callers with a committed-version receipt
                    -- may acknowledge the event-driven pass that already
                    -- reached the current registry version. All DB-backed,
                    -- group-set, and unmarked requests still require a pass.
                    local source = message.source
                    local registry_barrier = (source == "registry.observer" or source == "security.delegation")
                        and type(message.observed_registry_version) == "string"
                        and message.observed_registry_version ~= ""
                    answered[#answered + 1] = { message = message, require_pass = not registry_barrier }
                end
            end
            -- A commit this service applied itself needs no further pass.
            local needs_pass = not projected or #fences > 0
            for _, pending in ipairs(answered) do
                if pending.require_pass then needs_pass = true; break end
            end
            if not needs_pass then
                local current, version_err = registry.current_version()
                needs_pass = version_err ~= nil or not current or current:id() ~= projected:id()
            end
            local stats = {created = 0, updated = 0, deleted = 0}
            local rerr
            local applied
            if needs_pass then
                stats, rerr, applied = projection.reconcile(fences, scope_slugs)
            end
            if rerr then
                projected = nil
                logger:error("reconcile failed", { error = rerr })
            elseif applied then
                projected = applied
            end
            if not rerr and pg_scope and #answered > 0 then
                local should_sync = (stats.created or 0) + (stats.updated or 0) + (stats.deleted or 0) > 0
                if not should_sync then
                    for _, pending in ipairs(answered) do
                        if pending.require_pass then should_sync = true; break end
                    end
                end
                if should_sync then
                    local _, berr = pg_scope:broadcast(PG_GROUP, PG_SYNC_TOPIC, {
                        origin = self_pid,
                        scope_slugs = #scope_slugs > 0 and scope_slugs or nil,
                    })
                    if berr then
                        logger:warn("scope projection peer broadcast failed", { error = tostring(berr) })
                    end
                end
            end
            for _, pending in ipairs(answered) do
                if rerr then
                    reply_to(pending.message, failed_reply(rerr))
                else
                    reply_to(pending.message, { success = true, created = stats.created, updated = stats.updated,
                        deleted = stats.deleted, scope_name = pending.scope_name })
                end
            end
        end
    end
end

function M.main()
    return M.run({})
end

return M
