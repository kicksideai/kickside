local json = require("json")
local time = require("time")
local sql = require("sql")
local errors = require("errors")

local resources = require("uploads_resources")
local upload_query_repo = require("upload_query_repo")
local persisted_json = require("persisted_json")
local artifact_content_repo = require("artifact_content_repo")
local upload_types = require("upload_types")

local upload_record_repo = {}

type ComponentAddress = { storage_id: string, storage_path: string }

local function typed(kind: any, message: string): any
    return errors.new({ message = message, kind = kind })
end

local function select_upload_columns()
    return sql.builder.select(
        "uuid", "actor_id", "size", "mime_type",
        "storage_state", "storage_id", "storage_path", "type_id", "created_at",
        "updated_at", "metadata", "trace_context", "content_sha256",
        "processing_intent_state", "processing_job_id", "processing_max_execution_ms"
    )
end

local function now_rfc3339()
    return time.now():utc():format_rfc3339()
end

local function encode_json_object(value, field_name)
    if value == nil then return nil, nil end
    if type(value) == "table" then
        local encoded, err = json.encode(value)
        if err then
            return nil, "Failed to encode " .. field_name .. ": " .. err
        end
        return encoded, nil
    end
    return value, nil
end

local function encode_trace_context(value)
    if value == nil then return nil, nil end
    if type(value) ~= "table" then
        return nil, "trace_context must be an object"
    end
    return encode_json_object(value, "trace_context")
end

local function parse_upload_row(upload)
    if type(upload) ~= "table" then return nil, typed(errors.INTERNAL, "upload row is invalid") end
    local metadata, metadata_err = persisted_json.decode_table(upload.metadata, "kickside_uploads.metadata")
    if metadata_err then return nil, metadata_err end
    local trace_context, trace_err = persisted_json.decode_table(upload.trace_context,
        "kickside_uploads.trace_context", true)
    if trace_err then return nil, trace_err end
    upload.metadata = metadata
    upload.trace_context = trace_context
    return upload, nil
end

-- Look up a live upload for an account by content hash. Hard deletes remove the row,
-- so a returned record is always a live, non-deleted upload. Takes an open db handle
-- so the dedup check and a racing insert can observe the same connection state.
local function find_by_content_hash(db, actor_id, content_sha256, dedup_scope)
    local query = select_upload_columns()
        :from("kickside_uploads")
        :where("actor_id = ? AND content_sha256 = ? AND dedup_scope = ?", actor_id, content_sha256, dedup_scope)
        :limit(1)

    local rows, query_err = query:run_with(db):query()
    if query_err then return nil, query_err end
    if #rows == 0 then return nil, nil end

    local upload = rows[1]
    return parse_upload_row(upload)
end

local function find_by_uuid(db, uuid)
    local query = select_upload_columns()
        :from("kickside_uploads")
        :where("uuid = ?", uuid)
        :limit(1)

    local rows, query_err = query:run_with(db):query()
    if query_err then return nil, query_err end
    if #rows == 0 then return nil, nil end

    return parse_upload_row(rows[1])
end

