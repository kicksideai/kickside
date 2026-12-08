-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local identity = require("execution_identity")
local json = require("json")
local legacy = require("legacy_workload")
local resources = require("uploads_resources")

return require("migration").define(function()
    migration("09 restore stored upload processing identities", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(tx, checkpoint)
                    local pg = engine == "postgres"
                    local authority = pg and "metadata::jsonb ->> '_execution_identity'"
                        or "json_extract(metadata,'$._execution_identity')"
                    local rows = assert(tx:query("SELECT uuid,actor_id," .. authority .. [[ AS authority
                        FROM kickside_uploads WHERE metadata LIKE '%credential_id%']]
                        .. (checkpoint and " AND uuid>$1" or "") .. " ORDER BY uuid LIMIT 100"
                        .. (pg and " FOR UPDATE" or ""), checkpoint and {checkpoint} or {}))
                    if #rows == 0 then return end
                    local restore = legacy.page(tx, resources.get_db_id())
                    for _, row in ipairs(rows) do
                        if row.authority then
                            local stored = assert(json.decode(row.authority))
                            local prior = assert(identity.from_row(stored.actor_id, stored.actor_context))
                            if prior.credential_id ~= nil then
                                assert(row.actor_id == stored.actor_id, "stored upload authority does not match its owner")
                                local restored = restore(prior)
                                local encoded = assert(identity.to_row(restored))
                                local patch = pg and "jsonb_set(metadata::jsonb,'{_execution_identity,actor_context}',to_jsonb($1::text))::text"
                                    or "json_set(metadata,'$._execution_identity.actor_context',$1)"
                                local changed = assert(tx:execute("UPDATE kickside_uploads SET metadata=" .. patch .. " WHERE uuid=$2",
                                    {encoded.actor_context,row.uuid}))
                                assert(tonumber(changed.rows_affected) == 1, "upload disappeared during migration")
                            end
                        end
                    end
                    if #rows == 100 then return rows[#rows].uuid end
                end, "batch")
                -- Keep restored workload authority on rollback.
                down(function() end)
            end)
        end
    end)
end)
