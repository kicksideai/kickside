-- Event-driven maintenance owner. The constructed dependencies keep process
-- ordering testable without replacing mutable production module state.
local time = require("time")
local channel = require("channel")
local logger = require("logger")
local funcs = require("funcs")
local process = require("process")
local registry_events = require("events")
local pg = require("pg")
local registry = require("registry")
local policy = require("policy")
local run_time = require("run_time")
local schedule = require("maintenance_schedule")
local maintenance_wake = require("maintenance_wake")
local migration_await = require("migration_await")

local M = {}

local SETTINGS_CHANGES_SCOPE = "kickside.settings:changes"
local SETTINGS_CHANGE_SUBSCRIBERS = "kickside.settings.subscribers"
local SETTINGS_CHANGE_TOPIC = "kickside.settings.changed"

-- Cursors persisted in the singleton owner process across worker dispatches.
type OrphanCursor = { handler_index: integer, after: string }
type CountCapCursor = { terminal_runs: integer, workflow_id: string }

local function retry_deadline(time_module: any, settings: any): string
    return (time_module.now():utc():add((settings :: any).completion_initial_ms * time_module.MILLISECOND)
        :format(time_module.RFC3339))
end

local MIGRATIONS_NAMESPACE = "kickside.workflows.migrations"

local function migrations_applied(): (boolean?, error?)
    return migration_await.wait({ namespace = MIGRATIONS_NAMESPACE })
end

