-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A component's delete takes the children it owns with it. Its placed custody
-- (children whose owner meta and parent are the component) is admitted with it,
-- enrolled in its own deletion jobs after it, and gone before its teardown.
-- Foreign children anywhere in that subtree refuse the delete.

local sql = require("sql")
local ops = require("component_ops")
local delete_admission = require("delete_admission")
local job_listing = require("job_listing")
local meta_service = require("meta_service")
local persisted_json = require("persisted_json")
local error_envelope = require("error_envelope")

local M = { LIMIT = 100 }

local function limit_refusal(component_id: string): error
    return errors.new({ kind = errors.CONFLICT, retryable = false,
        message = "cannot delete " .. component_id .. ": it owns more than " .. M.LIMIT .. " components; delete some of them first",
        details = { code = "owned_children_limit", component_id = component_id, limit = M.LIMIT } })
end

local function reader_for(executor: any, viewer_id: string?): any
    if viewer_id == nil then return nil end
    return function(child_id: string): (boolean, error?)
        return ops.check_user_access(executor, viewer_id, child_id, ops.ACCESS.READ)
    end
end

-- owns_any(executor, id) -> whether any component records id as its owner.
function M.owns_any(executor: any, component_id: string): (boolean?, error?)
    local rows, err = executor:query([[SELECT 1 FROM kickside_component_meta m
        JOIN kickside_components c ON c.component_id=m.component_id
        WHERE m.key='owner' AND m.value=$1 LIMIT 1]], { component_id })
    if err then return nil, errors.wrap(err, "owned component read failed") end
    if type(rows) ~= "table" then
        return nil, errors.new({ kind = errors.INTERNAL, retryable = false, message = "owned component read returns no rows" })
    end
    return rows[1] ~= nil, nil
end

