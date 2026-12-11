-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local json = require("json")
local sql = require("sql")
local uuid = require("uuid")

local function unavailable(): error
    return errors.new({ kind = errors.UNAVAILABLE, message = "Agent run storage is unavailable.", retryable = true })
end

-- Dataflow's get_by_user and client status use string errors for a missing row.
-- Keep this projection owner-scoped and return nil, nil when no row matches.
local function get(run_id: string, actor_id: string, get_db: ((string) -> (any?, any?))?): (any?, error?)
    if not uuid.validate(run_id) then return nil, nil end

    local db, db_err = (get_db or sql.get)("app:db")
    if db_err or not db then return nil, unavailable() end
    local rows, read_err = db:query(
        "SELECT status, metadata FROM dataflows WHERE dataflow_id = $1 AND actor_id = $2",
        { run_id, actor_id })
    db:release()
    if read_err then return nil, unavailable() end

    local run = rows and rows[1]
    if run and type(run.metadata) == "string" then
        local metadata, decode_err = json.decode(run.metadata)
        if decode_err then return nil, unavailable() end
        run.metadata = metadata
    end
    return run, nil
end

return { get = get }
