-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Harness stand-in for a peer node's models keeper joining the change group.
local pg = require("pg")
local process = require("process")

local SCOPE = "kickside.models:changes"
local KEEPERS = "kickside.models.keepers"

local function main(parent: string?): (any?, any?)
    local scope, open_err = pg.open(SCOPE)
    if open_err or not scope then return nil, open_err or "models change scope unavailable" end
    local _, join_err = scope:join(KEEPERS)
    if join_err then
        scope:release()
        return nil, join_err
    end
    if type(parent) == "string" and parent ~= "" then
        process.send(parent, "models.keeper.peer.joined", true)
    end
    local lifecycle = process.events()
    while true do
        local event = lifecycle:receive()
        if not event or event.kind == process.event.CANCEL then
            scope:leave(KEEPERS)
            scope:release()
            return true, nil
        end
    end
end

return { main = main }
