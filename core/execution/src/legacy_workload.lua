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
                "SELECT CAST(path AS text) AS path FROM kickside_components WHERE deleting_at IS NULL AND component_id IN ("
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

return {page = page}
