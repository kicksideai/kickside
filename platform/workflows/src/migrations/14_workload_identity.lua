-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local legacy = require("legacy_workload")
local runs = {table_name = "workflow_runs", keys = {"run_id"}, identity = "execution_identity_json",
    db_config = "kickside.workflows:db_config"}

return require("migration").define(function()
    migration("14 restore workflow run execution authority", function()
        for _, engine in ipairs({"postgres", "sqlite"}) do
            database(engine, function()
                up(function(tx, checkpoint)
                    return legacy.restore_rows(tx, engine, checkpoint, runs)
                end, "batch")
                -- The data upgrade adds no schema and deleted setup keys cannot be restored.
                down(function() end)
            end)
        end
    end)
end)
