-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Upgrading from 0.3.82 enables SQLite incremental auto_vacuum on small databases without losing thread rows.
-- from: 0.3.82
-- covers: kickside.core.migrations:26_sqlite_auto_vacuum
local sql = require("sql")
local test = require("test")

local THREAD_ID = "00000000-0000-4000-8000-000000002600"

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

return {
    seed = function(db)
        execute(db, "INSERT INTO kickside_thread (id,state,thread_class,component_id,attrs,event_count,max_pruned_seq,created_at,updated_at)"
            .. " VALUES ('" .. THREAD_ID .. "','open','compat:vacuum','','{\"retained\":true}',2,1,'2026-12-01T00:00:00Z','2026-12-02T00:00:00Z')")
    end,
    check = function(db)
        local rows, err = db:query("SELECT id,state,thread_class,event_count,max_pruned_seq FROM kickside_thread WHERE id='" .. THREAD_ID .. "'")
        test.is_nil(err)
        test.eq(#rows, 1)
        test.eq(rows[1].state, "open")
        test.eq(rows[1].thread_class, "compat:vacuum")
        test.eq(tonumber(rows[1].event_count), 2)
        test.eq(tonumber(rows[1].max_pruned_seq), 1)
    end,
    upgraded = function(db)
        if db:type() == sql.type.SQLITE then
            local av, av_err = db:query("SELECT auto_vacuum FROM pragma_auto_vacuum")
            test.is_nil(av_err)
            test.eq(tonumber(av[1].auto_vacuum), 2)
        end
    end,
}
