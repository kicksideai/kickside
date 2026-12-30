-- Component access operations over direct grants (design v4 §6.6).
--
-- Only direct grants are stored: one row per (component, subject_type,
-- subject_id), source = the component itself. Effective access is derived at
-- check time as the bitwise union of the subjects' direct grants on the
-- component and on every strict ancestor (access_subjects.effective_mask_query),
-- so a grant, revoke or move is one bounded write and takes effect on the next
-- read. The caller owns the transaction.
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local access_subjects = require("access_subjects")
local placement = require("placement")
local component_types = require("component_types")
local access_policy = require("access_policy")
local execution_identity = require("execution_identity")
local implementation_access = require("implementation_access")

type Executor = sql.DB | sql.Transaction
type Subject = { subject_type: string, subject_id: string }

local function internal(message: string, cause: error?): error
    if cause then return errors.wrap(cause, message) end
    return errors.new({message = message, kind = errors.INTERNAL, retryable = false})
end

local function invalid(message: string): error
    return (errors.new({ message = message, kind = errors.INVALID }) :: error)
end

-- Typed grant subject of a GRANT/REVOKE payload. The subject type is required
-- (IDENTITY-1 §5): an absent type is a typed INVALID, never a user default.
local function payload_subject(payload: any): (Subject?, error?)
    if not payload.subject_id or payload.subject_id == "" then
        return nil, invalid("subject ID is required")
    end
    local subject_type, type_err = access_policy.normalize_subject_type(payload.subject_type)
    if type_err then return nil, type_err end
    if not subject_type then return nil, invalid("subject_type is required") end
    return { subject_type = subject_type, subject_id = tostring(payload.subject_id) }, nil
end

-- GRANT_ACCESS payload: { component_id, subject_id, subject_type, access_mask?,
-- deny_mask?, deny_by_admin?, preserve_access_mask?, preserve_deny_mask? }.
-- Upserts the direct grant/deny row of that typed subject on the component.
-- When preserve_access_mask is true, an existing row keeps its stored access_mask
-- and only deny_mask/deny_by_admin are updated. When preserve_deny_mask is true,
-- an existing row keeps its stored deny_mask/deny_by_admin and only access_mask
-- is updated.
local function grant_access(tx: Executor, _db: Executor, command: component_types.Command): (component_types.CommandResult?, error?)
    local payload = command.payload or {}
    if not payload.component_id then return nil, invalid("component ID is required") end
    local subject, subject_err = payload_subject(payload)
    if subject_err or not subject then return nil, subject_err end
    local preserve_access = payload.preserve_access_mask == true
    local preserve_deny = payload.preserve_deny_mask == true
    local deny_mask, deny_err = access_policy.normalize_deny_mask(payload.deny_mask, 0)
    if deny_err then return nil, deny_err end
    local default_access = (preserve_access or (deny_mask :: integer) > 0) and 0 or nil
    local access_mask, mask_err = access_policy.normalize_access_mask(payload.access_mask, default_access)
    if mask_err then return nil, mask_err end
    local deny_by_admin = (payload.deny_by_admin == true or tonumber(payload.deny_by_admin) == 1) and 1 or 0

    local conflict_clause: string
    if preserve_access then
        conflict_clause = "ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
            .. " DO UPDATE SET deny_mask = excluded.deny_mask, deny_by_admin = excluded.deny_by_admin"
            .. " WHERE " .. component_types.TABLES.ACCESS .. ".deny_mask IS DISTINCT FROM excluded.deny_mask"
            .. " OR " .. component_types.TABLES.ACCESS .. ".deny_by_admin IS DISTINCT FROM excluded.deny_by_admin"
    elseif preserve_deny then
        conflict_clause = "ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
            .. " DO UPDATE SET access_mask = excluded.access_mask"
            .. " WHERE " .. component_types.TABLES.ACCESS .. ".access_mask IS DISTINCT FROM excluded.access_mask"
    else
        conflict_clause = "ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
            .. " DO UPDATE SET access_mask = excluded.access_mask, deny_mask = excluded.deny_mask, deny_by_admin = excluded.deny_by_admin"
            .. " WHERE " .. component_types.TABLES.ACCESS .. ".access_mask IS DISTINCT FROM excluded.access_mask"
            .. " OR " .. component_types.TABLES.ACCESS .. ".deny_mask IS DISTINCT FROM excluded.deny_mask"
            .. " OR " .. component_types.TABLES.ACCESS .. ".deny_by_admin IS DISTINCT FROM excluded.deny_by_admin"
    end

    local _, err = sql.builder.insert(component_types.TABLES.ACCESS)
        :set_map({
            access_id = uuid.v7(),
            subject_id = subject.subject_id,
            subject_type = subject.subject_type,
            component_id = payload.component_id,
            source_component_id = payload.component_id,
            access_mask = access_mask,
            deny_mask = deny_mask,
            deny_by_admin = deny_by_admin,
            inherited = 0,
            created_at = time.now():utc():format_rfc3339(),
        })
        :suffix(conflict_clause)
        :run_with(tx):exec()
    if err then return nil, internal("failed to grant access", err) end

    return {
        component_id = payload.component_id,
        subject_id = subject.subject_id,
        subject_type = subject.subject_type,
        access_mask = access_mask,
        deny_mask = deny_mask,
        deny_by_admin = deny_by_admin == 1,
        changes_made = true,
    }, nil
