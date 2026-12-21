local sql = require("sql")

local M = {}

local TABLE = "kickside_automation_receipt"
local KEY = "owner_id,source_port,item_key,map_slot"
local PAGE_KEY = "r.owner_id,r.source_port,r.item_key,r.map_slot"
local AGE_ORDER = "r.updated_at," .. PAGE_KEY
local OWNER_PAGE = 200

-- A scope names the receipts one statement considers: `ids` bind the owner
-- list at the start of `rule`. `oldest` reads its earliest receipt.
type Scope = { rule: string, order: string, oldest: string, ids: { string } }

-- Steps through the distinct owners on the primary key and keeps those whose
-- drives are gone.
local REMOVED_OWNERS = [[WITH RECURSIVE owners(owner_id) AS (
        SELECT MIN(owner_id) FROM kickside_automation_receipt
        UNION ALL
        SELECT (SELECT MIN(n.owner_id) FROM kickside_automation_receipt n WHERE n.owner_id>o.owner_id)
        FROM owners o WHERE o.owner_id IS NOT NULL)
    SELECT o.owner_id FROM owners o WHERE o.owner_id IS NOT NULL
        AND NOT EXISTS (SELECT 1 FROM kickside_automation_drive d WHERE d.automation_id=o.owner_id)
    ORDER BY o.owner_id]]

-- The predicate of idx_automation_receipt_settled.
local SETTLED_INDEX = [[r.dest_ref_json IS NOT NULL AND r.pass_id IS NULL
        AND (r.source_kind IS NULL OR r.source_kind IN ('event','timer','manual'))]]

-- Settled receipts come from their index in age order, so the first eligible
-- one ends the read. Leftovers of removed owners are few and lie in key order.
local FIRST_BY_AGE = "SELECT r.updated_at AS at FROM " .. TABLE .. " r WHERE %s ORDER BY " .. AGE_ORDER .. " LIMIT 1"
local MINIMUM_AGE = "SELECT MIN(r.updated_at) AS at FROM " .. TABLE .. " r WHERE %s"

local function internal(message: string): error
    return errors.new({ message = message, kind = errors.INTERNAL, retryable = true })
end

-- A lookup per receipt: the bound keeps PostgreSQL from joining the whole
-- table, so a read in age order ends at its first match.
local function absent(from: string): string
    return "NOT EXISTS (SELECT 1 FROM " .. from .. " LIMIT 1 OFFSET 0)"
end

