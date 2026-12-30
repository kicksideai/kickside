-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Existing component access grants keep their subject, mask, and timestamps when explicit deny columns are added.
-- from: 0.3.49
-- covers: kickside.component.migrations:22_explicit_deny
local test = require("test")

local COMPONENT = "22222222-2222-4222-8222-222222222222"
local ACCESS_OWNER = "33333333-3333-4333-8333-333333333331"
local ACCESS_GROUP = "33333333-3333-4333-8333-333333333332"
local ACCESS_DENIED = "33333333-3333-4333-8333-333333333333"
local ACCESS_BAD_DENY = "33333333-3333-4333-8333-333333333334"
local ACCESS_BAD_FLAG = "33333333-3333-4333-8333-333333333335"

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

return {
    seed = function(db)
        execute(db, "INSERT INTO kickside_components (component_id,impl_id,private_context,context_revision,created_at,updated_at)"
            .. " VALUES ('" .. COMPONENT .. "','fixture:connection','{}',1,'2026-12-01T00:00:00Z','2026-12-01T00:00:00Z')")
        execute(db, "INSERT INTO kickside_component_access (access_id,subject_id,component_id,source_component_id,access_mask,inherited,subject_type,created_at)"
            .. " VALUES ('" .. ACCESS_OWNER .. "','owner-22','" .. COMPONENT .. "','" .. COMPONENT .. "',15,0,'user','2026-12-01T00:00:00Z')")
        execute(db, "INSERT INTO kickside_component_access (access_id,subject_id,component_id,source_component_id,access_mask,inherited,subject_type,created_at)"
            .. " VALUES ('" .. ACCESS_GROUP .. "','kickside.security.scopes:readers','" .. COMPONENT .. "','" .. COMPONENT .. "',1,0,'group','2026-12-02T00:00:00Z')")
    end,
    check = function(db)
        local rows, err = db:query("SELECT subject_id,subject_type,access_mask,inherited,created_at FROM kickside_component_access"
            .. " WHERE component_id='" .. COMPONENT .. "' ORDER BY subject_type DESC, subject_id ASC")
        test.is_nil(err)
        test.eq(#rows, 2)
        test.eq(rows[1].subject_type, "user")
        test.eq(rows[1].subject_id, "owner-22")
        test.eq(tonumber(rows[1].access_mask), 15)
        test.eq(tonumber(rows[1].inherited), 0)
        test.eq(rows[1].created_at, "2026-12-01T00:00:00Z")
        test.eq(rows[2].subject_type, "group")
        test.eq(rows[2].subject_id, "kickside.security.scopes:readers")
        test.eq(tonumber(rows[2].access_mask), 1)
        test.eq(tonumber(rows[2].inherited), 0)
        test.eq(rows[2].created_at, "2026-12-02T00:00:00Z")
    end,
    upgraded = function(db)
        local rows, err = db:query("SELECT subject_id,deny_mask,deny_by_admin FROM kickside_component_access"
            .. " WHERE component_id='" .. COMPONENT .. "' ORDER BY subject_type DESC, subject_id ASC")
        test.is_nil(err)
        test.eq(#rows, 2)
        test.eq(tonumber(rows[1].deny_mask), 0)
        test.eq(tonumber(rows[1].deny_by_admin), 0)
        test.eq(tonumber(rows[2].deny_mask), 0)
        test.eq(tonumber(rows[2].deny_by_admin), 0)

        execute(db, "INSERT INTO kickside_component_access (access_id,subject_id,component_id,source_component_id,access_mask,deny_mask,deny_by_admin,inherited,subject_type,created_at)"
            .. " VALUES ('" .. ACCESS_DENIED .. "','denied-22','" .. COMPONENT .. "','" .. COMPONENT .. "',0,15,1,0,'user','2026-12-03T00:00:00Z')")
        execute(db, "DELETE FROM kickside_component_access WHERE access_id='" .. ACCESS_DENIED .. "'")
        local _, bad_deny = db:execute("INSERT INTO kickside_component_access (access_id,subject_id,component_id,source_component_id,access_mask,deny_mask,deny_by_admin,inherited,subject_type,created_at)"
            .. " VALUES ('" .. ACCESS_BAD_DENY .. "','bad-deny','" .. COMPONENT .. "','" .. COMPONENT .. "',0,16,0,0,'user','2026-12-03T00:00:00Z')")
        test.not_nil(bad_deny)
        local _, bad_flag = db:execute("INSERT INTO kickside_component_access (access_id,subject_id,component_id,source_component_id,access_mask,deny_mask,deny_by_admin,inherited,subject_type,created_at)"
            .. " VALUES ('" .. ACCESS_BAD_FLAG .. "','bad-flag','" .. COMPONENT .. "','" .. COMPONENT .. "',0,1,2,0,'user','2026-12-03T00:00:00Z')")
        test.not_nil(bad_flag)
    end,
}
