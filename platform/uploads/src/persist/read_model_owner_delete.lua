-- One principal-cleanup page. The caller's durable lifecycle event retries a
-- partial page; the component deletable also preserves its component row on it.
local sql = require("sql")
local resources = require("uploads_resources")
local upload_types = require("types")
local error_envelope = require("error_envelope")

local M = {}
local PAGE = 100

local function failure(message: string, kind: string): error
    return errors.new({message = message, kind = kind, retryable = kind ~= errors.INVALID})
end

function M.delete_for_actor(actor_id: string): (integer?, error?)
    if type(actor_id) ~= "string" or actor_id == "" then
        return nil, failure("actor_id is required", errors.INVALID)
    end
    local component_id = upload_types.component_id_for_owner(actor_id)
    if not component_id then return nil, failure("upload actor has no uploads component id", errors.INVALID) end
    local db, db_err = resources.get_db()
    if db_err then return nil, errors.wrap(db_err, "upload database unavailable") end
    if not db then return nil, failure("upload database unavailable", errors.UNAVAILABLE) end
    local function close(err: error?): error?
        return error_envelope.cleanup(function(): (any, error?) return db:release() end, err, "release uploads cleanup database")
    end
    local tx, begin_err = db:begin({ isolation = sql.isolation.SERIALIZABLE })
    if begin_err or not tx then
        return nil, close(begin_err or failure("upload model delete begin returned no transaction", errors.UNAVAILABLE))
    end
    local function abort(err: error?): error?
        return close(error_envelope.cleanup(function(): (any, error?) return tx:rollback() end, err, "rollback uploads cleanup page"))
    end
    local result, delete_err = tx:execute([[WITH page AS (
        SELECT upload_id FROM kickside_upload_read_model WHERE component_id=$1
        ORDER BY upload_id LIMIT $2)
        DELETE FROM kickside_upload_read_model WHERE upload_id IN (SELECT upload_id FROM page)]],
        { component_id, PAGE })
    if delete_err or not result or tonumber(result.rows_affected) == nil then
        return nil, abort(delete_err or failure("upload read-model owner delete returned no count", errors.INTERNAL))
    end
    local remaining, read_err = tx:query(
        "SELECT upload_id FROM kickside_upload_read_model WHERE component_id=$1 LIMIT 1", { component_id })
    if read_err or type(remaining) ~= "table" then
        return nil, abort(read_err or failure("upload read-model continuation returned no rows", errors.INTERNAL))
    end
    local more = remaining[1] ~= nil
    local count = tonumber(result.rows_affected) :: integer
    local committed, commit_err = tx:commit()
    local close_err = close(commit_err or (committed ~= true and failure("upload read-model page commit returned no proof", errors.UNAVAILABLE) or nil))
    if close_err then return nil, errors.wrap(close_err, "upload read-model page settlement failed") end
    if more then return nil, errors.new({message = "upload read-model cleanup needs another page",
        kind = errors.CONFLICT, retryable = true, details = {cleanup_pending = true, needs_continue = true}}) end
    return count, nil
end

return M
