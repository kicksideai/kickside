local sql = require("sql")

local M = {}

-- A missing drive can return. Require settlement proof and keep output
-- referenced by retryable deliveries, live admissions, or pending commands.
local function eligible(alias: string, dialect: string): string
    local prepared_key = dialect == sql.type.POSTGRES and "(l.execution_identity_json::json ->> 'prepared_key')"
        or "json_extract(l.execution_identity_json,'$.prepared_key')"
    return [[ AND NOT EXISTS (SELECT 1 FROM kickside_automation_command c WHERE c.automation_id=]] .. alias .. [[.automation_id AND c.pending_request_id IS NOT NULL)
        AND EXISTS (SELECT 1 FROM kickside_trigger_item_ledger settled WHERE settled.owner_id=]] .. alias .. [[.automation_id
            AND settled.identity_key=]] .. alias .. [[.idempotency_key AND settled.state='resolved'
            AND ((NOT EXISTS (SELECT 1 FROM kickside_automation_drive d WHERE d.automation_id=settled.owner_id)
                AND NOT EXISTS (SELECT 1 FROM kickside_trigger_item_ledger l
                    WHERE l.owner_id=settled.owner_id AND l.state NOT IN ('resolved','dead')))
             OR (settled.error_code='discarded'
                AND NOT EXISTS (SELECT 1 FROM kickside_automation_drive d WHERE d.automation_id=settled.owner_id
                    AND (d.round_token IS NOT NULL OR (d.admission_json IS NOT NULL AND d.admission_json <> '{}')))
                AND NOT EXISTS (SELECT 1 FROM kickside_trigger_item_ledger l
                    WHERE l.owner_id=settled.owner_id AND l.identity_key=settled.identity_key AND l.state<>'resolved')
                AND NOT EXISTS (SELECT 1 FROM kickside_trigger_item_ledger l
                    WHERE l.owner_id=settled.owner_id AND l.source_port=settled.source_port AND l.item_key=settled.item_key
                        AND l.state<>'resolved' AND ]] .. prepared_key .. [[=settled.identity_key))))]]
end

function M.oldest_eligible(db: any): (string?, error?)
    local dialect, dialect_err = db:type()
    if dialect_err then return nil, dialect_err end
    local rows, err = db:query("SELECT p.created_at AS at FROM kickside_automation_prepared p WHERE 1=1"
        .. eligible("p", dialect) .. " ORDER BY p.created_at LIMIT 1")
    if err then return nil, err end
    if type(rows) ~= "table" then
        return nil, (errors.new({ message = "prepared retention deadline returned no result", kind = errors.INTERNAL, retryable = true }) :: error)
    end
    return rows[1] and rows[1].at, nil
end

function M.prune_orphans_tx(tx: any, cutoff: string, limit: integer): (integer?, error?)
    if type(cutoff) ~= "string" or cutoff == "" or type(limit) ~= "number"
        or limit ~= math.floor(limit) or limit < 1 or limit > 1000 then
        return nil, (errors.new({ message = "prepared retention cutoff and limit 1..1000 required",
            kind = errors.INVALID }) :: error)
    end
    local dialect, dialect_err = tx:db_type()
    if dialect_err then return nil, dialect_err end
    local result, err = tx:execute([[WITH expired AS (
        SELECT p.automation_id,p.idempotency_key FROM kickside_automation_prepared p
        WHERE p.created_at <= $1]] .. eligible("p", dialect) .. [[
        ORDER BY p.created_at,p.automation_id,p.idempotency_key LIMIT $2
    ) DELETE FROM kickside_automation_prepared
      WHERE (automation_id,idempotency_key) IN (SELECT automation_id,idempotency_key FROM expired)
        AND created_at <= $1]] .. eligible("kickside_automation_prepared", dialect), { cutoff, limit })
    if err then return nil, errors.wrap(err, "prepared retention delete failed") end
    local count = result and tonumber(result.rows_affected)
    if count == nil then return nil, (errors.new({ message = "prepared orphan prune returned no count",
        kind = errors.INTERNAL, retryable = true }) :: error) end
    return count :: integer, nil
end

return M