end

-- REVOKE_ACCESS payload: { component_id, subject_id, subject_type }. Removes the
-- direct grant of that typed subject.
local function revoke_access(tx: Executor, _db: Executor, command: component_types.Command): (component_types.CommandResult?, error?)
    local payload = command.payload or {}
    if not payload.component_id then return nil, invalid("component ID is required") end
    local subject, subject_err = payload_subject(payload)
    if subject_err or not subject then return nil, subject_err end

    local result, err = sql.builder.delete(component_types.TABLES.ACCESS)
        :where("component_id = ?", payload.component_id)
        :where("subject_type = ?", subject.subject_type)
        :where("subject_id = ?", subject.subject_id)
        :where("source_component_id = ?", payload.component_id)
        :run_with(tx):exec()
    if err then return nil, internal("failed to revoke access", err) end

    return {
        component_id = payload.component_id,
        subject_id = subject.subject_id,
        subject_type = subject.subject_type,
        changes_made = result.rows_affected > 0,
        rows_affected = result.rows_affected,
    }, nil
end

-- Effective mask of the subjects on one component, or nil when no grant reaches it.
local function effective_mask(tx: Executor, subjects: { Subject }, component_id: string): (integer?, error?)
    local statement, args = access_subjects.effective_mask_query(subjects, component_id)
    local rows, err = tx:query(statement, args)
    if err then return nil, internal("failed to read component access", err) end
    if not rows or not rows[1] then return nil, nil end
    return math.tointeger(tonumber(rows[1].access_mask)), nil
end

-- Check whether the actor's effective access on a component carries the required
-- bits. Answers (allowed, err): false with no error is an access refusal; an
-- error is a failed read of the grants or placement, never a refusal.
-- snapshot_given selects supplied subjects/prefixes only. Caller implementation
-- visibility is required even with a snapshot, unless principal_authority_only
-- is set by the two exported supplied-principal authority validators.
local function check_user_access(tx: Executor, user_id: string?, component_id: string?, required_mask: integer?, supplied_subjects: { Subject }?, supplied_prefixes: { string }?, snapshot_given: boolean?, principal_authority_only: boolean?): (boolean, error?)
    if not user_id or not component_id or not required_mask then
        return false, nil
    end

    local subjects = supplied_subjects
    local snapshot_err: error? = nil
    if not snapshot_given then subjects, snapshot_err = access_subjects.resolve(user_id) end
    if snapshot_err then return false, snapshot_err end
    if not subjects or #subjects == 0 then return false, nil end

    local mask, mask_err = effective_mask(tx, subjects :: { Subject }, component_id)
    if mask_err then return false, mask_err end
    if mask == nil or not access_policy.has_all(mask, required_mask) then
        return false, nil
    end

    if not principal_authority_only then
        local permitted, implementation_err = implementation_access.check(tx, component_id)
        if implementation_err then return false, implementation_err end
        if not permitted then return false, nil end
    end

    -- Optional injected narrowing: an acting identity confined to whitelisted subtrees
    -- only passes for components inside them. Mirrors the read path; AND-ed onto the
    -- grant check, reject-only. Empty list (deny-all) fails since no path is under it.
    local prefixes = supplied_prefixes
    if not snapshot_given then prefixes, snapshot_err = access_subjects.access_filter(user_id) end
    if snapshot_err then return false, snapshot_err end
    if prefixes then
        local node, node_err = placement.read_node(tx, component_id)
        if node_err then return false, internal("failed to read component placement", node_err) end
        if not node or not placement.path_under_any((node :: any).path, prefixes) then
            return false, nil
        end
    end

    return true, nil
