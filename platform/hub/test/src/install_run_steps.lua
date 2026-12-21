-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Keeper steps for the install run worker in this harness. Each fixture component behaves the way its name
-- says; the worker appends what it asked for to a log the tests read, and the tests set switches.
local store = require("store")
local json = require("json")
local time = require("time")
local state = require("state")
local installer = require("installer")

local M = {
    STORE = "app:install_run_fixture",
    NEEDS_SETTING = "fixture.needs_setting:token",
    DESCRIPTOR = "fixture.setup:descriptor",
}

local function read(key: string): unknown
    local s = assert(store.get(M.STORE))
    local raw = s:get(key)
    s:release()
    if raw == nil then return nil end
    return assert(json.decode(tostring(raw)))
end

local function write(key: string, value: unknown)
    local s = assert(store.get(M.STORE))
    local _, err = s:set(key, assert(json.encode(value)), 0)
    s:release()
    assert(not err, tostring(err))
end

function M.switch(name: string, on: boolean) write("switch." .. name, on and "on" or "off") end
function M.on(name: string): boolean return read("switch." .. name) == "on" end

function M.log(): { table }
    return (read("log") or {}) :: { table }
end

local function append(entry: table)
    local log = M.log()
    log[#log + 1] = entry
    write("log", log)
end

function M.reset()
    write("log", {})
    for _, name in ipairs({ "release", "setup_accept", "setup_ready", "plan_recovers" }) do M.switch(name, false) end
end

local function recorded(component: string): string?
    local run = state.read("install_run")
    for _, item in ipairs(run and run.modules or {}) do
        if item.component == component then return item.status end
    end
    return nil
end

function M.keeper(actor: string)
    return {
        installed = function(): ({ [string]: boolean }?, unknown?)
            local set: { [string]: boolean } = { ["fixture/present"] = true }
            for _, entry in ipairs(M.log()) do
                if entry.step == "install" and entry.ok then set[entry.component] = true end
            end
            return set, nil
        end,
        plan = function(args: table): (installer.Plan?, unknown?)
            local component = args.component
            append({ step = "plan", component = component, parameters = args.parameters, version = args.version,
                recorded = recorded(component) })
            if component == "fixture/flaky-plan" and not M.on("plan_recovers") then
                return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "the hub is unreachable" })
            end
            if component == "fixture/replaced" then
                local _, revision = state.read("install_run")
                local replaced, _, replace_err = state.write({ id = "another-run", status = "completed", modules = {} }, revision, "install_run")
                assert(replaced, tostring(replace_err))
            end
            local requirements = {}
            if component == "fixture/needs-setting" then
                requirements = { { full_id = M.NEEDS_SETTING, name = "token", missing = true } }
            elseif component == "fixture/setup" then
                requirements = { { name = "required_setup", value = "registry:v1:" .. M.DESCRIPTOR } }
            end
            local blocked = component == "fixture/needs-setting"
            return { requirements = requirements, applicable = not blocked,
                install_payload = { component = component, migration_policy = "up" } } :: installer.Plan, nil
        end,
        install = function(args: table): (installer.InstallResult?, unknown?)
            local component = args.component
            local entry = { step = "install", component = component, actor = actor, recorded = recorded(component) }
            if component == "fixture/hold" then
                append({ step = "held", component = component, recorded = entry.recorded })
                local deadline = time.now():unix() + 30
                while not M.on("release") and time.now():unix() < deadline do time.sleep("50ms") end
            end
            if component == "fixture/fails" then
                append(entry)
                return nil, errors.new({ kind = errors.INTERNAL, message = "migration 0001_create raised: boom",
                    details = { code = "MIGRATIONS_FAILED" } })
            end
            entry.ok = true
            append(entry)
            local plan = { requirements = {} }
            if component == "fixture/setup" then
                plan.requirements = { { name = "required_setup", value = "registry:v1:" .. M.DESCRIPTOR } }
            end
            return { operation_id = "keeper:" .. component, dependency = { component = component, version = "1.0.0" },
                plan = plan } :: installer.InstallResult, nil
        end,
        setup = function(descriptor: string, action: string): (installer.SetupResult?, unknown?, unknown?)
            append({ step = "setup", descriptor = descriptor, action = action })
            if action == "apply" then
                if not M.on("setup_accept") then
                    return nil, { code = "SETUP_APPLY_REFUSED", error = "the provider refused the setup" },
                        errors.new({ kind = errors.PERMISSION_DENIED, message = "the provider refused the setup" })
                end
                M.switch("setup_ready", true)
                return { success = true, ready = true, status = "ready" } :: installer.SetupResult, nil, nil
            end
            local ready = M.on("setup_ready")
            return { success = true, ready = ready, status = ready and "ready" or "pending" } :: installer.SetupResult, nil, nil
        end,
    }
end

return M
