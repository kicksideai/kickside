-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local legacy = require("legacy_workload")
local types = require("types")
local ledger = require("round_ledger")

local sources = {
    {name = "kickside_automation_drive", keys = {"automation_id", "drive_key"}, column = "admission_json"},
    {name = "kickside_automation_prepared", keys = {"automation_id", "idempotency_key"},
        column = "execution_identity_json", active = "settled_at IS NULL"},
    {name = "kickside_trigger_item_ledger", keys = {"owner_id", "source_port", "item_key", "identity_key"},
        column = "execution_identity_json", parked = true,
        active = "state='parked' AND identity_parked AND error_message IN ('credential not found','credential expired','credential revoked')"},
    {name = "kickside_trigger_item_ledger", keys = {"owner_id", "source_port", "item_key", "identity_key"},
        column = "execution_identity_json", active = "state IN ('retrying','waiting','uncertain','parked')"},
}

-- Replace only the identity member. The database keeps the rest of each
-- evidence object, including unresolved evidence and its original generation.
local function replacement(row, spec, restore, pg)
    local saved = assert(json.decode(row[spec.column]))
    if spec.column ~= "admission_json" then
        if not saved.identity or not saved.identity.credential_id then return end
        local restored = restore(saved.identity)
        local expression = pg and "jsonb_set(execution_identity_json::jsonb,'{identity}',$1::jsonb)::text"
            or "json_set(execution_identity_json,'$.identity',json($1))"
        return expression, assert(json.encode(restored))
    end
    local identities = {}
    for key, evidence in pairs(saved) do
        if evidence.identity and evidence.identity.credential_id then identities[key] = restore(evidence.identity) end
    end
    if not next(identities) then return end
    -- Delivery keys are data. The join works with quotes, dots and slashes in a key.
    local expression = pg and [[(admission_json::jsonb || (SELECT jsonb_object_agg(p.key,
        jsonb_set(admission_json::jsonb -> p.key,'{identity}',p.value)) FROM jsonb_each($1::jsonb) p))::text]]
        or [[(SELECT json_group_object(e.key,json(CASE WHEN p.key IS NULL THEN e.value
            ELSE json_set(e.value,'$.identity',json(p.value)) END))
            FROM json_each(admission_json) e LEFT JOIN json_each($1) p ON p.key=e.key)]]
    return expression, assert(json.encode(identities))
end

-- Read candidates without locking the ledger. Controls and rounds take the
-- drive lock first. The conditional write below rechecks the original row.
local function recover_parked(tx, row, expression, value, pg, locked)
    local drives = locked[row.owner_id]
    if not drives then
        drives = assert(tx:query([[SELECT drive_key,source_kind,action_json,phase,enabled,pending_command_id
        FROM kickside_automation_drive WHERE automation_id=$1 ORDER BY drive_key]]
        .. (pg and " FOR UPDATE" or ""), {row.owner_id}))
        locked[row.owner_id] = drives
    end
    local wake = {}
    for _, drive in ipairs(drives) do
        drive.action = assert(json.decode(drive.action_json))
        if ledger.source_port(drive) == row.source_port and (drive.enabled == true or drive.enabled == 1)
            and (drive.phase == "active" or drive.phase == "degraded" or drive.phase == "backpressure")
            and not drive.pending_command_id then
            wake[#wake + 1] = drive.drive_key
        end
    end
    local changed = assert(tx:execute("UPDATE kickside_trigger_item_ledger SET execution_identity_json="
        .. expression .. [[,state='retrying',identity_parked=false,next_attempt_at=last_failed_at
        WHERE owner_id=$2 AND source_port=$3 AND item_key=$4 AND identity_key=$5
        AND state='parked' AND identity_parked AND error_message IN ('credential not found','credential expired','credential revoked')
        AND execution_identity_json=$6 AND error_code=$7]],
        {value,row.owner_id,row.source_port,row.item_key,row.identity_key,row.execution_identity_json,errors.PERMISSION_DENIED}))
    if tonumber(changed.rows_affected) == 1 then
        for _, key in ipairs(wake) do
            assert(tx:execute([[UPDATE kickside_automation_drive SET wake_generation=wake_generation+1
                WHERE automation_id=$1 AND drive_key=$2 AND wake_generation=wake_applied_generation]], {row.owner_id,key}))
        end
    end
end

return require("migration").define(function()
    migration("24 restore admitted delivery identities", function()
        for _, dialect in ipairs({"postgres", "sqlite"}) do
            database(dialect, function()
                up(function(tx, checkpoint)
                    local state = checkpoint and assert(json.decode(checkpoint)) or {step = 1}
                    local spec = assert(sources[state.step])
                    local keys = table.concat(spec.keys,",")
                    local predicate = spec.column .. [[ LIKE '%"credential_id"%']]
                    if spec.active then predicate = predicate .. " AND " .. spec.active end
                    local marks, matches = {}, {}
                    for i, key in ipairs(spec.keys) do
                        marks[i] = "$" .. i
                        matches[i] = key .. "=$" .. (i+1)
                    end
                    if state.after then predicate = predicate .. " AND (" .. keys .. ")>(" .. table.concat(marks,",") .. ")" end
                    local pg = dialect == "postgres"
                    local rows = assert(tx:query("SELECT " .. keys .. "," .. spec.column .. " FROM " .. spec.name
                        .. " WHERE " .. predicate .. " ORDER BY " .. keys .. " LIMIT 100" .. (pg and not spec.parked and " FOR UPDATE" or ""),
                        state.after or {}))
                    local locked = {}
                    local restore = legacy.page(tx,types.db_id())
                    for _, row in ipairs(rows) do
                        local expression, value = replacement(row,spec,restore,pg)
                        if spec.parked then
                            if expression then recover_parked(tx,row,expression,value,pg,locked) end
                        elseif expression then
                            local params = {value}
                            for _, key in ipairs(spec.keys) do params[#params+1] = row[key] end
                            local changed = assert(tx:execute("UPDATE " .. spec.name .. " SET " .. spec.column .. "="
                                .. expression .. " WHERE " .. table.concat(matches," AND "),params))
                            assert(tonumber(changed.rows_affected) == 1,"admitted delivery disappeared during upgrade")
                        end
                    end
                    if #rows == 100 then
                        state.after = {}
                        for _, key in ipairs(spec.keys) do state.after[#state.after+1] = rows[#rows][key] end
                        return assert(json.encode(state))
                    elseif state.step < #sources then
                        return assert(json.encode({step=state.step+1}))
                    end
                end,"batch")
                -- Keep restored workload authority on rollback.
                down(function() end)
            end)
        end
    end)
end)