-- Create a new upload record.
-- The per-actor content hash index resolves concurrent duplicate inserts to one record.
local function create_on(db, uuid, actor_id, size, mime_type, storage_id, storage_path, type_id, metadata, storage_state, content_sha256, trace_context, processing_intent, processing_max_execution_ms)
    if storage_state == nil then storage_state = "uploaded" end

    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    if not actor_id or actor_id == "" then
        return nil, "Actor ID is required"
    end

    if not size or size <= 0 then
        return nil, "Valid file size is required"
    end

    if not mime_type or mime_type == "" then
        return nil, "MIME type is required"
    end

    if not storage_id or storage_id == "" then
        return nil, "Storage ID is required"
    end

    if not storage_path or storage_path == "" then
        return nil, "Storage path is required"
    end

    if not type_id or type_id == "" then
        return nil, "Type ID is required"
    end

    -- If metadata doesn't exist, initialize as empty table
    metadata = metadata or {}

    local metadata_json, metadata_err = encode_json_object(metadata, "metadata")
    if metadata_err then return nil, metadata_err end

    local trace_context_json, trace_err = encode_trace_context(trace_context)
    if trace_err then return nil, trace_err end

    local now = now_rfc3339()

    local content_hash = nil
    local dedup_scope = upload_types.owned_component(actor_id) and uuid or (type(metadata) == "table" and metadata.parent_upload_id or "")
    if type(content_sha256) == "string" and content_sha256 ~= "" then
        content_hash = content_sha256
    end
    local intent_state = processing_intent == true and "pending" or nil
    if intent_state and storage_state ~= "uploaded" then
        return nil, typed(errors.INVALID, "processing intent requires uploaded storage")
    end
    if processing_max_execution_ms ~= nil and (type(processing_max_execution_ms) ~= "number"
        or processing_max_execution_ms < 1 or processing_max_execution_ms ~= math.floor(processing_max_execution_ms)) then
        return nil, typed(errors.INVALID, "processing max execution must be a positive integer")
    end

    -- Build the INSERT query
    local query = sql.builder.insert("kickside_uploads")
        :set_map({
            uuid = uuid,
            actor_id = actor_id,
            size = sql.as.int(size),
            mime_type = mime_type,
            storage_state = storage_state,
            storage_id = storage_id,
            storage_path = storage_path,
            type_id = type_id,
            created_at = now,
            updated_at = now,
            metadata = metadata_json,
            trace_context = trace_context_json and trace_context_json or sql.as.null(),
            content_sha256 = content_hash and content_hash or sql.as.null(),
            dedup_scope = dedup_scope,
            processing_intent_state = intent_state and intent_state or sql.as.null(),
            processing_max_execution_ms = processing_max_execution_ms or sql.as.null()
        })

    -- Execute the query
    local executor = query:suffix("ON CONFLICT DO NOTHING"):run_with(db)
    local result, err = executor:exec()

    if err then return nil, typed(errors.INTERNAL, "Failed to create upload record: " .. tostring(err)) end
    if tonumber(result.rows_affected) == 0 then
        -- A UNIQUE(actor_id, content_sha256) collision means an identical file already
        -- exists for this account (e.g. a duplicate member racing within the same batch).
        -- Resolve to that record instead of failing the insert.
        if content_hash then
            local existing, existing_err = find_by_content_hash(db, actor_id, content_hash, dedup_scope)
            if existing_err then return nil, existing_err end
            if existing then
                existing.deduped = true
                return existing
            end
        end
        local existing_id, existing_err = find_by_uuid(db, uuid)
        if existing_err then return nil, existing_err end
        if existing_id then
            return nil, typed(errors.CONFLICT, "upload already exists")
        end
        return nil, typed(errors.CONFLICT, "upload insert conflicts with an existing record")
    end

    return {
        uuid = uuid,
        actor_id = actor_id,
        size = size,
        mime_type = mime_type,
        storage_state = storage_state,
        storage_id = storage_id,
        storage_path = storage_path,
        type_id = type_id,
        created_at = now,
        updated_at = now,
        metadata = metadata,
        trace_context = trace_context,
        content_sha256 = content_hash,
        processing_intent_state = intent_state,
        processing_max_execution_ms = processing_max_execution_ms
    }
end

function upload_record_repo.create(...)
    local db, db_err = resources.get_db()
    if db_err then return nil, db_err end
    local upload, err = create_on(db, ...)
    db:release()
    return upload, err
end

function upload_record_repo.create_tx(tx, ...)
    return create_on(tx, ...)
end

