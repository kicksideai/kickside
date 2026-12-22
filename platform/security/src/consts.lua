-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Stable vocabulary for the kickside.security scopes/roles admin.
--
-- Native groups carry module-owned policies. Custom roles and permissions added
-- to a built-in role are stored rows of policy IDs.

local registry = require("registry")

local M = {}

M.POLICY_KIND = "security.policy"
-- Runtime-only native source kind; never used by catalog/projection.
M.EXPRESSION_POLICY_KIND = "security.policy.expr"
M.SCOPE_KIND = "security.scope"

-- Role descriptor discovered for the catalog from meta.title/meta.comment.
M.ROLE_META_TYPE = "kickside.security.role"

-- Provenance of a scope in the catalog.
M.SOURCE = {
    BUILTIN = "builtin",     -- host-declared role descriptor
    REGISTRY = "registry",   -- a security.scope shipped in the registry
    CUSTOM = "custom",       -- a DB-backed custom scope
}

-- Group id namespace of custom roles: kickside.security.scopes:<slug>.
M.CUSTOM_SCOPE_NS = "kickside.security.scopes"

-- meta.managed_by marks the registry entries this module generates for roles;
-- PROJECTION_META_TYPE is the type of the routes older versions generated.
M.MANAGED_BY = "kickside.security.scopes"
M.PROJECTION_META_TYPE = "kickside.security.scope_projection"

-- Name of the scope service and the message by which a write tells it that its
-- own pass failed.
M.ROLE_ENTRIES_SERVICE = "kickside.security.service:scope_projection.service"
M.PASS_FAILED = "role_entries.pass_failed"

-- Registry entry whose meta.db_id holds the configured DB resource. The
-- target_db ns.requirement rewrites it per deployment.
M.DB_CONFIG = "kickside.security:db_config"

function M.db_id(): (string?, error?)
    local entry, read_err = registry.get(M.DB_CONFIG)
    if read_err then return nil, read_err end
    local id = entry and entry.meta and entry.meta.db_id
    if type(id) ~= "string" or id == "" then
        return nil, (errors.new({kind = errors.UNAVAILABLE, retryable = true,
            message = "Security database is unconfigured"}) :: error)
    end
    return id, nil
end

return M
