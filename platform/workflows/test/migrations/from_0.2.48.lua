-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Existing workflow_runs rows keep their status, timestamps, and pending flags
-- when the per-workflow count-cap retention partial index is added.
-- from: 0.2.48
-- covers: kickside.workflows.migrations:16_workflow_run_count_retention_index
local sql = require("sql")
local test = require("test")

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

local function seed_run(db, id, status, finished_at, pending)
    local finished_sql = finished_at and ("'" .. finished_at .. "'") or "NULL"
    execute(db, "INSERT INTO workflow_runs (run_id,dataflow_id,workflow_id,trigger_id,version,status,started_at,finished_at,terminal_event_pending,execution_identity_json)"
        .. " VALUES ('" .. id .. "','df-" .. id .. "','compat-count-cap-wf','compat-trigger',1,'" .. status
        .. "','2026-11-16T00:00:00Z'," .. finished_sql .. "," .. pending .. ",'{\"retained\":true}')")
end

return {
    seed = function(db)
        seed_run(db, "compat-cap-settled-1", "completed", "2026-11-16T00:01:00Z", "FALSE")
        seed_run(db, "compat-cap-settled-2", "failed", "2026-11-16T00:02:00Z", "FALSE")
        seed_run(db, "compat-cap-pending-event", "completed", "2026-11-16T00:03:00Z", "TRUE")
        seed_run(db, "compat-cap-running", "running", nil, "FALSE")
    end,
    check = function(db)
        local rows, err = db:query("SELECT run_id,status,execution_identity_json FROM workflow_runs"
            .. " WHERE workflow_id='compat-count-cap-wf' ORDER BY run_id")
        test.is_nil(err)
        test.eq(#rows, 4)
        for _, row in ipairs(rows) do
            test.eq(row.execution_identity_json, "{\"retained\":true}")
        end
    end,
    upgraded = function(db)
        local is_pg = db:type() == sql.type.POSTGRES
        local idx_query = is_pg
            and "SELECT COUNT(*) AS n FROM pg_indexes WHERE schemaname=current_schema() AND tablename='workflow_runs' AND indexname='idx_workflow_run_count_retention'"
            or "SELECT COUNT(*) AS n FROM sqlite_master WHERE type='index' AND tbl_name='workflow_runs' AND name='idx_workflow_run_count_retention'"
        local idx_rows, idx_err = db:query(idx_query)
        test.is_nil(idx_err)
        test.eq(tonumber(idx_rows[1].n), 1, "idx_workflow_run_count_retention")

        local eligible, eligible_err = db:query("SELECT run_id FROM workflow_runs WHERE workflow_id='compat-count-cap-wf'"
            .. " AND status IN ('completed','failed','cancelled','terminated')"
            .. " AND ((NOT terminal_event_pending AND finished_at IS NOT NULL) OR dataflow_id IS NULL)"
            .. " ORDER BY COALESCE(finished_at, started_at), run_id")
        test.is_nil(eligible_err)
        test.eq(#eligible, 2)
        test.eq(eligible[1].run_id, "compat-cap-settled-1")
        test.eq(eligible[2].run_id, "compat-cap-settled-2")
    end,
}
