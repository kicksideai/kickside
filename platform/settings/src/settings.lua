-- Settings reads merge declared defaults with the override snapshot. A cold
-- cache reloads through the canonical writer before serving any values. Every
-- write delegates to that same writer.

local defs = require("settings_defs")
local cache = require("settings_cache")
local writer = require("settings_writer")
local settings_types = require("settings_types")

local M = {}
local ADMIN_LIST_RESOURCE = "kickside.settings.api:list_settings.endpoint"
local ADMIN_WRITE_RESOURCE = "kickside.settings.api:put_settings.endpoint"

-- A cold cache is normal during a module update: a new version can read a
-- snapshot its predecessor never wrote, before any boot warmer runs.
-- Return only a complete snapshot, or a typed response error from the caller.
local function overrides(): (settings_types.OverrideMap?, error?)
    local map = cache.read()
    if map then return map, nil end
    local loaded, err = writer.warm()
    if not loaded then
        return nil, errors.new({
            kind = err and err:kind() or errors.UNAVAILABLE,
            message = "settings cache reload failed: " .. tostring(err),
            retryable = not err or err:retryable() == true,
        })
    end
    return loaded, nil
end

-- Effective value for one declared key: a coerced override, else the default.
local function effective_value(def: settings_types.Definition, map: settings_types.OverrideMap): (settings_types.SettingValue, string?)
    local rec = map[tostring(def.namespace) .. "\0" .. tostring(def.key)]
    if rec ~= nil then
        if rec.error then return nil, rec.error end
        return defs.coerce(def, (rec :: any).value)
    end
    return def.default
end

local function current_actor_id(): string?
    local security = require("security")
    local actor = security.actor()
    local actor_id = actor and actor:id() or nil
    if type(actor_id) == "string" and actor_id ~= "" then return actor_id end
    return nil
end

local function can_access(resource: string): boolean
    local security = require("security")
    return security.can("access", resource) == true
end

local function require_admin_list(): string?
    if can_access(ADMIN_LIST_RESOURCE) then return nil end
    return "admin settings list access is required"
end

local function require_admin_write(): string?
    if can_access(ADMIN_WRITE_RESOURCE) then return nil end
    return "admin settings write access is required"
end

-- Read restrictions are declared independently from UI visibility. Secret
-- settings default to admin read access when read_access is unset. The read
-- functions retain the caller's actor/scope and add only the access for a reload.
local function can_read(def: settings_types.Definition): boolean
    if def.read_access == "admin"
        or (def.read_access == nil and settings_types.SECRET_TYPES[def.value_type] == true) then
        return can_access(ADMIN_LIST_RESOURCE)
    end
    if def.read_access == nil then return true end
    return false
end

-- get({ namespace, key }) -> { success, value, error? }.
function M.get(args: any): settings_types.GetResponse
    args = args or {}
    local def = defs.find(args.namespace, args.key)
    if not def then return { success = false, error = "undeclared setting" } end
    if not can_read(def) then return { success = false, error = "admin settings read access is required" } end
    local map, oerr = overrides()
    if not map then return { success = false, error = oerr } end
    local value, err = effective_value(def, map)
    if err then return { success = false, error = err } end
    local rec = map[tostring(def.namespace) .. "\0" .. tostring(def.key)]
    return { success = true, value = value :: settings_types.SettingValue?, revision = rec and rec.revision or 0 }
end