function upload_record_repo.finalize_tx(tx, dbtype, upload_id, metadata_updates, etag, key, trace_context, max_execution_ms)
    local suffix = dbtype == sql.type.POSTGRES and " FOR UPDATE" or ""
    local rows, read_err = tx:query("SELECT * FROM kickside_uploads WHERE uuid=$1" .. suffix, { upload_id })
    if read_err then return nil, read_err end
    if not rows or not rows[1] then return nil, typed(errors.NOT_FOUND, "upload not found") end
    local upload, parse_err = parse_upload_row(rows[1])
    if parse_err then return nil, parse_err end
    if upload.storage_state ~= "pending" and upload.storage_state ~= "uploaded" then
        return nil, typed(errors.CONFLICT, "upload is not pending or uploaded")
    end
    local metadata = upload.metadata
    for k, v in pairs(metadata_updates or {}) do metadata[k] = v end
    if type(etag) == "string" and etag ~= "" then metadata.s3_etag = etag end
    local encoded, encode_err = encode_json_object(metadata, "metadata")
    if encode_err then return nil, encode_err end
    upload.trace_context = upload.trace_context or trace_context
    local trace_json, trace_err = encode_trace_context(upload.trace_context)
    if trace_err then return nil, trace_err end
    -- Completion supplies an object key, retaining the stored resource authority.
    if type(key) == "string" and key ~= "" then
        local authority = type(upload.storage_path) == "string" and upload.storage_path:match("^.-://[^/]+/") or nil
        upload.storage_path = authority and (authority .. key) or key
    end
    upload.storage_state, upload.metadata = "uploaded", metadata
    upload.processing_intent_state = upload.processing_intent_state or "pending"
    upload.processing_max_execution_ms = upload.processing_max_execution_ms or max_execution_ms
    local _, update_err = sql.builder.update("kickside_uploads")
        :set("storage_state", "uploaded"):set("storage_path", upload.storage_path)
        :set("processing_intent_state", upload.processing_intent_state)
        :set("metadata", encoded):set("trace_context", trace_json or sql.as.null())
        :set("processing_max_execution_ms", upload.processing_max_execution_ms)
        :set("updated_at", now_rfc3339()):where("uuid = ?", upload_id):run_with(tx):exec()
    if update_err then return nil, update_err end
    return upload, nil
end

local function mark_storage_state(uuid: string, storage_state: string, processing_max_execution_ms: integer?)
    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    if not storage_state or storage_state == "" then
        return nil, "Storage state is required"
    end

    local db, err = resources.get_db()
    if err then
        return nil, err
    end

    local now = now_rfc3339()

    local query = sql.builder.update("kickside_uploads")
        :set("storage_state", storage_state)
        :set("updated_at", now)
        :where("uuid = ?", uuid)
    if storage_state == "uploaded" then
        query = query:set("processing_intent_state", "pending")
        if processing_max_execution_ms ~= nil then
            query = query:set("processing_max_execution_ms", processing_max_execution_ms)
        end
    end

    local executor = query:run_with(db)
    local result, err = executor:exec()

    db:release()

    if err then
        return nil, "Failed to update upload storage state: " .. err
    end

    if result.rows_affected == 0 then
        return nil, "Upload not found"
    end

    return {
        uuid = uuid,
        storage_state = storage_state,
        updated_at = now,
        updated = true
    }
end

function upload_record_repo.mark_storage_uploaded(uuid, processing_max_execution_ms: integer?)
    return mark_storage_state(uuid, "uploaded", processing_max_execution_ms)
end

function upload_record_repo.mark_storage_completed(uuid)
    return mark_storage_state(uuid, "completed")
end

-- Keep the expired address durable for adoption retry. The collecting state
-- hides it from readers and writers. The marker distinguishes retirement from reap.
function upload_record_repo.hold_component_retirement(uuid: string, owner: string,
    previous: ComponentAddress): (boolean?, error?)
    local db, open_err = resources.get_db()
    if not db then return nil, open_err end
    local result, err = sql.builder.update("kickside_uploads")
        :set("storage_state", upload_types.ASSET_COLLECTING):set("component_retiring", 1):set("updated_at", now_rfc3339())
        :where("uuid = ? AND actor_id = ? AND storage_id = ? AND storage_path = ? AND delete_fence = 0",
            uuid, owner, previous.storage_id, previous.storage_path)
        :where("((storage_state = ? AND component_retiring = 0) OR (storage_state = ? AND component_retiring = 1))",
            upload_types.ASSET_STAGING, upload_types.ASSET_COLLECTING):run_with(db):exec()
    db:release()
    if err then return nil, err end
    return result ~= nil and tonumber(result.rows_affected) == 1, nil
