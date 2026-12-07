-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local migrator = require("migration")
local json = require("json")
local legacy = require("legacy_workload")
local component = require("component_types")
local context = require("context_ops")
local identity = require("identity_ops")
local audit_policy = require("audit_policy")

return migrator.define(function()
    migration("21 migrate component setup credentials to workload identities", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(tx, after)
                    local pg = engine == "postgres"
                    local field = pg and "private_context->'_execution_identity'->>'credential_id'"
                        or "json_extract(private_context,'$._execution_identity.credential_id')"
                    local rows = assert(tx:query("SELECT component_id,private_context,identity_generation FROM kickside_components"
                        .. " WHERE deleting_at IS NULL AND " .. field .. " IS NOT NULL"
                        .. (after and " AND component_id>$1" or "") .. " ORDER BY component_id LIMIT 100"
                        .. (pg and " FOR UPDATE" or ""), after and {after} or {}))
                    if #rows == 0 then return nil end
                    local restore = legacy.page(tx, component.db_id())
                    for _, row in ipairs(rows) do
                        local document = row.private_context
                        if type(document) == "string" then document = assert(json.decode(document)) end
                        local prior = document._execution_identity
                        local restored = restore(prior)
                        local id, generation = tostring(row.component_id), assert(tonumber(row.identity_generation))
                        local hash = identity.canonical_identity(restored.principal, restored.authorized_by, restored.component_id,
                            restored.captured_at, restored.link_id, restored.workload_scope)
                        local request = "workload-identity:" .. tostring(generation)
                        local audit = identity.audit_record(prior.principal.kind .. ":" .. prior.principal.id,
                            restored.principal, restored.authorized_by, request, "workload-identity", generation, "upgrade", hash)
                        local size_err = audit_policy.check_row(id, audit, "workload identity upgrade")
                        if size_err then error(size_err) end
                        assert(context.write_identity_tx(tx, id, {context = document, generation = generation}, restored, hash))
                        local err = context.audit_row_tx(tx, id, generation + 1, request, audit)
                        if err then error(err) end
                    end
                    if #rows == 100 then return tostring(rows[#rows].component_id) end
                end, "batch")
                -- Keep restored workload authority on rollback.
                down(function() end)
            end)
        end
    end)
end)
