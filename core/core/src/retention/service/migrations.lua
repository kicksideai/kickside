local core_db = require("core_db")
local migration_runner = require("migration_runner")

local M = {}

local NAMESPACE = "kickside.core.migrations"

function M.ready(): (boolean?, error?)
    local db_id, db_err = core_db.resolve()
    if db_err or not db_id then return nil, db_err end
    return migration_runner.setup(db_id):await({ namespace = NAMESPACE })
end

return M