end

-- Only replace the retired address after its bytes are gone. Each new write
-- gets a fresh path in the original reservation's storage resource.
function upload_record_repo.renew_component_upload(uuid: string, owner: string, previous: ComponentAddress,
    path: string, metadata: { [string]: unknown }): (boolean?, error?)
    local encoded, encode_err = json.encode(metadata)
    if encode_err then return nil, encode_err end
    local db, open_err = resources.get_db()
    if not db then return nil, open_err end
    local result, err = sql.builder.update("kickside_uploads")
        :set("storage_path", path):set("storage_state", upload_types.ASSET_STAGING):set("component_retiring", 0)
        :set("metadata", encoded):set("updated_at", now_rfc3339())
        :where("uuid = ? AND actor_id = ? AND storage_id = ? AND storage_path = ?",
            uuid, owner, previous.storage_id, previous.storage_path)
        :where("storage_state = ? AND delete_fence = 0 AND component_retiring = 1",
            upload_types.ASSET_COLLECTING):run_with(db):exec()
    db:release()
    if err then return nil, err end
    return result ~= nil and tonumber(result.rows_affected) == 1, nil
end

-- The short transaction serializes opening the name with the reap fence.
-- Bytes are written after commit through the open filesystem handle.
function upload_record_repo.open_component_upload(uuid: string, owner: string, path: string, storage: any): (any?, error?)
    local db, open_err = resources.get_db()
    if open_err then return nil, open_err end
    local tx, begin_err = db:begin()
    if begin_err then db:release(); return nil, begin_err end
    local held, fence_err = sql.builder.update("kickside_uploads")
        :set("storage_state", upload_types.ASSET_STAGING)
        :where("uuid = ? AND actor_id = ? AND storage_path = ? AND storage_state = ? AND delete_fence = 0",
            uuid, owner, path, upload_types.ASSET_STAGING):run_with(tx):exec()
    if fence_err or not held or tonumber(held.rows_affected) ~= 1 then
        tx:rollback()
        db:release()
        return nil, fence_err or typed(errors.CONFLICT, "component upload reservation is no longer writable")
    end
    local file, file_err = storage:open(path, "wx")
    if file_err or not file then
        tx:rollback()
        db:release()
        return nil, file_err or typed(errors.UNAVAILABLE, "component storage returned no write handle")
    end
    local _, commit_err = tx:commit()
    db:release()
    if commit_err then
        file:close()
        return nil, commit_err
    end
    return file, nil
end

-- Cloud equivalent of open_component_upload: holds the staging row fence while
-- writing bytes to packed cloud storage so a concurrent reaper cannot interleave.
function upload_record_repo.write_component_upload(uuid: string, owner: string, path: string, storage: any, data: string): (boolean?, error?)
    local db, open_err = resources.get_db()
    if open_err then return nil, open_err end
    local tx, begin_err = db:begin()
    if begin_err then db:release(); return nil, begin_err end
    local held, fence_err = sql.builder.update("kickside_uploads")
        :set("storage_state", upload_types.ASSET_STAGING)
        :where("uuid = ? AND actor_id = ? AND storage_path = ? AND storage_state = ? AND delete_fence = 0",
            uuid, owner, path, upload_types.ASSET_STAGING):run_with(tx):exec()
    if fence_err or not held or tonumber(held.rows_affected) ~= 1 then
        tx:rollback()
        db:release()
        return nil, fence_err or typed(errors.CONFLICT, "component upload reservation is no longer writable")
    end
    local written, write_err = storage:writefile(path, data)
    if write_err or not written then
        tx:rollback()
        db:release()
        return nil, write_err or typed(errors.UNAVAILABLE, "component cloud storage write failed")
    end
    local _, commit_err = tx:commit()
    db:release()
    if commit_err then
        storage:remove(path)
        return nil, commit_err
    end
    return true, nil
