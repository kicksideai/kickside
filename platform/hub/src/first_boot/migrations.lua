-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local migration_runner = require("migration_runner")

local M = {}

local DB_CONFIG = "kickside.hub.first_boot:db_config"

-- Modules whose tables the first-boot path reads: Settings holds the install
-- state and Users holds the workspace bootstrap state. A namespace with no
-- registered migrations has nothing pending.
M.NAMESPACES = { "kickside.settings.migrations", "kickside.users.migrations" }

function M.ready(): (boolean?, error?)
    local config, config_err = registry.get(DB_CONFIG)
    if config_err or not config then return nil, config_err end
    local runner = migration_runner.setup(config.meta.db_id)
    for _, namespace in ipairs(M.NAMESPACES) do
        local ok, err = runner:await({ namespace = namespace })
        if err or not ok then return nil, err end
    end
    return true, nil
end

return M