-- get_namespace({ namespace }) -> { success, values = { key = value } }.
function M.get_namespace(args: any): settings_types.NamespaceResponse
    args = args or {}
    local declared = defs.all()[args.namespace] or {}
    local map, oerr = overrides()
    if not map then return { success = false, error = oerr } end
    local values: { [string]: any } = {}
    -- Keys whose value comes from a stored override rather than the declared
    -- default, for consumers whose defaults are supplied elsewhere.
    local overridden: { string } = {}
    for key, def in pairs(declared) do
        if can_read(def) then
            local value, err = effective_value(def, map)
            if err then return { success = false, error = err } end
            values[key] = value
            if map[tostring(def.namespace) .. "\0" .. tostring(def.key)] ~= nil then
                overridden[#overridden + 1] = key
            end
        end
    end
    table.sort(overridden)
    return { success = true, values = values, overridden = overridden }
end

-- write_response maps a writer outcome to the contract envelope.
local function write_response(ok: boolean, err: settings_types.SettingsError?, outcome: writer.Outcome?): settings_types.WriteResponse
    if outcome and outcome.conflict then
        return { success = false, error = err, conflict = true, revision = outcome.revision }
    end
    if not ok then return { success = false, error = err } end
    return { success = true, revision = outcome and outcome.revision or nil }
end

-- set({ namespace, key, value, expected_revision? }) -> { success, revision, conflict?, error? }.
-- Delegates to the canonical writer; never writes the DB or cache directly.
function M.set(args: any): settings_types.WriteResponse
    args = args or {}
    local actor_id = current_actor_id()
    if not actor_id then
        return { success = false, error = "authenticated actor is required" }
    end
    local auth_err = require_admin_write()
    if auth_err then return { success = false, error = auth_err } end
    local ok, err, outcome = writer.set(args.namespace, args.key, args.value, actor_id, args.expected_revision)
    return write_response(ok, err :: settings_types.SettingsError?, outcome)
end

-- unset({ namespace, key, expected_revision? }) -> { success, revision, conflict?, error? }.
-- Reverts to the default.
function M.unset(args: any): settings_types.WriteResponse
    args = args or {}
    local actor_id = current_actor_id()
    if not actor_id then
        return { success = false, error = "authenticated actor is required" }
    end
    local auth_err = require_admin_write()
    if auth_err then return { success = false, error = auth_err } end
    local ok, err, outcome = writer.clear(args.namespace, args.key, actor_id, args.expected_revision)
    return write_response(ok, err :: settings_types.SettingsError?, outcome)
end

-- list({ namespace? }) -> { success, settings = [...] } merging declarations with
-- overrides + provenance, so the admin UI renders every declared setting.
function M.list(args: any): settings_types.ListResponse
    args = args or {}
    local auth_err = require_admin_list()
    if auth_err then return { success = false, error = auth_err } end
    local map, oerr = overrides()
    if not map then return { success = false, error = oerr } end
    local out: { settings_types.SettingListRow } = {}
    for dns, keys in pairs(defs.all()) do
        if type(args.namespace) ~= "string" or dns == args.namespace then
            for key, def in pairs(keys) do
                -- Backend-only (visible=false) settings are excluded from the
                -- listing: they stay readable/writable through the contract but
                -- the admin UI never renders them.
                if def.visible ~= false then
                    local rec = map[dns .. "\0" .. key]
                    local secret = settings_types.SECRET_TYPES[def.value_type] == true
                    local updated_by: string? = rec and rec.updated_by or nil
                    local updated_at: any? = rec and rec.updated_at or nil
                    local row: settings_types.SettingListRow = {
                        namespace = dns, key = key,
                        is_secret = secret,
                        value_type = def.value_type,
                        is_default = rec == nil, description = def.description,
                        scope = def.scope, editable = def.editable,
                        -- Per-setting JSON-schema for UI rendering + validation.
                        schema = def.schema,
                        title = def.title, category = def.category, order = def.order,
                        ui = def.ui, owner = def.owner, control = def.control,
                        confirm_decrease = def.confirm_decrease,
                        updated_by = updated_by,
                        updated_at = updated_at,
                        error = rec and rec.error or nil,
                    }
                    -- Never surface a secret's value or default in a listing: report
                    -- only whether one is set. The plaintext is reachable only via
                    -- get. Non-secrets carry their effective value + default.
                    if secret then
                        row.has_value = rec ~= nil
                    else
                        row.value, row.error = effective_value(def, map)
                        row.default = def.default
                    end
                    out[#out + 1] = row
                end
            end
        end
    end
    return { success = true, settings = out }
end

-- definitions({ namespace }) -> { success, definitions = [...] }: declaration
-- metadata for one namespace, including backend-only (visible=false) and
-- read_access=admin declarations, without any value. The scan runs under the
-- caller's own registry policy (this function carries no registry grant), and
-- the registry answers only the entries the caller may registry.get.
function M.definitions(args: any): settings_types.DefinitionsResponse
    args = args or {}
    if type(args.namespace) ~= "string" or args.namespace == "" then
        return { success = false, error = "namespace is required" }
    end
    local out: { settings_types.DefinitionRow } = {}
    for _, def in pairs(defs.all()[args.namespace] or {}) do
        local default: settings_types.SettingValue = nil
        if settings_types.SECRET_TYPES[def.value_type] ~= true then default = def.default end
        out[#out + 1] = {
            namespace = def.namespace, key = def.key,
            value_type = def.value_type, description = def.description,
            scope = def.scope, editable = def.editable, visible = def.visible,
            read_access = def.read_access,
            default = default,
            schema = def.schema,
            title = def.title, category = def.category, order = def.order,
            ui = def.ui, owner = def.owner, control = def.control,
            confirm_decrease = def.confirm_decrease,
        }
    end
    table.sort(out, function(a, b) return a.key < b.key end)
    return { success = true, definitions = out }
end

return M
