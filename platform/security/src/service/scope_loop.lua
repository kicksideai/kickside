-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Supervised service that removes, at boot, the registry entries older Security
-- versions generated to express roles (bindings, metadata, routes and custom
-- role descriptors), then idles until it is cancelled or upgraded. Access is
-- resolved from declarations and stored rows; nothing regenerates the entries.

local logger = require("logger"):named("kickside.security.scope_service")
local process = require("process")
local registry = require("registry")
local consts = require("security_consts")
local error_envelope = require("error_envelope")

local M = {}

local function exit_retryable(message: string, cause: error?): (nil, error)
    return nil, (errors.new({kind = errors.UNAVAILABLE, retryable = true, message = message,
        details = cause and {cause = error_envelope.encode(cause)} or nil}) :: error)
end

local function generated(entry: any): boolean
    local meta = entry.meta or {}
    if meta.managed_by ~= consts.MANAGED_BY then return false end
    local kind = tostring(entry.kind)
    if kind == consts.POLICY_KIND then return meta.scope_metadata == true or meta.scope_projection_policy ~= nil end
    if kind == "registry.entry" then return meta.type == consts.PROJECTION_META_TYPE end
    return kind == consts.SCOPE_KIND
end

-- sweep deletes every generated entry in one registry changeset and returns
-- how many it deleted.
function M.sweep(): (integer?, error?)
    local snap, snapshot_err = registry.snapshot()
    if snapshot_err then return nil, snapshot_err end
    if not snap then return nil, (errors.new({kind = errors.UNAVAILABLE, retryable = true,
        message = "registry snapshot failed"}) :: error) end
    local changes, deleted = snap:changes(), 0
    for _, filter in ipairs({
        {[".kind"] = consts.POLICY_KIND, ["meta.managed_by"] = consts.MANAGED_BY},
        {[".kind"] = "registry.entry", ["meta.type"] = consts.PROJECTION_META_TYPE},
        {[".kind"] = consts.SCOPE_KIND, ["meta.managed_by"] = consts.MANAGED_BY},
    }) do
        local entries, find_err = snap:find(filter)
        if find_err then return nil, find_err end
        for _, entry in ipairs(entries or {}) do
            if generated(entry) then
                changes:delete(tostring(entry.id))
                deleted = deleted + 1
            end
        end
    end
    if deleted == 0 then return 0, nil end
    local _, apply_err = changes:apply()
    if apply_err then return nil, apply_err end
    return deleted, nil
end

function M.run(dependencies: any?)
    local deps = type(dependencies) == "table" and dependencies or {}
    local process = deps.process or process
    local sweep = deps.sweep or M.sweep
    local opted, options_err = process.set_options({ upgradable = true })
    if options_err or not opted then
        return exit_retryable("scope service upgrade opt-in failed: " .. tostring(options_err), options_err)
    end
    local events_ch = process.events()
    local deleted, sweep_err = sweep()
    if sweep_err then return exit_retryable("generated scope entries were not removed: " .. tostring(sweep_err), sweep_err) end
    if deleted > 0 then logger:info("generated scope entries removed", { deleted = deleted }) end
    while true do
        local event = events_ch:receive()
        if not event or event.kind == process.event.CANCEL then return end
        if event.kind == process.event.OUTDATED then return process.upgrade() end
    end
end

function M.main()
    return M.run({})
end

return M