end

function upload_record_repo.fence_component_reap(uuid: string, owner: string, path: string, storage_id: string): error?
    local db, open_err = resources.get_db()
    if open_err then return open_err end
    local held, err = sql.builder.update("kickside_uploads")
        :set("storage_state", upload_types.ASSET_COLLECTING)
        :set("delete_fence", 1):set("component_retiring", 0):set("updated_at", now_rfc3339())
        :where("uuid = ? AND actor_id = ? AND storage_path = ? AND storage_id = ?",
            uuid, owner, path, storage_id):run_with(db):exec()
    db:release()
    if err then return err end
    if not held or tonumber(held.rows_affected) ~= 1 then return typed(errors.NOT_FOUND, "Upload reservation not found") end
    return nil
end

function upload_record_repo.complete_component_upload(uuid: string, owner: string, path: string): (boolean?, error?)
    local db, open_err = resources.get_db()
    if open_err then return nil, open_err end
    local result, err = sql.builder.update("kickside_uploads")
        :set("storage_state", "completed"):set("updated_at", now_rfc3339())
        :where("uuid = ? AND actor_id = ? AND storage_path = ? AND storage_state = ? AND delete_fence = 0",
            uuid, owner, path, upload_types.ASSET_STAGING):run_with(db):exec()
    db:release()
    if err then return nil, err end
    return tonumber(result.rows_affected) == 1, nil
end

function upload_record_repo.mark_storage_failed(uuid)
    return mark_storage_state(uuid, "failed")
end

-- Lock the owned checkpoint before reading its publication and callback receipts.
function upload_record_repo.lock_settlement_tx(tx, upload: any, job_id: string?, recovering: boolean)
    local query = sql.builder.update("kickside_uploads")
        :set("storage_state", sql.builder.expr("storage_state"))
        :where("uuid = ? AND storage_state IN ('uploaded', 'completed', 'failed')", upload.uuid)
    if recovering then
        query = query:where("storage_state = ?", upload.storage_state)
        if job_id then
            query = query:where("processing_intent_state = 'acknowledged' AND processing_job_id = ?", job_id)
        else
            query = query:where(upload_query_repo.intentless_checkpoint_sql("kickside_uploads.uuid"))
        end
    else
        query = query:where(upload_query_repo.processing_job_owner_sql(), job_id)
    end
    local statement, params, build_err = query:placeholder_format(sql.builder.dollar):to_sql()
    if build_err then return nil, build_err end
    local rows, err = tx:query(statement .. " RETURNING storage_state", params)
    if err or #rows == 0 then return nil, err end
    return rows[1], nil
end

function upload_record_repo.publish_storage_tx(tx, uuid: string, storage_state: string): any?
    local _, err = sql.builder.update("kickside_uploads")
        :set("storage_state", storage_state):set("updated_at", now_rfc3339())
        :where("uuid = ?", uuid):run_with(tx):exec()
    return err
end