-- A collection mapping belongs to its reconciliation pass for as long as
-- the drive exists. A completed timer or manual occurrence has a unique key.
local function scopes(ex: any, dialect: string): ({ Scope }?, error?)
    if dialect ~= sql.type.POSTGRES and dialect ~= sql.type.SQLITE then
        return nil, internal("unsupported receipt retention dialect " .. dialect)
    end
    local port = dialect == sql.type.POSTGRES and "(d.action_json::json ->> 'source_ref')"
        or "json_extract(d.action_json,'$.source_ref')"
    local occurrence_port = "(CASE WHEN d.source_kind='timer' THEN 'timer:' || d.drive_key ELSE COALESCE(NULLIF("
        .. port .. ",''),'timer:' || d.drive_key) END)"
    local unclaimed = " AND " .. absent([[kickside_automation_command c
            WHERE c.automation_id=r.owner_id AND c.pending_request_id IS NOT NULL]])
        .. " AND " .. absent([[kickside_trigger_item_ledger l
            WHERE l.owner_id=r.owner_id AND l.item_key=r.item_key
              AND l.source_port IN (r.source_port,'reconcile:' || r.source_port)]])
        .. " AND " .. absent("kickside_automation_prepared p WHERE p.automation_id=r.owner_id")
    local removed = [[(r.dest_ref_json IS NULL OR r.source_kind IN ('event','collection','timer','manual')) AND ]]
        .. absent("kickside_automation_drive d WHERE d.automation_id=r.owner_id")
    local settled = SETTLED_INDEX .. [[
        AND (r.source_kind='event' OR (r.source_kind IS NULL
            AND EXISTS (SELECT 1 FROM kickside_automation_drive d
                WHERE d.automation_id=r.owner_id AND d.source_kind='event' AND ]] .. port .. [[=r.source_port))
            OR (r.source_kind IN ('timer','manual') AND EXISTS (SELECT 1 FROM kickside_automation_drive d
                WHERE d.automation_id=r.owner_id AND d.source_kind=r.source_kind
                    AND ]] .. occurrence_port .. [[=r.source_port))) AND ]] .. absent([[kickside_automation_drive d
            WHERE d.automation_id=r.owner_id AND
                (d.round_token IS NOT NULL OR (d.admission_json IS NOT NULL AND d.admission_json <> '{}')
                 OR (d.source_kind <> 'event' AND ]] .. port .. [[=r.source_port
                    AND (r.source_kind IS NULL OR r.source_kind='event'
                        OR d.source_kind IN ('collection','reconcile')))
                 OR (d.source_kind IN ('timer','manual') AND d.occurrence_key=r.item_key
                    AND ]] .. occurrence_port .. "=r.source_port))")
    local list: { Scope } = { { rule = settled .. unclaimed, order = AGE_ORDER, oldest = FIRST_BY_AGE, ids = {} } }
    local owners, owners_err = ex:query(REMOVED_OWNERS)
    if owners_err then return nil, errors.wrap(owners_err, "removed automation read failed") end
    for first = 1, #owners, OWNER_PAGE do
        local ids: { string } = {}
        local marks: { string } = {}
        for index = first, math.min(first + OWNER_PAGE - 1, #owners) do
            ids[#ids + 1] = owners[index].owner_id
            marks[#marks + 1] = "$" .. tostring(#ids)
        end
        list[#list + 1] = { rule = "r.owner_id IN (" .. table.concat(marks, ",") .. ") AND " .. removed .. unclaimed,
            order = PAGE_KEY, oldest = MINIMUM_AGE, ids = ids }
    end
    return list, nil
end

function M.oldest_eligible(db: any): (string?, error?)
    local dialect, dialect_err = db:type()
    if dialect_err then return nil, errors.wrap(dialect_err, "receipt retention dialect read failed") end
    local list, list_err = scopes(db, tostring(dialect))
    if list_err then return nil, list_err end
    local oldest: string? = nil
    for _, scope in ipairs(list :: { Scope }) do
        local rows, read_err = db:query(scope.oldest:format(scope.rule), scope.ids)
        if read_err then return nil, errors.wrap(read_err, "receipt retention deadline read failed") end
        local at = rows[1] and rows[1].at
        if at and (oldest == nil or at < oldest) then oldest = at end
    end
    return oldest, nil
end

function M.prune_orphans_tx(tx: any, cutoff: string, limit: integer): (integer?, error?)
    if type(cutoff) ~= "string" or cutoff == "" or type(limit) ~= "number"
        or limit ~= math.floor(limit) or limit < 1 or limit > 1000 then
        return nil, (errors.new({ message = "receipt retention cutoff and limit 1..1000 required",
            kind = errors.INVALID }) :: error)
    end
    local dialect, dialect_err = tx:db_type()
    if dialect_err then return nil, errors.wrap(dialect_err, "receipt retention dialect read failed") end
    local list, list_err = scopes(tx, tostring(dialect))
    if list_err then return nil, list_err end
    -- The page lock evaluates eligibility on the row version it deletes.
    local lock = tostring(dialect) == sql.type.POSTGRES and " FOR UPDATE OF r" or ""
    local removed = 0
    for _, scope in ipairs(list :: { Scope }) do
        if removed >= limit then break end
        local params: { any } = {}
        for index, id in ipairs(scope.ids) do params[index] = id end
        params[#params + 1] = cutoff
        params[#params + 1] = limit - removed
        local deleted, delete_err = tx:execute("DELETE FROM " .. TABLE .. " WHERE (" .. KEY .. ") IN (SELECT "
            .. PAGE_KEY .. " FROM " .. TABLE .. " r WHERE " .. scope.rule .. " AND r.updated_at <= $"
            .. tostring(#params - 1) .. " ORDER BY " .. scope.order .. " LIMIT $" .. tostring(#params) .. lock .. ")", params)
        if delete_err then return nil, errors.wrap(delete_err, "receipt retention delete failed") end
        local count = deleted and tonumber(deleted.rows_affected)
        if count == nil then return nil, internal("receipt retention delete returns no count") end
        removed = removed + math.floor(count)
    end
    return removed, nil
end

return M
