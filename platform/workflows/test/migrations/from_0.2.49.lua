-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Existing workflow_def_state rows keep their terminal_runs counts and support
-- ordered over-cap scans when idx_wf_def_state_terminal_runs is added.
-- from: 0.2.49
-- covers: kickside.workflows.migrations:17_workflow_def_state_terminal_runs_index
local sql = require("sql")
local test = require("test")

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

return {
    seed = function(db)
        execute(db, "INSERT INTO workflow_def_state (workflow_id, head_seq, terminal_runs) VALUES ('compat-def-cap-a', 1, 10)")
        execute(db, "INSERT INTO workflow_def_state (workflow_id, head_seq, terminal_runs) VALUES ('compat-def-cap-b', 1, 25)")
    end,
    check = function(db)
        local rows, err = db:query("SELECT workflow_id, terminal_runs FROM workflow_def_state WHERE workflow_id IN ('compat-def-cap-a','compat-def-cap-b') ORDER BY terminal_runs DESC, workflow_id ASC")
        test.is_nil(err)
        test.eq(#rows, 2)
        test.eq(rows[1].workflow_id, "compat-def-cap-b")
        test.eq(tonumber(rows[1].terminal_runs), 25)
        test.eq(rows[2].workflow_id, "compat-def-cap-a")
        test.eq(tonumber(rows[2].terminal_runs), 10)
    end,
    upgraded = function(db)
        local is_pg = db:type() == sql.type.POSTGRES
        local idx_query = is_pg
            and "SELECT COUNT(*) AS n FROM pg_indexes WHERE schemaname=current_schema() AND tablename='workflow_def_state' AND indexname='idx_wf_def_state_terminal_runs'"
            or "SELECT COUNT(*) AS n FROM sqlite_master WHERE type='index' AND tbl_name='workflow_def_state' AND name='idx_wf_def_state_terminal_runs'"
        local idx_rows, idx_err = db:query(idx_query)
        test.is_nil(idx_err)
        test.eq(tonumber(idx_rows[1].n), 1, "idx_wf_def_state_terminal_runs")
    end,
}
