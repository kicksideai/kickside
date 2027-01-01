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

local function is_postgres(tx: any, db: any): (boolean?, error?)
    local dialect: any = nil
    local dialect_err: error? = nil
    if type(tx) == "table" or type(tx) == "userdata" then
        if type(tx.db_type) == "function" then
            dialect, dialect_err = tx:db_type()
        elseif type(tx.type) == "function" then
            dialect, dialect_err = tx:type()
        end
    end
    if dialect == nil and dialect_err == nil and (type(db) == "table" or type(db) == "userdata") then
        if type(db.type) == "function" then
            dialect, dialect_err = db:type()
        elseif type(db.db_type) == "function" then
            dialect, dialect_err = db:db_type()
        end
    end
    if dialect_err then
        return nil, internal("failed to determine database dialect", dialect_err)
    end
    if type(dialect) ~= "string" or dialect == "" then
        return nil, (errors.new({
            message = "database dialect unavailable",
            kind = errors.INTERNAL,
            retryable = false,
            details = { code = "component_dialect", field = "db.type" },
        }) :: error)
    end
    return dialect == sql.type.POSTGRES, nil
end

-- GRANT_ACCESS payload: { component_id, subject_id, subject_type, access_mask?,
-- deny_mask?, deny_by_admin?, preserve_access_mask?, preserve_deny_mask? }.
-- Upserts the direct grant/deny row of that typed subject on the component.
-- When preserve_access_mask is true, an existing row keeps its stored access_mask
-- and only deny_mask/deny_by_admin are updated; clearing deny_mask to 0 never
-- inserts a phantom (0, 0, 0) row and deletes any pure deny-only row. When
-- preserve_deny_mask is true, an existing row keeps its stored deny_mask/
-- deny_by_admin and only access_mask is updated.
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

    -- Clearing a deny with omitted access_mask must never insert a phantom
    -- (0, 0, 0) row or leave a dead pure-deny row behind.
    if preserve_access and (deny_mask :: integer) == 0 then
        local del_res, del_err = sql.builder.delete(component_types.TABLES.ACCESS)
            :where("component_id = ?", payload.component_id)
            :where("source_component_id = ?", payload.component_id)
            :where("subject_type = ?", subject.subject_type)
            :where("subject_id = ?", subject.subject_id)
            :where("access_mask = 0")
            :run_with(tx):exec()
        if del_err then return nil, internal("failed to clear deny-only access row", del_err) end
        if del_res and (tonumber((del_res :: any).rows_affected) or 0) > 0 then
            return {
                component_id = payload.component_id,
                subject_id = subject.subject_id,
                subject_type = subject.subject_type,
                access_mask = 0,
                deny_mask = 0,
                deny_by_admin = false,
                changes_made = true,
            }, nil
        end
        local upd_res, upd_err = sql.builder.update(component_types.TABLES.ACCESS)
            :set("deny_mask", 0)
            :set("deny_by_admin", 0)
            :where("component_id = ?", payload.component_id)
            :where("source_component_id = ?", payload.component_id)
            :where("subject_type = ?", subject.subject_type)
            :where("subject_id = ?", subject.subject_id)
            :where("(deny_mask <> 0 OR deny_by_admin <> 0)")
            :run_with(tx):exec()
        if upd_err then return nil, internal("failed to clear deny mask", upd_err) end
        local upd_changed = upd_res ~= nil and (tonumber((upd_res :: any).rows_affected) or 0) > 0
        local actual_rows, actual_err = sql.builder.select("access_mask")
            :from(component_types.TABLES.ACCESS)
            :where("component_id = ?", payload.component_id)
            :where("source_component_id = ?", payload.component_id)
            :where("subject_type = ?", subject.subject_type)
            :where("subject_id = ?", subject.subject_id)
            :limit(1)
            :run_with(tx):query()
        if actual_err then return nil, internal("failed to read preserved access mask", actual_err) end
        local preserved_mask: integer = 0
        if actual_rows and actual_rows[1] then
            preserved_mask = math.floor(tonumber((actual_rows[1] :: any).access_mask) or 0) :: integer
        end
        return {
            component_id = payload.component_id,
            subject_id = subject.subject_id,
            subject_type = subject.subject_type,
            access_mask = preserved_mask,
            deny_mask = 0,
            deny_by_admin = false,
            changes_made = upd_changed,
        }, nil
    end

    local pg, dialect_err = is_postgres(tx, _db)
    if dialect_err then return nil, dialect_err end
    local differs = pg and " IS DISTINCT FROM " or " IS NOT "
    local tbl = component_types.TABLES.ACCESS
    local conflict_clause: string
    if preserve_access then
        conflict_clause = "ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
            .. " DO UPDATE SET deny_mask = excluded.deny_mask, deny_by_admin = excluded.deny_by_admin"
            .. " WHERE " .. tbl .. ".deny_mask" .. differs .. "excluded.deny_mask"
            .. " OR " .. tbl .. ".deny_by_admin" .. differs .. "excluded.deny_by_admin"
    elseif preserve_deny then
        conflict_clause = "ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
            .. " DO UPDATE SET access_mask = excluded.access_mask"
            .. " WHERE " .. tbl .. ".access_mask" .. differs .. "excluded.access_mask"
    else
        conflict_clause = "ON CONFLICT (subject_type, subject_id, component_id, source_component_id)"
            .. " DO UPDATE SET access_mask = excluded.access_mask, deny_mask = excluded.deny_mask, deny_by_admin = excluded.deny_by_admin"
            .. " WHERE " .. tbl .. ".access_mask" .. differs .. "excluded.access_mask"
            .. " OR " .. tbl .. ".deny_mask" .. differs .. "excluded.deny_mask"
            .. " OR " .. tbl .. ".deny_by_admin" .. differs .. "excluded.deny_by_admin"
    end

    local exec_res, err = sql.builder.insert(component_types.TABLES.ACCESS)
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
    local changed = exec_res ~= nil and (tonumber((exec_res :: any).rows_affected) or 0) > 0

    return {
        component_id = payload.component_id,
        subject_id = subject.subject_id,
        subject_type = subject.subject_type,
        access_mask = access_mask,
        deny_mask = deny_mask,
        deny_by_admin = deny_by_admin == 1,
        changes_made = changed,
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

type LastAdminExtra = {
    also_excluded: Subject?,
    inactive_users: { [string]: boolean }?,
    losing_users: { [string]: boolean }?,
    caller_losing_admin: boolean?,
    exclude_group_admins: boolean?,
    groups_potentially_losing: boolean?,
    self_deny_actor_id: string?,
}

local function stale_check_conflict(message: string): error
    return (errors.new({
        message = message,
        kind = errors.CONFLICT,
        retryable = true,
        details = { code = "component_access_check_stale" },
    }) :: error)
end

-- Reject an operation that would remove or disable the last admin of a component:
-- checks whether subject (or any direct user admin in extra.losing_users, or
-- the caller when extra.caller_losing_admin is set) loses ADMIN, and verifies
-- at least one OTHER direct non-maintenance admin remains effectively active
-- (not denied ADMIN directly, on any strict ancestor, or via an existing/new
-- group ADMIN deny recorded in extra.inactive_users). When any group ADMIN deny
-- applies (extra.exclude_group_admins) or a group-only caller is denying ADMIN
-- to themselves, (group, *) rows are not counted toward other_active_admins.
local function check_last_admin(tx: Executor, component_id: string, subject: Subject, extra: LastAdminExtra?): error?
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

    local also_excluded = extra and extra.also_excluded or nil
    local inactive_users = extra and extra.inactive_users or nil
    local losing_users = extra and extra.losing_users or nil
    local caller_losing_admin = extra ~= nil and extra.caller_losing_admin == true
    local exclude_group_admins = extra ~= nil and extra.exclude_group_admins == true
    local groups_potentially_losing = extra ~= nil and extra.groups_potentially_losing == true
    local self_deny_actor_id = extra and extra.self_deny_actor_id or nil

    -- If a non-site-admin caller is placing an ADMIN deny on themselves and
    -- holds no direct user ADMIN row on this component (i.e. holds ADMIN only
    -- via a group grant), treat the caller as losing ADMIN and do not count
    -- (group, *) rows as surviving admins.
    if type(self_deny_actor_id) == "string" and self_deny_actor_id ~= "" then
        local caller_has_direct_row = false
        for _, g in ipairs((rows or {}) :: { any }) do
            if (g :: any).subject_type == component_types.SUBJECT_TYPES.USER
                and (g :: any).subject_id == self_deny_actor_id then
                caller_has_direct_row = true
                break
            end
        end
        if not caller_has_direct_row then
            caller_losing_admin = true
            exclude_group_admins = true
        end
    end

    local target_has_admin = false
    local other_active_admins = 0
    for _, g in ipairs((rows or {}) :: { any }) do
        local sid = (g :: any).subject_id
        local stype = (g :: any).subject_type
        if type(sid) == "string" and not execution_identity.is_maintenance_key(sid) then
            local matches_subject = sid == subject.subject_id and stype == subject.subject_type
            local matches_also = also_excluded ~= nil and sid == (also_excluded :: Subject).subject_id and stype == (also_excluded :: Subject).subject_type
            local matches_losing_user = stype == component_types.SUBJECT_TYPES.USER and losing_users ~= nil and losing_users[sid] == true
            local matches_losing_group = groups_potentially_losing and stype == component_types.SUBJECT_TYPES.GROUP
            if matches_subject or matches_also or matches_losing_user or matches_losing_group then
                target_has_admin = true
            else
                local dmask = math.floor(tonumber((g :: any).deny_mask) or 0) :: integer
                local direct_denied = access_policy.has_all(dmask, ADMIN)
                local anc_denied = is_truthy((g :: any).ancestor_admin_denied)
                local group_denied = stype == component_types.SUBJECT_TYPES.USER and inactive_users ~= nil and inactive_users[sid] == true
                local skip_group_row = exclude_group_admins and stype == component_types.SUBJECT_TYPES.GROUP
                if not direct_denied and not anc_denied and not group_denied and not skip_group_row then
                    other_active_admins = other_active_admins + 1
                end
            end
        end
    end
    if (target_has_admin or caller_losing_admin) and other_active_admins == 0 then
        return invalid("at least one admin is required")
    end
    return nil
end

local function admin_denied_groups_tx(tx: Executor, component_id: string): ({ string }?, error?)
    local ADMIN = component_types.ACCESS.ADMIN
    local rows, err = tx:query("SELECT DISTINCT g.subject_id FROM " .. component_types.TABLES.ACCESS .. " g"
        .. " WHERE g.subject_type = $1 AND (g.deny_mask & $2) <> 0"
        .. " AND (g.component_id = $3 OR g.component_id IN ("
        .. "SELECT a.ancestor_id FROM " .. component_types.TABLES.ANCESTOR .. " a WHERE a.component_id = $4 AND a.depth > 0))",
        { component_types.SUBJECT_TYPES.GROUP, ADMIN, component_id, component_id })
    if err then return nil, internal("failed to read admin-denied groups", err) end
    local groups: { string } = {}
    for _, r in ipairs((rows or {}) :: { any }) do
        local sid = (r :: any).subject_id
        if type(sid) == "string" and sid ~= "" then
            groups[#groups + 1] = sid
        end
    end
    return groups, nil
end

local function subtree_owners_tx(tx: Executor, root_component_id: string): ({ string }?, error?)
    local rows, err = tx:query("SELECT DISTINCT m.value FROM " .. component_types.TABLES.META .. " m"
        .. " WHERE m.key = $1 AND (m.component_id = $2 OR m.component_id IN ("
        .. "SELECT a.component_id FROM " .. component_types.TABLES.ANCESTOR .. " a WHERE a.ancestor_id = $3 AND a.depth > 0))",
        { component_types.OWNER_META_KEY, root_component_id, root_component_id })
    if err then return nil, internal("failed to read subtree owners", err) end
    local owners: { string } = {}
    for _, r in ipairs((rows or {}) :: { any }) do
        local v = (r :: any).value
        if v ~= nil and tostring(v) ~= "" then
            owners[#owners + 1] = tostring(v)
        end
    end
    return owners, nil
end

local function direct_admin_users_tx(tx: Executor, component_id: string): ({ string }?, error?)
    local ADMIN = component_types.ACCESS.ADMIN
    local rows, err = tx:query("SELECT DISTINCT g.subject_id FROM " .. component_types.TABLES.ACCESS .. " g"
        .. " WHERE g.component_id = $1 AND g.source_component_id = $2"
        .. " AND g.subject_type = $3 AND (g.access_mask & $4) = $5",
        { component_id, component_id, component_types.SUBJECT_TYPES.USER, ADMIN, ADMIN })
    if err then return nil, internal("failed to read direct admin users", err) end
    local users: { string } = {}
    for _, r in ipairs((rows or {}) :: { any }) do
        local sid = (r :: any).subject_id
        if type(sid) == "string" and sid ~= "" and not execution_identity.is_maintenance_key(sid) then
            users[#users + 1] = sid
        end
    end
    return users, nil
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

type AccessCheckSnapshot = {
    checked_groups: { [string]: boolean }?,
    checked_admins: { [string]: boolean }?,
    checked_owners: { [string]: boolean }?,
    admin_denied_users: { [string]: boolean }?,
    target_group_users: { [string]: boolean }?,
}

type SubtreeAccessOpts = {
    deny_mask: integer?,
    site_admin: boolean?,
    preserve_access_mask: boolean?,
    preserve_deny_mask: boolean?,
    actor_id: string?,
    checked_groups: { [string]: boolean }?,
    checked_admins: { [string]: boolean }?,
    checked_owners: { [string]: boolean }?,
    admin_denied_users: { [string]: boolean }?,
    target_group_users: { [string]: boolean }?,
}

local function compute_access_flags(subject_type: string, access_mask: integer, deny_mask: integer, revoke: boolean, site_admin: boolean, preserve_access: boolean, preserve_deny: boolean): (boolean, boolean, boolean, boolean)
    local is_non_site_group_deny = not revoke and not site_admin and not preserve_deny
        and subject_type == component_types.SUBJECT_TYPES.GROUP
        and deny_mask > 0
    local is_group_admin_deny = is_non_site_group_deny and access_policy.has_all(deny_mask, component_types.ACCESS.ADMIN)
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
    local needs_last_admin = is_group_admin_deny or (loses_admin and not site_admin_explicit_deny)
    return is_non_site_group_deny, is_group_admin_deny, needs_last_admin, loses_admin
end

-- Grant (or deny, or revoke) a typed subject on a subtree: one direct row on
-- the root, which every descendant inherits through the ancestor relation.
local function apply_subtree_access(tx: Executor, db: Executor, root_component_id: string, subject_id: string, access_mask: integer, revoke: boolean, subject_type: string?, opts: SubtreeAccessOpts?): (component_types.SubtreeResult?, error?)
    local subject, subject_err = payload_subject({ subject_id = subject_id, subject_type = subject_type })
    if subject_err or not subject then return nil, subject_err end

    local deny_mask = 0
    local site_admin = false
    local preserve_access = false
    local preserve_deny = false
    local actor_id: string? = nil
    local checked_groups: { [string]: boolean }? = nil
    local checked_admins: { [string]: boolean }? = nil
    local checked_owners: { [string]: boolean }? = nil
    local admin_denied_users: { [string]: boolean }? = nil
    local target_group_users: { [string]: boolean }? = nil
    if type(opts) == "table" then
        local normalized_deny, deny_err = access_policy.normalize_deny_mask(opts.deny_mask, 0)
        if deny_err then return nil, deny_err end
        deny_mask = normalized_deny :: integer
        site_admin = opts.site_admin == true
        preserve_access = opts.preserve_access_mask == true
        preserve_deny = opts.preserve_deny_mask == true
        actor_id = opts.actor_id
        checked_groups = opts.checked_groups
        checked_admins = opts.checked_admins
        checked_owners = opts.checked_owners
        admin_denied_users = opts.admin_denied_users
        target_group_users = opts.target_group_users
    end

    local is_non_site_group_deny, is_group_admin_deny, needs_last_admin =
        compute_access_flags(subject.subject_type, access_mask, deny_mask, revoke, site_admin, preserve_access, preserve_deny)

    -- Non-site-admin group deny owner protection (re-verified under lock_tree
    -- using group memberships resolved outside the transaction): refuse denying
    -- any group containing a component owner in the target subtree.
    local caller_in_target_group = false
    if is_non_site_group_deny then
        if target_group_users and type(actor_id) == "string" and target_group_users[actor_id] == true then
            caller_in_target_group = true
        elseif type(actor_id) == "string" and actor_id ~= "" then
            local caller_subjects, subj_err = access_subjects.resolve(actor_id)
            if subj_err then return nil, subj_err end
            for _, s in ipairs(caller_subjects) do
                if s.subject_type == component_types.SUBJECT_TYPES.GROUP and s.subject_id == subject.subject_id then
                    caller_in_target_group = true
                    break
                end
            end
        end

        local owners, owners_err = subtree_owners_tx(tx, root_component_id)
        if owners_err then return nil, owners_err end
        for _, oid in ipairs(owners or {}) do
            if (target_group_users and target_group_users[oid] == true)
                or (caller_in_target_group and actor_id == oid) then
                return nil, (errors.new({
                    message = "cannot deny a group containing the component owner",
                    kind = errors.PERMISSION_DENIED,
                }) :: error)
            end
            if checked_owners and not checked_owners[oid] then
                return nil, stale_check_conflict("component owner changed during group deny validation; retry")
            end
        end
    end

    -- Last-admin guard: a revoke or a downgrade/deny that removes the ADMIN bit
    -- on the root must not remove the sole admin. An instance operator exercising
    -- component.access.admin may apply an explicit ADMIN-covering deny
    -- ((deny_mask & ADMIN) == ADMIN) while preserving or retaining an ADMIN-bearing
    -- access_mask, closing access even for a sole admin while retaining governance
    -- to reopen it cleanly without wiping the underlying admin grant.
    if needs_last_admin then
        -- Under lock_tree(tx), verify the pre-transaction group/admin snapshot
        -- is still fresh (no new group ADMIN deny or direct user admin appeared
        -- between pre-check and lock acquisition).
        local has_group_admin_deny = not revoke and not preserve_deny
            and subject.subject_type == component_types.SUBJECT_TYPES.GROUP
            and access_policy.has_all(deny_mask, component_types.ACCESS.ADMIN)
        if checked_groups ~= nil then
            local current_groups, cg_err = admin_denied_groups_tx(tx, root_component_id)
            if cg_err then return nil, cg_err end
            for _, gid in ipairs(current_groups or {}) do
                if not checked_groups[gid] then
                    return nil, stale_check_conflict("group admin deny changed during access check; retry")
                end
            end
            if #(current_groups or {}) > 0 then
                has_group_admin_deny = true
            end
            if has_group_admin_deny then
                if checked_admins == nil then
                    return nil, stale_check_conflict("admin snapshot missing for group deny check; retry")
                end
                local current_admins, ca_err = direct_admin_users_tx(tx, root_component_id)
                if ca_err then return nil, ca_err end
                for _, aid in ipairs(current_admins or {}) do
                    if not checked_admins[aid] then
                        return nil, stale_check_conflict("direct admin set changed during group deny check; retry")
                    end
                end
            end
        end

        if is_group_admin_deny then
            -- Unified group-deny last-admin & self-lockout guard: excludes group G
            -- (and the caller's user row ONLY if the caller belongs to G), excludes
            -- every direct user admin denied ADMIN by any existing or new group
            -- deny, does not count (group, *) rows as surviving admins, marks
            -- members of G (and potentially overlapping group admin rows) as losing
            -- ADMIN, and treats the caller as losing ADMIN when the caller belongs
            -- to G even with no direct user row.
            local also_caller: Subject? = nil
            if caller_in_target_group and type(actor_id) == "string" and actor_id ~= "" then
                also_caller = {
                    subject_type = component_types.SUBJECT_TYPES.USER,
                    subject_id = actor_id :: string,
                }
            end
            local group_guard_err = check_last_admin(tx, root_component_id, subject, {
                also_excluded = also_caller,
                inactive_users = admin_denied_users,
                losing_users = target_group_users,
                caller_losing_admin = caller_in_target_group,
                exclude_group_admins = true,
                groups_potentially_losing = true,
            })
            if group_guard_err then return nil, group_guard_err end
        else
            local self_deny_actor: string? = nil
            if not revoke and not site_admin and not preserve_deny
                and subject.subject_type == component_types.SUBJECT_TYPES.USER
                and type(actor_id) == "string" and actor_id ~= ""
                and subject.subject_id == actor_id
                and access_policy.has_all(deny_mask, component_types.ACCESS.ADMIN) then
                self_deny_actor = actor_id
            end
            local guard_extra: LastAdminExtra? = nil
            if admin_denied_users ~= nil or has_group_admin_deny or self_deny_actor ~= nil then
                guard_extra = {
                    inactive_users = admin_denied_users,
                    exclude_group_admins = has_group_admin_deny,
                    self_deny_actor_id = self_deny_actor,
                }
            end
            local guard_err = check_last_admin(tx, root_component_id, subject, guard_extra)
            if guard_err then return nil, guard_err end
        end
    end

    -- Domain-layer owner protection: ordinary component admins can never mutate,
    -- deny, or revoke the recorded user owner, and cannot place a direct user
    -- deny on any descendant component owner in the subtree. Site admins may
    -- apply or clear deny_mask on an owner while preserving FULL access_mask,
    -- but may never revoke the owner's grant row or downgrade access_mask.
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
        elseif not site_admin and not revoke and not preserve_deny and deny_mask > 0 then
            local owners, owners_err = subtree_owners_tx(tx, root_component_id)
            if owners_err then return nil, owners_err end
            for _, oid in ipairs(owners or {}) do
                if subject.subject_id == oid then
                    return nil, (errors.new({
                        message = "cannot deny a subtree component owner",
                        kind = errors.PERMISSION_DENIED,
                    }) :: error)
                end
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

    -- Clearing a deny with omitted access_mask must never insert a phantom
    -- (0, 0, 0) row or leave a dead pure-deny row behind.
    if not revoke and preserve_access and deny_mask == 0 then
        if existing_row == nil then
            return { root_component_id = root_component_id, affected = before :: integer, changes_made = false, access_mask = 0 }, nil
        end
        if (existing_row :: any).access_mask == 0 then
            local del_res, del_err = revoke_access(tx, db, {
                type = component_types.COMMAND_TYPES.REVOKE_ACCESS,
                payload = {
                    component_id = root_component_id,
                    subject_id = subject.subject_id,
                    subject_type = subject.subject_type,
                },
            })
            if del_err then return nil, del_err end
            local after, after_err = subtree_reach(tx, root_component_id, subject)
            if after_err then return nil, after_err end
            return {
                root_component_id = root_component_id,
                affected = after :: integer,
                changes_made = (del_res and del_res.changes_made) == true,
                access_mask = 0,
            }, nil
        end
    end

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
    local stored_access_mask: integer? = nil
    if not revoke then
        if preserve_access then
            if deny_mask == 0 and res and res.access_mask ~= nil then
                stored_access_mask = res.access_mask :: integer
            elseif existing_row ~= nil then
                stored_access_mask = (existing_row :: any).access_mask :: integer
            else
                stored_access_mask = 0
            end
        else
            stored_access_mask = access_mask
        end
    end
    return {
        root_component_id = root_component_id,
        affected = affected,
        changes_made = changed,
        access_mask = stored_access_mask,
    }, nil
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

local function has_write_access(user_id: string?, component_id: string?): (boolean, error?)
    local ok, err = with_db(function(db: sql.DB): (any, error?)
        return check_user_access(db, user_id, component_id, component_types.ACCESS.WRITE)
    end)
    return ok == true, err
end

type ReparentCheckSnapshot = {
    checked_deny_groups: { [string]: boolean },
    checked_admin_denied_groups: { [string]: boolean },
    checked_owners: { [string]: boolean }?,
    checked_admins: { [string]: boolean }?,
    denied_owner_users: { [string]: boolean },
    admin_denied_users: { [string]: boolean },
}

-- Deny rows (deny_mask > 0) reaching parent_id (parent_id and its strict ancestors).
local function parent_deny_rows_tx(tx: Executor, parent_id: string): ({ any }?, error?)
    local rows, err = tx:query("SELECT g.subject_type, g.subject_id, g.deny_mask FROM "
        .. component_types.TABLES.ACCESS .. " g"
        .. " WHERE g.deny_mask > 0 AND (g.component_id = $1 OR g.component_id IN ("
        .. "SELECT a.ancestor_id FROM " .. component_types.TABLES.ANCESTOR .. " a WHERE a.component_id = $2 AND a.depth > 0))",
        { parent_id, parent_id })
    if err then return nil, internal("failed to read parent denies", err) end
    return (rows or {}) :: { any }, nil
end

local function component_parent_tx(tx: Executor, component_id: string?): (string?, error?)
    if not component_id or component_id == "" then return nil, nil end
    local rows, err = sql.builder.select("parent_id")
        :from(component_types.TABLES.COMPONENTS)
        :where("component_id = ?", component_id)
        :limit(1)
        :run_with(tx):query()
    if err then return nil, internal("failed to read component parent", err) end
    if rows and rows[1] and (rows[1] :: any).parent_id ~= nil then
        return tostring((rows[1] :: any).parent_id), nil
    end
    return nil, nil
end

local function component_parent(component_id: string?): (string?, error?)
    local parent, err = with_db(function(db: sql.DB): (any, error?)
        return component_parent_tx(db, component_id)
    end)
    if err then return nil, err end
    return parent :: string?, nil
end

-- Rows carrying ADMIN allow or ADMIN deny across EVERY node in the moved
-- subtree rooted at component_id plus the target parent's ancestor-or-self chain.
local function reparent_subtree_admin_rows_tx(tx: Executor, component_id: string, parent_id: string?): ({ any }?, error?)
    local ADMIN = component_types.ACCESS.ADMIN
    local rows: { any }?
    local err: error?
    if parent_id ~= nil then
        rows, err = tx:query("SELECT g.component_id, g.subject_type, g.subject_id, g.access_mask, g.deny_mask FROM "
            .. component_types.TABLES.ACCESS .. " g"
            .. " WHERE ((g.access_mask & $1) = $2 OR (g.deny_mask & $3) <> 0)"
            .. " AND (g.component_id IN (SELECT s.component_id FROM " .. component_types.TABLES.ANCESTOR .. " s WHERE s.ancestor_id = $4)"
            .. " OR g.component_id = $5"
            .. " OR g.component_id IN (SELECT a.ancestor_id FROM " .. component_types.TABLES.ANCESTOR .. " a WHERE a.component_id = $6 AND a.depth > 0))",
            { ADMIN, ADMIN, ADMIN, component_id, parent_id, parent_id })
    else
        rows, err = tx:query("SELECT g.component_id, g.subject_type, g.subject_id, g.access_mask, g.deny_mask FROM "
            .. component_types.TABLES.ACCESS .. " g"
            .. " WHERE ((g.access_mask & $1) = $2 OR (g.deny_mask & $3) <> 0)"
            .. " AND g.component_id IN (SELECT s.component_id FROM " .. component_types.TABLES.ANCESTOR .. " s WHERE s.ancestor_id = $4)",
            { ADMIN, ADMIN, ADMIN, component_id })
    end
    if err then return nil, internal("failed to read post-move subtree admin grants", err) end
    return (rows or {}) :: { any }, nil
end

-- Subtree membership and in-subtree ancestor-or-self relation for moved_subtree(root_id).
local function moved_subtree_closure_tx(tx: Executor, root_id: string): ({ string }?, { [string]: boolean }?, { [string]: { string } }?, error?)
    local pairs_rows, err = tx:query("SELECT a.component_id, a.ancestor_id FROM " .. component_types.TABLES.ANCESTOR .. " a"
        .. " WHERE a.component_id IN (SELECT s.component_id FROM " .. component_types.TABLES.ANCESTOR .. " s WHERE s.ancestor_id = $1)"
        .. " AND a.ancestor_id IN (SELECT s.component_id FROM " .. component_types.TABLES.ANCESTOR .. " s WHERE s.ancestor_id = $2)",
        { root_id, root_id })
    if err then return nil, nil, nil, internal("failed to read moved subtree closure", err) end
    local nodes: { string } = {}
    local node_set: { [string]: boolean } = {}
    local ancestors_of: { [string]: { string } } = {}
    for _, r in ipairs((pairs_rows or {}) :: { any }) do
        local cid = string.lower(tostring((r :: any).component_id))
        local aid = string.lower(tostring((r :: any).ancestor_id))
        if not node_set[cid] then
            node_set[cid] = true
            nodes[#nodes + 1] = cid
            ancestors_of[cid] = {}
        end
        local list = ancestors_of[cid]
        list[#list + 1] = aid
    end
    local root_lower = string.lower(root_id)
    if not node_set[root_lower] then
        node_set[root_lower] = true
        nodes[#nodes + 1] = root_lower
        ancestors_of[root_lower] = { root_lower }
    end
    return nodes, node_set, ancestors_of, nil
end

-- Current strict-ancestor site-admin denies (deny_by_admin = 1 AND deny_mask > 0)
-- reaching component_id before the move, aggregated per typed subject.
local function current_ancestor_admin_denies_tx(tx: Executor, component_id: string): ({ [string]: integer }?, error?)
    local rows, err = tx:query("SELECT g.subject_type, g.subject_id, g.deny_mask FROM "
        .. component_types.TABLES.ANCESTOR .. " a"
        .. " JOIN " .. component_types.TABLES.ACCESS .. " g ON g.component_id = a.ancestor_id"
        .. " WHERE a.component_id = $1 AND a.depth > 0 AND g.deny_by_admin = 1 AND g.deny_mask > 0",
        { component_id })
    if err then return nil, internal("failed to read ancestor site-admin denies", err) end
    local out: { [string]: integer } = {}
    for _, r in ipairs((rows or {}) :: { any }) do
        local stype = (r :: any).subject_type
        local sid = (r :: any).subject_id
        local dmask = math.floor(tonumber((r :: any).deny_mask) or 0) :: integer
        if type(stype) == "string" and type(sid) == "string" and sid ~= "" and dmask > 0 then
            local key = stype .. ":" .. sid
            out[key] = access_policy.combine(out[key] or 0, dmask)
        end
    end
    return out, nil
end

-- Site-admin denies (deny_by_admin = 1 AND deny_mask > 0) on component_id and
-- the post-move parent ancestor-or-self chain, aggregated per typed subject.
local function post_move_admin_denies_tx(tx: Executor, component_id: string, parent_id: string?): ({ [string]: integer }?, error?)
    local rows: { any }?
    local err: error?
    if parent_id ~= nil then
        rows, err = tx:query("SELECT g.subject_type, g.subject_id, g.deny_mask FROM "
            .. component_types.TABLES.ACCESS .. " g"
            .. " WHERE g.deny_by_admin = 1 AND g.deny_mask > 0"
            .. " AND (g.component_id = $1 OR g.component_id = $2 OR g.component_id IN ("
            .. "SELECT a.ancestor_id FROM " .. component_types.TABLES.ANCESTOR .. " a WHERE a.component_id = $3 AND a.depth > 0))",
            { component_id, parent_id, parent_id })
    else
        rows, err = tx:query("SELECT g.subject_type, g.subject_id, g.deny_mask FROM "
            .. component_types.TABLES.ACCESS .. " g"
            .. " WHERE g.deny_by_admin = 1 AND g.deny_mask > 0 AND g.component_id = $1",
            { component_id })
    end
    if err then return nil, internal("failed to read post-move site-admin denies", err) end
    local out: { [string]: integer } = {}
    for _, r in ipairs((rows or {}) :: { any }) do
        local stype = (r :: any).subject_type
        local sid = (r :: any).subject_id
        local dmask = math.floor(tonumber((r :: any).deny_mask) or 0) :: integer
        if type(stype) == "string" and type(sid) == "string" and sid ~= "" and dmask > 0 then
            local key = stype .. ":" .. sid
            out[key] = access_policy.combine(out[key] or 0, dmask)
        end
    end
    return out, nil
end

-- Resolve group memberships OUTSIDE lock_tree(tx) for a reparent operation so
-- check_reparent_access_tx can enforce site-admin deny preservation,
-- subtree-owner deny protection, and post-move effective-admin preservation
-- across every node in the moved subtree with zero external RPCs under lock.
-- Makes 0 directory RPCs when no group denies reach parent_id or moved_subtree.
local function prepare_reparent_check(component_id: string, parent_id: string?, site_admin: boolean?): (ReparentCheckSnapshot?, error?)
    local is_sa = site_admin == true
    local ADMIN = component_types.ACCESS.ADMIN
    local db_snap, db_err = with_db(function(db: sql.DB): (any, error?)
        local parent_denies: { any } = {}
        if parent_id ~= nil then
            local p_rows, p_err = parent_deny_rows_tx(db, parent_id)
            if p_err then return nil, p_err end
            parent_denies = (p_rows or {}) :: { any }
        end
        local admin_rows, a_err = reparent_subtree_admin_rows_tx(db, component_id, parent_id)
        if a_err then return nil, a_err end

        local parent_deny_groups: { [string]: boolean } = {}
        local parent_user_denies: { [string]: boolean } = {}
        for _, r in ipairs(parent_denies) do
            local stype = (r :: any).subject_type
            local sid = (r :: any).subject_id
            if type(sid) == "string" and sid ~= "" then
                if stype == component_types.SUBJECT_TYPES.GROUP then
                    parent_deny_groups[sid] = true
                elseif stype == component_types.SUBJECT_TYPES.USER then
                    parent_user_denies[sid] = true
                end
            end
        end

        local admin_denied_groups: { [string]: boolean } = {}
        local admin_users: { string } = {}
        local admin_seen: { [string]: boolean } = {}
        for _, r in ipairs((admin_rows or {}) :: { any }) do
            local stype = (r :: any).subject_type
            local sid = (r :: any).subject_id
            local amask = math.floor(tonumber((r :: any).access_mask) or 0) :: integer
            local dmask = math.floor(tonumber((r :: any).deny_mask) or 0) :: integer
            if type(sid) == "string" and sid ~= "" then
                if stype == component_types.SUBJECT_TYPES.GROUP and access_policy.has_all(dmask, ADMIN) then
                    admin_denied_groups[sid] = true
                end
                if stype == component_types.SUBJECT_TYPES.USER
                    and access_policy.has_all(amask, ADMIN)
                    and not execution_identity.is_maintenance_key(sid)
                    and not admin_seen[sid] then
                    admin_seen[sid] = true
                    admin_users[#admin_users + 1] = sid
                end
            end
        end

        local owners: { string } = {}
        if not is_sa and (next(parent_deny_groups) ~= nil or next(parent_user_denies) ~= nil) then
            local o_rows, o_err = subtree_owners_tx(db, component_id)
            if o_err then return nil, o_err end
            owners = (o_rows or {}) :: { string }
        end

        return {
            parent_deny_groups = parent_deny_groups,
            parent_user_denies = parent_user_denies,
            admin_denied_groups = admin_denied_groups,
            admin_users = admin_users,
            owners = owners,
        }, nil
    end)
    if db_err or not db_snap then return nil, db_err end

    local parent_deny_groups = (db_snap :: any).parent_deny_groups :: { [string]: boolean }
    local parent_user_denies = (db_snap :: any).parent_user_denies :: { [string]: boolean }
    local admin_denied_groups = (db_snap :: any).admin_denied_groups :: { [string]: boolean }
    local has_parent_deny_groups = next(parent_deny_groups) ~= nil
    local has_admin_denied_groups = next(admin_denied_groups) ~= nil

    local checked_owners: { [string]: boolean }? = (not is_sa and has_parent_deny_groups) and {} or nil
    local checked_admins: { [string]: boolean }? = has_admin_denied_groups and {} or nil
    local denied_owner_users: { [string]: boolean } = {}
    local admin_denied_users: { [string]: boolean } = {}
    local candidates: { string } = {}
    local candidate_seen: { [string]: boolean } = {}

    local function enqueue(uid: string?)
        if type(uid) == "string" and uid ~= "" and not execution_identity.is_maintenance_key(uid) and not candidate_seen[uid] then
            candidate_seen[uid] = true
            candidates[#candidates + 1] = uid
        end
    end

    if not is_sa then
        for _, oid in ipairs((db_snap :: any).owners) do
            if parent_user_denies[oid] then
                return nil, (errors.new({
                    message = "cannot move component under a parent that denies a subtree owner",
                    kind = errors.PERMISSION_DENIED,
                }) :: error)
            end
            if checked_owners then
                (checked_owners :: { [string]: boolean })[oid] = true
                enqueue(oid)
            end
        end
    end
    if checked_admins then
        for _, aid in ipairs((db_snap :: any).admin_users) do
            (checked_admins :: { [string]: boolean })[aid] = true
            enqueue(aid)
        end
    end

    for _, uid in ipairs(candidates) do
        local groups, groups_err = access_subjects.directory_user_groups(uid)
        if groups_err then return nil, groups_err end
        for _, g in ipairs(groups or {}) do
            if parent_deny_groups[g] then
                denied_owner_users[uid] = true
            end
            if admin_denied_groups[g] then
                admin_denied_users[uid] = true
            end
        end
    end

    if not is_sa and has_parent_deny_groups then
        for _, oid in ipairs((db_snap :: any).owners) do
            if denied_owner_users[oid] then
                return nil, (errors.new({
                    message = "cannot move component under a parent that denies a subtree owner",
                    kind = errors.PERMISSION_DENIED,
                }) :: error)
            end
        end
    end

    return {
        checked_deny_groups = parent_deny_groups,
        checked_admin_denied_groups = admin_denied_groups,
        checked_owners = checked_owners,
        checked_admins = checked_admins,
        denied_owner_users = denied_owner_users,
        admin_denied_users = admin_denied_users,
    }, nil
end

-- Under lock_tree(tx), enforce that reparenting component_id under parent_id
-- (including moving to nil/root):
--  1. (non-site-admin) never strips any ancestor deny_by_admin = 1 deny bit
--  2. (non-site-admin) never subjects any subtree owner to a deny reaching parent_id
--  3. never leaves ANY node in the moved subtree with zero effective active admins
--     after the move (excluding group grants whenever a group ADMIN deny applies).
-- Re-verifies any group-deny / owner / admin snapshot prepared outside lock_tree
-- and returns retryable CONFLICT (component_access_check_stale) when stale.
local function check_reparent_access_tx(tx: Executor, component_id: string, parent_id: string?, site_admin: boolean?, snapshot: ReparentCheckSnapshot?): error?
    local is_sa = site_admin == true
    local ADMIN = component_types.ACCESS.ADMIN

    -- 1. Non-site-admin cannot move a component out of an ancestor site-admin deny.
    if not is_sa then
        local cur_admin_denies, cur_err = current_ancestor_admin_denies_tx(tx, component_id)
        if cur_err then return cur_err end
        if cur_admin_denies and next(cur_admin_denies) ~= nil then
            local post_admin_denies, post_err = post_move_admin_denies_tx(tx, component_id, parent_id)
            if post_err then return post_err end
            for key, required_bits in pairs(cur_admin_denies) do
                local kept = (post_admin_denies and post_admin_denies[key]) or 0
                if not access_policy.has_all(kept, required_bits) then
                    return (errors.new({
                        message = "cannot move component out of a site-admin deny",
                        kind = errors.PERMISSION_DENIED,
                    }) :: error)
                end
            end
        end
    end

    -- 2. Non-site-admin cannot move a subtree under a parent denying any subtree owner.
    if parent_id ~= nil and not is_sa then
        local parent_denies, p_err = parent_deny_rows_tx(tx, parent_id)
        if p_err then return p_err end
        local parent_user_denies: { [string]: boolean } = {}
        local current_deny_groups: { [string]: boolean } = {}
        for _, r in ipairs((parent_denies or {}) :: { any }) do
            local stype = (r :: any).subject_type
            local sid = (r :: any).subject_id
            if type(sid) == "string" and sid ~= "" then
                if stype == component_types.SUBJECT_TYPES.USER then
                    parent_user_denies[sid] = true
                elseif stype == component_types.SUBJECT_TYPES.GROUP then
                    current_deny_groups[sid] = true
                end
            end
        end
        local has_deny_groups = next(current_deny_groups) ~= nil
        if has_deny_groups then
            if not snapshot then
                return stale_check_conflict("reparent group deny snapshot missing; retry")
            end
            for gid in pairs(current_deny_groups) do
                if not snapshot.checked_deny_groups[gid] then
                    return stale_check_conflict("parent group denies changed during reparent; retry")
                end
            end
        end
        if has_deny_groups or next(parent_user_denies) ~= nil then
            local owners, o_err = subtree_owners_tx(tx, component_id)
            if o_err then return o_err end
            for _, oid in ipairs(owners or {}) do
                if parent_user_denies[oid]
                    or (snapshot ~= nil and snapshot.denied_owner_users[oid] == true) then
                    return (errors.new({
                        message = "cannot move component under a parent that denies a subtree owner",
                        kind = errors.PERMISSION_DENIED,
                    }) :: error)
                end
                if has_deny_groups then
                    if not snapshot or not snapshot.checked_owners or not snapshot.checked_owners[oid] then
                        return stale_check_conflict("subtree owner changed during reparent; retry")
                    end
                end
            end
        end
    end

    -- 3. Post-move effective-admin preservation across EVERY node in moved_subtree(component_id).
    local moved_nodes, moved_set, in_subtree_ancestors, closure_err = moved_subtree_closure_tx(tx, component_id)
    if closure_err or not moved_nodes or not moved_set or not in_subtree_ancestors then
        return closure_err
    end

    local admin_rows, a_err = reparent_subtree_admin_rows_tx(tx, component_id, parent_id)
    if a_err then return a_err end

    local new_parent_rows: { any } = {}
    local node_rows: { [string]: { any } } = {}
    local current_admin_denied_groups: { [string]: boolean } = {}
    local current_admin_users: { [string]: boolean } = {}
    for _, r in ipairs((admin_rows or {}) :: { any }) do
        local r_cid = string.lower(tostring((r :: any).component_id))
        local stype = (r :: any).subject_type
        local sid = (r :: any).subject_id
        local amask = math.floor(tonumber((r :: any).access_mask) or 0) :: integer
        local dmask = math.floor(tonumber((r :: any).deny_mask) or 0) :: integer
        if type(stype) == "string" and type(sid) == "string" and sid ~= "" then
            if moved_set[r_cid] then
                local bucket = node_rows[r_cid]
                if not bucket then
                    bucket = {}
                    node_rows[r_cid] = bucket
                end
                bucket[#bucket + 1] = r
            else
                new_parent_rows[#new_parent_rows + 1] = r
            end
            if access_policy.has_all(amask, ADMIN)
                and stype == component_types.SUBJECT_TYPES.USER
                and not execution_identity.is_maintenance_key(sid) then
                current_admin_users[sid] = true
            end
            if access_policy.has_all(dmask, ADMIN) and stype == component_types.SUBJECT_TYPES.GROUP then
                current_admin_denied_groups[sid] = true
            end
        end
    end

    local has_admin_denied_groups = next(current_admin_denied_groups) ~= nil
    if has_admin_denied_groups then
        if not snapshot then
            return stale_check_conflict("reparent admin deny snapshot missing; retry")
        end
        for gid in pairs(current_admin_denied_groups) do
            if not snapshot.checked_admin_denied_groups[gid] then
                return stale_check_conflict("group admin denies changed during reparent; retry")
            end
        end
        for aid in pairs(current_admin_users) do
            if not snapshot.checked_admins or not snapshot.checked_admins[aid] then
                return stale_check_conflict("admin set changed during reparent; retry")
            end
        end
    end

    local function apply_rows(rows_list: { any }?, allow_admin: { [string]: Subject }, deny_admin: { [string]: boolean }): boolean
        local found_group_admin_deny = false
        for _, r in ipairs(rows_list or {}) do
            local stype = (r :: any).subject_type
            local sid = (r :: any).subject_id
            local amask = math.floor(tonumber((r :: any).access_mask) or 0) :: integer
            local dmask = math.floor(tonumber((r :: any).deny_mask) or 0) :: integer
            local key = stype .. ":" .. sid
            if access_policy.has_all(amask, ADMIN) then
                allow_admin[key] = { subject_type = stype, subject_id = sid }
            end
            if access_policy.has_all(dmask, ADMIN) then
                deny_admin[key] = true
                if stype == component_types.SUBJECT_TYPES.GROUP then
                    found_group_admin_deny = true
                end
            end
        end
        return found_group_admin_deny
    end

    for _, node_id in ipairs(moved_nodes) do
        local allow_admin: { [string]: Subject } = {}
        local deny_admin: { [string]: boolean } = {}
        local node_has_group_admin_deny = apply_rows(new_parent_rows, allow_admin, deny_admin)
        for _, anc_id in ipairs(in_subtree_ancestors[node_id] or {}) do
            if apply_rows(node_rows[anc_id], allow_admin, deny_admin) then
                node_has_group_admin_deny = true
            end
        end

        local active_admins = 0
        for key, subj in pairs(allow_admin) do
            local is_maint = subj.subject_type == component_types.SUBJECT_TYPES.USER
                and execution_identity.is_maintenance_key(subj.subject_id)
            if not is_maint and not deny_admin[key] then
                local group_denied = subj.subject_type == component_types.SUBJECT_TYPES.USER
                    and snapshot ~= nil and snapshot.admin_denied_users[subj.subject_id] == true
                local skip_group_row = node_has_group_admin_deny and subj.subject_type == component_types.SUBJECT_TYPES.GROUP
                if not group_denied and not skip_group_row then
                    active_admins = active_admins + 1
                end
            end
        end
        if active_admins == 0 then
            return invalid("move would leave component without an active admin")
        end
    end
    return nil
end

-- Resolve existing/new group ADMIN denies and subtree-owner / direct-admin
-- group memberships OUTSIDE any database transaction or tree lock so
-- apply_subtree_access can enforce cross-subject last-admin and owner
-- protection under lock_tree without external RPCs. Returns nil when no
-- group/last-admin pre-check is required, and makes 0 directory RPCs when no
-- group ADMIN deny or non-site-admin group deny is present.
local function prepare_subtree_access_check(root_component_id: string, subject_id: string, subject_type: string, access_mask: integer, deny_mask: integer, revoke: boolean, opts: { site_admin: boolean?, preserve_access_mask: boolean?, preserve_deny_mask: boolean?, actor_id: string? }?): (AccessCheckSnapshot?, error?)
    local site_admin = opts ~= nil and opts.site_admin == true
    local preserve_access = opts ~= nil and opts.preserve_access_mask == true
    local preserve_deny = opts ~= nil and opts.preserve_deny_mask == true
    local actor_id: string? = opts and opts.actor_id or nil

    local is_non_site_group_deny, is_group_admin_deny, needs_last_admin =
        compute_access_flags(subject_type, access_mask, deny_mask, revoke, site_admin, preserve_access, preserve_deny)

    if not needs_last_admin and not is_non_site_group_deny then
        return nil, nil
    end

    local is_new_admin_group_deny = not revoke and not preserve_deny
        and subject_type == component_types.SUBJECT_TYPES.GROUP
        and access_policy.has_all(deny_mask, component_types.ACCESS.ADMIN)

    local snapshot, db_err = with_db(function(db: sql.DB): (any, error?)
        local existing_groups: { string } = {}
        if needs_last_admin then
            local g_rows, g_err = admin_denied_groups_tx(db, root_component_id)
            if g_err then return nil, g_err end
            existing_groups = (g_rows or {}) :: { string }
        end
        local has_any_admin_group_deny = #existing_groups > 0 or is_new_admin_group_deny
        local admins: { string } = {}
        if needs_last_admin and has_any_admin_group_deny then
            local a_rows, a_err = direct_admin_users_tx(db, root_component_id)
            if a_err then return nil, a_err end
            admins = (a_rows or {}) :: { string }
        end
        local owners: { string } = {}
        if is_non_site_group_deny then
            local o_rows, o_err = subtree_owners_tx(db, root_component_id)
            if o_err then return nil, o_err end
            owners = (o_rows or {}) :: { string }
        end
        return {
            existing_groups = existing_groups,
            has_any_admin_group_deny = has_any_admin_group_deny,
            admins = admins,
            owners = owners,
        }, nil
    end)
    if db_err or not snapshot then return nil, db_err end

    local admin_denied_group_set: { [string]: boolean } = {}
    local checked_groups: { [string]: boolean } = {}
    for _, gid in ipairs((snapshot :: any).existing_groups) do
        admin_denied_group_set[gid] = true
        checked_groups[gid] = true
    end
    if is_new_admin_group_deny then
        admin_denied_group_set[subject_id] = true
        checked_groups[subject_id] = true
    end
    if is_non_site_group_deny then
        checked_groups[subject_id] = true
    end

    local has_any_admin_group_deny = (snapshot :: any).has_any_admin_group_deny == true
    local checked_admins: { [string]: boolean }? = has_any_admin_group_deny and {} or nil
    local checked_owners: { [string]: boolean }? = is_non_site_group_deny and {} or nil
    local admin_denied_users: { [string]: boolean } = {}
    local target_group_users: { [string]: boolean } = {}
    local candidates: { string } = {}
    local candidate_seen: { [string]: boolean } = {}

    local function enqueue(uid: string?)
        if type(uid) == "string" and uid ~= "" and not execution_identity.is_maintenance_key(uid) and not candidate_seen[uid] then
            candidate_seen[uid] = true
            candidates[#candidates + 1] = uid
        end
    end

    if type(actor_id) == "string" and actor_id ~= "" and (is_non_site_group_deny or has_any_admin_group_deny) then
        local caller_subjects, subj_err = access_subjects.resolve(actor_id)
        if subj_err then return nil, subj_err end
        for _, s in ipairs(caller_subjects) do
            if s.subject_type == component_types.SUBJECT_TYPES.GROUP then
                if admin_denied_group_set[s.subject_id] then
                    admin_denied_users[actor_id] = true
                end
                if is_non_site_group_deny and s.subject_id == subject_id then
                    target_group_users[actor_id] = true
                end
            end
        end
        if is_group_admin_deny then
            enqueue(actor_id)
        end
    end

    if checked_owners then
        for _, oid in ipairs((snapshot :: any).owners) do
            (checked_owners :: { [string]: boolean })[oid] = true
            enqueue(oid)
        end
    end
    if checked_admins then
        for _, aid in ipairs((snapshot :: any).admins) do
            (checked_admins :: { [string]: boolean })[aid] = true
            enqueue(aid)
        end
    end

    for _, uid in ipairs(candidates) do
        local groups, groups_err = access_subjects.directory_user_groups(uid)
        if groups_err then return nil, groups_err end
        for _, g in ipairs(groups or {}) do
            if admin_denied_group_set[g] then
                admin_denied_users[uid] = true
            end
            if is_non_site_group_deny and g == subject_id then
                target_group_users[uid] = true
            end
        end
    end

    if is_non_site_group_deny then
        for _, oid in ipairs((snapshot :: any).owners) do
            if target_group_users[oid] then
                return nil, (errors.new({
                    message = "cannot deny a group containing the component owner",
                    kind = errors.PERMISSION_DENIED,
                }) :: error)
            end
        end
    end

    return {
        checked_groups = checked_groups,
        checked_admins = checked_admins,
        checked_owners = checked_owners,
        admin_denied_users = admin_denied_users,
        target_group_users = target_group_users,
    }, nil
end

return {
    canonicalize_email_grants = canonicalize_email_grants,
    grant_access = grant_access,
    revoke_access = revoke_access,
    check_user_access = check_user_access,
    has_admin_access = has_admin_access,
    has_write_access = has_write_access,
    prepare_subtree_access_check = prepare_subtree_access_check,
    prepare_reparent_check = prepare_reparent_check,
    check_reparent_access_tx = check_reparent_access_tx,
    component_parent = component_parent,
    component_parent_tx = component_parent_tx,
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
