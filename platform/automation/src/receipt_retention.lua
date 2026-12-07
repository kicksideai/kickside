local sql = require("sql")

local M = {}

local PAGE_ORDER = "r.updated_at,r.owner_id,r.source_port,r.item_key,r.map_slot"

local function internal(message: string): error
    return errors.new({ message = message, kind = errors.INTERNAL, retryable = true })
end

-- A collection mapping belongs to its reconciliation pass for as long as
-- the drive exists. A completed timer or manual occurrence has a unique key.
local function eligibility(dialect: string): (string?, error?)
    if dialect ~= sql.type.POSTGRES and dialect ~= sql.type.SQLITE then
        return nil, internal("unsupported receipt retention dialect " .. dialect)
    end
    local port = dialect == sql.type.POSTGRES and "(d.action_json::json ->> 'source_ref')"
        or "json_extract(d.action_json,'$.source_ref')"
    local occurrence_port = "(CASE WHEN d.source_kind='timer' THEN 'timer:' || d.drive_key ELSE COALESCE(NULLIF("
        .. port .. ",''),'timer:' || d.drive_key) END)"
    return [[NOT EXISTS (SELECT 1 FROM kickside_automation_command c
                WHERE c.automation_id=r.owner_id AND c.pending_request_id IS NOT NULL)
        AND NOT EXISTS (SELECT 1 FROM kickside_trigger_item_ledger l
            WHERE l.owner_id=r.owner_id AND l.item_key=r.item_key
              AND l.source_port IN (r.source_port,'reconcile:' || r.source_port))
        AND NOT EXISTS (SELECT 1 FROM kickside_automation_prepared p WHERE p.automation_id=r.owner_id)
        AND (((r.dest_ref_json IS NULL OR r.source_kind IN ('event','collection','timer','manual'))
                AND NOT EXISTS (SELECT 1 FROM kickside_automation_drive d WHERE d.automation_id=r.owner_id))
            OR (r.dest_ref_json IS NOT NULL AND r.pass_id IS NULL
                AND (r.source_kind='event' OR (r.source_kind IS NULL
                    AND EXISTS (SELECT 1 FROM kickside_automation_drive d
                        WHERE d.automation_id=r.owner_id AND d.source_kind='event' AND ]] .. port .. [[=r.source_port))
                    OR (r.source_kind IN ('timer','manual') AND EXISTS (SELECT 1 FROM kickside_automation_drive d
                        WHERE d.automation_id=r.owner_id AND d.source_kind=r.source_kind
                            AND ]] .. occurrence_port .. [[=r.source_port)))
                AND NOT EXISTS (SELECT 1 FROM kickside_automation_drive d
                    WHERE d.automation_id=r.owner_id AND
                        (d.round_token IS NOT NULL OR (d.admission_json IS NOT NULL AND d.admission_json <> '{}')
                         OR (d.source_kind <> 'event' AND ]] .. port .. [[=r.source_port
                            AND (r.source_kind IS NULL OR r.source_kind='event'
                                OR d.source_kind IN ('collection','reconcile')))
                         OR (d.source_kind IN ('timer','manual') AND d.occurrence_key=r.item_key
                            AND ]] .. occurrence_port .. [[=r.source_port))))) ]], nil
end

function M.oldest_eligible(db: any): (string?, error?)
    local dialect, dialect_err = db:type()
    if dialect_err then return nil, errors.wrap(dialect_err, "receipt retention dialect read failed") end
    local guard, guard_err = eligibility(tostring(dialect))
    if guard_err then return nil, guard_err end
    local rows, read_err = db:query("SELECT r.updated_at AS at FROM kickside_automation_receipt r WHERE " .. guard
        .. " ORDER BY " .. PAGE_ORDER .. " LIMIT 1")
    if read_err then return nil, errors.wrap(read_err, "receipt retention deadline read failed") end
    return rows[1] and rows[1].at, nil
end

function M.prune_orphans_tx(tx: any, cutoff: string, limit: integer): (integer?, error?)
    if type(cutoff) ~= "string" or cutoff == "" or type(limit) ~= "number"
        or limit ~= math.floor(limit) or limit < 1 or limit > 1000 then
        return nil, (errors.new({ message = "receipt retention cutoff and limit 1..1000 required",
            kind = errors.INVALID }) :: error)
    end
    local dialect, dialect_err = tx:db_type()
    if dialect_err then return nil, errors.wrap(dialect_err, "receipt retention dialect read failed") end
    local guard, guard_err = eligibility(tostring(dialect))
    if guard_err then return nil, guard_err end
    local eligible = "r.updated_at <= $1 AND " .. guard
    local deleted, delete_err = tx:execute([[DELETE FROM kickside_automation_receipt AS r
        WHERE (owner_id,source_port,item_key,map_slot) IN (
            SELECT r.owner_id,r.source_port,r.item_key,r.map_slot FROM kickside_automation_receipt r
            WHERE ]] .. eligible .. " ORDER BY " .. PAGE_ORDER .. " LIMIT $2) AND " .. eligible, { cutoff, limit })
    if delete_err then return nil, errors.wrap(delete_err, "receipt retention delete failed") end
    local count = deleted and tonumber(deleted.rows_affected)
    if count == nil then return nil, internal("receipt retention delete returns no count") end
    return math.floor(count), nil
end

return M
