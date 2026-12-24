-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Existing MCP credentials keep their token hashes, owners, allowlists and status when oauth_resource and authority_json are added.
-- from: 0.2.0
-- covers: kickside.mcp.migrations:03_oauth_resource kickside.mcp.migrations:04_authority_snapshot
-- with: kickside/component@0.2.5 kickside/contract@0.2.4 kickside/execution@0.2.3
local test = require("test")

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

local function one(db, from)
    local rows, err = db:query("SELECT COUNT(*) AS n FROM " .. from)
    test.is_nil(err, from)
    test.eq(tonumber(rows[1].n), 1, from)
end

return {
    seed = function(db)
        execute(db, "INSERT INTO kickside_mcp_credentials (credential_id,token_hash,token_prefix,actor_id,whitelist_json,label,status,policy_json,context_json,created_at,updated_at)"
            .. " VALUES ('fixture-active','hash-active','mcp_act','user-1','[\"ReadToolResult\"]','Published active','active','{\"traits\":[]}','{}',1,2)")
        execute(db, "INSERT INTO kickside_mcp_credentials (credential_id,token_hash,token_prefix,actor_id,label,status,created_at,updated_at,revoked_at,revoked_by)"
            .. " VALUES ('fixture-revoked','hash-revoked','mcp_rev','user-1','Published revoked','revoked',1,3,3,'user-1')")
    end,
    check = function(db)
        one(db, "kickside_mcp_credentials WHERE credential_id='fixture-active' AND token_hash='hash-active' AND token_prefix='mcp_act'"
            .. " AND actor_id='user-1' AND whitelist_json='[\"ReadToolResult\"]' AND label='Published active' AND status='active' AND policy_json='{\"traits\":[]}'")
        one(db, "kickside_mcp_credentials WHERE credential_id='fixture-revoked' AND token_hash='hash-revoked' AND token_prefix='mcp_rev'"
            .. " AND actor_id='user-1' AND whitelist_json='[]' AND label='Published revoked' AND status='revoked' AND policy_json='{}'")
    end,
    upgraded = function(db)
        local bound, err = db:query("SELECT COUNT(*) AS n FROM kickside_mcp_credentials WHERE credential_id LIKE 'fixture-%' AND (oauth_resource IS NOT NULL OR authority_json IS NOT NULL)")
        test.is_nil(err)
        test.eq(tonumber(bound[1].n), 0)
    end,
}
