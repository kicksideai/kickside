-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Existing components keep their identity, revision and timestamps when encrypted secret columns are added.
-- from: 0.2.5
-- covers: kickside.component.migrations:16_component_secrets
-- with: kickside/contract@0.2.4 kickside/execution@0.2.3 kickside/realtime-dispatch@0.1.0
local test = require("test")

local COMPONENT = "11111111-1111-4111-8111-111111111111"

return {
    seed = function(db)
        local _, err = db:execute("INSERT INTO kickside_components (component_id,impl_id,private_context,context_revision,created_at,updated_at)"
            .. " VALUES ('" .. COMPONENT .. "','fixture:connection','{\"api_key\":\"fixture-key\"}',7,'2026-01-01T00:00:00Z','2026-01-01T00:00:00Z')")
        test.is_nil(err)
    end,
    check = function(db)
        local rows, err = db:query("SELECT component_id,impl_id,context_revision,created_at,updated_at FROM kickside_components"
            .. " WHERE component_id='" .. COMPONENT .. "'")
        test.is_nil(err)
        test.eq(#rows, 1)
        test.eq(tostring(rows[1].component_id), COMPONENT)
        test.eq(rows[1].impl_id, "fixture:connection")
        test.eq(tonumber(rows[1].context_revision), 7)
        test.eq(rows[1].created_at, "2026-01-01T00:00:00Z")
        test.eq(rows[1].updated_at, "2026-01-01T00:00:00Z")
    end,
    upgraded = function(db)
        local rows, err = db:query("SELECT encrypted_secrets,secrets_generation,secrets_incarnation,secrets_revision"
            .. " FROM kickside_components WHERE component_id='" .. COMPONENT .. "'")
        test.is_nil(err)
        test.eq(#rows, 1)
        test.is_nil(rows[1].encrypted_secrets)
        test.eq(tonumber(rows[1].secrets_generation), 0)
        test.is_nil(rows[1].secrets_incarnation)
        test.is_nil(rows[1].secrets_revision)
    end,
}
