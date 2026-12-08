-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function execute(db: any, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "migrate Workflow terminal run totals")) end
end

return require("migration").define(function()
    migration("12 terminal run totals", function()
        for _, engine in ipairs({ "sqlite", "postgres" }) do
            database(engine, function()
                up(function(db)
                    if engine == "postgres" then
                        execute(db, "LOCK TABLE workflow_runs IN SHARE ROW EXCLUSIVE MODE")
                    end
                    execute(db, [[ALTER TABLE workflow_def_state
                        ADD COLUMN terminal_runs BIGINT NOT NULL DEFAULT 0 CHECK (terminal_runs >= 0)]])
                    execute(db, [[UPDATE workflow_def_state AS state SET terminal_runs=totals.total
                        FROM (SELECT workflow_id, COUNT(*) AS total FROM workflow_runs
                            WHERE status IN ('completed','failed','cancelled','terminated')
                            GROUP BY workflow_id) AS totals
                        WHERE state.workflow_id=totals.workflow_id]])
                end)
                down(function(db)
                    execute(db, "ALTER TABLE workflow_def_state DROP COLUMN terminal_runs")
                end)
            end)
        end
    end)
end)
