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
local security = require("security")
local provision = require("provision")
local logger = require("logger"):named("kickside.lifecycle")
local consts = require("lifecycle_consts")
local error_envelope = require("error_envelope")
local proc_supervisor = require("proc_supervisor")
local migration_await = require("migration_await")

local function response_error(field: string): error
    return errors.new({kind = errors.INTERNAL, retryable = false, message = "lifecycle boot response is invalid",
        details = {code = "lifecycle_boot_response", field = field}})
end

local function converge_page(actor: any, scope: any, continuation: table?): (table?, error?)
    local summary, err = provision.converge(actor, scope, continuation)
    if type(summary) ~= "table" then return nil, err or response_error("converge") end
    local skipped = type(summary.skipped) == "table" and #(summary.skipped :: { any }) or 0
    local deferred = tonumber(summary.deferred) or 0
    if (tonumber(summary.healed) or 0) > 0 or skipped > 0 or deferred > 0 then
        logger:info("declared-thread convergence", {checked = summary.checked, healed = summary.healed, deferred = deferred, skipped = skipped})
        for _, entry in ipairs((summary.skipped :: { any }) or {}) do
            local details = (entry.error or {}).details or {}
            logger:error("declared thread not convergeable", {
                component_id = entry.component_id, impl_id = entry.impl_id, reason = entry.reason,
                code = details.code, thread_id = details.thread_id, projection_id = details.projection_id,
                projection_kind = details.projection_kind, projection_key = details.projection_key,
                cursor_key = details.cursor_key,
            })
        end
    end
    return summary.continuation, err
end

local function report(err: error)
    logger:error("system lifecycle convergence failed", {reason = tostring(err), error_native = error_envelope.encode(err)})
end

local function converge_state(): (integer?, error?, table?)
    local actor = security.new_actor(consts.SYSTEM_ACTOR, {
        system = true,
        groups = { "system", "lifecycle" },
    })
    if not actor then
        return nil, response_error("actor"), nil
    end

    local scope, scope_err = security.named_scope(consts.SYSTEM_SCOPE)
    if scope_err then return nil, errors.wrap(scope_err, "system lifecycle scope unavailable"), nil end
    if not scope then return nil, response_error("scope"), nil end

    local ids, err = provision.ensure_system(actor, scope)
    if err then
        return nil, err, nil
    end

    if type(ids) ~= "table" then return nil, response_error("provision"), nil end
    logger:info("system lifecycle provisioned", { count = #ids })

    local continuation, converge_err = converge_page(actor, scope)
    if converge_err then return nil, converge_err, nil end
    return #ids, nil, continuation and {actor = actor, scope = scope, continuation = continuation} or nil
end

local READY, STOPPED, OUTDATED = "ready", "stopped", "outdated"

-- Registry publication precedes a hot install's migrations. The shared wait
-- answers once every migration of the convergence namespaces is applied; it
-- runs beside this loop, which keeps reading lifecycle events: CANCEL and
-- channel closure end boot, OUTDATED upgrades it. A wait that failed resumes at
-- its namespace, at once after its deadline and after a pause otherwise.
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
            if errors.is(result.err, errors.TIMEOUT) then
                start()
            else
                retry = time.after(tostring(consts.SCHEMA_RETRY_MS) .. "ms")
            end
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
    if opts_err or opts_ok ~= true then error(opts_err or response_error("options")) end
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
    if claimed ~= true then error(response_error("claim")) end

    logger:info("system lifecycle convergence awaits migrations")
    local schema = wait_for_schema(events)
    if schema == OUTDATED then return process.upgrade() end
    if schema == STOPPED then return { ok = true } end
    local count, converge_err, pending = converge_state()
    if converge_err then report(converge_err) end

    -- Resident from here: upgradable and parked on the events channel. A clean
    -- return on CANCEL or channel closure completes graceful shutdown; the
    -- supervisor sees no exit otherwise.
    logger:info("system lifecycle resident", { upgradable = opts_ok == true })
    while true do
        local cases = { events:case_receive() }
        local advance = pending and not converge_err and time.after("1ms") or nil
        local retry = (pending and converge_err) and time.after(tostring(consts.SCHEMA_RETRY_MS) .. "ms") or nil
        if advance then cases[#cases + 1] = advance:case_receive() end
        if retry then cases[#cases + 1] = retry:case_receive() end
        local selected = channel.select(cases)
        local ev = selected.value
        if selected.channel == events and (not selected.ok or (ev and (ev :: any).kind == process.event.CANCEL)) then
            if converge_err then error(converge_err) end
            return { ok = true, count = count }
        end
        if selected.channel == advance or selected.channel == retry then
            local continuation, err = converge_page(pending.actor, pending.scope, pending.continuation)
            converge_err = err
            if err then
                report(err)
                if not err:retryable() then pending = nil end
            elseif continuation then
                pending.continuation = continuation
            else
                pending = nil
            end
        elseif ev and (ev :: any).kind == process.event.OUTDATED then
            process.upgrade()
        end
    end
end

return { main = main }
