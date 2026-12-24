-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Broadcasts committed model/card cache changes to peer node keepers via pg.

local pg = require("pg")
local process = require("process")
local logger = require("logger")

local log = logger:named("kickside.models.change_signal")

local MODELS_CHANGE_SCOPE = "kickside.models:changes"
local MODELS_CHANGE_GROUP = "kickside.models.keepers"
local MODELS_CHANGE_TOPIC = "kickside.models.changed"

local M = {}

local function node_of(pid_str: string): string
    return pid_str:match("^%{([^@]+)@") or ""
end

function M.broadcast(payload: any?): (boolean, any?)
    local msg: { [string]: any } = {}
    if type(payload) == "table" then
        for k, v in pairs(payload) do msg[k] = v end
    end
    local self_pid = tostring(process.pid())
    if msg.origin == nil then msg.origin = self_pid end
    if msg.origin_node == nil then msg.origin_node = node_of(self_pid) end

    local scope, open_err = pg.open(MODELS_CHANGE_SCOPE)
    if open_err or not scope then
        log:warn("models change scope unavailable", { error = tostring(open_err or "nil scope") })
        return false, open_err or "models change scope unavailable"
    end
    local _, berr = scope:broadcast(MODELS_CHANGE_GROUP, MODELS_CHANGE_TOPIC, msg)
    scope:release()
    if berr then
        log:warn("models change broadcast failed", { error = tostring(berr) })
        return false, berr
    end
    return true, nil
end

return M
