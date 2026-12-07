-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local legacy = require("legacy_workload")
local types = require("types")

local sources = {
    {name = "kickside_automation_drive", keys = {"automation_id", "drive_key"}, column = "admission_json"},
    {name = "kickside_automation_prepared", keys = {"automation_id", "idempotency_key"},
        column = "execution_identity_json", active = "settled_at IS NULL"},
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
                        .. " WHERE " .. predicate .. " ORDER BY " .. keys .. " LIMIT 100" .. (pg and " FOR UPDATE" or ""),
                        state.after or {}))
                    local restore = legacy.page(tx,types.db_id())
                    for _, row in ipairs(rows) do
                        local expression, value = replacement(row,spec,restore,pg)
                        if expression then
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
            end)
        end
    end)
end)
