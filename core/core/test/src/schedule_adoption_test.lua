-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A cursor stored without a schedule takes the installed one; every other
-- difference between a stored and an installed declaration is refused.
local fixture = require("fixture")
local json = require("json")
local lifecycle = require("lifecycle")
local projections = require("projections")
local provision = require("provision")
local security = require("security")
local sql = require("sql")
local test = require("test")
local uuid = require("uuid")

local KIND = "test.schedule"
local OWN = "test.schedule.lifecycle"
local IMPL = "app:schedule_kind"
local REFUSED = "projection_declaration_requires_registration"

local function in_db(run)
    local db = assert(sql.get("app:db"))
    local ok, value = pcall(run, db)
    assert(select(2, db:release()) == nil)
    if not ok then error(value) end
    return value
end

local function one(statement, args)
    return in_db(function(db)
        local rows = assert(db:query(statement, args))
        test.eq(#rows, 1)
        return rows[1]
    end)
end

-- Every stored fact the adoption leaves alone, with the schedule beside it.
local function stored(component_id, kind)
    local cursor = one([[SELECT c.* FROM kickside_projection_cursor c JOIN kickside_projection p ON p.id=c.projection_id
        WHERE c.thread_id=$1 AND p.kind=$2]], {kind == OWN and lifecycle.thread_id(component_id) or component_id, kind or KIND})
    local schedule = {tonumber(cursor.debounce_idle_ms), tonumber(cursor.debounce_max_ms)}
    local touched = cursor.updated_at
    cursor.debounce_idle_ms, cursor.debounce_max_ms, cursor.updated_at = nil, nil, nil
    local facts = {
        cursor = cursor,
        projection = one("SELECT * FROM kickside_projection WHERE id=$1", {cursor.projection_id}),
        job = one("SELECT * FROM kickside_job WHERE id=$1", {cursor.job_id}),
        access = in_db(function(db)
            return assert(db:query([[SELECT access_id,subject_id,subject_type,access_mask FROM kickside_component_access
                WHERE component_id=$1 ORDER BY access_id]], {component_id}))
        end),
        pins = in_db(function(db)
            return assert(db:query("SELECT * FROM kickside_retention_pin WHERE thread_id=$1 ORDER BY consumer_key", {cursor.thread_id}))
        end),
    }
    return facts, schedule, touched
end

local function set_schedule(component_id, idle, maximum, kind)
    local facts = stored(component_id, kind)
    in_db(function(db)
        assert(db:execute("UPDATE kickside_projection_cursor SET debounce_idle_ms=$1,debounce_max_ms=$2 WHERE id=$3",
            {idle, maximum, facts.cursor.id}))
    end)
end

local function same(actual, expected, path)
    if type(expected) ~= "table" then return test.eq(actual, expected, path) end
    test.eq(type(actual), "table", path)
    for key, value in pairs(expected) do same(actual[key], value, path .. "." .. tostring(key)) end
    for key in pairs(actual) do test.not_nil(expected[key], path .. "." .. tostring(key)) end
end

-- One start-up pass over every component; returns the refusal of the given one.
local function start_up(f, component_id)
    local opener = assert(security.new_actor("system:lifecycle", {system = true, groups = {"system", "lifecycle"}}))
    local continuation, refusal
    repeat
        local summary, err = provision.converge(opener, f.test_scope(), continuation)
        assert(summary and not err, tostring(err))
        for _, skipped in ipairs(summary.skipped) do
            if skipped.component_id == component_id then refusal = skipped end
        end
        continuation = summary.continuation
    until not continuation
    return refusal
end

return {run = test.run_cases(function()
    test.describe("Schedule of a stored projection cursor", function()
        local f = fixture.new()
        local created = {}

        test.after_each(function()
            for _, id in ipairs(created) do
                in_db(function(db)
                    assert(db:execute("DELETE FROM kickside_components WHERE component_id=$1", {id}))
                    for _, thread in ipairs(assert(db:query("SELECT id FROM kickside_thread WHERE id=$1 OR id=$2",
                        {id, lifecycle.thread_id(id)}))) do
                        for _, row in ipairs(assert(db:query("SELECT id FROM kickside_projection WHERE thread_id=$1", {thread.id}))) do
                            assert(projections.remove_projection(db, thread.id, {projection_id = row.id}))
                        end
                        assert(db:execute("DELETE FROM kickside_thread WHERE id=$1", {thread.id}))
                    end
                end)
            end
            created = {}
        end)

        local function ensure(id, impl)
            return f.run_as(f.owner, "ensure_thread", {component_id = id, impl_id = impl or IMPL})
        end

        local function component(kind, impl)
            local id = uuid.v7()
            created[#created + 1] = id
            assert(f.register_bare_component(f.owner, id, kind or IMPL, {}))
            assert(ensure(id, impl))
            return id
        end

        -- A paused cursor with a position and a continuation, stored without a schedule.
        local function unscheduled()
            local id = component()
            assert(f.run_as(f.owner, "append_event", {thread_id = id, event = {type = "app:threads_cv_trigger", body = {}}}))
            local facts, schedule = stored(id)
            same(schedule, {15000, 60000}, "schedule")
            in_db(function(db)
                assert(db:execute([[UPDATE kickside_projection_cursor SET debounce_idle_ms=0,debounce_max_ms=0,
                    status='paused',last_seq=1,continuation='page-2',updated_at=created_at WHERE id=$1]], {facts.cursor.id}))
            end)
            return id
        end

        for _, path in ipairs({"start-up", "first write"}) do
            test.it("takes the declared schedule at " .. path .. " and keeps everything else", function()
                local id = unscheduled()
                local before = stored(id)
                local function run()
                    if path == "start-up" then
                        local refusal = start_up(f, id)
                        test.is_nil(refusal, refusal and refusal.reason)
                    else
                        local _, err = ensure(id)
                        test.is_nil(err)
                    end
                end
                run()
                local after, schedule, touched = stored(id)
                same(schedule, {15000, 60000}, "schedule")
                same(after, before, "stored")

                run()
                local again, repeated, touched_again = stored(id)
                same(repeated, {15000, 60000}, "schedule")
                same(again, before, "stored")
                test.eq(touched_again, touched)
            end)
        end

        test.it("takes the declared schedule of a component's own lifecycle projection", function()
            local id = component()
            set_schedule(id, 0, 0, OWN)
            local before = stored(id, OWN)
            local refusal = start_up(f, id)
            test.is_nil(refusal, refusal and refusal.reason)
            local after, schedule = stored(id, OWN)
            same(schedule, {15000, 60000}, "schedule")
            same(after, before, "stored")
        end)

        for _, other in ipairs({{0, 60000}, {15000, 30000}, {15, 30}}) do
            test.it("refuses a stored schedule of " .. other[1] .. "/" .. other[2], function()
                local id = component()
                set_schedule(id, other[1], other[2])
                local before = stored(id)
                test.eq(assert(start_up(f, id)).error.details.code, REFUSED)
                local ensured, err = ensure(id)
                test.is_nil(ensured)
                test.contains(tostring(err), "has a different stored declaration")
                local after, schedule = stored(id)
                same(schedule, other, "schedule")
                same(after, before, "stored")
            end)
        end

        test.it("refuses another difference on a cursor without a schedule", function()
            local id = unscheduled()
            local facts = stored(id)
            local body = facts.projection.body
            if type(body) == "string" then body = assert(json.decode(body)) end
            body.worker_config = {language = "en"}
            in_db(function(db)
                assert(db:execute("UPDATE kickside_projection SET body=$1 WHERE id=$2",
                    {assert(json.encode(body)), facts.projection.id}))
            end)
            local before = stored(id)
            test.eq(assert(start_up(f, id)).error.details.code, REFUSED)
            local ensured, err = ensure(id)
            test.is_nil(ensured)
            test.contains(tostring(err), "has a different stored declaration")
            local after, schedule = stored(id)
            same(schedule, {0, 0}, "schedule")
            same(after, before, "stored")
        end)

        -- A cursor without a schedule that still runs the worker the installed one replaces.
        local function predecessor(kind, descriptor)
            local id = component(kind, descriptor)
            local installed = stored(id)
            local body = installed.projection.body
            if type(body) == "string" then body = assert(json.decode(body)) end
            in_db(function(db)
                assert(projections.register_projection(db, id, {kind = KIND, worker_ref = "func://app:test_count_worker",
                    worker_input_mode = "prefetch_events", events = body.events, execution_identity_row = {
                        actor_id = installed.cursor.actor_id, actor_context = installed.cursor.execution_identity_json}}))
            end)
            local _, unset = stored(id)
            same(unset, {0, 0}, "schedule")
            return id
        end

        test.it("changes nothing when a member's call only observes a worker change", function()
            local descriptor = "app:schedule_deferred_descriptor"
            local id = predecessor("app:schedule_deferred_kind", descriptor)
            local before, _, touched = stored(id)
            local _, err = ensure(id, descriptor)
            test.is_nil(err)
            local after, schedule, touched_after = stored(id)
            same(schedule, {0, 0}, "schedule")
            same(after, before, "stored")
            test.eq(touched_after, touched)
        end)

        test.it("hands an unscheduled cursor to a compatible worker with the declared schedule", function()
            local id = predecessor("app:schedule_transition_kind", "app:schedule_transition_descriptor")
            assert(f.run_as(f.owner, "pause_projection", {thread_id = id, kind = KIND}))
            local before = stored(id)

            local refusal = start_up(f, id)
            test.is_nil(refusal, refusal and refusal.reason)
            local after, schedule = stored(id)
            same(schedule, {15000, 60000}, "schedule")
            local moved = after.projection.body
            if type(moved) == "string" then moved = assert(json.decode(moved)) end
            test.eq(moved.meta.worker_ref, "proc://app:declared_checkpoint_worker")
            test.eq(tonumber(after.cursor.generation), assert(tonumber(before.cursor.generation)) + 1)
            before.cursor.generation, after.cursor.generation = nil, nil
            same(after.cursor, before.cursor, "cursor")
            same(after.job, before.job, "job")
        end)

        test.it("refuses the declaration without a schedule once a second one has scheduled their cursor", function()
            local immediate, delayed = "app:schedule_shared_immediate", "app:schedule_shared_delayed"
            local id = component("app:schedule_shared_kind", immediate)
            local _, unset = stored(id)
            same(unset, {0, 0}, "schedule")
            assert(ensure(id, delayed))
            local ensured, err = ensure(id, immediate)
            test.is_nil(ensured)
            test.contains(tostring(err), "has a different stored declaration")
            local refusal = assert(start_up(f, id))
            test.eq(refusal.error.details.code, REFUSED)
            test.eq(refusal.impl_id, immediate)
            local _, schedule = stored(id)
            same(schedule, {15000, 60000}, "schedule")
        end)
    end)
end)}
