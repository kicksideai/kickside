-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
return require("migration").define(function()
    migration("22 command retention", function()
        for _, dialect in ipairs({ "postgres", "sqlite" }) do
            database(dialect, function()
                up(function(db)
                    local _, err = db:execute([[CREATE INDEX idx_automation_op_retention ON kickside_automation_op
                        ((CASE WHEN created_at > completed_at THEN created_at ELSE completed_at END),
                         automation_id, request_id)
                        WHERE state IN ('succeeded','failed','superseded') AND completed_at IS NOT NULL]])
                    if err then error(err) end
                end)
            end)
        end
    end)
end)
