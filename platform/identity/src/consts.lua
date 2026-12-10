local registry = require("registry")

-- Shared vocabulary for the identity module: the configured DB id (rewritten by
-- the target_db requirement onto db_config) and the link-code parameters.
local M = {}

M.DB_CONFIG = "kickside.identity:db_config"

-- Link codes: short, unambiguous (no 0/O/1/I), short-lived, capped per user.
M.CODE_TTL_SECONDS = 300
M.MAX_ACTIVE_CODES = 3
M.CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
M.CODE_LENGTH = 8

-- Pinned starting agents are checked against the subject's user-agent components.
M.USER_AGENT_IMPL = "kickside.agents:user_agent"

-- Compatibility default for configurations saved before the alias requirement.
M.GREETER_AGENT_ID = "kickside.dm.agents:greeter"

function M.legacy_starting_agent_alias(): string
    local entry = registry.get(M.DB_CONFIG) :: { meta: { legacy_starting_agent_alias: string? }? }?
    local alias = entry and entry.meta and entry.meta.legacy_starting_agent_alias
    if type(alias) == "string" then return alias end
    return M.GREETER_AGENT_ID
end

-- db_id() reads the database id rewritten onto db_config by the target_db
-- requirement, so persistence binds the composed DB rather than a hardcoded one.
function M.db_id(): string
    local entry = select(1, registry.get(M.DB_CONFIG)) :: any
    return entry.meta.db_id :: string
end

return M
