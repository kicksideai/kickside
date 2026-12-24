-- boot: provisions the singleton system lifecycle thread and converges declared
-- component state, then stays resident as an upgradable process. Convergence
-- reads the schema of the installed code, so it runs only once every migration
-- in the namespaces that own the tables it reads is applied. The runtime
-- delivers OUTDATED at the registry commit, before a hot install's migrations
-- run; boot answers with process.upgrade(), and the upgraded code converges on
-- entry when the schema is already current. Otherwise it waits for the
-- migrations through the shared migration wait, which keeps lifecycle events
-- deliverable while it blocks.

local process = require("process")
local channel = require("channel")
local time = require("time")
local events_bus = require("events")
local converge = require("lifecycle_converge")
local logger = require("logger"):named("kickside.lifecycle")
local consts = require("lifecycle_consts")
local proc_supervisor = require("proc_supervisor")
local migration_await = require("migration_await")

local READY, STOPPED, OUTDATED = "ready", "stopped", "outdated"
local REGISTRY_SOURCE = "registry"
local REGISTRY_EVENT = "registry.commit"

local function drain_channel(ch: any): ()
    while true do
        local next_selected = channel.select({ ch:case_receive(), default = true })
        if next_selected.default or not next_selected.ok then
            return
        end
    end
end

-- Non-blocking check for a pending lifecycle event (CANCEL / closure / OUTDATED)
-- so an in-place boot upgrade or shutdown takes precedence over a simultaneous
-- registry.commit event on the same commit.
local function pending_lifecycle_event(events: any): string?
    while true do
        local selected = channel.select({ events:case_receive(), default = true })
        if selected.default then return nil end
        if not selected.ok then return STOPPED end
        local event = selected.value
        local kind = type(event) == "table" and (event :: any).kind or nil
        if kind == process.event.CANCEL then return STOPPED end
        if kind == process.event.OUTDATED then return OUTDATED end
    end
end

