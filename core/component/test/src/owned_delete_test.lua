-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A component's delete takes the children it owns with it: custody children
-- are deleted through their own jobs before the parent's teardown, foreign
-- children anywhere under that custody refuse the delete with the child named,
-- and an owned child stays under its owner. Runs on SQLite and PostgreSQL.
local deletion_worker = require("deletion_worker")
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local contract = require("contract")
local security = require("security")
local funcs = require("funcs")
local command = require("command")
local component = require("component")

local PARENT = "app:owned_parent"
local CHILD = "app:owned_child"
local REFUSING = "app:deletable_admission_binding"
local RACING = "app:owned_racing"
local FINISHING = "app:owned_finishing"
local FOREIGN = "kickside.test:owned_foreign"
local HIDDEN = "app:deletable_ok_binding"
local PRODUCER = "app.component_suites.binding:register_test_child"

local function scope(extra: string?): any
    local policies = { assert(security.policy("app:test_scope_policy")) }
    if extra then policies[#policies + 1] = assert(security.policy(extra)) end
    return assert(security.new_scope(policies))
end

local function service(actor_id: string, extra: string?): any
    local svc = assert(contract.get("kickside.component:component_service"))
    return assert(svc:with_actor(assert(security.new_actor(actor_id, {}))):with_scope(scope(extra)):open())
end

local function query(statement: string, args: { any }?): { any }
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(statement, args or {})
    db:release()
    if err then error(tostring(err)) end
    return rows
end

local function execute(statement: string, args: { any }?)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, args or {})
    db:release()
    if err then error(tostring(err)) end
end

local function row(id: string): any
    return query("SELECT component_id,parent_id,deleting_at FROM kickside_components WHERE component_id=$1", { id })[1]
end

local function owner_of(id: string): string?
    local rows = query("SELECT value FROM kickside_component_meta WHERE component_id=$1 AND key='owner'", { id })
    return rows[1] and rows[1].value or nil
end

-- Every component a case creates, in creation order; swept after the case.
local created: { { id: string, owner: string } } = {}

