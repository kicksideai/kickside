-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Index on workflow_def_state (terminal_runs DESC, workflow_id ASC) supporting
-- Lane B keyset pagination and count-cap deadline lookups without full-scanning
-- workflow_def_state.
local function execute(db: any, statement: string)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "migrate Workflow def_state terminal_runs index")) end
end

return require("migration").define(function()
    migration("17 workflow def state terminal runs index", function()
        for _, engine in ipairs({ "sqlite", "postgres" }) do
            database(engine, function()
                up(function(db)
                    execute(db, [[CREATE INDEX IF NOT EXISTS idx_wf_def_state_terminal_runs
                        ON workflow_def_state (terminal_runs DESC, workflow_id ASC)]])
                end)
                down(function(db)
                    execute(db, "DROP INDEX IF EXISTS idx_wf_def_state_terminal_runs")
                end)
            end)
        end
    end)
end)