-- admit(executor, id, child_policy, viewer_id) -> the placed custody subtree
-- below id in walk order, or the refusal of a delete of id: more than LIMIT
-- owned components, or a live foreign child of id or of any walked component.
-- With child_policy = "reparent_root" the foreign children directly under id
-- are admitted; they are re-rooted. A component already being deleted is
-- listed but not entered: its own delete covers its subtree.
function M.admit(executor: any, component_id: string, child_policy: string?, viewer_id: string?): ({ table }?, error?)
    local can_read = reader_for(executor, viewer_id)
    local _, root_err = ops.validate_delete_tx(executor, { component_id = component_id,
        child_policy = child_policy, root_id = component_id, can_read = can_read })
    if root_err then return nil, root_err end
    local nodes: { table } = {}
    local visited: { [string]: boolean } = { [component_id] = true }
    local queue: { string } = { component_id }
    local index = 1
    while index <= #queue do
        local page, page_err = ops.custody_page(executor, queue[index], M.LIMIT - #nodes + 1)
        if page_err then return nil, page_err end
        for _, row in ipairs(page :: { table }) do
            local id = tostring(row.component_id)
            if not visited[id] then
                visited[id] = true
                if #nodes == M.LIMIT then return nil, limit_refusal(component_id) end
                local node = { component_id = id, impl_id = row.impl_id, incarnation = row.secrets_incarnation,
                    deleting = row.deleting_at ~= nil }
                nodes[#nodes + 1] = node
                if not node.deleting then
                    local _, child_err = ops.validate_delete_tx(executor, { component_id = id,
                        root_id = component_id, can_read = can_read })
                    if child_err then return nil, child_err end
                    queue[#queue + 1] = id
                end
            end
        end
        index = index + 1
    end
    return nodes, nil
end

-- admitted(walked, current) -> whether every component of the walk under the
-- lock was admitted by the earlier walk: the same instance (id, kind and
-- incarnation), not live again after being deleted. A component that left in between
-- finished its own delete; an arriving or revived one has not been admitted.
-- An absent walk admits none.
function M.admitted(walked: { table }?, current: { table }?): boolean
    if walked == nil or current == nil then return false end
    local seen: { [string]: table } = {}
    for _, node in ipairs(walked) do seen[node.component_id] = node end
    for _, node in ipairs(current) do
        local before = seen[node.component_id]
        if not before or before.impl_id ~= node.impl_id or before.incarnation ~= node.incarnation
            or (before.deleting and not node.deleting) then return false end
    end
    return true
end

function M.changed(component_id: string): error
    return errors.new({ kind = errors.CONFLICT, retryable = true,
        message = "the components owned by " .. component_id .. " changed during delete admission",
        details = { code = "custody_changed", component_id = component_id } })
end

-- validate(nodes, root_id, viewer_id) runs each walked component's delete
-- admission with no connection held. A refusal names the child; a failure to
-- decide is returned as it is.
function M.validate(nodes: { table }, root_id: string, viewer_id: string?): error?
    for _, node in ipairs(nodes) do
        if not node.deleting then
            local refusal = delete_admission.validate({ component_id = node.component_id, impl_id = node.impl_id })
            if refusal then
                local kind = refusal:kind()
                if refusal:retryable() == true or kind == errors.INTERNAL or kind == errors.UNAVAILABLE then return refusal end
                local child: table? = nil
                local visible = viewer_id == nil
                local db, open_err = sql.get(ops.db_id())
                if open_err then return open_err end
                local read_err: error? = nil
                if not visible then
                    visible, read_err = ops.check_user_access(db, viewer_id, node.component_id, ops.ACCESS.READ)
                end
                local title: string? = nil
                if visible and not read_err then title, read_err = ops.title_of(db, node.component_id) end
                read_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
                    read_err, "release component admission database")
                if read_err then return read_err end
                if visible then child = { component_id = node.component_id, impl_id = node.impl_id, title = title } end
                return ops.blocked_by_child(root_id, child, "child_refused", error_envelope.encode(refusal))
            end
        end
    end
    return nil
end

local function enroll_page(parent_id: string): (integer?, error?, { table }?, error?)
    local db, open_err = sql.get(ops.db_id())
    if open_err then return nil, open_err end
    local tx, begin_err = db:begin()
    if begin_err then
        return nil, error_envelope.cleanup(function(): (any, error?) return db:release() end,
            begin_err, "release custody enrollment database")
    end
    local function abort(err: error): (integer?, error?)
        local closed = error_envelope.cleanup(function(): (any, error?) return tx:rollback() end, err, "rollback custody enrollment")
        return nil, error_envelope.cleanup(function(): (any, error?) return db:release() end, closed, "release custody enrollment database")
    end
    local tree_err = ops.lock_tree(tx)
    if tree_err then return abort(tree_err) end
    local dialect, dialect_err = db:type()
    if dialect_err then return abort(dialect_err) end
    local rows, page_err = ops.custody_page(tx, parent_id, M.LIMIT, true)
    if page_err then return abort(page_err) end
    local enrolled: { table } = {}
    for _, row in ipairs(rows :: { table }) do
        local id = tostring(row.component_id)
        local mark_err = ops.mark_deleting_tx(tx, id, true)
        if mark_err then return abort(mark_err) end
        local job_id, enroll_err = ops.enroll_delete_tx(tx, tostring(dialect), id, {})
        if enroll_err then return abort(enroll_err) end
        enrolled[#enrolled + 1] = { component_id = id, job_id = job_id }
    end
    local _, commit_err = tx:commit()
    if commit_err then return abort(commit_err) end
    local release_err = error_envelope.cleanup(function(): (any, error?) return db:release() end,
        nil, "release custody enrollment database")
    return #(rows :: { table }), nil, enrolled, release_err
end

local function failed_child(parent_id: string, row: table, job: table): error
    local detail = job.last_error
    local summary = (type(detail) == "string" and #detail > 0) and detail or job.status
    return errors.new({ kind = errors.CONFLICT, retryable = false,
        message = "cannot delete " .. parent_id .. ": deleting its component " .. tostring(row.component_id)
            .. " failed: " .. tostring(summary),
        details = { code = "component_delete_child_failed", component_id = parent_id,
            child = { component_id = row.component_id, impl_id = row.impl_id },
            job_id = job.id, job_status = job.status, last_error = job.last_error } })
end

local function custody_state(parent_id: string): (boolean?, error?)
    local db, open_err = sql.get(ops.db_id())
    if open_err then return nil, open_err end
    local function done(ready: boolean?, err: error?): (boolean?, error?)
        local closed = error_envelope.cleanup(function(): (any, error?) return db:release() end,
            err, "release custody state database")
        if closed then return nil, closed end
        return ready, nil
    end
    local rows, page_err = ops.custody_page(db, parent_id, M.LIMIT)
    if page_err then return done(nil, page_err) end
    if (rows :: { table })[1] == nil then return done(true, nil) end
    local by_job: { [string]: table } = {}
    local ids: { string } = {}
    for _, row in ipairs(rows :: { table }) do
        if row.delete_intent ~= nil then
            local intent, intent_err = persisted_json.decode_table(row.delete_intent, "component.delete_intent")
            if intent_err then return done(nil, intent_err) end
            if type(intent.job_id) == "string" and intent.job_id ~= "" then
                by_job[intent.job_id] = row
                ids[#ids + 1] = intent.job_id
            end
        end
    end
    if #ids == 0 then return done(false, nil) end
    local jobs, jobs_err = job_listing.get_jobs(db, ids)
    if jobs_err then return done(nil, jobs_err) end
    for _, id in ipairs(ids) do
        local job = (jobs :: any)[id]
        if not job or (job.status ~= "pending" and job.status ~= "running") then
            return done(nil, failed_child(parent_id, by_job[id], job or { id = id, status = "missing" }))
        end
    end
    return done(false, nil)
end

-- settle(parent_id) -> (ready, err, notification_err): enrolls the parent's
-- unmarked placed custody children in their own deletion jobs, then reports
-- whether none remains. A child whose job is dead or cancelled fails the
-- parent's delete naming the child.
function M.settle(parent_id: string): (boolean?, error?, any?)
    local notification_err: error? = nil
    while true do
        local count, enroll_err, enrolled, committed_err = enroll_page(parent_id)
        if enroll_err then return nil, enroll_err end
        if committed_err then
            notification_err = notification_err and error_envelope.wrap_secondary(committed_err, notification_err,
                "release custody enrollment database") or committed_err
        end
        if (count :: integer) > 0 then
            notification_err = error_envelope.cleanup(ops.notify_delete_committed, notification_err, "nudge component deletion workers")
            for _, child in ipairs(enrolled :: { table }) do
                notification_err = error_envelope.cleanup(function(): (any, error?)
                    return meta_service.notify_access(child.component_id, nil, { event = "component.deleting",
                        component_id = child.component_id, deletion_job_id = child.job_id })
                end, notification_err, "notify component deletion acceptance")
            end
        end
        if (count :: integer) < M.LIMIT then break end
    end
    local ready, state_err = custody_state(parent_id)
    if state_err then return nil, state_err end
    return ready, nil, notification_err and error_envelope.encode(notification_err) or nil
end

return M