local function run(dependencies: any): ()
    local clock = dependencies.time or time
    local select = dependencies.channel or channel
    local log = (dependencies.logger or logger):named("workflows.runs.maintenance")
    local calls = dependencies.funcs or funcs
    local proc = dependencies.process or process
    local events = dependencies.registry_events or registry_events
    local reg = dependencies.registry or registry
    local pg_mod = dependencies.pg or pg
    local owner_policy = dependencies.policy or policy
    local runtime_time = dependencies.run_time or run_time
    local deadlines = dependencies.schedule or schedule
    local wake = dependencies.maintenance_wake or maintenance_wake
    local migrations_ready = dependencies.migrations_ready or migrations_applied

    local subscription, subscribe_err = events.subscribe("registry", "registry.commit")
    if subscribe_err or not subscription then
        error("workflow maintenance registry subscription unavailable: " .. tostring(subscribe_err), 0)
    end
    local registry_channel = (subscription :: any):channel()
    local registered, register_err, cancelled = wake.register()
    if cancelled then
        subscription:close()
        return
    end
    if register_err or not registered then
        error("workflow maintenance process registration failed: " .. tostring(register_err), 0)
    end

    local ready, ready_err = migrations_ready()
    if ready_err or not ready then
        subscription:close()
        error("workflow maintenance migrations not applied: " .. tostring(ready_err), 0)
    end

    local inbox = proc.inbox()
    local process_events = proc.events()
    local settings_scope: any = nil
    local settings_ch: any = nil
    local settings_retry_at: string? = nil

    local function unsubscribe_settings_changes(): ()
        if settings_ch ~= nil and type(proc.unlisten) == "function" then
            proc.unlisten(settings_ch)
        end
        settings_ch = nil
        if settings_scope ~= nil then
            local scope: any = settings_scope
            settings_scope = nil
            if type(scope.leave) == "function" then
                scope:leave(SETTINGS_CHANGE_SUBSCRIBERS)
            end
            if type(scope.release) == "function" then
                scope:release()
            end
        end
    end

    local function arm_settings_retry(): ()
        local settings, settings_err = owner_policy.policy()
        if settings_err or not settings then
            settings_retry_at = retry_deadline(clock, { completion_initial_ms = 5000 })
            return
        end
        settings_retry_at = retry_deadline(clock, settings)
    end

    local function subscribe_settings_changes(): (boolean, boolean)
        local scope_entry, lookup_err = reg.get(SETTINGS_CHANGES_SCOPE)
        if lookup_err then
            if not errors.is(lookup_err, errors.NOT_FOUND) then
                log:warn("workflow maintenance settings change scope lookup failed", {
                    scope = SETTINGS_CHANGES_SCOPE,
                    error = tostring(lookup_err),
                })
            end
            unsubscribe_settings_changes()
            settings_retry_at = nil
            return false, false
        end
        if not scope_entry then
            unsubscribe_settings_changes()
            settings_retry_at = nil
            return false, false
        end
        if settings_scope ~= nil and settings_ch ~= nil then
            settings_retry_at = nil
            return true, false
        end
        -- Clear any stale partial state before opening a fresh scope handle.
        if settings_scope ~= nil or settings_ch ~= nil then
            unsubscribe_settings_changes()
        end
        local scope, open_err = pg_mod.open(SETTINGS_CHANGES_SCOPE)
        if open_err or not scope then
            log:warn("workflow maintenance settings change scope open failed", {
                scope = SETTINGS_CHANGES_SCOPE,
                error = tostring(open_err or "nil scope"),
            })
            return false, true
        end
        local _, join_err = (scope :: any):join(SETTINGS_CHANGE_SUBSCRIBERS)
        if join_err then
            log:warn("workflow maintenance settings change subscription failed", {
                scope = SETTINGS_CHANGES_SCOPE,
                group = SETTINGS_CHANGE_SUBSCRIBERS,
                error = tostring(join_err),
            })
            if type((scope :: any).release) == "function" then
                (scope :: any):release()
            end
            return false, true
        end
        local listen_ok, ch_or_err = pcall(proc.listen, SETTINGS_CHANGE_TOPIC)
        if not listen_ok or ch_or_err == nil then
            log:warn("workflow maintenance settings change listener failed", {
                scope = SETTINGS_CHANGES_SCOPE,
                topic = SETTINGS_CHANGE_TOPIC,
                error = listen_ok and "nil listener channel" or tostring(ch_or_err),
            })
            if type((scope :: any).leave) == "function" then
                (scope :: any):leave(SETTINGS_CHANGE_SUBSCRIBERS)
            end
            if type((scope :: any).release) == "function" then
                (scope :: any):release()
            end
            return false, true
        end
        settings_scope = scope
        settings_ch = ch_or_err
        settings_retry_at = nil
        return true, false
    end

    local function ensure_settings_subscription(): ()
        local _, should_retry = subscribe_settings_changes()
        if should_retry then
            arm_settings_retry()
        end
    end

    ensure_settings_subscription()
    local retry_at: string? = nil
    local retry_recovery = false
    local dataflow_after: OrphanCursor? = nil
    local count_cap_cursor: CountCapCursor? = nil

    local function arm_retry(): ()
        local settings, settings_err = owner_policy.policy()
        if settings_err or not settings then
            unsubscribe_settings_changes()
            error("workflow maintenance policy unavailable after recovery failure: " .. tostring(settings_err), 0)
        end
        retry_at = retry_deadline(clock, settings)
    end

    local function run_tick(recover: boolean): boolean
        local result, tick_err = calls.call("kickside.workflows.runs:maintenance_tick_worker", {
            recover = recover,
            dataflow_after = dataflow_after,
            count_cap_cursor = count_cap_cursor,
        })
        if tick_err then
            log:warn("workflow maintenance tick failed", { error = tostring(tick_err) })
            retry_recovery = retry_recovery or recover
            arm_retry()
            return false
        end
        if type(result) == "table" and (result :: any).retry_recovery == true then
            retry_recovery = true
            arm_retry()
        elseif recover then
            retry_at = nil
            retry_recovery = false
        elseif not retry_recovery then
            retry_at = nil
        end
        dataflow_after = type(result) == "table" and (result :: any).dataflow_after :: OrphanCursor? or nil
        count_cap_cursor = type(result) == "table" and (result :: any).count_cap_cursor :: CountCapCursor? or nil
        return type(result) == "table" and (result :: any).continue_immediately == true
    end

    local continue_immediately = run_tick(true)
    while true do
        if continue_immediately then
            continue_immediately = run_tick(false)
        else
            local deadline_ms, deadline_err = deadlines.next_deadline_ms()
            if deadline_err then
                log:warn("workflow maintenance deadline lookup failed", { error = tostring(deadline_err) })
                if not retry_at then arm_retry() end
            end

            local wait_ms: number? = deadline_ms
            if retry_at then
                local retry_ms, retry_err = runtime_time.until_ms(retry_at)
                if retry_err or retry_ms == nil then
                    unsubscribe_settings_changes()
                    error("workflow maintenance retry deadline is invalid", 0)
                end
                if wait_ms == nil or (wait_ms :: number) <= 0 or retry_ms < (wait_ms :: number) then
                    wait_ms = retry_ms
                end
            end
            if settings_retry_at then
                local sub_retry_ms, sub_retry_err = runtime_time.until_ms(settings_retry_at)
                if not sub_retry_err and sub_retry_ms ~= nil then
                    if wait_ms == nil or sub_retry_ms < (wait_ms :: number) then
                        wait_ms = sub_retry_ms
                    end
                end
            end
            local cases = { inbox:case_receive(), registry_channel:case_receive(), process_events:case_receive() }
            if settings_ch ~= nil then
                cases[#cases + 1] = settings_ch:case_receive()
            end
            local timer: any = nil
            if wait_ms ~= nil then
                timer = clock.after(tostring(math.max(1, math.floor(wait_ms :: number))) .. "ms")
                cases[#cases + 1] = timer:case_receive()
            end
            local selected = select.select(cases)
            if selected.channel == process_events then
                if selected.ok == false then
                    unsubscribe_settings_changes()
                    error("workflow maintenance process event channel closed", 0)
                end
                local event = selected.value
                if event and event.kind == proc.event.CANCEL then
                    unsubscribe_settings_changes()
                    subscription:close()
                    wake.unregister()
                    return
                elseif event and event.kind == proc.event.OUTDATED then
                    unsubscribe_settings_changes()
                    subscription:close()
                    proc.upgrade()
                end
            elseif selected.channel == registry_channel then
                if selected.ok == false then
                    unsubscribe_settings_changes()
                    error("workflow maintenance registry subscription closed", 0)
                end
                settings_retry_at = nil
                ensure_settings_subscription()
                continue_immediately = run_tick(false)
            elseif settings_ch ~= nil and selected.channel == settings_ch then
                if selected.ok == false then
                    log:warn("workflow maintenance settings change listener closed", {
                        scope = SETTINGS_CHANGES_SCOPE,
                        topic = SETTINGS_CHANGE_TOPIC,
                    })
                    unsubscribe_settings_changes()
                    arm_settings_retry()
                else
                    continue_immediately = run_tick(false)
                end
            elseif selected.channel == inbox then
                if selected.ok == false then
                    unsubscribe_settings_changes()
                    error("workflow maintenance inbox channel closed", 0)
                end
                local message = selected.value
                if message:topic() == wake.TOPIC then
                    continue_immediately = run_tick(false)
                end
            elseif timer and selected.channel == timer then
                local recover = false
                if retry_at then
                    local retry_ms = runtime_time.until_ms(retry_at)
                    if retry_ms ~= nil and retry_ms <= 0 then
                        recover = retry_recovery
                        retry_at = nil
                        retry_recovery = false
                    end
                end
                if settings_retry_at then
                    local sub_retry_ms = runtime_time.until_ms(settings_retry_at)
                    if sub_retry_ms ~= nil and sub_retry_ms <= 0 then
                        settings_retry_at = nil
                        ensure_settings_subscription()
                    end
                end
                continue_immediately = run_tick(recover)
            end
        end
    end
end

function M.run(dependencies: any?): ()
    return run(type(dependencies) == "table" and dependencies or {})
end

function M.main(): ()
    return run({})
end

return M
