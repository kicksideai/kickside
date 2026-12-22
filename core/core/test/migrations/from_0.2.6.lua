-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Invalid projection cursors gain retention pins and teardown gets its projection index without losing rows.
-- from: 0.2.6
-- covers: kickside.core.migrations:12_blocked_projection_pins kickside.core.migrations:16_teardown_projection_index
-- with: kickside/component@0.2.5 kickside/contract@0.2.4 kickside/execution@0.2.3 kickside/jobs@0.1.55
local test = require("test")

local INVALID_THREAD = "00000000-0000-4000-8000-000000001200"
local INVALID_PROJ = "00000000-0000-4000-8000-000000001210"
local INVALID_CURSOR = "00000000-0000-4000-8000-000000001220"
local ACTIVE_THREAD = "00000000-0000-4000-8000-000000001201"
local ACTIVE_PROJ = "00000000-0000-4000-8000-000000001211"
local ACTIVE_CURSOR = "00000000-0000-4000-8000-000000001221"

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

local function one(db, from)
    local rows, err = db:query("SELECT COUNT(*) AS n FROM " .. from)
    test.is_nil(err, from)
    test.eq(tonumber(rows[1].n), 1, from)
end

return {
    seed = function(db)
        for _, item in ipairs({
            { thread = INVALID_THREAD, proj = INVALID_PROJ, cursor = INVALID_CURSOR, state = "invalid", status = "invalid", err = "'published error'" },
            { thread = ACTIVE_THREAD, proj = ACTIVE_PROJ, cursor = ACTIVE_CURSOR, state = "valid", status = "active", err = "NULL" },
        }) do
            execute(db, "INSERT INTO kickside_thread (id,state,thread_class,component_id,attrs,event_count,max_pruned_seq,created_at,updated_at)"
                .. " VALUES ('" .. item.thread .. "','open','compat:projection','','{\"retained\":true}',5,3,'2026-10-01T00:00:00Z','2026-10-02T00:00:00Z')")
            execute(db, "INSERT INTO kickside_projection (id,thread_id,kind,projection_key,body,state,last_event_seq,created_at,updated_at)"
                .. " VALUES ('" .. item.proj .. "','" .. item.thread .. "','compat:projection','published','{\"retained\":true}','"
                .. item.state .. "',1,'2026-10-01T00:00:00Z','2026-10-02T00:00:00Z')")
            execute(db, "INSERT INTO kickside_projection_cursor (id,projection_id,thread_id,cursor_key,last_seq,status,last_error,generation,debounce_idle_ms,debounce_max_ms,created_at,updated_at)"
                .. " VALUES ('" .. item.cursor .. "','" .. item.proj .. "','" .. item.thread .. "','published',1,'"
                .. item.status .. "'," .. item.err .. ",2,0,0,'2026-10-01T00:00:00Z','2026-10-02T00:00:00Z')")
        end
    end,
    check = function(db)
        for _, item in ipairs({
            { thread = INVALID_THREAD, proj = INVALID_PROJ, cursor = INVALID_CURSOR, state = "invalid", status = "invalid", err = "last_error='published error'" },
            { thread = ACTIVE_THREAD, proj = ACTIVE_PROJ, cursor = ACTIVE_CURSOR, state = "valid", status = "active", err = "last_error IS NULL" },
        }) do
            one(db, "kickside_thread WHERE id='" .. item.thread .. "' AND state='open' AND thread_class='compat:projection'"
                .. " AND event_count=5 AND max_pruned_seq=3 AND created_at='2026-10-01T00:00:00Z'")
            one(db, "kickside_projection WHERE id='" .. item.proj .. "' AND thread_id='" .. item.thread
                .. "' AND kind='compat:projection' AND projection_key='published' AND state='" .. item.state .. "' AND last_event_seq=1")
            one(db, "kickside_projection_cursor WHERE id='" .. item.cursor .. "' AND projection_id='" .. item.proj
                .. "' AND thread_id='" .. item.thread .. "' AND status='" .. item.status .. "' AND " .. item.err
                .. " AND generation=2 AND debounce_idle_ms=0 AND debounce_max_ms=0")
        end
    end,
    upgraded = function(db)
        one(db, "kickside_retention_pin WHERE thread_id='" .. INVALID_THREAD .. "' AND consumer_key='projection:" .. INVALID_CURSOR
            .. "' AND cursor_seq=3 AND generation=1 AND command_id='" .. INVALID_CURSOR .. ":2' AND command_generation=2")
        local active_pins, err = db:query("SELECT COUNT(*) AS n FROM kickside_retention_pin WHERE thread_id='" .. ACTIVE_THREAD .. "'")
        test.is_nil(err)
        test.eq(tonumber(active_pins[1].n), 0)
        local kind = tostring(db:type())
        local idx_query = kind == "db.sql.postgres"
            and "SELECT COUNT(*) AS n FROM pg_indexes WHERE schemaname=current_schema() AND indexname='idx_projection_thread_id'"
            or "SELECT COUNT(*) AS n FROM sqlite_master WHERE type='index' AND name='idx_projection_thread_id'"
        local idx, idx_err = db:query(idx_query)
        test.is_nil(idx_err)
        test.eq(tonumber(idx[1].n), 1)
    end,
}