-- Return a failed upload to the uploaded state so its processing runs again.
-- A processing upload can retry once its recorded job is terminal or pruned.
-- Legacy uploads without an intent use the existing active job identity index.
-- The primary-key job check and upload update fence live work and concurrent retries.
function upload_record_repo.mark_failed_for_retry(uuid, processing_max_execution_ms: integer)
    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    local db, err = resources.get_db()
    if err then
        return nil, err
    end

    local result, exec_err = sql.builder.update("kickside_uploads")
        :set("storage_state", "uploaded")
        :set("processing_intent_state", "pending")
        :set("processing_max_execution_ms", processing_max_execution_ms)
        :set("updated_at", now_rfc3339())
        :where("uuid = ?", uuid)
        :where("(storage_state='failed' OR (storage_state='uploaded' AND ("
            .. "(processing_intent_state='acknowledged' AND processing_job_id IS NOT NULL"
            .. " AND NOT EXISTS (SELECT 1 FROM kickside_job j WHERE j.id="
            .. (tostring(db:type()) == sql.type.POSTGRES and "CAST(NULLIF(processing_job_id,'') AS UUID)" or "processing_job_id")
            .. " AND j.status IN ('pending','running'))) OR "
            .. "(processing_intent_state IS NULL AND processing_job_id IS NULL"
            .. " AND NOT EXISTS (SELECT 1 FROM kickside_job j WHERE j.job_identity="
            .. upload_query_repo.processing_job_identity_sql("")
            .. " AND j.status IN ('pending','running'))))))")
        :run_with(db)
        :exec()

    db:release()

    if exec_err then
        return nil, "Failed to mark upload for retry: " .. exec_err
    end

    return result.rows_affected > 0, nil
end

-- Takes an upload out of content deduplication, so the same bytes can be uploaded
-- again as a new upload that is processed again. Applies while it is in the given state.
function upload_record_repo.release_content_hash(uuid, storage_state: string)
    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    local db, err = resources.get_db()
    if err then
        return nil, err
    end

    local result, exec_err = sql.builder.update("kickside_uploads")
        :set("content_sha256", sql.as.null())
        :set("updated_at", now_rfc3339())
        :where("uuid = ? AND storage_state = ?", uuid, storage_state)
        :run_with(db)
        :exec()

    db:release()

    if exec_err then
        return nil, "Failed to release upload content hash: " .. exec_err
    end

    return result.rows_affected > 0, nil
end

-- Update upload storage
function upload_record_repo.update_storage(uuid, storage_id, storage_path, tx)
    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    if not storage_id or storage_id == "" then
        return nil, "Storage ID is required"
    end

    if not storage_path or storage_path == "" then
        return nil, "Storage Path is required"
    end

    local db = tx
    local owned_db = false
    if not db then
        local err
        db, err = resources.get_db()
        if err then return nil, err end
        owned_db = true
    end

    local rows, read_err = db:query(
        "SELECT storage_id, storage_path FROM kickside_uploads WHERE uuid=$1", { uuid })
    if read_err then
        if owned_db then db:release() end
        return nil, read_err
    end
    if not rows or not rows[1] then
        if owned_db then db:release() end
        return nil, typed(errors.NOT_FOUND, "upload not found")
    end
    local previous = { storage_id = rows[1].storage_id, storage_path = rows[1].storage_path }

    local now = now_rfc3339()

    -- Build the UPDATE query
    local query = sql.builder.update("kickside_uploads")
        :set("storage_id", storage_id)
        :set("storage_path", storage_path)
        :set("updated_at", now)

    -- Add WHERE clause
    query = query:where("uuid = ?", uuid)

    -- Execute the query
    local executor = query:run_with(db)
    local result, err = executor:exec()

    if owned_db then db:release() end

    if err then
        return nil, "Failed to update upload storage: " .. err
    end

    if result.rows_affected == 0 then
        return nil, typed(errors.NOT_FOUND, "upload not found")
    end

    return {
        uuid = uuid,
        storage_id = storage_id,
        storage_path = storage_path,
        updated_at = now,
        updated = true
    }, nil, previous
end

-- Update upload metadata
function upload_record_repo.update_metadata(uuid, metadata, cancel_ref)
    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    if not metadata then
        return nil, "Metadata is required"
    end

    local metadata_json, metadata_err = encode_json_object(metadata, "metadata")
    if metadata_err then return nil, metadata_err end

    local db, err = resources.get_db()
    if err then
        return nil, err
    end

    local now = now_rfc3339()

    -- Build the UPDATE query
    local query = sql.builder.update("kickside_uploads")
        :set("metadata", metadata_json)
        :set("updated_at", now)
        :where("uuid = ?", uuid)

    -- Execute the query
    local result, err = artifact_content_repo.write_fenced(db, query, cancel_ref)

    db:release()

    if err then
        return nil, "Failed to update upload metadata: " .. err
    end

    if result.rows_affected == 0 then
        return nil, "Upload not found"
    end

    return {
        uuid = uuid,
        updated_at = now,
        metadata = metadata,
        updated = true
    }
