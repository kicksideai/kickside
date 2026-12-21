-- Component deletion and child re-rooting under the caller's transaction.
local sql = require("sql")
local placement = require("placement")
local component_types = require("component_types")
local jobs = require("jobs")
local json = require("json")
type Executor = sql.DB | sql.Transaction

local function response_error(field: string): error
    return errors.new({message = "component deletion response is invalid", kind = errors.INTERNAL,
        retryable = false, details = {code = "component_delete_response", field = field}})
end

local function rows_error(rows: any, err: error?, operation: string, field: string): error?
    if err then return errors.wrap(err, operation) end
    if type(rows) ~= "table" then return response_error(field) end
    return nil
end

local function enroll_delete_tx(tx: sql.Transaction, dbtype: string, component_id: string, intent: any): (string?, error?)
    local queued, enqueue_err = jobs.enqueue_tx(tx, dbtype, {
        namespace = "component", scope = component_id, key = "delete",
        owner_locator = {kind = "component", id = component_id},
        job_type = "kickside.component:delete_worker", immutable_payload = {component_id = component_id},
    })
    if enqueue_err then return nil, enqueue_err end
    if type(queued) ~= "table" or type(queued.id) ~= "string" or queued.id == "" then
        return nil, response_error("deletion_job.id")
    end
    if intent.job_id ~= queued.id then
        intent.job_id = queued.id
        local encoded, encode_err = json.encode(intent)
        if encode_err then return nil, encode_err end
        local updated, update_err = tx:execute("UPDATE kickside_components SET delete_intent=$1 WHERE component_id=$2", {encoded, component_id})
        if update_err then return nil, update_err end
        if type(updated) ~= "table" or tonumber(updated.rows_affected) ~= 1 then return nil, response_error("delete_intent.rows_affected") end
    end
    return queued.id, nil
end

local function affected_count(result: any, err: error?, operation: string, field: string,
    maximum: integer, exact: integer?): (integer?, error?)
    if err then return nil, errors.wrap(err, operation) end
    if type(result) ~= "table" then return nil, response_error(field) end
    local count = tonumber(result.rows_affected)
    if count == nil or count ~= count or count < 0 or count > maximum or count % 1 ~= 0
        or (exact ~= nil and count ~= exact) then return nil, response_error(field) end
    return count :: integer, nil
end

