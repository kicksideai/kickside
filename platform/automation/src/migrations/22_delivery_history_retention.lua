-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return require("migration").define(function()
    migration("22 delivery history retention", function()
        for _, dialect in ipairs({ "postgres", "sqlite" }) do
            database(dialect, function()
                up(function(db)
                    local _, err = db:execute([[CREATE INDEX idx_automation_delivery_history_age
                        ON kickside_automation_delivery_history
                        (round_at, automation_id, drive_key, round_token, source_port, item_key, identity_key)]])
                    if err then error(err) end
                end)
            end)
        end
    end)
end)
