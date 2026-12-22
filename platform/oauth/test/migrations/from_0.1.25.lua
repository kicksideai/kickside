-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A connection stored before refresh deadlines existed keeps its credentials and gets its deadline.
-- from: 0.1.25
-- covers: kickside.oauth.migrations:02_refresh_deadlines
local test = require("test")

local CONNECTED = "11111111-1111-4111-8111-111111111111"
local BROKEN = "11111111-1111-4111-8111-111111111112"

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

local function one(db, where)
    local rows, err = db:query("SELECT COUNT(*) AS n FROM kickside_oauth_connections WHERE " .. where)
    test.is_nil(err, where)
    test.eq(tonumber(rows[1].n), 1, where)
end

local function connection(db, id, component, state)
    execute(db, "INSERT INTO kickside_oauth_connections (id,component_id,provider,connection_name,connection_state,"
        .. "oauth_data_encrypted,created_at,updated_at) VALUES ('" .. id .. "','" .. component .. "','acme','Acme','" .. state
        .. "','cipher','2026-09-01T00:00:00Z','2026-09-02T00:00:00Z')")
end

return {
    seed = function(db)
        connection(db, CONNECTED, "22222222-2222-4222-8222-222222222221", "connected")
        connection(db, BROKEN, "22222222-2222-4222-8222-222222222222", "error")
    end,
    check = function(db)
        for id, state in pairs({ [CONNECTED] = "connected", [BROKEN] = "error" }) do
            one(db, "id='" .. id .. "' AND connection_state='" .. state .. "' AND provider='acme' AND oauth_data_encrypted='cipher'"
                .. " AND created_at='2026-09-01T00:00:00Z' AND updated_at='2026-09-02T00:00:00Z'")
        end
    end,
    upgraded = function(db)
        one(db, "id='" .. CONNECTED .. "' AND refresh_issued_at=updated_at AND refresh_enabled=TRUE AND refresh_wake_generation=1")
        one(db, "id='" .. BROKEN .. "' AND refresh_issued_at=updated_at AND refresh_enabled=FALSE AND refresh_wake_generation=1")
    end,
}
