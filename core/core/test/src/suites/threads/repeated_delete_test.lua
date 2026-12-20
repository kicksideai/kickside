-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A delete of a deleted thread answers one declared outcome: the public delete
-- conceals absence as denied access, whether the component is gone and the
-- thread reap is still pending, or the thread is gone too.
local deletion_worker = require("deletion_worker")
local test = require("test")
local fixture = require("fixture")
local sql = require("sql")
local uuid = require("uuid")
local funcs = require("funcs")

local function concealed(err: any)
    test.not_nil(err)
    if err == nil then return end
    test.is_true(errors.is(err, errors.PERMISSION_DENIED), err:kind() .. " " .. tostring(err))
end

local function rows(statement: string, args: { any }): { any }
    local db = assert(sql.get("app:db"))
    local found = assert(db:query(statement, args))
    db:release()
    return found
end

return { run = test.run_cases(function()
    test.describe("Thread repeated delete", function()
        test.it("answers a delete of a fully deleted thread as denied access", function()
            local f = fixture.new()
            local thread = assert(f.as_owner("create", { thread_class = "repeated-delete" }))
            local id = thread.thread_id or thread.id
            local accepted, err = f.as_owner("delete", { thread_id = id })
            test.is_nil(err, tostring(err))
            if accepted.in_progress then test.is_nil(select(2, deletion_worker.run(id))) end
            test.eq(#rows("SELECT id FROM kickside_thread WHERE id=$1", { id }), 0)
            local _, again = f.as_owner("delete", { thread_id = id })
            concealed(again)
        end)

        test.it("answers a delete while the deleted component's thread reap is pending as denied access", function()
            local f = fixture.new()
            local thread = assert(f.as_owner("create", { thread_class = "repeated-delete" }))
            local id = thread.thread_id or thread.id
            local db = assert(sql.get("app:db"))
            for i = 1, 305 do
                assert(db:execute("INSERT INTO kickside_projection (id,thread_id,kind,projection_key,body,state,last_event_seq,created_at,updated_at)"
                    .. " VALUES ($1,$2,$3,'default','{}','valid',0,$4,$4)",
                    { uuid.v4(), id, "repeated-" .. tostring(i), "2026-01-01T00:00:00Z" }))
            end
            db:release()
            local accepted, err = f.as_owner("delete", { thread_id = id })
            test.is_nil(err, tostring(err))
            test.is_true(accepted.in_progress)
            test.is_nil(select(2, deletion_worker.run(id)))
            test.eq(#rows("SELECT component_id FROM kickside_components WHERE component_id=$1", { id }), 0)
            test.eq(#rows("SELECT id FROM kickside_thread WHERE id=$1", { id }), 1)
            local _, again = f.as_owner("delete", { thread_id = id })
            concealed(again)
            for _ = 1, 5 do
                if #rows("SELECT component_id FROM kickside_component_thread_reap WHERE component_id=$1", { id }) == 0 then break end
                local tick = assert(funcs.new():call("kickside.component:retention", {}))
                test.is_true(tick.success, tostring(tick.error))
            end
            test.eq(#rows("SELECT id FROM kickside_thread WHERE id=$1", { id }), 0)
        end)
    end)
end) }