local function track(id: string, owner: string): string
    created[#created + 1] = { id = id, owner = owner }
    return id
end

local function create(owner: string, kind: string, parent: string?, title: string?): string
    local result = assert(service(owner):register({ impl_id = kind, parent_id = parent,
        meta = title and { title = title } or nil }))
    if not result.success then error(tostring(result.error)) end
    return track(result.component_id, owner)
end

-- An owned child registered by its admitted producer for the parent's owner.
local function owned(owner: string, kind: string, parent: string): string
    local producer = funcs.new():with_actor(assert(security.new_actor(owner, {}))):with_scope(scope())
    local result = assert(producer:call(PRODUCER, { impl_id = kind, parent_id = parent, private_context = { label = "owned" } }))
    if not result.success then error(tostring(result.error)) end
    test.eq(owner_of(result.component_id), parent)
    return track(result.component_id, owner)
end

local function prepare_tables()
    local serial = query("SELECT 1 AS one")[1] and (function()
        local db = assert(sql.get("app:db"))
        local kind = db:type()
        db:release()
        return kind == sql.type.POSTGRES and "BIGSERIAL PRIMARY KEY" or "INTEGER PRIMARY KEY AUTOINCREMENT"
    end)()
    execute("CREATE TABLE IF NOT EXISTS owned_delete_order (id " .. serial .. ", component_id TEXT NOT NULL)")
    execute("CREATE TABLE IF NOT EXISTS owned_delete_gate (component_id TEXT PRIMARY KEY)")
end

local function deleted_order(ids: { string }): { [string]: integer }
    local positions: { [string]: integer } = {}
    local wanted: { [string]: boolean } = {}
    for _, id in ipairs(ids) do wanted[id] = true end
    local index = 0
    for _, r in ipairs(query("SELECT component_id FROM owned_delete_order ORDER BY id")) do
        if wanted[r.component_id] then
            index = index + 1
            positions[r.component_id] = index
        end
    end
    return positions
end

local function marked(id: string): boolean
    local r = row(id)
    return r ~= nil and r.deleting_at ~= nil
end

-- Runs the pending deletion job of each id in turn, once.
local function work(ids: { string }): { any }
    local results = {}
    for index, id in ipairs(ids) do
        local result, err = deletion_worker.run(id)
        results[index] = { result = result, err = err }
    end
    return results
end

-- Deletes what a case left behind, newest first, so its rows do not outlive it.
-- Components whose own admission always refuses stay.
local function sweep()
    for index = #created, 1, -1 do
        local entry = created[index]
        if row(entry.id) then
            service(entry.owner):delete({ component_id = entry.id, child_policy = "reparent_root" })
        end
    end
    for _ = 1, 10 do
        local pending = false
        for _, entry in ipairs(created) do
            if row(entry.id) and query("SELECT 1 AS one FROM kickside_job WHERE owner_kind='component' AND owner_id=$1 AND status='pending'",
                { entry.id })[1] then
                pending = true
                deletion_worker.run(entry.id)
            end
        end
        if not pending then break end
    end
    created = {}
end

local function refused(result: any, code: string, parent: string, retryable: boolean?): any
    test.eq(result.success, false)
    test.eq(result.kind, errors.CONFLICT, tostring(result.error))
    test.eq(result.retryable == true, retryable == true)
    test.eq(result.details.code, code)
    test.eq(result.details.component_id, parent)
    return result.details
end

local run_cases = test.run_cases(function()
    test.describe("Component delete takes its owned children", function()
        local suffix = uuid.v4():sub(1, 8)
        local owner = "owned-owner-" .. suffix
        local stranger = "owned-stranger-" .. suffix
        prepare_tables()
        test.after_each(sweep)

        test.it("deletes the placed custody subtree before the parent, each child through its own job", function()
            local parent = create(owner, PARENT, nil)
            local first = owned(owner, CHILD, parent)
            local second = owned(owner, CHILD, parent)
            local grandchild = owned(owner, CHILD, first)
            local accepted = assert(service(owner):delete({ component_id = parent }))
            test.is_true(accepted.in_progress, tostring(accepted.error))
            local enrolled = work({ parent })[1]
            test.is_nil(enrolled.err)
            test.is_false(enrolled.result.deleted)
            test.is_true(marked(first))
            test.is_true(marked(second))
            test.is_false(marked(grandchild))
            work({ first })
            test.is_true(marked(grandchild))
            work({ grandchild, first, second })
            test.not_nil(row(parent))
            local finished = work({ parent })[1]
            test.is_nil(finished.err)
            test.is_true(finished.result.deleted)
            for _, id in ipairs({ parent, first, second, grandchild }) do test.is_nil(row(id)) end
            local order = deleted_order({ parent, first, second, grandchild })
            test.is_true(order[grandchild] < order[first])
            test.is_true(order[first] < order[parent])
            test.is_true(order[second] < order[parent])
        end)

        test.it("deletes a component only while it is under the expected ancestor", function()
            local parent = create(owner, FOREIGN, nil)
            local middle = create(owner, FOREIGN, parent)
            local child = create(owner, FOREIGN, middle)
            execute("UPDATE kickside_components SET path=NULL WHERE component_id=$1", { parent })
            assert(service(owner):set_placement({ component_id = middle, parent_id = false }))
            local kept = assert(service(owner):delete({ component_id = child, expected_ancestor = parent }))
            test.eq(kept.success, false)
            test.eq(kept.kind, errors.CONFLICT, tostring(kept.error))
            test.eq(kept.details.code, "component_outside_tree")
            test.is_false(marked(child))
            local accepted = assert(service(owner):delete({ component_id = child, expected_ancestor = middle }))
            test.is_true(accepted.success, tostring(accepted.error))
            test.is_true(marked(child))
            local other = create(owner, FOREIGN, parent)
            local inside = assert(service(owner):delete({ component_id = other, expected_ancestor = parent }))
            test.is_true(inside.success, tostring(inside.error))
        end)

        test.it("leaves a root attachment to the reaper and keeps it from blocking the delete", function()
            local parent = create(owner, PARENT, nil)
            local attachment = track(uuid.v7(), owner)
            local producer = funcs.new():with_actor(assert(security.new_actor(owner, {}))):with_scope(scope())
            local placed = assert(producer:call(PRODUCER, { component_id = attachment, impl_id = "app:placement_root",
                custodian = parent, plugin = "app:root_attachment_plugin", private_context = { label = "attachment" } }))
            test.is_true(placed.success, tostring(placed.error))
            test.is_true(assert(service(owner):delete({ component_id = parent })).in_progress)
            test.is_true(work({ parent })[1].result.deleted)
            test.is_nil(row(parent))
            test.eq(owner_of(attachment), parent)
        end)

        test.it("refuses a foreign child directly under the parent and names it", function()
            local parent = create(owner, PARENT, nil)
            local foreign = create(owner, FOREIGN, parent, "Someone's notes")
            local details = refused(service(owner):delete({ component_id = parent }), "component_delete_blocked_by_child", parent)
            test.eq(details.reason, "not_owned")
            test.eq(details.child.component_id, foreign)
            test.eq(details.child.impl_id, FOREIGN)
            test.eq(details.child.title, "Someone's notes")
            test.is_nil(details.hidden_child)
            test.is_false(marked(parent))
            test.is_false(marked(foreign))
        end)

        test.it("refuses a foreign child under an owned child, at any depth, before marking anything", function()
            local parent = create(owner, PARENT, nil)
            local child = owned(owner, CHILD, parent)
            local grandchild = owned(owner, CHILD, child)
            execute("INSERT INTO kickside_component_access (access_id,subject_id,subject_type,component_id,source_component_id,inherited,access_mask,created_at) "
                .. "VALUES ($1,$2,'user',$3,$4,0,15,$5)", { uuid.v7(), stranger, parent, parent, "2026-01-01T00:00:00Z" })
            local foreign = create(stranger, FOREIGN, grandchild)
            local details = refused(service(owner):delete({ component_id = parent }), "component_delete_blocked_by_child", parent)
            test.eq(details.reason, "not_owned")
            test.eq(details.child.component_id, foreign)
            for _, id in ipairs({ parent, child, grandchild, foreign }) do test.is_false(marked(id)) end
        end)

        test.it("hides a foreign child the caller cannot read", function()
            local parent = create(owner, PARENT, nil)
            local foreign = create(owner, HIDDEN, parent)
            local result = service(owner, "app:delete_kind_read_denied"):delete({ component_id = parent })
            local details = refused(result, "component_delete_blocked_by_child", parent)
            test.eq(details.reason, "not_owned")
            test.is_true(details.hidden_child)
            test.is_nil(details.child)
            test.is_false(tostring(result.error):find(foreign, 1, true) ~= nil)
            test.is_false(marked(parent))
        end)

        test.it("names an owned child whose own admission refuses, with the refusal as its cause", function()
            local parent = create(owner, PARENT, nil)
            local child = owned(owner, REFUSING, parent)
            local details = refused(service(owner):delete({ component_id = parent }), "component_delete_blocked_by_child", parent)
            test.eq(details.reason, "child_refused")
            test.eq(details.child.component_id, child)
            test.eq(details.cause.details.code, "fixture_delete_refused")
            test.is_false(marked(parent))
            test.is_false(marked(child))
        end)

        test.it("refuses more than one hundred owned components and enrolls one hundred in full pages", function()
            local parent = create(owner, PARENT, nil)
            local children: { string } = {}
            for index = 1, 101 do children[index] = owned(owner, CHILD, parent) end
            local details = refused(service(owner):delete({ component_id = parent }), "owned_children_limit", parent)
            test.eq(details.limit, 100)
            test.is_false(marked(parent))
            local spare = table.remove(children) :: string
            test.is_true(assert(service(owner):delete({ component_id = spare })).in_progress)
            test.is_true(work({ spare })[1].result.deleted)
            test.is_true(assert(service(owner):delete({ component_id = parent })).in_progress)
            test.is_false(work({ parent })[1].result.deleted)
            for _, child in ipairs(children) do test.is_true(marked(child)) end
            for _, outcome in ipairs(work(children)) do test.is_true(outcome.result.deleted) end
            test.is_true(work({ parent })[1].result.deleted)
            test.is_nil(row(parent))
        end)

        test.it("refuses with a retryable conflict when the owned children change during admission", function()
            local parent = create(owner, PARENT, nil)
            local racing = owned(owner, RACING, parent)
            local result = service(owner):delete({ component_id = parent })
            refused(result, "custody_changed", parent, true)
            test.is_false(marked(parent))
            test.is_false(marked(racing))
            local retried = assert(service(owner):delete({ component_id = parent }))
            test.is_true(retried.in_progress, tostring(retried.error))
        end)

        test.it("deletes the parent right after its owned children finish deleting during its admission", function()
            local parent = create(owner, FINISHING, nil)
            local first = owned(owner, CHILD, parent)
            local second = owned(owner, CHILD, parent)
            for _, child in ipairs({ first, second }) do
                test.is_true(assert(service(owner):delete({ component_id = child })).in_progress)
            end
            local accepted = assert(service(owner):delete({ component_id = parent }))
            test.is_true(accepted.in_progress, tostring(accepted.error))
            test.is_nil(row(first))
            test.is_nil(row(second))
            test.is_true(work({ parent })[1].result.deleted)
            test.is_nil(row(parent))
        end)

        local function finishing(mode: string?): string
            local parent = create(owner, FINISHING, nil)
            if mode then
                execute("CREATE TABLE IF NOT EXISTS owned_finish_mode (component_id TEXT PRIMARY KEY, mode TEXT NOT NULL)")
                execute("INSERT INTO owned_finish_mode (component_id, mode) VALUES ($1,$2)", { parent, mode })
            end
            return parent
        end

        test.it("deletes the parent when a live owned child is deleted outright during its admission", function()
            local parent = finishing("delete")
            local child = owned(owner, CHILD, parent)
            local accepted = assert(service(owner):delete({ component_id = parent }))
            test.is_true(accepted.in_progress, tostring(accepted.error))
            test.is_nil(row(child))
            test.is_true(work({ parent })[1].result.deleted)
        end)

        test.it("deletes the parent when one owned child finishes during its admission and another stays", function()
            local parent = finishing(nil)
            local leaving = owned(owner, CHILD, parent)
            local staying = owned(owner, CHILD, parent)
            test.is_true(assert(service(owner):delete({ component_id = leaving })).in_progress)
            local accepted = assert(service(owner):delete({ component_id = parent }))
            test.is_true(accepted.in_progress, tostring(accepted.error))
            test.is_nil(row(leaving))
            test.not_nil(row(staying))
            work({ parent })
            test.is_true(work({ staying })[1].result.deleted)
            test.is_true(work({ parent })[1].result.deleted)
        end)

        test.it("deletes the parent when a live owned child starts its own delete during the parent's admission", function()
            local parent = finishing("mark")
            local child = owned(owner, CHILD, parent)
            local accepted = assert(service(owner):delete({ component_id = parent }))
            test.is_true(accepted.in_progress, tostring(accepted.error))
            test.is_true(marked(child))
            test.is_true(work({ child })[1].result.deleted)
            test.is_true(work({ parent })[1].result.deleted)
        end)

        for _, case in ipairs({ { mode = "recreate", name = "a child being deleted comes back live under its id" },
            { mode = "replace", name = "a live child is deleted and created again under its id" } }) do
            test.it("refuses the parent with custody_changed when " .. case.name .. " during its admission", function()
                local parent = finishing(case.mode)
                local child = owned(owner, CHILD, parent)
                if case.mode == "recreate" then
                    test.is_true(assert(service(owner):delete({ component_id = child })).in_progress)
                end
                refused(service(owner):delete({ component_id = parent }), "custody_changed", parent, true)
                test.is_false(marked(parent))
                test.not_nil(row(child))
                test.is_false(marked(child))
            end)
        end

        test.it("still refuses a parent whose owned children gain one during its admission", function()
            local parent = create(owner, FINISHING, nil)
            owned(owner, RACING, parent)
            local result = service(owner):delete({ component_id = parent })
            refused(result, "custody_changed", parent, true)
            test.is_false(marked(parent))
        end)

        test.it("fails the parent naming a child whose job dies, keeps the parent, and completes after the cause is gone", function()
            local parent = create(owner, PARENT, nil)
            local child = owned(owner, CHILD, parent)
            execute("INSERT INTO owned_delete_gate (component_id) VALUES ($1)", { child })
            test.is_true(assert(service(owner):delete({ component_id = parent })).in_progress)
            work({ parent })
            local failed = work({ child })[1]
            test.not_nil(failed.err)
            test.eq(query("SELECT status FROM kickside_job WHERE owner_kind='component' AND owner_id=$1 ORDER BY created_at DESC",
                { child })[1].status, "dead")
            local parent_failure = work({ parent })[1]
            test.not_nil(parent_failure.err)
            test.is_false(parent_failure.err:retryable())
            test.eq(parent_failure.err:details().code, "component_delete_child_failed")
            test.eq(parent_failure.err:details().child.component_id, child)
            test.not_nil(row(parent))
            test.is_nil(deleted_order({ parent })[parent])
            execute("DELETE FROM owned_delete_gate WHERE component_id=$1", { child })
            test.is_true(assert(service(owner):delete({ component_id = child })).in_progress)
            test.is_true(work({ child })[1].result.deleted)
            test.is_true(assert(service(owner):delete({ component_id = parent })).in_progress)
            test.is_true(work({ parent })[1].result.deleted)
            test.is_nil(row(parent))
        end)

        test.it("with reparent_root deletes owned children first and re-roots only the foreign ones", function()
            local parent = create(owner, PARENT, nil)
            local child = owned(owner, CHILD, parent)
            local foreign = create(owner, FOREIGN, parent)
            test.is_true(assert(service(owner):delete({ component_id = parent, child_policy = "reparent_root" })).in_progress)
            test.is_false(work({ parent })[1].result.deleted)
            test.not_nil(row(foreign))
            test.eq(row(foreign).parent_id, parent)
            work({ child })
            test.is_true(work({ parent })[1].result.deleted)
            test.is_nil(row(child))
            test.is_nil(row(parent))
            test.is_nil(row(foreign).parent_id)
        end)

        test.it("with reparent_root still refuses a foreign child under an owned child", function()
            local parent = create(owner, PARENT, nil)
            local child = owned(owner, CHILD, parent)
            local foreign = create(owner, FOREIGN, child)
            local details = refused(service(owner):delete({ component_id = parent, child_policy = "reparent_root" }),
                "component_delete_blocked_by_child", parent)
            test.eq(details.child.component_id, foreign)
            test.is_false(marked(parent))
        end)

        test.it("fails the parent naming an owned child whose deletion job is gone", function()
            local parent = create(owner, PARENT, nil)
            local child = owned(owner, CHILD, parent)
            test.is_true(assert(service(owner):delete({ component_id = parent })).in_progress)
            work({ parent })
            execute("DELETE FROM kickside_job WHERE owner_kind='component' AND owner_id=$1", { child })
            local failure = work({ parent })[1]
            test.not_nil(failure.err)
            test.is_false(failure.err:retryable())
            test.eq(failure.err:details().code, "component_delete_child_failed")
            test.eq(failure.err:details().child.component_id, child)
            test.eq(failure.err:details().job_status, "missing")
            test.not_nil(row(parent))
        end)

        test.it("on the reaper path skips a custodian whose custody would refuse instead of refusing it", function()
            local parent = create(owner, PARENT, nil)
            owned(owner, REFUSING, parent)
            local absent, err, outcome = component.system_delete(parent, "reparent_root", owner)
            test.is_nil(err)
            test.is_false(absent)
            test.eq(outcome, "has_children")
            test.is_false(marked(parent))
        end)

        test.it("keeps an owned child under its owner and lets it reorder there", function()
            local parent = create(owner, PARENT, nil)
            local other = create(owner, PARENT, nil)
            local child = owned(owner, CHILD, parent)
            local moved = service(owner):set_placement({ component_id = child, parent_id = other })
            test.eq(moved.success, false)
            test.eq(moved.kind, errors.INVALID)
            test.eq(moved.details.reason, "placement_custody")
            test.eq(row(child).parent_id, parent)
            test.eq(service(owner):set_placement({ component_id = child, parent_id = false }).success, false)
            test.eq(service(owner):set_placement({ component_id = child, position = "zz" }).success, true)
            local plain = create(owner, FOREIGN, parent)
            test.eq(service(owner):set_placement({ component_id = plain, parent_id = other }).success, true)
        end)

        test.it("records the parent as owner of a verified owned declared create from an admitted producer", function()
            local parent = create(owner, PARENT, nil)
            local function declare(producer: string?, parent_id: string?, receipt_parent: string?): (any, error?, string)
                local id = uuid.v7()
                local input = { component_id = id, impl_id = CHILD, parent_id = parent_id, automation_id = id,
                    command_id = "install:" .. id, generation = 1, declaration_hash = "owned", rollback = {} }
                local result, err = command.create_declared(input, function(request)
                    return { valid = true, operator_valid = true, subject_valid = true, pins_lowered = true,
                        operator_id = owner, execution_subject_id = owner,
                        component_id = request.component_id, automation_id = request.automation_id,
                        command_id = request.command_id, generation = request.generation,
                        declaration_hash = request.declaration_hash, declaration = {}, affected_drive_keys = { "main" },
                        owned = producer ~= nil or nil, producer = producer, parent_id = producer and (receipt_parent or parent_id) or nil }
                end)
                if row(id) then track(id, owner) end
                return result, err, id
            end
            local created, created_err, id = declare("app:owned_delete_test", parent)
            test.is_nil(created_err)
            test.is_true(created.success)
            test.eq(owner_of(id), parent)
            test.eq(row(id).parent_id, parent)
            local _, denied, denied_id = declare("app:someone_else", parent)
            test.is_true(errors.is(denied, errors.PERMISSION_DENIED))
            test.eq(denied:details().code, "component_owned_child_denied")
            test.is_nil(row(denied_id))
            local _, rootless, rootless_id = declare("app:owned_delete_test", nil, parent)
            test.is_true(errors.is(rootless, errors.INVALID))
            test.is_nil(row(rootless_id))
            local other = create(owner, PARENT, nil)
            local _, moved, moved_id = declare("app:owned_delete_test", other, parent)
            test.is_true(errors.is(moved, errors.INVALID))
            test.is_nil(row(moved_id))
            local plain, plain_err, plain_id = declare(nil, parent)
            test.is_nil(plain_err)
            test.is_true(plain.success)
            test.eq(owner_of(plain_id), owner)
        end)
    end)
end)

return { run = run_cases }
