-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Broadcasts committed model/card cache changes to peer node keepers via pg.

local pg = require("pg")
local process = require("process")

local MODELS_CHANGE_SCOPE = "kickside.models:changes"
local MODELS_CHANGE_GROUP = "kickside.models.keepers"
local MODELS_CHANGE_TOPIC = "kickside.models.changed"

local M = {}

local function node_of(pid_str: string): string
    return pid_str:match("^%{([^@]+)@") or ""
end

function M.broadcast(payload: any?): boolean
    local msg: { [string]: any } = {}
    if type(payload) == "table" then
        for k, v in pairs(payload) do msg[k] = v end
    end
    local self_pid = type(process.pid) == "function" and tostring(process.pid()) or ""
    msg.origin = self_pid
    msg.origin_node = node_of(self_pid)

    local ok, scope, err = pcall(pg.open, MODELS_CHANGE_SCOPE)
    if not ok or err or not scope then return false end
    local sent_ok = pcall(function()
        scope:broadcast(MODELS_CHANGE_GROUP, MODELS_CHANGE_TOPIC, msg)
        scope:release()
    end)
    return sent_ok
end

return M
