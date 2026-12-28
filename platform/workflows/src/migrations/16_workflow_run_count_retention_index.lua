-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Partial index supporting O(log N) per-workflow count-cap retention scans and
-- earliest-eligible grace deadline lookups for over-cap workflows.
local function execute(db: any, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "migrate Workflow per-workflow count-cap retention index")) end
end

return require("migration").define(function()
    migration("16 workflow run count retention index", function()
        for _, engine in ipairs({ "sqlite", "postgres" }) do
            database(engine, function()
                up(function(db)
                    execute(db, [[CREATE INDEX idx_workflow_run_count_retention
                        ON workflow_runs (workflow_id, COALESCE(finished_at, started_at), run_id)
                        WHERE status IN ('completed','failed','cancelled','terminated')
                          AND ((NOT terminal_event_pending AND finished_at IS NOT NULL) OR dataflow_id IS NULL)]])
                end)
                down(function(db)
                    execute(db, "DROP INDEX idx_workflow_run_count_retention")
                end)
            end)
        end
    end)
end)
