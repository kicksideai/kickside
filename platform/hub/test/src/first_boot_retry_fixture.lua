-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")
local channel = require("channel")
local sql = require("sql")
local store = require("store")
local state = require("state")
local installer = require("installer")

type Run = installer.Run
type Plan = installer.Plan
type InstallResult = installer.InstallResult
type SetupResult = installer.SetupResult
type Dependencies = installer.Dependencies

local M = {
    OBSERVER = "app:first_boot_retry_observer",
    BACKOFF = "app:first_boot_retry_backoff",
}
M.needs_review = installer.needs_review

local attempts = 0
local outage = true

local function during_settings_outage<T>(operation: string, call: () -> (T, unknown?)): (T, unknown?)
    outage = false
    local db = assert(sql.get("app:db"))
    assert(db:execute("ALTER TABLE kickside_settings RENAME TO unavailable_settings", {}))
    local ok, result, err = pcall(function()
        if operation == "read" then
            local cache = assert(store.get("kickside.settings:cache"))
            local _, cache_err = cache:delete("snapshot-v2")
            cache:release()
            assert(not cache_err, tostring(cache_err))
        end
        return call()
    end)
    local _, restore_err = db:execute("ALTER TABLE unavailable_settings RENAME TO kickside_settings", {})
    db:release()
    assert(not restore_err, tostring(restore_err))
    if not ok then error(result, 0) end
    assert(not result and errors.is(err, errors.UNAVAILABLE), tostring(err))
    assert((err :: error):retryable())
    assert(process.send(M.OBSERVER, M.BACKOFF, operation))
    return result, err
end

function M.read(): (table?, unknown?)
    local stored, err = state.read()
    if stored and stored.scenario == "read" and outage then
        return during_settings_outage("read", state.read)
    end
    return stored, err
end

function M.write(value: table): (boolean, unknown?)
    local stored = assert(state.read())
    if stored.scenario == "write" and outage then
        return during_settings_outage("write", function() return state.write(value) end)
    end
    if stored.scenario == "crash" then value.scenario = "crash" end
    local ok, err = state.write(value)
    if stored.scenario == "crash" and ok and value.modules[1].status == "installing" then
        assert(process.send(M.OBSERVER, M.BACKOFF, "intent committed"))
        channel.new(0):receive()
    end
    return ok, err
end

function M.run(deps: Dependencies): (Run?, unknown?)
    local scenario = assert(state.read()).scenario
    attempts = attempts + 1
    if scenario then
        deps.env_modules = function(): (string, unknown?) return "acme/crm", nil end
        deps.installed = function(): ({ [string]: boolean }, unknown?)
            return scenario == "crash" and {} or { ["acme/crm"] = true }, nil
        end
        deps.plan = function(): (Plan?, unknown?)
            return { requirements = {}, applicable = true,
                install_payload = { component = "acme/crm", migration_policy = "up" } }, nil
        end
        deps.install = function(): (InstallResult?, unknown?) error("unexpected install dispatch") end
        return installer.run(deps)
    end
    -- Report each invocation so the cancellation test can stop the backoff.
    assert(process.send(M.OBSERVER, M.BACKOFF, attempts))
    return { status = "running", retryable = true, message = "fixture install needs a retry" }
end

return M
