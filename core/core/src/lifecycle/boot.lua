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
local converge = require("lifecycle_converge")
local logger = require("logger"):named("kickside.lifecycle")
local consts = require("lifecycle_consts")
local proc_supervisor = require("proc_supervisor")
local migration_await = require("migration_await")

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

    logger:info("system lifecycle convergence awaits migrations")
    local schema = wait_for_schema(events)
    if schema == OUTDATED then return process.upgrade() end
    if schema == STOPPED then return { ok = true } end
    local count, converge_err, pending = converge.state()
    if converge_err then converge.report(converge_err) end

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
        elseif ev and (ev :: any).kind == process.event.OUTDATED then
            process.upgrade()
        end
    end
end

return { main = main }
