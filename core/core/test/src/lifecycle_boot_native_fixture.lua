local process = require("process")
local channel = require("channel")
local M = {event = process.event, registry = {CONSISTENT = process.registry.CONSISTENT}}
local function hit(name: string): () M.calls[name] = (M.calls[name] or 0) + 1 end
function M.reset(stage: string, source: error?, override: any?, pending: boolean?): ()
    M.stage, M.source, M.override, M.pending = stage, source, override, pending == true
    M.calls, M.ledger, M.exclusion_errors, M.exclusion_finish, M.events_ch, M.pages = {}, nil, nil, false, nil, nil
    M.registry_ch, M.auto_finish, M.on_converge, M.on_provision, M.provision_errors = nil, true, nil, nil, nil
    M.system_decls = { { impl_id = "kickside.core.lifecycle:system_lifecycle", class = "lifecycle", scope = "system", grants = {}, projections = {} } }
    M.kind_decls = {}
end
function M.set_declarations(system_decls: { any }, kind_decls: { any }?): ()
    M.system_decls = system_decls
    M.kind_decls = kind_decls or {}
end
function M.declarations(): { any }
    return M.system_decls or {}
end
function M.declared_kinds(): { any }
    return M.kind_decls or {}
end
function M.emit_registry_commit(): ()
    if M.registry_ch then M.registry_ch:send({ kind = "registry.commit" }) end
end
function M.registry_subscribe(_source: string, _kind: string): (any, error?)
    hit("registry_subscribe")
    if M.stage == "registry_subscribe" then M.finish(); return M.override, M.source end
    M.registry_ch = channel.new(16)
    return {
        channel = function() return M.registry_ch end,
        close = function() hit("registry_close"); return true, nil end,
    }, nil
end
-- Scripts successive migration waits: "unavailable" fails the wait to start,
-- "applied" answers.
function M.script_ledger(reads: { string }): () M.ledger = reads end
-- Scripts successive convergence exclusion register attempts (nil entry succeeds).
function M.script_exclusion(errs: { error? }, finish_on_error: boolean?): ()
    M.exclusion_errors = errs
    M.exclusion_finish = finish_on_error == true
end
-- A closed events channel ends the resident loop the way runtime channel closure does.
function M.finish(): () if M.events_ch then M.events_ch:close() end end
local function response(name: string, value: any): (any, error?)
    hit(name)
    if M.stage == name then M.finish(); return M.override, M.source end
    return value, nil
end
function M.new_actor(...): any hit("actor"); return {} end
function M.named_scope(...): (any, error?) return response("scope", {}) end
function M.ensure_system(...): (any, error?)
    hit("provision")
    if M.provision_errors then
        local err = M.provision_errors[M.calls.provision]
        if err then return nil, err end
    end
    if M.stage == "provision" then M.finish(); return M.override, M.source end
    if M.on_provision then M.on_provision(M.calls.provision) end
    return {"system"}, nil
end
function M.converge(_actor: any, _scope: any, continuation: table?): (any, error?)
    local pages: any = M.pages
    if pages then
        local calls: any = M.calls
        local step = (tonumber(calls.converge) or 0) + 1
        pages[step] = continuation
        if step == 1 then
            return response("converge", {checked = 1, healed = 0, skipped = {}, continuation = {after = 256}})
        end
    end
    if M.on_converge then
        M.on_converge((tonumber(M.calls.converge) or 0) + 1)
    elseif M.auto_finish then
        M.finish()
    end
    return response("converge", {checked = 1, healed = 0, skipped = {}})
end
function M.set_options(opts: table): (any, error?)
    if opts.trap_links ~= true or opts.upgradable ~= true then error(errors.new({kind = errors.INTERNAL, retryable = false, message = "boot fixture requires lifecycle options"})) end
    return response("options", true)
end
function M.events(): any
    hit("events")
    M.events_ch = channel.new()
    return M.events_ch
end
-- The migration wait of one namespace. A pending migration holds it until the
-- boot's cancel arrives, after the events channel closes.
function M.wait(_options: any, deps: any): (boolean?, error?)
    hit("migrations")
    if M.pending then
        M.finish()
        deps.process.events():receive()
        return nil, errors.new({kind = errors.CANCELED, message = "migration wait cancelled"})
    end
    local read = M.ledger and M.ledger[M.calls.migrations] or "applied"
    if read == "unavailable" then
        return nil, errors.new({kind = errors.UNAVAILABLE, retryable = true, message = "migration wait could not start"})
    end
    return true, nil
end
-- The convergence exclusion name is counted apart from the boot name.
local function name_hit(name: string): string return string.find(name, "convergence", 1, true) and "exclusion" or "register" end
function M.registry.register(_name: string, _pid: any, _scope: any): (boolean?, error?)
    local key = name_hit(_name)
    hit(key)
    if key == "exclusion" and M.exclusion_errors then
        local err = M.exclusion_errors[M.calls.exclusion]
        if err then
            if M.exclusion_finish then M.finish() end
            return nil, err
        end
    end
    return true, nil
end
function M.registry.unregister(_name: string, _scope: any): (boolean?, error?) hit("un" .. name_hit(_name)); return true, nil end
function M.registry.lookup(_name: string, _scope: any): (any, error?) return nil, errors.new({kind = errors.NOT_FOUND, message = "name is free"}) end
return M
