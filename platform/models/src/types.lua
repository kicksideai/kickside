local registry = require("registry")

local M = {}

M.DB_CONFIG = "kickside.models:db_config"
M.CACHE_ID = "kickside.models:cache"
M.CACHE_KEY = "snapshot.v2"

M.PROVIDER_TYPE = "llm.provider"
M.MODEL_TYPE = "llm.model"
M.PROVIDER_EDITOR_TYPE = "kickside.models:provider_profile_editor"
M.PROVIDER_PRESET_TYPE = "kickside.models:provider_profile_preset"
M.MODEL_CLASS_TYPE = "kickside.models:model_class"

M.SOURCE_REGISTRY = "registry"
M.SOURCE_DISCOVERED = "discovered"
M.SOURCE_MANUAL = "manual"
M.SOURCE_OVERLAY = "overlay"

M.DEFAULT_PROVIDER = "wippy.llm.openai_compat:provider"

-- Version of the GET /models/export and POST /models/import document.
M.EXPORT_VERSION = 1

-- Topic a provider profile write broadcasts to. Provider-owned background
-- services (e.g. the Vertex token supervisor) subscribe and self-filter by
-- provider; the write path never targets a service by provider name.
M.PROFILE_CHANGED_TOPIC = "kickside.models.profile.changed"

-- Process registry name: the id of the service entry subscribing to PROFILE_CHANGED_TOPIC.
M.VERTEX_TOKEN_SUPERVISOR_PROCESS = "kickside.models.providers.google_vertex:vertex_token_supervisor.service"

function M.db_id(): string
    local entry = select(1, registry.get(M.DB_CONFIG)) :: any
    return entry.meta.db_id :: string
end

function M.provider_model_list(entry: any): string?
    local meta = entry and entry.meta
    if not meta or meta.type ~= M.PROVIDER_TYPE then return nil end
    local fn = meta.model_list
    if type(fn) == "string" and fn ~= "" then return fn end
    return nil
end

function M.slug(value: any): string
    local s = tostring(value or ""):lower()
    s = s:gsub("[^%w%-_%.]+", "-")
    s = s:gsub("%-+", "-")
    s = s:gsub("^%-+", ""):gsub("%-+$", "")
    if s == "" then return "profile" end
    return s
end

function M.icon_name(value: any): string?
    if type(value) ~= "string" or #value > 96 then return nil end
    if not value:match("^[a-z0-9][a-z0-9_-]*:[a-z0-9][a-z0-9_-]*$") then return nil end
    return value
end

function M.positive_limit(value: any): number?
    local limit = tonumber(value)
    if limit and limit > 0 then return limit end
    return nil
end

function M.is_positive_number(value: any): boolean
    return type(value) == "number" and value > 0 and value < math.huge
end

function M.is_nonnegative_number(value: any): boolean
    return value == 0 or M.is_positive_number(value)
end

return M