-- Keep the direct child attached as a durable continuation pointer until both
-- its old-prefix paths and outside ancestry edges are drained. The deleted
-- owner's committed mark blocks its own writes while these bounded pages run.
local function reroot_child_page(tx: Executor, db: Executor, parent_id: string, child_id: string): (boolean?, error?)
    local parent, parent_err = placement.read_node(tx, parent_id)
    if parent_err then return nil, errors.wrap(parent_err, "parent read during child reroot failed") end
    if type(parent) ~= "table" then return nil, response_error("parent") end
    local child_old_path = placement.build_path(db, child_id, tostring(parent.path))
    local new_root_path = placement.build_path(db, child_id, nil)
    local dialect, type_err = (tx :: any):db_type()
    if type_err then return nil, errors.wrap(type_err, "child reroot dialect unavailable") end
    if type(dialect) ~= "string" or dialect == "" then return nil, response_error("database.type") end
    local prefix = tostring(dialect) == sql.type.POSTGRES and "c.path <@ $2::ltree" or "c.path LIKE $2 || '%'"
    local rows, read_err = tx:query("SELECT c.component_id,c.path FROM " .. component_types.TABLES.ANCESTOR
        .. " a JOIN " .. component_types.TABLES.COMPONENTS .. " c ON c.component_id=a.component_id"
        .. " WHERE a.ancestor_id=$1 AND " .. prefix .. " ORDER BY c.component_id LIMIT $3",
        { child_id, child_old_path, 100 })
    local page_err = rows_error(rows, read_err, "child reroot path page failed", "child.paths")
    if page_err then return nil, page_err end
    for _, row in ipairs(rows :: { { component_id: string, path: string } }) do
        local old = tostring(row.path)
        local path = new_root_path .. old:sub(#child_old_path + 1)
        local result, update_err = tx:execute("UPDATE " .. component_types.TABLES.COMPONENTS
            .. " SET path=$1 WHERE component_id=$2 AND path=$3", { path, row.component_id, old })
        local _, write_err = affected_count(result, update_err, "child reroot path update failed", "child.path_update", 1, 1)
        if write_err then return nil, write_err end
    end
    if #rows == 100 then return true, nil end
    local edges_pending, edge_err = placement.relink_root_page(tx, db, child_id, 100)
    if edge_err then return nil, edge_err end
    if edges_pending then return true, nil end
    local result, update_err = tx:execute("UPDATE " .. component_types.TABLES.COMPONENTS
        .. " SET parent_id=NULL WHERE component_id=$1 AND parent_id=$2", { child_id, parent_id })
    local _, detach_err = affected_count(result, update_err, "child reroot detach failed", "child.detach", 1, 1)
    if detach_err then return nil, detach_err end
    return false, nil
end

local OWNER_JOIN = " LEFT JOIN " .. component_types.TABLES.META
    .. " m ON m.component_id=c.component_id AND m.key='owner'"

-- Placed custody children of owner_id: owner meta = owner_id and parent_id =
-- owner_id. unmarked_only selects the ones whose own delete is not accepted yet.
local function custody_page(tx: Executor, owner_id: string, limit: integer, unmarked_only: boolean?): ({ table }?, error?)
    local rows, err = tx:query("SELECT c.component_id,c.impl_id,c.secrets_incarnation,c.deleting_at,c.delete_intent FROM "
        .. component_types.TABLES.META .. " m JOIN " .. component_types.TABLES.COMPONENTS
        .. " c ON c.component_id=m.component_id WHERE m.key='owner' AND m.value=$1 AND c.parent_id=$2"
        .. (unmarked_only and " AND c.deleting_at IS NULL" or "") .. " ORDER BY c.component_id LIMIT $3",
        { owner_id, owner_id, limit })
    local read_err = rows_error(rows, err, "failed to read owned children", "custody.rows")
    if read_err then return nil, read_err end
    return rows, nil
end

-- Placement children of parent_id that it does not own.
local function foreign_page(tx: Executor, parent_id: string, live_only: boolean, limit: integer,
        operation: string, field: string): ({ table }?, error?)
    local rows, err = tx:query("SELECT c.component_id,c.impl_id,c.path FROM " .. component_types.TABLES.COMPONENTS
        .. " c" .. OWNER_JOIN .. " WHERE c.parent_id=$1 AND (m.value IS NULL OR m.value<>$2)"
        .. (live_only and " AND c.deleting_at IS NULL" or "") .. " ORDER BY c.component_id LIMIT $3",
        { parent_id, parent_id, limit })
    local read_err = rows_error(rows, err, operation, field)
    if read_err then return nil, read_err end
    return rows, nil
end

local function title_of(tx: Executor, component_id: string): (string?, error?)
    local rows, err = tx:query("SELECT value FROM " .. component_types.TABLES.META
        .. " WHERE component_id=$1 AND key='title'", { component_id })
    local read_err = rows_error(rows, err, "failed to read child title", "child.title")
    if read_err then return nil, read_err end
    return rows[1] and rows[1].value or nil, nil
end

-- The refusal a delete answers when a component under it cannot go with it.
-- child names the blocking component only for a caller that may read it;
-- cause is the encoded refusal of the child's own admission.
local function blocked_by_child(root_id: string, child: table?, reason: string, cause: table?): error
    local subject = child and (child.title or child.component_id) or "a component"
    local message = reason == "not_owned"
        and ("cannot delete " .. root_id .. ": " .. subject .. " placed under it belongs to someone else; move it out first")
        or ("cannot delete " .. root_id .. ": " .. subject .. " under it refuses deletion")
    if cause and child and type(cause.message) == "string" then message = message .. ": " .. cause.message end
    return errors.new({ message = message, kind = errors.CONFLICT, retryable = false, details = {
        code = "component_delete_blocked_by_child", component_id = root_id, child = child,
        hidden_child = child == nil or nil, reason = reason, cause = child and cause or nil } })
end

-- Foreign children of payload.component_id refuse a plain delete; custody
-- children go with it. With child_policy = "reparent_root" the foreign children
-- are returned for re-rooting. payload.root_id names the component whose delete
-- is admitted (default the component itself) and payload.can_read(id) decides
-- whether the refusal may name the child.
type ChildReader = { query: (string, ...unknown) -> ({ table }?, error?) }
local function validate_delete_tx(tx: Executor | ChildReader, payload: any): ({ { component_id: string, path: string? } }?, error?)
    payload = type(payload) == "table" and payload or {}
    if not payload.component_id then
        return nil, errors.new({ message = "component ID is required", kind = errors.INVALID })
    end
    local policy = payload.child_policy
    if policy ~= nil and policy ~= "" and policy ~= "reparent_root" then
        return nil, errors.new({message = "unsupported child_policy: " .. tostring(policy), kind = errors.INVALID})
    end
    local children, read_err = foreign_page(tx :: Executor, payload.component_id, policy ~= "reparent_root", 1,
        "failed to read children", "children.rows")
    if read_err then return nil, read_err end
    if policy ~= "reparent_root" and children[1] then
        local row = children[1]
        local visible = true
        if type(payload.can_read) == "function" then
            local readable, access_err = payload.can_read(row.component_id)
            if access_err then return nil, access_err end
            visible = readable == true
        end
        local child: table? = nil
        if visible then
            local title, title_err = title_of(tx :: Executor, row.component_id)
            if title_err then return nil, title_err end
            child = { component_id = row.component_id, impl_id = row.impl_id, title = title }
        end
        return nil, blocked_by_child(payload.root_id or payload.component_id, child, "not_owned")
    end
    return children, nil
end

-- Child row absence is the only completion proof. The marked parent fences
-- placement writes, so readiness needs no structural lock or Jobs inspection.
-- Custody children are waited for under either policy; a plain delete also
-- waits for every other child.
local function deletion_ready_tx(tx: Executor, payload: any): (boolean?, error?)
    if payload.child_policy == "reparent_root" then
        local owned, owned_err = custody_page(tx, payload.component_id, 1)
        if owned_err then return nil, owned_err end
        return owned[1] == nil, nil
    end
    local children, err = tx:query("SELECT 1 FROM " .. component_types.TABLES.COMPONENTS
        .. " WHERE parent_id=$1 LIMIT 1", {payload.component_id})
    local read_err = rows_error(children, err, "failed to read deletion dependencies", "children.rows")
    if read_err then return nil, read_err end
    return children[1] == nil, nil
end

-- The component's delete mark is committed before this command. Drain at most
-- 100 owned auxiliary rows in its transaction; Jobs continues the command
-- while the mark keeps new component writes fenced.
local function drain_owner_rows(tx: Executor, component_id: string): (boolean?, error?)
    local specs = {
        { "kickside_component_declaration_fence", "automation_id" },
        { component_types.TABLES.ACCESS, "access_id" },
        { component_types.TABLES.META, "meta_id", " AND key<>'owner'" },
        { "kickside_execution_identity_audit", "identity_generation" },
    }
    local remaining = 100
    for _, spec in ipairs(specs) do
        if remaining == 0 then break end
        local result, delete_err = tx:execute("WITH doomed AS (SELECT " .. spec[2] .. " FROM " .. spec[1]
            .. " WHERE component_id=$1" .. (spec[3] or "") .. " ORDER BY " .. spec[2] .. " LIMIT $2) DELETE FROM " .. spec[1]
            .. " WHERE component_id=$1 AND " .. spec[2] .. " IN (SELECT " .. spec[2] .. " FROM doomed)",
            { component_id, remaining })
        local count, page_err = affected_count(result, delete_err, "component owner page failed for " .. spec[1],
            "owner.delete", remaining, nil)
        if page_err then return nil, page_err end
        remaining = remaining - (count :: integer)
    end
    for _, spec in ipairs(specs) do
        local rows, read_err = tx:query("SELECT " .. spec[2] .. " FROM " .. spec[1]
            .. " WHERE component_id=$1" .. (spec[3] or "") .. " LIMIT 1", { component_id })
        local continuation_err = rows_error(rows, read_err, "component owner continuation read failed for " .. spec[1], "owner.rows")
        if continuation_err then return nil, continuation_err end
        if rows[1] then return true, nil end
    end
    return false, nil
end

-- DELETE_COMPONENT payload: { component_id, child_policy? }. Placement is not
-- ownership: custody children are deleted first under either policy; a plain
-- delete then waits for physical child absence, while child_policy =
-- "reparent_root" re-roots the foreign children for ownership cascades that
-- delete a parented component outside a workspace subtree walk.
-- The component's own meta + access rows are deleted in the same tx:
-- per-connection SQLite FK enforcement is off, so the schema's ON DELETE CASCADE
-- does not fire and these would otherwise orphan on every component deletion.
local function delete_component(tx: Executor, db: Executor, command: component_types.Command): (component_types.CommandResult?, error?)
    local payload = command.payload or {}
    local child_rows
    local reroot = payload.child_policy == "reparent_root"
    if reroot then
        local tree_err = placement.lock_tree(tx)
        if tree_err then return nil, tree_err end
    end
    local ready, readiness_err = deletion_ready_tx(tx, payload)
    if readiness_err then return nil, readiness_err end
    if not ready then
        return {component_id = payload.component_id, changes_made = false,
            rows_affected = 0, deleted = false, pending = true, wait_for = "children"}, nil
    end
    if reroot then
        local validation_err
        child_rows, validation_err = validate_delete_tx(tx, payload)
        if validation_err then return nil, validation_err end
    end

    local locked, lock_err = tx:execute("UPDATE " .. component_types.TABLES.COMPONENTS
        .. " SET context_revision=context_revision WHERE component_id=$1", { payload.component_id })
    local _, proof_err = affected_count(locked, lock_err, "component delete lock failed", "component.lock", 1, nil)
    if proof_err then return nil, proof_err end

    local pending, owner_err = drain_owner_rows(tx, payload.component_id :: string)
    if owner_err then return nil, owner_err end
    if pending then
        return { component_id = payload.component_id, changes_made = false,
            rows_affected = 0, deleted = false, pending = true }, nil
    end
    if payload.child_policy == "reparent_root" and child_rows and child_rows[1] then
        local child_pending, child_err = reroot_child_page(tx, db, payload.component_id :: string,
            tostring(child_rows[1].component_id))
        if child_err then return nil, child_err end
        if child_pending then
            return { component_id = payload.component_id, changes_made = false,
                rows_affected = 0, deleted = false, pending = true }, nil
        end
        local more_children, children_err = foreign_page(tx, payload.component_id :: string, false, 1,
            "child reroot continuation read failed", "children.remaining")
        if children_err then return nil, children_err end
        if more_children[1] then
            return { component_id = payload.component_id, changes_made = false,
                rows_affected = 0, deleted = false, pending = true }, nil
        end
    end

    local edges_pending, edge_err = placement.unlink_node_page(tx, db, payload.component_id :: string, 100)
    if edge_err then return nil, edge_err end
    if edges_pending then
        return { component_id = payload.component_id, changes_made = false,
            rows_affected = 0, deleted = false, pending = true }, nil
    end

    local owner, owner_delete_err = tx:execute("DELETE FROM " .. component_types.TABLES.META
        .. " WHERE component_id=$1 AND key='owner'", {payload.component_id})
    local _, owner_proof_err = affected_count(owner, owner_delete_err, "failed to delete component owner", "owner.final", 1, nil)
    if owner_proof_err then return nil, owner_proof_err end

    local result, err = sql.builder.delete(component_types.TABLES.COMPONENTS)
        :where("component_id = ?", payload.component_id)
        :run_with(tx):exec()
    local count, delete_err = affected_count(result, err, "failed to delete component", "component.delete", 1, nil)
    if delete_err then return nil, delete_err end

    return {
        component_id = payload.component_id,
        changes_made = (count :: integer) > 0,
        rows_affected = count :: integer,
        deleted = true,
    }, nil
end

return { validate_delete_tx = validate_delete_tx, deletion_ready_tx = deletion_ready_tx, delete_component = delete_component,
    enroll_delete_tx = enroll_delete_tx, notify_delete_committed = jobs.nudge_workers, custody_page = custody_page,
    blocked_by_child = blocked_by_child, title_of = title_of }
