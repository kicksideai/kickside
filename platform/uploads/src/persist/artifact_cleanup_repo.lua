local sql = require("sql")
local time = require("time")
local errors = require("errors")

local persisted_json = require("persisted_json")
local resources = require("uploads_resources")
local storage_catalog = require("storage_catalog")

local artifact_cleanup_repo = {}

local function typed(kind: any, message: string, retryable: boolean?): error
    return (errors.new({ message = message, kind = kind, retryable = retryable }) :: error)
end


local function load_blob_by_id(db: any, blob_id: string): (any?, error?)
    local query = sql.builder.select(
            "blob_id", "checksum", "mime_type", "size", "storage_id",
            "storage_path", "metadata", "created_at", "updated_at"
        )
        :from("kickside_upload_artifact_blobs")
        :where("blob_id = ?", blob_id)
        :limit(1)

    local rows, err = query:run_with(db):query()
    if err then return nil, typed(errors.INTERNAL, "failed to load artifact blob: " .. tostring(err), true) end
    if #rows == 0 then return nil, typed(errors.NOT_FOUND, "artifact blob not found", false) end
    local row = rows[1]
    local metadata, metadata_err = persisted_json.decode_table(row.metadata, "artifact.metadata", true)
    if metadata_err then return nil, metadata_err end
    row.metadata = metadata or {}
    return row, nil
end

-- Reclaim every blob in candidate_ids that no surviving artifact still references, and
-- remove its storage bytes.
--
-- Blobs are content-addressed and shared across artifacts (deduplicated by storage_id +
-- checksum). A blob is reclaimed only when no kickside_upload_artifacts row points at it,
-- so a blob shared with a still-living artifact is kept; the candidate set bounds the
-- check to blobs that just lost a referencing artifact. Caller supplies an open db so the
-- reference check and the row delete observe the same post-delete state.
--
-- Storage bytes are removed before the blob row. If byte removal fails, the row stays
-- as a durable retry target for the next orphan collection pass.
function artifact_cleanup_repo.collect_orphan_blobs(db: any, candidate_ids: { any }?): (integer?, error?)
    local seen = {}
    local removed = 0
    for _, blob_id in ipairs(candidate_ids or {}) do
        if type(blob_id) == "string" and blob_id ~= "" and not seen[blob_id] then
            seen[blob_id] = true

            local refs, refs_err = sql.builder.select("a.artifact_id")
                :from("kickside_upload_artifacts a")
                :where("a.blob_id = ?", blob_id)
                :limit(1)
                :run_with(db)
                :query()
            if refs_err or type(refs) ~= "table" then
                return nil, typed(errors.INTERNAL, "failed to check artifact blob references: " .. tostring(refs_err or "no rows result"), true)
            end
            if #refs == 0 then
                local blob, blob_err = load_blob_by_id(db, blob_id)
                if blob_err and not errors.is(blob_err, errors.NOT_FOUND) then return nil, blob_err end
                if not blob_err and blob then
                    local storage, storage_err = resources.get_storage(blob.storage_id, db)
                    if storage_err or not storage then
                        return nil, typed(errors.UNAVAILABLE, "failed to get storage for orphan blob cleanup: " .. tostring(storage_err), true)
                    end
                    local _, remove_err = storage:remove(blob.storage_path :: string)
                    if remove_err ~= nil then
                        if errors.is(remove_err, errors.NOT_FOUND)
                            or tostring(remove_err):find("no such file or directory", 1, true) then
                            remove_err = nil
                        end
                    end
                    if remove_err ~= nil then
                        return nil, typed(errors.UNAVAILABLE, "failed to remove orphan blob bytes: " .. tostring(remove_err), true)
                    end

                    local _, delete_err = sql.builder.delete("kickside_upload_artifact_blobs")
                        :where("blob_id = ?", blob_id)
                        :run_with(db)
                        :exec()
                    if delete_err then return nil, typed(errors.INTERNAL, "failed to delete orphan artifact blob: " .. tostring(delete_err), true) end
                    removed = removed + 1
                end
            end
        end
    end
    return removed, nil
