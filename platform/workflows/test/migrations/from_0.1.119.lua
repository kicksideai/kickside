-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Workflow runs keep their status, flags and execution identity when deletion admission indexes are added.
-- from: 0.1.119
-- covers: kickside.workflows.migrations:08_delete_admission_index kickside.workflows.migrations:09_automation_delete_admission_index
-- with: kickside/automation@0.1.128 kickside/blocks@0.1.37 kickside/component@0.2.5 kickside/contract@0.2.4 kickside/core@0.2.6 kickside/execution@0.2.3 kickside/jobs@0.1.55
local sql = require("sql")
local test = require("test")

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

local function seed_run(db, id, trigger, status, pending)
    execute(db, "INSERT INTO workflow_runs (run_id,workflow_id,trigger_id,version,status,started_at,terminal_event_pending,execution_identity_json)"
        .. " VALUES ('" .. id .. "','compat-delete-workflow','" .. trigger .. "',1,'" .. status
        .. "','2026-11-16T00:00:00Z'," .. pending .. ",'{\"retained\":true}')")
end

return {
    seed = function(db)
        seed_run(db, "compat-delete-a-ack", "compat-auto-a", "completed", "FALSE")
        seed_run(db, "compat-delete-a-pending", "compat-auto-a", "pending", "FALSE")
        seed_run(db, "compat-delete-a-running", "compat-auto-a", "running", "FALSE")
        seed_run(db, "compat-delete-a-unpublished", "compat-auto-a", "completed", "TRUE")
        seed_run(db, "compat-delete-b-pending", "compat-auto-b", "pending", "FALSE")
    end,
    check = function(db)
        local rows, err = db:query("SELECT run_id,status,trigger_id,execution_identity_json FROM workflow_runs"
            .. " WHERE workflow_id='compat-delete-workflow' ORDER BY run_id")
        test.is_nil(err)
        test.eq(#rows, 5)
        for _, row in ipairs(rows) do
            test.eq(row.execution_identity_json, "{\"retained\":true}")
        end
    end,
    upgraded = function(db)
        local is_pg = db:type() == sql.type.POSTGRES
        for _, idx_name in ipairs({ "idx_workflow_delete_blockers", "idx_automation_delete_blockers" }) do
            local query = is_pg
                and "SELECT COUNT(*) AS n FROM pg_indexes WHERE schemaname=current_schema() AND tablename='workflow_runs' AND indexname='" .. idx_name .. "'"
                or "SELECT COUNT(*) AS n FROM sqlite_master WHERE type='index' AND tbl_name='workflow_runs' AND name='" .. idx_name .. "'"
            local rows, err = db:query(query)
            test.is_nil(err)
            test.eq(tonumber(rows[1].n), 1, idx_name)
        end
        local blockers, err = db:query("SELECT run_id FROM workflow_runs WHERE workflow_id='compat-delete-workflow'"
            .. " AND (status IN ('pending','running') OR terminal_event_pending) ORDER BY run_id")
        test.is_nil(err)
        test.eq(#blockers, 4)
    end,
}
