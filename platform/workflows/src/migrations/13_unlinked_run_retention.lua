-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function replace_index(db: any, key: string, predicate: string)
    local _, drop_err = db:execute("DROP INDEX idx_workflow_run_retention")
    if drop_err then error(errors.wrap(drop_err, "drop Workflow run retention index")) end
    local _, create_err = db:execute("CREATE INDEX idx_workflow_run_retention ON workflow_runs "
        .. "(" .. key .. ",run_id) WHERE status IN ('completed','failed','cancelled','terminated') AND " .. predicate)
    if create_err then error(errors.wrap(create_err, "create Workflow run retention index")) end
end

return require("migration").define(function()
    migration("13 unlinked run retention", function()
        for _, engine in ipairs({ "sqlite", "postgres" }) do
            database(engine, function()
                up(function(db)
                    replace_index(db, "COALESCE(finished_at,started_at)",
                        "((NOT terminal_event_pending AND finished_at IS NOT NULL) OR dataflow_id IS NULL)")
                end)
                down(function(db)
                    replace_index(db, "finished_at", "NOT terminal_event_pending")
                end)
            end)
        end
    end)
end)
