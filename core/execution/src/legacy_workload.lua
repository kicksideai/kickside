-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Read legacy credentials during migrations and historical event replay.
-- Share the caller's transaction when the tables use the same database resource.
local registry = require("registry")
local sql = require("sql")
local json = require("json")
local identity = require("execution_identity")

type Map = { [string]: any }
type Principal = { kind: string, id: string }

-- An identity restored from a legacy credential record.
type RestoredIdentity = {
    version: number,
    principal: Principal,
    authorized_by: Principal,
    component_id: string?,
    link_id: string?,
    captured_at: string,
    workload_scope: Map?,
}

type CheckedRestore = (prior: any) -> (RestoredIdentity?, error?, boolean?)
type Restore = (prior: any) -> (RestoredIdentity, boolean?)

local function database(config)
    local entry, err = registry.get(config)
    if err then return nil, err end
    local id = entry and entry.meta and entry.meta.db_id
    if type(id) ~= "string" or id == "" then
        return nil, errors.new({kind = errors.UNAVAILABLE, message = "missing legacy workload database binding: " .. config})
    end
    return id, nil
end

local function query(tx, storage_id, config, statement, values)
    local resource, binding_err = database(config)
    if binding_err then return nil, binding_err end
    if resource == storage_id then return tx:query(statement, values) end
    local db, open_err = sql.get(resource)
    if open_err then return nil, open_err end
    local rows, err = db:query(statement, values)
    local _, release_err = db:release()
    if err or release_err then return nil, err or release_err end
    return rows, nil
end

local function credential(tx, storage_id, id)
    local rows, read_err = query(tx, storage_id, "kickside.mcp:db_config",
        "SELECT actor_id,whitelist_json FROM kickside_mcp_credentials WHERE credential_id=$1", {id})
    if read_err then return nil, read_err end
    if #rows == 0 then return {missing = true}, nil end
    local raw = rows[1].whitelist_json
    local valid, validation_err = json.validate_string({type = "array", items = {type = "string", minLength = 1}}, raw)
    if not valid then
        return nil, errors.new({kind = errors.INVALID, message = "invalid legacy credential whitelist", cause = validation_err})
    end
    local roots, decode_err = json.decode(raw)
    if decode_err then return nil, decode_err end
    local scope = {kind = "mcp"}
    if #roots > 0 then
        scope.prefixes = {}
        for first = 1, #roots, 128 do
            local values, marks = {}, {}
            for index = first, math.min(first + 127, #roots) do
                values[#values + 1] = roots[index]
                marks[#marks + 1] = "$" .. tostring(#values)
            end
            local paths, path_err = query(tx, storage_id, "kickside.component:db_config",
                "SELECT CAST(path AS text) AS path FROM kickside_components WHERE component_id IN ("
                    .. table.concat(marks, ",") .. ")", values)
            if path_err then return nil, path_err end
            for _, row in ipairs(paths) do
                if type(row.path) == "string" and row.path ~= "" then scope.prefixes[#scope.prefixes + 1] = row.path end
            end
        end
        table.sort(scope.prefixes)
    end
    return {actor_id = rows[1].actor_id, scope = scope}, nil
end

-- The reader lives for one migration page. Its cache holds only keys used by
-- that page. A missing credential restores current owner access. A surviving
-- credential with missing whitelist roots retains an empty subtree limit.
local function checked_page(tx, storage_id): CheckedRestore
    local keys = {}
    return function(prior: any): (RestoredIdentity?, error?, boolean?)
        local valid, validation_err = identity.validate(prior)
        if not valid then return nil, validation_err end
        if prior.version ~= 2 or type(prior.credential_id) ~= "string" then
            return nil, errors.new({kind = errors.INVALID, message = "expected a legacy credential identity"})
        end
        local row = keys[prior.credential_id]
        if row == nil then
            local read_err
            row, read_err = credential(tx, storage_id, prior.credential_id)
            if read_err then return nil, read_err end
            keys[prior.credential_id] = row
        end
        if row.actor_id ~= nil and row.actor_id ~= prior.principal.id then
            return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "legacy credential owner mismatch"})
        end
        local restored: RestoredIdentity = {version = row.missing and identity.VERSION or identity.WORKLOAD_VERSION, principal = prior.principal,
            authorized_by = prior.authorized_by, component_id = prior.component_id, link_id = prior.link_id,
            captured_at = prior.captured_at, workload_scope = row.scope}
        local restored_valid, restored_err = identity.validate(restored)
        if not restored_valid then return nil, restored_err end
        return restored, nil, row.missing == true
    end
end

local function page(tx, storage_id): Restore
    local restore = checked_page(tx, storage_id)
    return function(prior: any): (RestoredIdentity, boolean?)
        local restored, err, missing = restore(prior)
        if err then error(err, 0) end
        return restored :: RestoredIdentity, missing
    end
end

-- Upgrade one page of owner records with a TEXT identity column. The table,
-- columns and optional active-row predicate are constants of the owning migration.
-- Checkpoints contain only the ordered primary key, including composite keys.
local function restore_rows(tx, dialect, after, spec)
    local keys = table.concat(spec.keys, ",")
    local selected = keys .. "," .. spec.identity
    if spec.actor then selected = selected .. "," .. spec.actor end
    local values = after and assert(json.decode(after)) or {}
    local filter = spec.identity .. [[ LIKE '%"credential_id"%']]
    if spec.active then filter = "(" .. spec.active .. ") AND " .. filter end
    local equal, marks = {}, {}
    for i, key in ipairs(spec.keys) do
        marks[i] = "$" .. tostring(i)
        equal[i] = key .. "=$" .. tostring(i + 1)
    end
    if after then
        assert(#values == #spec.keys, "invalid workload migration checkpoint")
        filter = filter .. " AND (" .. keys .. ")>(" .. table.concat(marks, ",") .. ")"
    end
    local rows = assert(tx:query("SELECT " .. selected .. " FROM " .. spec.table_name .. " WHERE " .. filter
        .. " ORDER BY " .. keys .. " LIMIT 100" .. (dialect == "postgres" and " FOR UPDATE" or ""), values))
    if #rows == 0 then return end
    local restore = page(tx, assert(database(spec.db_config)))
    for _, row in ipairs(rows) do
        local prior
        if spec.actor then prior = assert(identity.from_row(row[spec.actor],row[spec.identity]))
        else prior = assert(json.decode(row[spec.identity])) end
        if prior.credential_id ~= nil then
            local restored = restore(prior)
            local update = {assert(json.encode(restored))}
            for _, key in ipairs(spec.keys) do update[#update+1] = row[key] end
            local changed = assert(tx:execute("UPDATE " .. spec.table_name .. " SET " .. spec.identity
                .. "=$1 WHERE " .. table.concat(equal," AND "), update))
            assert(tonumber(changed.rows_affected) == 1, "workload row disappeared during migration")
        end
    end
    if #rows == 100 then
        local last = {}
        for _, key in ipairs(spec.keys) do last[#last+1] = rows[#rows][key] end
        return assert(json.encode(last))
    end
end

return {checked_page = checked_page, page = page, restore_rows = restore_rows}
