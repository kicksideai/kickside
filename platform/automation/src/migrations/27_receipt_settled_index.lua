-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return require("migration").define(function()
    migration("27 receipt settled index", function()
        for _, dialect in ipairs({ "postgres", "sqlite" }) do
            database(dialect, function()
                up(function(db)
                    local _, err = db:execute([[CREATE INDEX idx_automation_receipt_settled
                        ON kickside_automation_receipt (updated_at, owner_id, source_port, item_key, map_slot)
                        WHERE dest_ref_json IS NOT NULL AND pass_id IS NULL
                          AND (source_kind IS NULL OR source_kind IN ('event','timer','manual'))]])
                    if err then error(tostring(err)) end
                end)
            end)
        end
    end)
end)
