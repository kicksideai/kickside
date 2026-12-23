-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The installed module decides when a stored projection runs: start-up applies its
-- waiting times and a write keeps the stored ones. A difference in what the
-- projection reads or how it computes is refused.
local fixture = require("fixture")
local json = require("json")
local lifecycle = require("lifecycle")
local projections = require("projections")
local provision = require("provision")
local register = require("register")
local registry = require("registry")
local security = require("security")
local sql = require("sql")
local test = require("test")
local time = require("time")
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

-- The stored time of the last write, taken once its full second has passed, so
-- any later write shows.
local function settled(component_id, kind)
    time.sleep("1100ms")
    return select(3, stored(component_id, kind))
end

local function same(actual, expected, path)
    if type(expected) ~= "table" then return test.eq(actual, expected, path) end
    test.eq(type(actual), "table", path)
    for key, value in pairs(expected) do same(actual[key], value, path .. "." .. tostring(key)) end
    for key in pairs(actual) do test.not_nil(expected[key], path .. "." .. tostring(key)) end
end

-- One start-up pass over every component; returns the refusal of the given one.
local function start_up(f, component_id, observe)
    local opener = assert(security.new_actor("system:lifecycle", {system = true, groups = {"system", "lifecycle"}}))
    local continuation, refusal
    repeat
        local summary, err = provision.converge(opener, f.test_scope(), continuation)
        assert(summary and not err, tostring(err))
        for _, skipped in ipairs(summary.skipped) do
            if skipped.component_id == component_id then refusal = skipped end
            if observe then observe(skipped) end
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

        -- A paused cursor with a position and a continuation, stored with another schedule.
        local function scheduled(idle, maximum)
            local id = component()
            assert(f.run_as(f.owner, "append_event", {thread_id = id, event = {type = "app:threads_cv_trigger", body = {}}}))
            local facts, schedule = stored(id)
            same(schedule, {15000, 60000}, "schedule")
            in_db(function(db)
                assert(db:execute([[UPDATE kickside_projection_cursor SET debounce_idle_ms=$1,debounce_max_ms=$2,
                    status='paused',last_seq=1,continuation='page-2',updated_at=created_at WHERE id=$3]],
                    {idle, maximum, facts.cursor.id}))
            end)
            return id
        end

        for _, other in ipairs({{0, 0}, {0, 60000}, {15000, 30000}, {10000, 60000}}) do
            local name = other[1] .. "/" .. other[2]
            test.it("replaces a stored schedule of " .. name .. " at start-up and keeps everything else", function()
                local id = scheduled(other[1], other[2])
                local before = stored(id)
                local refusal = start_up(f, id)
                test.is_nil(refusal, refusal and refusal.reason)
                local after, schedule = stored(id)
                same(schedule, {15000, 60000}, "schedule")
                same(after, before, "stored")

                local touched = settled(id)
                test.is_nil(start_up(f, id))
                local again, repeated, touched_again = stored(id)
                same(repeated, {15000, 60000}, "schedule")
                same(again, before, "stored")
                test.eq(touched_again, touched)
            end)

            test.it("accepts a write on a stored schedule of " .. name .. " and leaves it", function()
                local id = scheduled(other[1], other[2])
                local touched = settled(id)
                local before = stored(id)
                local _, err = ensure(id)
                test.is_nil(err)
                local after, schedule, touched_after = stored(id)
                same(schedule, other, "schedule")
                same(after, before, "stored")
                test.eq(touched_after, touched)
            end)
        end

        test.it("applies the schedule to a cursor whose generation moves after start-up read it", function()
            local id = scheduled(10000, 60000)
            local cursor_id = stored(id).cursor.id
            assert(f.run_as(f.owner, "resume_projection", {thread_id = id, cursor_id = cursor_id}))
            assert(f.run_as(f.owner, "pause_projection", {thread_id = id, cursor_id = cursor_id}))
            local touched = settled(id)
            local before = stored(id)
            in_db(function(db) test.is_nil(register.apply_schedule(db, {cursor_id}, 15000, 60000)) end)
            local after, schedule, touched_after = stored(id)
            same(schedule, {15000, 60000}, "schedule")
            same(after, before, "stored")
            test.neq(touched_after, touched)

            touched = settled(id)
            in_db(function(db) test.is_nil(register.apply_schedule(db, {cursor_id}, 15000, 60000)) end)
            local _, _, touched_again = stored(id)
            test.eq(touched_again, touched)
        end)

        test.it("schedules every component of a page in one start-up", function()
            local ids = {scheduled(0, 0), scheduled(10000, 60000), scheduled(15000, 30000)}
            local before = {}
            for index, id in ipairs(ids) do before[index] = stored(id) end
            for _, id in ipairs(ids) do test.is_nil(start_up(f, id)) end
            for index, id in ipairs(ids) do
                local after, schedule = stored(id)
                same(schedule, {15000, 60000}, "schedule")
                same(after, before[index], "stored")
            end
        end)

        test.it("keeps the schedule of a newer server while an older one writes", function()
            local id = component()
            local function install(idle)
                local entry = assert(registry.get(IMPL))
                entry.meta.projections[1].debounce_idle_ms = idle
                local changes = assert(registry.snapshot()):changes()
                changes:update(entry)
                test.is_nil(select(2, changes:apply()))
            end
            install(10000)
            local refusal = start_up(f, id)
            install(15000)
            test.is_nil(refusal, refusal and refusal.reason)
            local before, newer = stored(id)
            same(newer, {10000, 60000}, "schedule")
            local _, err = ensure(id)
            test.is_nil(err)
            local after, schedule = stored(id)
            same(schedule, {10000, 60000}, "schedule")
            same(after, before, "stored")
        end)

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

        local differences = {
            worker = function(body) body.meta.worker_ref = "func://app:another_worker" end,
            input = function(body) body.meta.worker_input_mode = "cursor_only" end,
            filter = function(body) body.events = {input = {{type = "app:threads_ws_trigger"}}} end,
            settings = function(body) body.worker_config = {language = "en"} end,
        }
        for name, change in pairs(differences) do
            test.it("refuses another " .. name .. " and keeps the stored schedule", function()
                local id = scheduled(10000, 60000)
                local facts = stored(id)
                local body = facts.projection.body
                if type(body) == "string" then body = assert(json.decode(body)) end
                change(body)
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
                same(schedule, {10000, 60000}, "schedule")
                same(after, before, "stored")
            end)
        end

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
            local touched = settled(id)
            local before = stored(id)
            local _, err = ensure(id, descriptor)
            test.is_nil(err)
            local after, schedule, touched_after = stored(id)
            same(schedule, {0, 0}, "schedule")
            same(after, before, "stored")
            test.eq(touched_after, touched)
        end)

        test.it("hands a cursor to a compatible worker with the declared schedule", function()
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

        test.it("reports two declarations that disagree on their cursor's schedule and leaves it", function()
            local immediate, delayed = "app:schedule_shared_immediate", "app:schedule_shared_delayed"
            local id = component("app:schedule_shared_kind", immediate)
            set_schedule(id, 5000, 30000)
            local touched = settled(id)
            local before = stored(id)
            local reports = {}
            local refusal = start_up(f, id, function(skipped)
                if skipped.error.details and skipped.error.details.code == "projection_schedule_disagreement" then
                    reports[#reports + 1] = skipped
                end
            end)
            test.is_nil(refusal, refusal and refusal.reason)
            test.eq(#reports, 1)
            test.contains(reports[1].reason, immediate)
            test.contains(reports[1].reason, delayed)
            for _, impl in ipairs({immediate, delayed}) do
                local _, err = ensure(id, impl)
                test.is_nil(err)
            end
            local after, schedule, touched_after = stored(id)
            same(schedule, {5000, 30000}, "schedule")
            same(after, before, "stored")
            test.eq(touched_after, touched)
        end)
    end)
end)}
