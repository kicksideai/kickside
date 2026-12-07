-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Upgrade-only reader for the v2 credential and placement tables. A migration
-- shares its transaction when these tables use the same database resource.
local registry = require("registry")
local sql = require("sql")
local json = require("json")
local identity = require("execution_identity")

local function database(config)
    local entry, err = registry.get(config)
    if err then error(err) end
    local id = entry and entry.meta and entry.meta.db_id
    if type(id) ~= "string" or id == "" then error("missing migration database binding: " .. config) end
    return id
end

local function query(tx, storage_id, config, statement, values)
    local resource = database(config)
    if resource == storage_id then return assert(tx:query(statement, values)) end
    local db = assert(sql.get(resource))
    local rows, err = db:query(statement, values)
    local _, release_err = db:release()
    if err or release_err then error(err or release_err) end
    return rows
end

local function credential(tx, storage_id, id)
    local rows = query(tx, storage_id, "kickside.mcp:db_config",
        "SELECT actor_id,whitelist_json FROM kickside_mcp_credentials WHERE credential_id=$1", {id})
    if #rows == 0 then return {missing = true} end
    local raw = rows[1].whitelist_json
    assert(json.validate_string({type = "array", items = {type = "string", minLength = 1}}, raw))
    local roots = assert(json.decode(raw))
    local scope = {kind = "mcp"}
    if #roots > 0 then
        scope.prefixes = {}
        for first = 1, #roots, 128 do
            local values, marks = {}, {}
            for index = first, math.min(first + 127, #roots) do
                values[#values + 1] = roots[index]
                marks[#marks + 1] = "$" .. tostring(#values)
            end
            local paths = query(tx, storage_id, "kickside.component:db_config",
                "SELECT CAST(path AS text) AS path FROM kickside_components WHERE component_id IN ("
                    .. table.concat(marks, ",") .. ")", values)
            for _, row in ipairs(paths) do
                if type(row.path) == "string" and row.path ~= "" then scope.prefixes[#scope.prefixes + 1] = row.path end
            end
        end
        table.sort(scope.prefixes)
    end
    return {actor_id = rows[1].actor_id, scope = scope}
end

-- The reader lives for one migration page. Its cache holds only keys used by
-- that page. A missing credential restores current owner access. A surviving
-- credential with missing whitelist roots retains an empty subtree limit.
local function page(tx, storage_id)
    local keys = {}
    return function(prior)
        assert(identity.validate(prior))
        if prior.version ~= 2 or type(prior.credential_id) ~= "string" then error("expected a legacy credential identity") end
        local row = keys[prior.credential_id]
        if row == nil then
            row = credential(tx, storage_id, prior.credential_id)
            keys[prior.credential_id] = row
        end
        if row.actor_id ~= nil and row.actor_id ~= prior.principal.id then error("legacy credential owner mismatch") end
        local restored = {version = row.missing and identity.VERSION or identity.WORKLOAD_VERSION, principal = prior.principal,
            authorized_by = prior.authorized_by, component_id = prior.component_id, link_id = prior.link_id,
            captured_at = prior.captured_at, workload_scope = row.scope}
        assert(identity.validate(restored))
        return restored, row.missing == true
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
    local restore = page(tx, database(spec.db_config))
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

return {page = page, restore_rows = restore_rows}