end

-- Delete an upload's artifacts and chunks, then reclaim any blob those artifacts held that
-- no other artifact still references.
--
-- The schema declares ON DELETE CASCADE/SET NULL, but SQLite does not enforce foreign keys
-- unless PRAGMA foreign_keys is enabled, so this removes the dependent rows explicitly
-- rather than relying on the upload-row cascade. Order matters: gather the candidate
-- blob_ids first, delete the artifacts (which drops the references), then collect the
-- blobs that are now orphaned.
function artifact_cleanup_repo.delete_for_upload(upload_id: string?): ({ removed: integer? }?, error?)
    if not upload_id or upload_id == "" then return nil, typed(errors.INVALID, "upload_id is required", false) end
    local db, err = resources.get_db()
    if err then return nil, err end

    local artifacts, artifacts_err = sql.builder.select("artifact_id", "blob_id")
        :from("kickside_upload_artifacts")
        :where("upload_id = ?", upload_id)
        :run_with(db)
        :query()
    if artifacts_err then
        db:release()
        return nil, typed(errors.INTERNAL, "failed to list artifacts for delete: " .. tostring(artifacts_err), true)
    end

    local candidate_ids = {}
    for _, row in ipairs(artifacts) do
        if type(row.blob_id) == "string" and row.blob_id ~= "" then
            candidate_ids[#candidate_ids + 1] = row.blob_id
        end
    end

    local _, chunks_err = sql.builder.delete("kickside_upload_chunks")
        :where("upload_id = ?", upload_id)
        :run_with(db)
        :exec()
    if chunks_err then
        db:release()
        return nil, typed(errors.INTERNAL, "failed to delete upload chunks: " .. tostring(chunks_err), true)
    end

    local _, delete_err = sql.builder.delete("kickside_upload_artifacts")
        :where("upload_id = ?", upload_id)
        :run_with(db)
        :exec()
    if delete_err then
        db:release()
        return nil, typed(errors.INTERNAL, "failed to delete upload artifacts: " .. tostring(delete_err), true)
    end

    local removed, collect_err = artifact_cleanup_repo.collect_orphan_blobs(db, candidate_ids)
    db:release()
    if collect_err then return nil, collect_err end
    return { removed = removed }, nil
end

local function retention_error(message: string, kind: any): any
    return errors.new({ message = message, kind = kind, retryable = kind ~= errors.INVALID })
end

-- The upload owner's existing retention callback repairs a crash between
-- deleting artifact references and collecting their blob. Lock each blob before
-- rechecking references: PostgreSQL's FOR UPDATE excludes a concurrent FK
-- insert, while SQLite's no-op UPDATE takes its writer lock even when foreign
-- keys are disabled on that connection.
function artifact_cleanup_repo.prune_orphan_blobs(cutoff: string, limit: integer): (integer?, any?, any?)
    if type(cutoff) ~= "string" or cutoff == "" or type(limit) ~= "number"
        or limit ~= math.floor(limit) or limit < 1 or limit > 500 then
        return nil, retention_error("orphan blob cutoff and limit 1..500 required", errors.INVALID)
    end
    local db, open_err = resources.get_db()
    if open_err or not db then
        return nil, retention_error("orphan blob database unavailable: " .. tostring(open_err), errors.UNAVAILABLE)
    end
    local candidates, list_err = db:query([[SELECT b.blob_id
        FROM kickside_upload_artifact_blobs b
        WHERE b.created_at <= $1
          AND NOT EXISTS (SELECT 1 FROM kickside_upload_artifacts a WHERE a.blob_id=b.blob_id)
        ORDER BY b.created_at,b.blob_id LIMIT $2]], { cutoff, limit })
    if list_err or type(candidates) ~= "table" then
        db:release()
        return nil, retention_error("orphan blob scan failed: " .. tostring(list_err), errors.INTERNAL)
    end
    local dbtype, type_err = db:type()
    if type_err or (dbtype ~= sql.type.POSTGRES and dbtype ~= sql.type.SQLITE) then
        db:release()
        return nil, retention_error("orphan blob database type unavailable: " .. tostring(type_err or dbtype), errors.INTERNAL)
    end
    local removed = 0
    for _, candidate in ipairs(candidates) do
        local id = tostring(candidate.blob_id)
        local tx, begin_err = db:begin()
        if begin_err or not tx then
            db:release()
            return nil, retention_error("orphan blob transaction failed: " .. tostring(begin_err), errors.INTERNAL)
        end
        local locked: boolean
        if dbtype == sql.type.POSTGRES then
            local rows, lock_err = tx:query([[SELECT blob_id FROM kickside_upload_artifact_blobs
                WHERE blob_id=$1 AND created_at <= $2 FOR UPDATE]], { id, cutoff })
            if lock_err or type(rows) ~= "table" then
                tx:rollback(); db:release()
                return nil, retention_error("orphan blob lock failed: " .. tostring(lock_err or "no rows result"), errors.INTERNAL)
            end
            locked = #rows == 1
        else
            local result, lock_err = tx:execute([[UPDATE kickside_upload_artifact_blobs
                SET updated_at=updated_at WHERE blob_id=$1 AND created_at <= $2]], { id, cutoff })
            if lock_err or not result or tonumber(result.rows_affected) == nil then
                tx:rollback(); db:release()
                return nil, retention_error("orphan blob lock failed: " .. tostring(lock_err), errors.INTERNAL)
            end
            locked = tonumber(result.rows_affected) == 1
        end
        if locked then
            local count, collect_err = artifact_cleanup_repo.collect_orphan_blobs(tx, { id })
            if collect_err or count == nil then
                tx:rollback(); db:release()
                return nil, retention_error("orphan blob collection failed: " .. tostring(collect_err), errors.INTERNAL)
            end
            removed = removed + count
        end
        local _, commit_err = tx:commit()
        if commit_err then
            db:release()
            return nil, retention_error("orphan blob commit failed: " .. tostring(commit_err), errors.INTERNAL)
        end
    end
    db:release()
    return removed, nil, {needs_continue = removed >= limit}
end

local MAX_STORAGE_SCAN = 2000

local function parse_modified_unix(raw: any): integer?
    if type(raw) == "number" then
        return math.floor(raw) :: integer
    end
    if type(raw) == "string" and raw ~= "" then
        local parsed, err = time.parse(time.RFC3339, raw)
        if not err and parsed then return math.floor(parsed:unix()) :: integer end
    end
    if type(raw) == "userdata" and type((raw :: any).unix) == "function" then
        local ok, value = pcall(function() return (raw :: any):unix() end)
        if ok and type(value) == "number" then return math.floor(value) :: integer end
    end
    return nil
end

local function is_not_found(err: any): boolean
    return (type(err) == "userdata" and errors.is(err, errors.NOT_FOUND))
        or tostring(err):find("no such file or directory", 1, true) ~= nil
end

-- Reconcile unreferenced files on the local filesystem upload volume that have
-- no row in kickside_uploads or kickside_upload_artifact_blobs (for example
-- after a crash between writing bytes and committing the DB row).
-- Walks directories in deterministic lexicographical order with an optional
-- cursor so volumes with >MAX_STORAGE_SCAN entries make steady forward progress
-- across passes without hot-looping or starving tail entries.
-- Only files strictly older than cutoff_unix are eligible, protecting in-flight
-- uploads; both mtime and catalog membership are re-verified right before remove.
local function is_cloud_unsupported(err: any): boolean
    return type(err) == "userdata" and errors.is(err, errors.INVALID)
end

-- Strict segment-by-segment path order matching directory pre-order traversal:
-- "a" < "a/1.bin" < "a-2" < "a-2/x.bin" < "a.bin" (unlike raw byte order where
-- '-' (45) and '.' (46) precede '/' (47)).
local function split_segments(path: string): { string }
    local segs: { string } = {}
    for seg in string.gmatch(path, "[^/]+") do
        segs[#segs + 1] = seg
    end
    return segs
end

local function compare_paths(left: string, right: string): integer
    local a = split_segments(left)
    local b = split_segments(right)
    local n = math.min(#a, #b)
    for i = 1, n do
        if a[i] < b[i] then return -1 end
        if a[i] > b[i] then return 1 end
    end
    if #a < #b then return -1 end
    if #a > #b then return 1 end
    return 0
end

function artifact_cleanup_repo.reconcile_orphan_storage(
    cutoff_unix: integer,
    limit: integer,
    options: table?
): (integer?, any?, any?)
    if type(cutoff_unix) ~= "number" or cutoff_unix ~= math.floor(cutoff_unix)
        or type(limit) ~= "number" or limit ~= math.floor(limit) or limit < 1 or limit > 500 then
        return nil, retention_error("orphan storage cutoff_unix and limit 1..500 required", errors.INVALID)
    end
    local opts = type(options) == "table" and options or {}
    local cursor: string? = type(opts.cursor) == "string" and opts.cursor ~= "" and opts.cursor or nil
    local scan_cap = MAX_STORAGE_SCAN
    if opts.max_scan ~= nil then
        if type(opts.max_scan) ~= "number" or opts.max_scan ~= math.floor(opts.max_scan) or opts.max_scan < 1 then
            return nil, retention_error("orphan storage max_scan must be a positive integer", errors.INVALID)
        end
        scan_cap = math.floor(opts.max_scan)
    end
    local storage_id = resources.get_storage_id()
    if type(storage_id) ~= "string" or storage_id == "" then
        return 0, nil, { needs_continue = false, next_cursor = nil }
    end
    local db, open_err = resources.get_db()
    if open_err or not db then
        return nil, retention_error("orphan storage database unavailable: " .. tostring(open_err), errors.UNAVAILABLE)
    end
    local storage, storage_err = resources.get_storage(storage_id, db)
    if storage_err or not storage then
        db:release()
        return nil, retention_error("orphan storage unavailable: " .. tostring(storage_err), errors.UNAVAILABLE)
    end
    if type(storage.readdir) ~= "function" then
        db:release()
        return 0, nil, { needs_continue = false, next_cursor = nil }
    end
    local root_iter, root_state = storage:readdir(".")
    if type(root_iter) ~= "function" then
        db:release()
        if root_state == nil or is_cloud_unsupported(root_state) or is_not_found(root_state) then
            return 0, nil, { needs_continue = false, next_cursor = nil }
        end
        return nil, retention_error("orphan storage readdir failed: " .. tostring(root_state), errors.INTERNAL)
    end

    local removed = 0
    local scanned = 0
    local truncated = false
    local last_path: string? = nil

    local function read_sorted_entries(dir: string, pre_iter: any, pre_state: any): ({ { name: string, rel: string, is_dir: boolean } }?, any?)
        local iter = pre_iter
        local state = pre_state
        if iter == nil then
            local next_iter, next_state = storage:readdir(dir)
            if type(next_iter) ~= "function" then
                if next_state == nil or is_not_found(next_state) then
                    return {}, nil
                end
                return nil, retention_error("orphan storage readdir failed: " .. tostring(next_state), errors.INTERNAL)
            end
            iter = next_iter
            state = next_state
        end
        local items: { { name: string, rel: string, is_dir: boolean } } = {}
        for entry in iter, state do
            local name = type(entry) == "table" and type(entry.name) == "string" and entry.name or nil
            if name and name ~= "" and string.sub(name, 1, 1) ~= "." then
                local rel_path = dir == "." and name or (dir .. "/" .. name)
                local is_dir = (type(entry) == "table" and (entry.is_dir == true or entry.type == "directory"))
                if not is_dir and type(storage.isdir) == "function" then
                    local ok_dir, dir_flag = pcall(function() return storage:isdir(rel_path) end)
                    if ok_dir and dir_flag == true then is_dir = true end
                end
                items[#items + 1] = { name = name, rel = rel_path, is_dir = is_dir }
            end
        end
        table.sort(items, function(a, b) return compare_paths(a.rel, b.rel) < 0 end)
        return items, nil
    end

    -- Walk directory tree in deterministic segment-sorted pre-order, resuming strictly after cursor.
    local function walk(dir: string, pre_iter: any, pre_state: any): any?
        local items, list_err = read_sorted_entries(dir, pre_iter, pre_state)
        if list_err then return list_err end
        for _, item in ipairs(items :: { { name: string, rel: string, is_dir: boolean } }) do
            if removed >= limit or scanned >= scan_cap then
                truncated = true
                return nil
            end
            if item.is_dir then
                -- Skip entire subtree only when cursor is strictly past this directory AND not inside it.
                local skip_subtree = false
                if cursor ~= nil then
                    local prefix = item.rel .. "/"
                    local inside = string.sub(cursor, 1, #prefix) == prefix
                    if not inside and compare_paths(item.rel, cursor) < 0 then
                        skip_subtree = true
                    end
                end
                if not skip_subtree then
                    local sub_err = walk(item.rel, nil, nil)
                    if sub_err then return sub_err end
                    if truncated then return nil end
                end
            else
                if cursor == nil or compare_paths(item.rel, cursor) > 0 then
                    scanned = scanned + 1
                    last_path = item.rel
                    local stat_info, stat_err = storage:stat(item.rel)
                    if not stat_err and type(stat_info) == "table"
                        and stat_info.is_dir ~= true and stat_info.type ~= "directory" then
                        local mtime = parse_modified_unix(stat_info.modified or stat_info.mod_time or stat_info.mtime)
                        if mtime ~= nil and mtime <= cutoff_unix then
                            local referenced, ref_err = storage_catalog.contains(db, storage_id, item.rel)
                            if ref_err then
                                return retention_error("orphan storage catalog check failed: " .. tostring(ref_err), errors.INTERNAL)
                            end
                            if not referenced then
                                -- Re-verify both mtime and catalog reference right before removal.
                                local stat_again, again_err = storage:stat(item.rel)
                                local mtime_again = (not again_err and type(stat_again) == "table"
                                    and stat_again.is_dir ~= true and stat_again.type ~= "directory")
                                    and parse_modified_unix(stat_again.modified or stat_again.mod_time or stat_again.mtime) or nil
                                if mtime_again ~= nil and mtime_again <= cutoff_unix then
                                    local ref_again, ref_again_err = storage_catalog.contains(db, storage_id, item.rel)
                                    if ref_again_err then
                                        return retention_error("orphan storage catalog recheck failed: " .. tostring(ref_again_err), errors.INTERNAL)
                                    end
                                    if not ref_again then
                                        local _, remove_err = storage:remove(item.rel)
                                        if remove_err and not is_not_found(remove_err) then
                                            return retention_error("orphan storage remove failed: " .. tostring(remove_err), errors.INTERNAL)
                                        end
                                        if not remove_err then
                                            removed = removed + 1
                                        end
                                    end
                                end
                            end
                        end
                    end
                end
            end
        end
        return nil
    end

    local walk_err = walk(".", root_iter, root_state)
    db:release()
    if walk_err then return nil, walk_err end

    -- Only request immediate continuation when actual orphan removals saturated limit;
    -- when scan_cap paused a large clean volume, return next_cursor for the next scheduled
    -- tick without hot-looping Core's retention actor.
    local next_cursor = truncated and last_path or nil
    return removed, nil, { needs_continue = removed >= limit, next_cursor = next_cursor }
end

return artifact_cleanup_repo
