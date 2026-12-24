-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Existing workflow_def_state rows keep their metadata when workflow_groups,
-- group_id, description, and preview_json are added.
-- from: 0.2.43
-- covers: kickside.workflows.migrations:15_workflow_groups
local sql = require("sql")
local test = require("test")

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

return {
    seed = function(db)
        execute(db, "INSERT INTO workflow_def_state (workflow_id, head_seq, definition_edit_seq, labels)"
            .. " VALUES ('compat-group-wf', 3, 3, '[\"ops\",\"monitor\"]')")
    end,
    check = function(db)
        local rows, err = db:query("SELECT workflow_id, head_seq, labels FROM workflow_def_state WHERE workflow_id = 'compat-group-wf'")
        test.is_nil(err)
        test.eq(#rows, 1)
        test.eq(tonumber(rows[1].head_seq), 3)
        test.eq(tostring(rows[1].labels), '["ops","monitor"]')
    end,
    upgraded = function(db)
        local rows, err = db:query("SELECT workflow_id, group_id, description, preview_json FROM workflow_def_state WHERE workflow_id = 'compat-group-wf'")
        test.is_nil(err)
        test.eq(#rows, 1)
        test.is_nil(rows[1].group_id)
        test.eq(tostring(rows[1].description or ""), "")
        test.eq(tostring(rows[1].preview_json or ""), "{}")

        local g_rows, g_err = db:query("SELECT COUNT(*) AS n FROM workflow_groups")
        test.is_nil(g_err)
        test.eq(tonumber(g_rows[1].n), 0)

        local is_pg = db:type() == sql.type.POSTGRES
        local idx_q = is_pg
            and "SELECT COUNT(*) AS n FROM pg_indexes WHERE schemaname=current_schema() AND tablename='workflow_def_state' AND indexname='idx_wf_def_state_group'"
            or "SELECT COUNT(*) AS n FROM sqlite_master WHERE type='index' AND tbl_name='workflow_def_state' AND name='idx_wf_def_state_group'"
        local i_rows, i_err = db:query(idx_q)
        test.is_nil(i_err)
        test.eq(tonumber(i_rows[1].n), 1)
    end,
}