end

-- Components of the subtree rooted at root_id that the subject effectively reaches.
local function subtree_reach(tx: Executor, root_id: string, subject: Subject): (integer?, error?)
    local reach, reach_args = access_subjects.reach_rows({ subject }, nil)
    local args: { any } = {}
    for _, v in ipairs(reach_args) do args[#args + 1] = v end
    args[#args + 1] = root_id
    args[#args + 1] = root_id
    local statement = access_subjects.numbered("SELECT COUNT(*) AS n FROM ("
        .. "SELECT x.component_id, " .. access_subjects.EFFECTIVE_MASK .. " AS access_mask FROM (" .. reach .. ") x"
        .. " WHERE x.component_id = ? OR x.component_id IN (SELECT component_id FROM "
        .. component_types.TABLES.ANCESTOR .. " WHERE ancestor_id = ? AND depth > 0)"
        .. " GROUP BY x.component_id) eff WHERE eff.access_mask > 0")
    local rows, err = tx:query(statement, args)
    if err then return nil, internal("subtree access count failed", err) end
    return math.floor(tonumber(rows and rows[1] and rows[1].n) or 0), nil
end

-- Total number of components in the subtree rooted at root_id (including root).
local function subtree_size(tx: Executor, root_id: string): (integer?, error?)
    local rows, err = tx:query("SELECT COUNT(*) AS n FROM " .. component_types.TABLES.ANCESTOR .. " WHERE ancestor_id = $1", { root_id })
    if err then return nil, internal("subtree size count failed", err) end
    return math.floor(tonumber(rows and rows[1] and rows[1].n) or 1), nil
end

local function is_truthy(value: any): boolean
    return value == true or tonumber(value) == 1
end

-- Reject an operation that would remove or disable the last admin of a component:
-- checks whether subject holds a direct ADMIN grant (regardless of deny_mask, so a
-- site-admin-denied sole admin row still cannot be deleted), and verifies at least
-- one OTHER direct non-maintenance admin remains effectively active (not denied
-- ADMIN on this component or on any strict ancestor).
local function check_last_admin(tx: Executor, component_id: string, subject: Subject, also_excluded: Subject?): error?
    local ADMIN = component_types.ACCESS.ADMIN
    local rows, err = tx:query("SELECT g.subject_type, g.subject_id, g.deny_mask,"
        .. " EXISTS (SELECT 1 FROM " .. component_types.TABLES.ANCESTOR .. " a"
        .. " JOIN " .. component_types.TABLES.ACCESS .. " ag ON ag.component_id = a.ancestor_id"
        .. " WHERE a.component_id = g.component_id AND a.depth > 0"
        .. " AND ag.subject_type = g.subject_type AND ag.subject_id = g.subject_id"
        .. " AND (ag.deny_mask & $1) <> 0) AS ancestor_admin_denied"
        .. " FROM " .. component_types.TABLES.ACCESS .. " g"
        .. " WHERE g.component_id = $2 AND g.source_component_id = $3"
        .. " AND (g.access_mask & $4) = $5",
        { ADMIN, component_id, component_id, ADMIN, ADMIN })
    if err then return internal("last-admin check", err) end

    local target_has_admin = false
    local other_active_admins = 0
    for _, g in ipairs((rows or {}) :: { any }) do
        local sid = (g :: any).subject_id
        local stype = (g :: any).subject_type
        if type(sid) == "string" and not execution_identity.is_maintenance_key(sid) then
            if sid == subject.subject_id and stype == subject.subject_type then
                target_has_admin = true
            elseif also_excluded and sid == also_excluded.subject_id and stype == also_excluded.subject_type then
                -- Excluded because this same operation is denying ADMIN on it.
            else
                local dmask = math.floor(tonumber((g :: any).deny_mask) or 0) :: integer
                local direct_denied = access_policy.has_all(dmask, ADMIN)
                local anc_denied = is_truthy((g :: any).ancestor_admin_denied)
                if not direct_denied and not anc_denied then
                    other_active_admins = other_active_admins + 1
                end
            end
        end
    end
    if target_has_admin and other_active_admins == 0 then
        return invalid("at least one admin is required")
    end
    return nil
end

local function read_direct_row_tx(tx: Executor, component_id: string, subject: Subject): ({ access_mask: integer, deny_mask: integer, deny_by_admin: integer }?, error?)
    local rows, err = sql.builder.select("access_mask", "deny_mask", "deny_by_admin")
        :from(component_types.TABLES.ACCESS)
        :where("component_id = ?", component_id)
        :where("source_component_id = ?", component_id)
        :where("subject_type = ?", subject.subject_type)
        :where("subject_id = ?", subject.subject_id)
        :limit(1)
        :run_with(tx):query()
    if err then return nil, internal("failed to read existing component grant", err) end
    if not rows or not rows[1] then return nil, nil end
    local r = rows[1] :: any
    return {
        access_mask = math.floor(tonumber(r.access_mask) or 0) :: integer,
        deny_mask = math.floor(tonumber(r.deny_mask) or 0) :: integer,
        deny_by_admin = math.floor(tonumber(r.deny_by_admin) or 0) :: integer,
    }, nil
end

local function component_owner_tx(tx: Executor, component_id: string): (string?, error?)
    local rows, err = sql.builder.select("value")
        :from(component_types.TABLES.META)
        :where("component_id = ?", component_id)
        :where("key = ?", component_types.OWNER_META_KEY)
        :limit(1)
        :run_with(tx):query()
    if err then return nil, internal("failed to read owner", err) end
    if rows and rows[1] and rows[1].value ~= nil then
        return tostring(rows[1].value), nil
    end
    return nil, nil
end

-- Grant (or deny, or revoke) a typed subject on a subtree: one direct row on
-- the root, which every descendant inherits through the ancestor relation.
local function apply_subtree_access(tx: Executor, db: Executor, root_component_id: string, subject_id: string, access_mask: integer, revoke: boolean, subject_type: string?, opts: { deny_mask: integer?, site_admin: boolean?, preserve_access_mask: boolean?, preserve_deny_mask: boolean?, actor_id: string? }?): (component_types.SubtreeResult?, error?)
    local subject, subject_err = payload_subject({ subject_id = subject_id, subject_type = subject_type })
    if subject_err or not subject then return nil, subject_err end

    local deny_mask = 0
    local site_admin = false
    local preserve_access = false
    local preserve_deny = false
    local actor_id: string? = nil
    if type(opts) == "table" then
        local normalized_deny, deny_err = access_policy.normalize_deny_mask(opts.deny_mask, 0)
        if deny_err then return nil, deny_err end
        deny_mask = normalized_deny :: integer
        site_admin = opts.site_admin == true
        preserve_access = opts.preserve_access_mask == true
        preserve_deny = opts.preserve_deny_mask == true
        actor_id = opts.actor_id
    end

    -- Last-admin guard: a revoke or a downgrade/deny that removes the ADMIN bit
    -- on the root must not remove the sole admin. An instance operator exercising
    -- component.access.admin may apply an explicit ADMIN-covering deny
    -- ((deny_mask & ADMIN) == ADMIN) while preserving or retaining an ADMIN-bearing
    -- access_mask, closing access even for a sole admin while retaining governance
    -- to reopen it cleanly without wiping the underlying admin grant.
    local loses_admin: boolean
    if revoke then
        loses_admin = true
    elseif preserve_access then
        loses_admin = access_policy.has_all(deny_mask, component_types.ACCESS.ADMIN)
    elseif preserve_deny then
        loses_admin = not access_policy.has_all(access_mask, component_types.ACCESS.ADMIN)
    else
        local effective_grant = access_policy.subtract(access_mask, deny_mask)
        loses_admin = not access_policy.has_all(effective_grant, component_types.ACCESS.ADMIN)
    end
    local site_admin_explicit_deny = site_admin and not revoke
        and not preserve_deny
        and access_policy.has_all(deny_mask, component_types.ACCESS.ADMIN)
        and (preserve_access or access_policy.has_all(access_mask, component_types.ACCESS.ADMIN))
    if loses_admin and not site_admin_explicit_deny then
        local guard_err = check_last_admin(tx, root_component_id, subject)
        if guard_err then return nil, guard_err end
    end

    -- Group-level self-lockout guard: a non-site-admin caller denying ADMIN on a
    -- group they belong to must not lock out the sole active direct admin.
    if not revoke and not site_admin and not preserve_deny
        and subject.subject_type == component_types.SUBJECT_TYPES.GROUP
        and access_policy.has_all(deny_mask, component_types.ACCESS.ADMIN)
        and type(actor_id) == "string" and actor_id ~= "" then
        local caller_subjects, subj_err = access_subjects.resolve(actor_id)
        if subj_err then return nil, subj_err end
        local in_target_group = false
        for _, s in ipairs(caller_subjects) do
            if s.subject_type == component_types.SUBJECT_TYPES.GROUP and s.subject_id == subject.subject_id then
                in_target_group = true
                break
            end
        end
        if in_target_group then
            local self_guard_err = check_last_admin(tx, root_component_id, {
                subject_type = component_types.SUBJECT_TYPES.USER,
                subject_id = actor_id,
            }, subject)
            if self_guard_err then return nil, self_guard_err end
        end
    end

    -- Domain-layer owner protection: ordinary component admins can never mutate,
    -- deny, or revoke the recorded user owner. Site admins may apply or clear
    -- deny_mask on the owner while preserving FULL access_mask, but may never
    -- revoke the owner's grant row or downgrade the owner's access_mask.
    if subject.subject_type == component_types.SUBJECT_TYPES.USER then
        local owner, owner_err = component_owner_tx(tx, root_component_id)
        if owner_err then return nil, owner_err end
        if owner and subject.subject_id == owner then
            if not site_admin then
                return nil, invalid("the owner's access can't be changed")
            end
            if revoke then
                return nil, invalid("the owner's access can't be revoked")
            end
            if not preserve_access and access_mask ~= component_types.ACCESS.FULL then
                return nil, invalid("the owner's access_mask cannot be downgraded; use deny_mask to restrict access")
            end
        end
    end

    -- Site-admin deny protection: an ordinary component admin cannot revoke a
    -- row carrying a site-admin explicit deny, nor reduce/clear any denied bit
    -- set by a site admin (nor strip deny_by_admin).
    local existing_row, exist_err = read_direct_row_tx(tx, root_component_id, subject)
    if exist_err then return nil, exist_err end
    local has_site_admin_deny = existing_row ~= nil
        and (existing_row :: any).deny_by_admin == 1
        and (existing_row :: any).deny_mask > 0
    if not site_admin and has_site_admin_deny then
        if revoke then
            return nil, (errors.new({
                message = "cannot revoke a site-administrator explicit deny",
                kind = errors.PERMISSION_DENIED,
            }) :: error)
        end
        if not preserve_deny and not access_policy.has_all(deny_mask, (existing_row :: any).deny_mask) then
            return nil, (errors.new({
                message = "cannot clear or weaken a site-administrator explicit deny",
                kind = errors.PERMISSION_DENIED,
            }) :: error)
        end
    end

    local root, rerr = placement.read_node(tx, root_component_id)
    if rerr then return nil, rerr end
    if not root then
        return nil, (errors.new({ message = "root component not found", kind = errors.NOT_FOUND }) :: error)
    end

    local before, before_err = subtree_reach(tx, root_component_id, subject)
    if before_err then return nil, before_err end

    local cmd_type = revoke and component_types.COMMAND_TYPES.REVOKE_ACCESS or component_types.COMMAND_TYPES.GRANT_ACCESS
    local cmd_payload: { [string]: any } = {
        component_id = root_component_id, subject_id = subject.subject_id, subject_type = subject.subject_type,
    }
    if not revoke then
        cmd_payload.access_mask = access_mask
        cmd_payload.deny_mask = deny_mask
        cmd_payload.preserve_access_mask = preserve_access
        cmd_payload.preserve_deny_mask = preserve_deny
        if not preserve_deny then
            if site_admin then
                cmd_payload.deny_by_admin = deny_mask > 0
            else
                cmd_payload.deny_by_admin = has_site_admin_deny
            end
        end
    end
    local handler = revoke and revoke_access or grant_access
    local res, herr = handler(tx, db, { type = cmd_type, payload = cmd_payload })
    if herr then return nil, herr end

    -- affected: subtree components the subject gains (grant), loses (revoke), or is denied on.
    local after, after_err = subtree_reach(tx, root_component_id, subject)
    if after_err then return nil, after_err end
    local affected: integer
    if revoke then
        affected = (before :: integer) - (after :: integer)
    elseif not preserve_deny and deny_mask > 0 and (preserve_access or access_mask == 0) then
        local total, size_err = subtree_size(tx, root_component_id)
        if size_err then return nil, size_err end
        affected = total :: integer
    else
        affected = after :: integer
    end
    local changed = (res and res.changes_made) == true
    return { root_component_id = root_component_id, affected = affected, changes_made = changed }, nil
end

local function grant_rows(rows: { any }?): ({ any }?, error?)
    local out = {}
    for _, r in ipairs(rows or {}) do
        -- Declared framework actors are infrastructure grants; they are left out
        -- of enumerated shares using the same classification as authorization.
        local sid = r.subject_id
        if not execution_identity.is_maintenance_key(sid) then
            -- subject_type is NOT NULL in DDL: a row without one is corrupt,
            -- and inventing "user" for it would fabricate a grant subject.
            if type(r.subject_type) ~= "string" or r.subject_type == "" then
                return nil, internal("grant row without subject_type")
            end
            out[#out + 1] = {
                subject_id = sid,
                subject_type = r.subject_type,
                access_mask = tonumber(r.access_mask) or 0,
                deny_mask = tonumber(r.deny_mask) or 0,
                deny_by_admin = tonumber(r.deny_by_admin) == 1,
                component_id = r.component_id,
            }
        end
    end
    return out, nil
end

local function with_db(read: (sql.DB) -> (any, error?)): (any, error?)
    local db, db_err = sql.get(component_types.db_id())
    if db_err then return nil, errors.wrap(db_err, "component access database unavailable") end
    if not db then
        return nil, errors.new({message = "component access database response is invalid", kind = errors.INTERNAL,
            retryable = false, details = {code = "component_access_response", field = "database"}})
    end
    local conn = db :: sql.DB
    local result, err = read(conn)
    conn:release()
    return result, err
end

-- The direct grants made on a component: { { subject_id, subject_type,
-- access_mask } }. These are what the share UI manages and can revoke here;
-- grants on ancestors are managed at their own component. A trusted read (the
-- caller gates ADMIN).
local function list_access(component_id: string?): (any, error?)
    if not component_id or component_id == "" then
        return nil, invalid("component_id is required")
    end
    return with_db(function(db: sql.DB): (any, error?)
        local rows, err = sql.builder.select("subject_id", "subject_type", "access_mask", "deny_mask", "deny_by_admin", "component_id")
            :from(component_types.TABLES.ACCESS)
            :where("component_id = ?", component_id)
            :where("source_component_id = ?", component_id)
            :run_with(db):query()
        if err then return nil, internal("failed to read access", err) end
        local out, rows_err = grant_rows(rows)
        if rows_err then return nil, rows_err end
        for _, row in ipairs(out or {}) do row.component_id = nil end
        return out, nil
    end)
end

-- Every direct grant/deny that reaches a component: those on the component and on
-- each strict ancestor, each row naming the component it was made on. The
-- effective-access input for recipient resolution and inherited-grant inspection. A trusted read.
local function reaching_grants(component_id: string?): (any, error?)
    if not component_id or component_id == "" then
        return nil, invalid("component_id is required")
    end
    return with_db(function(db: sql.DB): (any, error?)
        local rows, err = db:query("SELECT g.subject_id, g.subject_type, g.access_mask, g.deny_mask, g.deny_by_admin, g.component_id FROM "
            .. component_types.TABLES.ACCESS .. " g WHERE g.component_id = $1"
            .. " UNION ALL SELECT g.subject_id, g.subject_type, g.access_mask, g.deny_mask, g.deny_by_admin, g.component_id FROM "
            .. component_types.TABLES.ANCESTOR .. " a JOIN " .. component_types.TABLES.ACCESS
            .. " g ON g.component_id = a.ancestor_id WHERE a.component_id = $2 AND a.depth > 0",
            { component_id, component_id })
        if err then return nil, internal("failed to read reaching grants", err) end
        return grant_rows(rows)
    end)
end

-- Component ids are UUIDs; any other resource id names no component and
-- carries no component grant.
local UUID_PATTERN = "^%x%x%x%x%x%x%x%x%-%x%x%x%x%-%x%x%x%x%-%x%x%x%x%-%x%x%x%x%x%x%x%x%x%x%x%x$"

-- principal_masks(principal, resource_ids) -> { [resource_id] = mask } of the
-- typed principal's effective component grants (direct and cascaded) on each
-- resource it reaches; a resource it holds nothing on (or is denied on) is absent. A trusted read.
local function principal_masks(principal: any, resource_ids: { string }): ({ [string]: integer }?, error?)
    local subjects, subjects_err = access_subjects.principal_subjects(principal)
    if subjects_err then return nil, subjects_err end
    return with_db(function(db: sql.DB): (any, error?)
        local out: { [string]: integer } = {}
        for _, id in ipairs(resource_ids) do
            if type(id) == "string" and id:match(UUID_PATTERN) and #subjects > 0 then
                local mask, mask_err = effective_mask(db, subjects, id)
                if mask_err then return nil, mask_err end
                if mask ~= nil and (mask :: integer) > 0 then out[id] = mask :: integer end
            end
        end
        return out, nil
    end)
end

-- Read a component's recorded owner (the OWNER_META_KEY metadata), or nil.
local function component_owner_record(component_id: string?): (any?, error?)
    if not component_id or component_id == "" then
        return nil, nil
    end
    return with_db(function(db: sql.DB): (any, error?)
        local rows, err = sql.builder.select("value")
            :from(component_types.TABLES.META)
            :where("component_id = ?", component_id)
            :where("key = ?", component_types.OWNER_META_KEY)
            :limit(1)
            :run_with(db):query()
        if err then return nil, internal("failed to read owner", err) end
        if rows and rows[1] then
            local owner = tostring(rows[1].value)
            local principal = execution_identity.principal_of_key(owner)
            return { actor_id = owner, principal = principal }, nil
        end
        return nil, nil
    end)
end

local function component_owner(component_id: string?): (string?, error?)
    local record, err = component_owner_record(component_id)
    return record and record.actor_id or nil, err
end

local function canonicalize_email_grants(tx: Executor, resolve_subject: any): (boolean?, error?)
    local rows, query_err = tx:query("SELECT * FROM " .. component_types.TABLES.ACCESS
        .. " WHERE subject_type = 'user' AND subject_id LIKE '%@%'")
    if query_err then return nil, internal("failed to read email grants", query_err) end
    if not rows or #rows == 0 then return true, nil end
    -- Early migrations (e.g. users:10_canonical_email_grants) may run before
    -- 22_explicit_deny adds deny_mask. SELECT * carries non-null deny_mask iff
    -- the column exists in the table (NOT NULL DEFAULT 0 in DDL).
    local has_deny_mask = rows[1].deny_mask ~= nil
    local has_deny_by_admin = rows[1].deny_by_admin ~= nil
    for _, row in ipairs(rows) do
        local canonical_id, resolve_err = resolve_subject(row.subject_id)
        if resolve_err then return nil, resolve_err end
        if canonical_id and canonical_id ~= row.subject_id then
            local upsert_err: error?
            if has_deny_mask and has_deny_by_admin then
                _, upsert_err = tx:execute("INSERT INTO " .. component_types.TABLES.ACCESS
                    .. " (access_id, subject_type, subject_id, component_id, source_component_id, access_mask, deny_mask, deny_by_admin, inherited, created_at)"
                    .. " VALUES ($1, 'user', $2, $3, $4, $5, $6, $7, $8, $9)"
                    .. " ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
                    .. " DO UPDATE SET access_mask = " .. component_types.TABLES.ACCESS .. ".access_mask | excluded.access_mask,"
                    .. " deny_mask = " .. component_types.TABLES.ACCESS .. ".deny_mask | excluded.deny_mask,"
                    .. " deny_by_admin = " .. component_types.TABLES.ACCESS .. ".deny_by_admin | excluded.deny_by_admin",
                    { uuid.v7(), canonical_id, row.component_id, row.source_component_id, row.access_mask, tonumber(row.deny_mask) or 0, tonumber(row.deny_by_admin) or 0, row.inherited, row.created_at })
            elseif has_deny_mask then
                _, upsert_err = tx:execute("INSERT INTO " .. component_types.TABLES.ACCESS
                    .. " (access_id, subject_type, subject_id, component_id, source_component_id, access_mask, deny_mask, inherited, created_at)"
                    .. " VALUES ($1, 'user', $2, $3, $4, $5, $6, $7, $8)"
                    .. " ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
                    .. " DO UPDATE SET access_mask = " .. component_types.TABLES.ACCESS .. ".access_mask | excluded.access_mask,"
                    .. " deny_mask = " .. component_types.TABLES.ACCESS .. ".deny_mask | excluded.deny_mask",
                    { uuid.v7(), canonical_id, row.component_id, row.source_component_id, row.access_mask, tonumber(row.deny_mask) or 0, row.inherited, row.created_at })
            else
                _, upsert_err = tx:execute("INSERT INTO " .. component_types.TABLES.ACCESS
                    .. " (access_id, subject_type, subject_id, component_id, source_component_id, access_mask, inherited, created_at)"
                    .. " VALUES ($1, 'user', $2, $3, $4, $5, $6, $7)"
                    .. " ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
                    .. " DO UPDATE SET access_mask = " .. component_types.TABLES.ACCESS .. ".access_mask | excluded.access_mask",
                    { uuid.v7(), canonical_id, row.component_id, row.source_component_id, row.access_mask, row.inherited, row.created_at })
            end
            if upsert_err then return nil, internal("failed to canonicalize email grant", upsert_err) end
            local _, delete_err = sql.builder.delete(component_types.TABLES.ACCESS)
                :where("access_id = ?", row.access_id):run_with(tx):exec()
            if delete_err then return nil, internal("failed to remove canonicalized email grant", delete_err) end
        end
    end
    return true, nil
end

local function has_admin_access(user_id: string?, component_id: string?): (boolean, error?)
    local ok, err = with_db(function(db: sql.DB): (any, error?)
        return check_user_access(db, user_id, component_id, component_types.ACCESS.ADMIN)
    end)
    return ok == true, err
end

return {
    canonicalize_email_grants = canonicalize_email_grants,
    grant_access = grant_access,
    revoke_access = revoke_access,
    check_user_access = check_user_access,
    has_admin_access = has_admin_access,
    apply_subtree_access = apply_subtree_access,
    list_access = list_access,
    reaching_grants = reaching_grants,
    principal_masks = principal_masks,
    component_owner = component_owner,
    component_owner_record = component_owner_record,
    effective_mask_query = access_subjects.effective_mask_query,
    is_access_admin = access_subjects.is_access_admin,
    is_maintenance_key = execution_identity.is_maintenance_key,
}
