-- A deleted upload's materialized row is a replay fence until the Core threads
-- contract proves that its delete event is below the durable prune boundary.
local sql = require("sql")
local resources = require("uploads_resources")

local M = {}
local CANDIDATE_SCAN_LIMIT = 500

local function failure(message: string, cause: any, kind: string): error
    return (errors.new({ message = message .. ": " .. tostring(cause), kind = kind,
        retryable = kind ~= errors.INVALID }) :: error)
end

function M.new(dependencies: any): any
    local core_threads = type(dependencies) == "table" and dependencies.core_threads or nil
    local retention = {}

    function retention.prune_deleted(cutoff: string, limit: integer): (integer?, error?, any?)
        if type(cutoff) ~= "string" or cutoff == "" or type(limit) ~= "number"
            or limit ~= math.floor(limit) or limit < 1 or limit > 500 then
            return nil, failure("upload tombstone retention arguments invalid",
                "cutoff and limit 1..500 required", errors.INVALID)
        end
        if core_threads == nil or type((core_threads :: any).prune_boundary) ~= "function" then
            return nil, failure("Core threads contract unavailable", "prune_boundary is required", errors.INTERNAL)
        end

        local db, open_err = resources.get_db()
        if open_err or not db then
            return nil, failure("upload retention database unavailable", open_err, errors.UNAVAILABLE)
        end
        local candidates, read_err = db:query([[SELECT r.upload_id,r.component_id,r.last_event_seq
            FROM kickside_upload_read_model r
            WHERE r.status='deleted' AND r.deleted_at IS NOT NULL AND r.deleted_at<=$1
              AND r.last_event_seq>0
              AND NOT EXISTS (SELECT 1 FROM kickside_uploads u WHERE u.uuid=r.upload_id)
            ORDER BY r.deleted_at,r.upload_id LIMIT $2]], { cutoff, CANDIDATE_SCAN_LIMIT })
        db:release()
        if read_err or type(candidates) ~= "table" then
            return nil, failure("upload tombstone candidate read failed", read_err, errors.INTERNAL)
        end

        local safe: { any } = {}
        for _, row in ipairs(candidates or {}) do
            if #safe >= limit then break end
            local boundary, boundary_err = core_threads:prune_boundary({ thread_id = tostring(row.component_id) })
            if boundary_err then
                if not errors.is(boundary_err, errors.NOT_FOUND) then
                    return nil, failure("Core thread prune boundary read failed", boundary_err, errors.INTERNAL)
                end
                safe[#safe + 1] = row
            elseif type(boundary) ~= "table" or tonumber(boundary.max_pruned_seq) == nil then
                return nil, failure("Core thread prune boundary response invalid", boundary, errors.INTERNAL)
            elseif tonumber(boundary.max_pruned_seq) >= tonumber(row.last_event_seq) then
                safe[#safe + 1] = row
            end
        end

        if #safe == 0 then return 0, nil, {needs_continue = false} end
        db, open_err = resources.get_db()
        if open_err or not db then
            return nil, failure("upload retention database unavailable after Core reads", open_err, errors.UNAVAILABLE)
        end
        local deleted = 0
        for _, row in ipairs(safe) do
            local result, delete_err = db:execute([[DELETE FROM kickside_upload_read_model
                WHERE upload_id=$1 AND component_id=$2 AND last_event_seq=$3
                  AND status='deleted' AND deleted_at IS NOT NULL AND deleted_at<=$4
                  AND NOT EXISTS (SELECT 1 FROM kickside_uploads u WHERE u.uuid=$1)]],
                { row.upload_id, row.component_id, row.last_event_seq, cutoff })
            if delete_err then
                db:release()
                return nil, failure("upload tombstone prune failed", delete_err, errors.INTERNAL)
            end
            local affected = result and tonumber(result.rows_affected)
            local count = affected and math.tointeger(affected)
            if count == nil then
                db:release()
                return nil, failure("upload tombstone prune returned no affected-row count", result, errors.INTERNAL)
            end
            deleted = deleted + count
        end
        db:release()
        return deleted, nil, {needs_continue = deleted >= limit}
    end

    -- Rows at or below the cutoff wait for the Core prune boundary, whose move is
    -- itself a retention pass. Only a younger row needs a wake at its age.
    function retention.next_deleted_at(cutoff: string): (string?, error?)
        local db, open_err = resources.get_db()
        if open_err or not db then
            return nil, failure("upload retention database unavailable", open_err, errors.UNAVAILABLE)
        end
        local rows, read_err = db:query([[SELECT deleted_at FROM kickside_upload_read_model
            WHERE status='deleted' AND deleted_at IS NOT NULL AND deleted_at>$1
            ORDER BY deleted_at,upload_id LIMIT 1]], { cutoff })
        db:release()
        if read_err or type(rows) ~= "table" then
            return nil, failure("next upload tombstone read failed", read_err, errors.INTERNAL)
        end
        return rows[1] and tostring(rows[1].deleted_at) or nil, nil
    end

    -- Abandoned direct uploads stay in storage_state='pending' when the caller
    -- never finalizes them. Lock each candidate row, remove any staged bytes
    -- before deleting the row, and leave uploaded/completed rows untouched.
    function retention.prune_incomplete(cutoff: string, limit: integer): (integer?, error?, any?)
        if type(cutoff) ~= "string" or cutoff == "" or type(limit) ~= "number"
            or limit ~= math.floor(limit) or limit < 1 or limit > 500 then
            return nil, failure("incomplete upload retention arguments invalid",
                "cutoff and limit 1..500 required", errors.INVALID)
        end
        local db, open_err = resources.get_db()
        if open_err or not db then
            return nil, failure("upload retention database unavailable", open_err, errors.UNAVAILABLE)
        end
        local dbtype, type_err = db:type()
        if type_err or (dbtype ~= sql.type.POSTGRES and dbtype ~= sql.type.SQLITE) then
            db:release()
            return nil, failure("upload retention database type unavailable", type_err or dbtype, errors.INTERNAL)
        end
        local candidates, read_err = db:query([[SELECT u.uuid,u.storage_id,u.storage_path
            FROM kickside_uploads u
            WHERE u.storage_state='pending' AND u.created_at<=$1
              AND NOT EXISTS (SELECT 1 FROM kickside_upload_artifacts a WHERE a.upload_id=u.uuid)
            ORDER BY u.created_at,u.uuid LIMIT $2]], { cutoff, limit })
        if read_err or type(candidates) ~= "table" then
            db:release()
            return nil, failure("incomplete upload scan failed", read_err, errors.INTERNAL)
        end
        local deleted = 0
        for _, candidate in ipairs(candidates) do
            local id = tostring(candidate.uuid)
            local tx, begin_err = db:begin()
            if begin_err or not tx then
                db:release()
                return nil, failure("incomplete upload transaction failed", begin_err, errors.INTERNAL)
            end
            local locked: boolean
            if dbtype == sql.type.POSTGRES then
                local rows, lock_err = tx:query([[SELECT uuid,storage_id,storage_path FROM kickside_uploads
                    WHERE uuid=$1 AND storage_state='pending' AND created_at<=$2
                      AND NOT EXISTS (SELECT 1 FROM kickside_upload_artifacts a WHERE a.upload_id=kickside_uploads.uuid)
                    FOR UPDATE]], { id, cutoff })
                if lock_err or type(rows) ~= "table" then
                    tx:rollback(); db:release()
                    return nil, failure("incomplete upload lock failed", lock_err or "no rows result", errors.INTERNAL)
                end
                locked = #rows == 1
                if locked then candidate = rows[1] end
            else
                local result, lock_err = tx:execute([[UPDATE kickside_uploads SET updated_at=updated_at
                    WHERE uuid=$1 AND storage_state='pending' AND created_at<=$2
                      AND NOT EXISTS (SELECT 1 FROM kickside_upload_artifacts a WHERE a.upload_id=kickside_uploads.uuid)]],
                    { id, cutoff })
                if lock_err or not result or tonumber(result.rows_affected) == nil then
                    tx:rollback(); db:release()
                    return nil, failure("incomplete upload lock failed", lock_err, errors.INTERNAL)
                end
                locked = tonumber(result.rows_affected) == 1
            end
            if locked then
                local path = type(candidate.storage_path) == "string" and candidate.storage_path or ""
                local storage_id = type(candidate.storage_id) == "string" and candidate.storage_id or ""
                if path ~= "" and storage_id ~= "" then
                    local storage, storage_err = resources.get_storage(storage_id, tx)
                    if storage_err or not storage then
                        tx:rollback(); db:release()
                        return nil, failure("incomplete upload storage lookup failed", storage_err, errors.UNAVAILABLE)
                    end
                    local exists = true
                    if type((storage :: any).exists) == "function" then
                        local present, exists_err = (storage :: any):exists(path)
                        if exists_err == nil and present == false then exists = false end
                    end
                    if exists then
                        local _, remove_err = (storage :: any):remove(path)
                        if remove_err ~= nil and not errors.is(remove_err, errors.NOT_FOUND) then
                            tx:rollback(); db:release()
                            return nil, failure("incomplete upload storage remove failed", remove_err, errors.UNAVAILABLE)
                        end
                    end
                end
                local result, delete_err = tx:execute([[DELETE FROM kickside_uploads
                    WHERE uuid=$1 AND storage_state='pending' AND created_at<=$2]], { id, cutoff })
                if delete_err then
                    tx:rollback(); db:release()
                    return nil, failure("incomplete upload delete failed", delete_err, errors.INTERNAL)
                end
                local affected = result and tonumber(result.rows_affected)
                local count = affected and math.tointeger(affected)
                if count == nil then
                    tx:rollback(); db:release()
                    return nil, failure("incomplete upload delete returned no affected-row count", result, errors.INTERNAL)
                end
                deleted = deleted + count
            end
            local _, commit_err = tx:commit()
            if commit_err then
                db:release()
                return nil, failure("incomplete upload commit failed", commit_err, errors.INTERNAL)
            end
        end
        db:release()
        return deleted, nil, { needs_continue = deleted >= limit }
    end

    function retention.next_incomplete_at(cutoff: string): (string?, error?)
        local db, open_err = resources.get_db()
        if open_err or not db then
            return nil, failure("upload retention database unavailable", open_err, errors.UNAVAILABLE)
        end
        local rows, read_err = db:query([[SELECT created_at FROM kickside_uploads
            WHERE storage_state='pending' AND created_at>$1
            ORDER BY created_at,uuid LIMIT 1]], { cutoff })
        db:release()
        if read_err or type(rows) ~= "table" then
            return nil, failure("next incomplete upload read failed", read_err, errors.INTERNAL)
        end
        return rows[1] and tostring(rows[1].created_at) or nil, nil
    end

    return retention
end

return M