-- Registry publication precedes a hot install's migrations. The shared wait
-- answers once every migration of the convergence namespaces is applied; it
-- runs beside this loop, which keeps reading lifecycle events: CANCEL and
-- channel closure end boot, OUTDATED upgrades it. The wait continues while the
-- migrations are pending; a wait that failed resumes at its namespace after a pause.
local function wait_for_schema(events: any): string
    local cancel = channel.new(1)
    local answer = channel.new(1)
    local namespaces = consts.CONVERGE_SCHEMA
    local from = 1
    local retry: any = nil
    local function start()
        coroutine.spawn(function()
            for index = from, #namespaces do
                local ok, err = migration_await.wait({namespace = namespaces[index]},
                    {process = {events = function() return cancel end, event = process.event}})
                if not ok then
                    answer:send({index = index, err = err})
                    return
                end
            end
            answer:send({})
        end)
    end
    local function stop()
        cancel:send({kind = process.event.CANCEL})
    end
    start()
    while true do
        local cases = {events:case_receive(), answer:case_receive()}
        if retry then cases[#cases + 1] = retry:case_receive() end
        local selected = channel.select(cases)
        if selected.channel == answer then
            local result = selected.value
            if not result.err then return READY end
            from = result.index
            logger:error("system lifecycle migration wait failed", {namespace = namespaces[from], reason = tostring(result.err)})
            retry = time.after(tostring(consts.SCHEMA_RETRY_MS) .. "ms")
        elseif selected.channel == retry then
            retry = nil
            start()
        elseif not selected.ok then
            stop()
            return STOPPED
        else
            local event = selected.value
            local kind = type(event) == "table" and (event :: any).kind or nil
            if kind == process.event.CANCEL then
                stop()
                return STOPPED
            elseif kind == process.event.OUTDATED then
                stop()
                return OUTDATED
            end
        end
    end
end

local function main(_args: any): any
    -- A registry update can reach the process as soon as its singleton name is visible.
    local opts_ok, opts_err = process.set_options({ trap_links = true, upgradable = true })
    if opts_err or opts_ok ~= true then error(opts_err or converge.response_error("options")) end
    -- Claim the boot name before the first convergence. An upgrade keeps the
    -- PID and its registered name. A second boot stands by until the owning
    -- boot exits.
    local events = process.events()
    local claimed, stopped, claim_err, stop_kind = proc_supervisor.claim_singleton(consts.BOOT_NAME, events, { process = process })
    if claim_err then error(claim_err) end
    if stopped then
        if stop_kind == process.event.OUTDATED then return process.upgrade() end
        return { ok = true }
    end
    if claimed ~= true then error(converge.response_error("claim")) end

    -- Subscribe before the initial schema wait and convergence so a hot-install
    -- registry commit that lands during startup cannot be missed.
    local registry_sub, sub_err = events_bus.subscribe(REGISTRY_SOURCE, REGISTRY_EVENT)
    if sub_err then error(sub_err) end
    if not registry_sub then error(converge.response_error("registry_subscribe")) end
    local registry_ch = registry_sub:channel()
    if not registry_ch then
        registry_sub:close()
        error(converge.response_error("registry_channel"))
    end
    local function close_subscription(): ()
        if registry_sub then
            registry_sub:close()
            registry_sub = nil
        end
    end

    logger:info("system lifecycle convergence awaits migrations")
    local schema = wait_for_schema(events)
    if schema == OUTDATED then close_subscription(); return process.upgrade() end
    if schema == STOPPED then close_subscription(); return { ok = true } end
    local last_signature = converge.declaration_signature()
    local count, converge_err, pending = converge.state()
    if converge_err then converge.report(converge_err) end
    local reconcile_retry = false

    -- Resident from here: upgradable and parked on lifecycle + registry events.
    -- A clean return on CANCEL or channel closure completes graceful shutdown;
    -- the supervisor sees no exit otherwise.
    logger:info("system lifecycle resident", { upgradable = opts_ok == true })
    while true do
        local cases = { events:case_receive() }
        if registry_ch then cases[#cases + 1] = registry_ch:case_receive() end
        local advance = pending and not converge_err and time.after("1ms") or nil
        local retry = ((pending and converge_err) or reconcile_retry)
            and time.after(tostring(consts.SCHEMA_RETRY_MS) .. "ms") or nil
        if advance then cases[#cases + 1] = advance:case_receive() end
        if retry then cases[#cases + 1] = retry:case_receive() end
        local selected = channel.select(cases)
        local ev = selected.value
        if selected.channel == events and (not selected.ok or (ev and (ev :: any).kind == process.event.CANCEL)) then
            close_subscription()
            if converge_err then error(converge_err) end
            return { ok = true, count = count }
        end
        if selected.channel == events and ev and (ev :: any).kind == process.event.OUTDATED then
            close_subscription()
            return process.upgrade()
        end
        if selected.channel == registry_ch or (selected.channel == retry and reconcile_retry) then
            if selected.channel == registry_ch then
                if not selected.ok then
                    registry_ch = nil
                else
                    drain_channel(registry_ch)
                end
            end
            local urgent = pending_lifecycle_event(events)
            if urgent == OUTDATED then
                close_subscription()
                return process.upgrade()
            end
            if urgent == STOPPED then
                close_subscription()
                if converge_err then error(converge_err) end
                return { ok = true, count = count }
            end
            local current_signature = converge.declaration_signature()
            if reconcile_retry or current_signature == nil or current_signature ~= last_signature then
                reconcile_retry = false
                local next_schema = wait_for_schema(events)
                if next_schema == OUTDATED then
                    close_subscription()
                    return process.upgrade()
                end
                if next_schema == STOPPED then
                    close_subscription()
                    if converge_err then error(converge_err) end
                    return { ok = true, count = count }
                end
                local next_signature = converge.declaration_signature()
                local next_count, next_err, next_pending = converge.state()
                if next_count ~= nil then count = next_count end
                converge_err = next_err
                pending = next_pending
                if next_err then
                    converge.report(next_err)
                    if next_err:retryable() then
                        reconcile_retry = true
                    end
                else
                    last_signature = next_signature
                end
                logger:info("system lifecycle declarations converged", { count = count, failed = next_err ~= nil })
            end
        elseif selected.channel == advance or selected.channel == retry then
            local continuation, err = converge.page(pending.actor, pending.scope, pending.continuation)
            converge_err = err
            if err then
                converge.report(err)
                if not err:retryable() then pending = nil end
            elseif continuation then
                pending.continuation = continuation
            else
                pending = nil
            end
        end
    end
end

return { main = main }