end

function upload_record_repo.update_trace_context(uuid, trace_context)
    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    local trace_context_json, trace_err = encode_trace_context(trace_context)
    if trace_err then return nil, trace_err end

    local db, err = resources.get_db()
    if err then
        return nil, err
    end

    local now = now_rfc3339()
    local query = sql.builder.update("kickside_uploads")
        :set("trace_context", trace_context_json and trace_context_json or nil)
        :set("updated_at", now)
        :where("uuid = ?", uuid)

    local result, update_err = query:run_with(db):exec()
    db:release()

    if update_err then
        return nil, "Failed to update upload trace_context: " .. update_err
    end

    if result.rows_affected == 0 then
        return nil, "Upload not found"
    end

    return {
        uuid = uuid,
        updated_at = now,
        trace_context = trace_context,
        updated = true
    }
end

-- Update upload type ID
function upload_record_repo.update_type_id(uuid, type_id)
    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    if not type_id or type_id == "" then
        return nil, "Type ID is required"
    end

    local db, err = resources.get_db()
    if err then
        return nil, err
    end

    local now = now_rfc3339()

    -- Build the UPDATE query
    local query = sql.builder.update("kickside_uploads")
        :set("type_id", type_id)
        :set("updated_at", now)
        :where("uuid = ?", uuid)

    -- Execute the query
    local executor = query:run_with(db)
    local result, err = executor:exec()

    db:release()

    if err then
        return nil, "Failed to update upload type: " .. err
    end

    if result.rows_affected == 0 then
        return nil, "Upload not found"
    end

    return {
        uuid = uuid,
        type_id = type_id,
        updated_at = now,
        updated = true
    }
end

-- Once deletion begins, no new cross-module publication may reserve this
-- upload. The flag intentionally survives stage/storage failures: the live row
-- is the retry target, but it cannot acquire a new dependent document midway
-- through deletion.
function upload_record_repo.fence_delete(uuid: string): (boolean?, any?)
    if type(uuid) ~= "string" or uuid == "" then return nil, "Upload ID is required" end
    local db, db_err = resources.get_db()
    if db_err or not db then return nil, db_err end
    -- A single write obtains the same PostgreSQL row lock as reserve and
    -- avoids upgrading a SQLite read transaction to a writer.
    local result, update_err = sql.builder.update("kickside_uploads")
        :set("delete_fence", 1):set("updated_at", now_rfc3339())
        :where("uuid = ?", uuid):run_with(db):exec()
    db:release()
    if update_err then return nil, update_err end
    if not result or tonumber(result.rows_affected) == nil then return nil, "could not fence upload deletion" end
    if tonumber(result.rows_affected) == 0 then return nil, typed(errors.NOT_FOUND, "Upload not found") end
    if tonumber(result.rows_affected) ~= 1 then return nil, "could not fence upload deletion" end
    return true, nil
end

-- Delete an upload
function upload_record_repo.delete(uuid, owner: string?, path: string?)
    if not uuid or uuid == "" then
        return nil, "Upload ID is required"
    end

    local db, err = resources.get_db()
    if err then
        return nil, err
    end

    -- Build the DELETE query
    local query = sql.builder.delete("kickside_uploads")
        :where("uuid = ?", uuid)
    if owner then query = query:where("actor_id = ? AND storage_path = ?", owner, path) end

    -- Execute the query
    local executor = query:run_with(db)
    local result, err = executor:exec()

    db:release()

    if err then
        return nil, "Failed to delete upload: " .. err
    end

    if owner and tonumber(result.rows_affected) ~= 1 then
        return nil, typed(errors.NOT_FOUND, "Upload reservation not found")
    end
    return { deleted = true }
end

return upload_record_repo
