-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local legacy = require("legacy_workload")
local types = require("types")

return require("migration").define(function()
    migration("14 restore workflow run execution authority", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(tx, checkpoint)
                    local rows = assert(tx:query([[SELECT run_id,execution_identity_json FROM workflow_runs
                        WHERE execution_identity_json LIKE '%"credential_id"%']] .. (checkpoint and " AND run_id>$1" or "")
                        .. " ORDER BY run_id LIMIT 100" .. (engine == "postgres" and " FOR UPDATE" or ""),
                        checkpoint and {checkpoint} or {}))
                    if #rows == 0 then return nil end
                    local restore = legacy.page(tx, assert(types.db_id()))
                    for _, row in ipairs(rows) do
                        local prior = assert(json.decode(row.execution_identity_json))
                        if prior.credential_id ~= nil then
                            local restored = restore(prior)
                            local changed = assert(tx:execute("UPDATE workflow_runs SET execution_identity_json=$1 WHERE run_id=$2",
                                {assert(json.encode(restored)), row.run_id}))
                            assert(tonumber(changed.rows_affected) == 1, "workload upgrade lost its workflow run")
                        end
                    end
                    if #rows == 100 then return rows[#rows].run_id end
                end, "batch")
            end)
        end
    end)
end)
