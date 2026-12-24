-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Models cache change keeper: one per node. Keeps this node's store.memory
-- profile/card snapshot in sync across cluster nodes and forwards committed
-- profile.changed notifications to this node's local Vertex token supervisor.

local pg = require("pg")
local process = require("process")
local channel = require("channel")
local logger = require("logger")
local models_repo = require("models_repo")
local await = require("await")

local M = {}

M.SCOPE = "kickside.models:changes"
M.KEEPERS = "kickside.models.keepers"
M.TOPIC = "kickside.models.changed"

local MIGRATIONS_NAMESPACE = "kickside.models.migrations"

local function migrations_applied(): (boolean?, error?)
    return await.wait({ namespace = MIGRATIONS_NAMESPACE })
end

function M.run(dependencies: any?): (any?, any?)
    local deps = type(dependencies) == "table" and dependencies or {}
    local pg_mod = deps.pg or pg
    local proc = deps.process or process
    local chan = deps.channel or channel
    local repo = deps.models_repo or models_repo
    local log = (deps.logger or logger):named("kickside.models.keeper")
    local migrations_ready = deps.migrations_ready or migrations_applied

    local scope, err = pg_mod.open(M.SCOPE)
    if err or not scope then return nil, err or "models change scope unavailable" end
    local _, jerr = scope:join(M.KEEPERS)
    if jerr then
        scope:release()
        return nil, jerr
    end
    local membership, _, merr = scope:monitor(M.KEEPERS)
    if merr or not membership then
        scope:leave(M.KEEPERS)
        scope:release()
        return nil, merr or "models keeper membership unavailable"
    end
    local inbox = proc.listen(M.TOPIC)
    local lifecycle = proc.events()

    local ready, ready_err = migrations_ready()
    if ready_err or not ready then
        membership:close()
        proc.unlisten(inbox)
        scope:leave(M.KEEPERS)
        scope:release()
        return nil, ready_err or "models migrations not applied"
    end

    local _, boot_err = repo.reload()
    if boot_err then
        log:warn("models keeper initial reload failed", { error = tostring(boot_err) })
    end

    local self_pid = type(proc.pid) == "function" and tostring(proc.pid()) or ""
    local self_node = self_pid:match("^%{([^@]+)@") or ""
    while true do
        local result = chan.select({
            inbox:case_receive(),
            membership:channel():case_receive(),
            lifecycle:case_receive(),
        })
        if not result.ok then
            membership:close()
            proc.unlisten(inbox)
            scope:leave(M.KEEPERS)
            scope:release()
            return nil, "models keeper channel closed"
        end
        if result.channel == lifecycle then
            if result.value and result.value.kind == proc.event.CANCEL then
                membership:close()
                proc.unlisten(inbox)
                scope:leave(M.KEEPERS)
                scope:release()
                return { status = "stopped" }, nil
            end
        elseif result.channel == inbox then
            local msg = result.value
            if type(msg) == "table" and tostring(msg.origin_node or "") ~= self_node then
                local _, rerr = repo.reload()
                if rerr then
                    log:error("models keeper reload failed", { error = tostring(rerr) })
                end
                if type(msg.change) == "table" then
                    local _, derr = repo.deliver_profile_changed(msg.change)
                    if derr then
                        log:warn("models keeper local profile_changed delivery failed", { error = tostring(derr) })
                    end
                end
            end
        elseif type(result.value) == "table" and result.value.kind == "member.joined" then
            local joined_pid = tostring(result.value.pid or "")
            if joined_pid ~= "" and joined_pid ~= self_pid then
                local _, rerr = repo.reload()
                if rerr then
                    log:error("models keeper member.joined reload failed", { error = tostring(rerr) })
                end
            end
        end
    end
end

function M.main(): (any?, any?)
    return M.run({})
end

return M
