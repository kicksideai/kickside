-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local legacy = require("legacy_workload")
local types = require("types")

return require("migration").define(function()
    migration("23 restore pending command workload authority", function()
        for _, dialect in ipairs({"postgres", "sqlite"}) do
            database(dialect, function()
                up(function(tx, checkpoint)
                    local pg = dialect == "postgres"
                    local rows = assert(tx:query([[SELECT automation_id,pending_input_json FROM kickside_automation_command
                        WHERE pending_request_id IS NOT NULL AND pending_input_json LIKE '%"credential_id"%']]
                        .. (checkpoint and " AND automation_id>$1" or "") .. " ORDER BY automation_id LIMIT 100"
                        .. (pg and " FOR UPDATE" or ""), checkpoint and {checkpoint} or {}))
                    if #rows == 0 then return end
                    local restore = legacy.page(tx, types.db_id())
                    for _, row in ipairs(rows) do
                        local input = assert(json.decode(row.pending_input_json))
                        local expression = pg and "pending_input_json::jsonb" or "pending_input_json"
                        local values = {}
                        for _, field in ipairs({"operator_identity", "subject_identity"}) do
                            local prior = input[field]
                            if type(prior) == "table" and prior.credential_id ~= nil then
                                local restored = restore(prior)
                                values[#values+1] = assert(json.encode(restored))
                                local arg = "$" .. tostring(#values)
                                if pg then
                                    expression = "jsonb_set(" .. expression .. ",'{" .. field .. "}'," .. arg .. "::jsonb)"
                                else
                                    expression = "json_set(" .. expression .. ",'$." .. field .. "',json(" .. arg .. "))"
                                end
                            end
                        end
                        if #values > 0 then
                            values[#values+1] = row.automation_id
                            local changed = assert(tx:execute("UPDATE kickside_automation_command SET pending_input_json="
                                .. expression .. (pg and "::text" or "") .. " WHERE automation_id=$" .. tostring(#values), values))
                            assert(tonumber(changed.rows_affected) == 1, "pending automation disappeared during upgrade")
                        end
                    end
                    if #rows == 100 then return rows[#rows].automation_id end
                end, "batch")
                -- Keep restored workload authority on rollback.
                down(function() end)
            end)
        end
    end)
end)
