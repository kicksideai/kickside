local json = require("json")
local time = require("time")
local uuid = require("uuid")
local hash = require("hash")
local sql = require("sql")
local errors = require("errors")
local job_types = require("job_types")

local persisted_json = require("persisted_json")
local resources = require("uploads_resources")
local artifact_schema = require("artifact_schema")
local artifact_cleanup_repo = require("artifact_cleanup_repo")
local upload_query_repo = require("upload_query_repo")

local artifact_content_repo = {}

local function typed(kind: any, message: string): any
    return errors.new({ message = message, kind = kind })
end

local function missing_artifact_reference(message: string): error
    return errors.new({kind = errors.NOT_FOUND, message = message,
        details = {code = "artifact_reference_not_found"}})
end

local function now()
    return time.now():utc():format_rfc3339()
end

local function encode_json(value, fallback)
    value = value or fallback or {}
    if type(value) ~= "table" then return value end
    local encoded, err = json.encode(value)
    if err then return nil, "failed to encode json: " .. err end
    return encoded
end


local function nullable(value)
    if value == nil or value == "" then return sql.as.null() end
    return value
end

local function digest_for(content)
    local digest, err = hash.sha256(content or "")
    if err then return nil, err end
    if not digest or digest == "" then return nil, "empty digest" end
    return digest
end

-- Each attempted blob owns a distinct storage path. Deduplication still happens on
-- (storage_id, checksum) in the database, but a losing concurrent writer can now
-- remove only the bytes it wrote without risking the winning blob's content.
-- When S3 cloud storage is configured for the default uploads store, blobs land
-- directly under s3://<s3_id>/artifacts/... so headless workers and any node can
-- read derived artifacts with zero local disk affinity.
local function artifact_path(storage_id: string, checksum: string, blob_id: string, requested_path: string?): string
    local relative: string
    if type(requested_path) == "string" and requested_path ~= "" then
        if requested_path:find("://", 1, true) then
            return requested_path .. ".artifact-" .. blob_id
        end
        relative = requested_path .. ".artifact-" .. blob_id
    else
        relative = "artifact-sha256-" .. checksum .. "-" .. blob_id
    end
    if storage_id == resources.get_storage_id() then
        local s3_id = resources.get_s3_id()
        if type(s3_id) == "string" and s3_id ~= "" then
            return "s3://" .. s3_id .. "/artifacts/" .. relative
        end
    end
    return relative
end

local function remove_blob_bytes(storage, storage_path: string): string?
    local _, remove_err = storage:remove(storage_path)
    if remove_err ~= nil
        and not errors.is(remove_err, errors.NOT_FOUND)
        and not tostring(remove_err):find("no such file or directory", 1, true) then
        return "artifact blob cleanup failed: " .. tostring(remove_err)
    end
    return nil
end

local function load_blob_by_checksum(db, storage_id, checksum)
    local query = sql.builder.select(
            "blob_id", "checksum", "mime_type", "size", "storage_id",
            "storage_path", "metadata", "created_at", "updated_at"
        )
        :from("kickside_upload_artifact_blobs")
        :where("storage_id = ? AND checksum = ?", storage_id, checksum)
        :limit(1)

    local rows, err = query:run_with(db):query()
    if err then return nil, "failed to load artifact blob: " .. err end
    if #rows == 0 then return nil end
    local row = rows[1]
    local metadata, metadata_err = persisted_json.decode_table(row.metadata, "artifact.metadata", true)
    if metadata_err then return nil, metadata_err end
    row.metadata = metadata or {}
    return row
end

local function load_blob_by_id(db, blob_id)
    local query = sql.builder.select(
            "blob_id", "checksum", "mime_type", "size", "storage_id",
            "storage_path", "metadata", "created_at", "updated_at"
        )
        :from("kickside_upload_artifact_blobs")
        :where("blob_id = ?", blob_id)
        :limit(1)

    local rows, err = query:run_with(db):query()
    if err then return nil, errors.wrap(err, "failed to load artifact blob") end
    if #rows == 0 then return nil, typed(errors.NOT_FOUND, "artifact blob not found") end
    local row = rows[1]
    local metadata, metadata_err = persisted_json.decode_table(row.metadata, "artifact.metadata", true)
    if metadata_err then return nil, metadata_err end
    row.metadata = metadata or {}
    return row
end

function artifact_content_repo.normalize_artifact_row(row)
    if not row then return row end
    local locator, locator_err = persisted_json.decode_table(row.locator, "artifact.locator", true)
    if locator_err then return nil, locator_err end
    row.locator = locator or {}
    local metadata, metadata_err = persisted_json.decode_table(row.metadata, "artifact.metadata", true)
    if metadata_err then return nil, metadata_err end
    row.metadata = metadata or {}
    if row.occurrence_count ~= nil then
        row.occurrence_count = tonumber(row.occurrence_count) or 1
        row.duplicate_count = math.max(0, row.occurrence_count - 1)
    end
    return row
end

local function load_artifact_by_id(db, artifact_id)
    local rows, err = sql.builder.select(
            "a.artifact_id", "a.upload_id", "a.parent_artifact_id", "a.blob_id", "a.checksum", "a.kind",
            "a.role", "a.mime_type", "a.label", "a.ordinal", "a.locator", "a.metadata",
            "a.created_at", "a.updated_at", "b.storage_id", "b.storage_path", "b.size"
        )
        :from("kickside_upload_artifacts a")
        :left_join("kickside_upload_artifact_blobs b ON a.blob_id = b.blob_id")
        :where("a.artifact_id = ?", artifact_id)
        :limit(1)
        :run_with(db)
        :query()
    if err then return nil, errors.wrap(err, "failed to load artifact") end
    if #rows == 0 then return nil, missing_artifact_reference("artifact not found") end
    return artifact_content_repo.normalize_artifact_row(rows[1])
end

local function locator_storage(locator)
    if type(locator) ~= "table" then return nil, nil end
    local storage_id = locator.storage_id
    local storage_path = locator.storage_path
    if type(storage_id) ~= "string" or storage_id == "" then return nil, nil end
    if type(storage_path) ~= "string" or storage_path == "" then return nil, nil end
    return storage_id, storage_path
end

function artifact_content_repo.create_blob(mime_type, content, metadata, options)
    if not mime_type or mime_type == "" then return nil, "mime_type is required" end
    if type(content) ~= "string" then return nil, "content must be a binary string" end
    options = options or {}

    local checksum, checksum_err = digest_for(content)
    if checksum_err then return nil, checksum_err end

    -- Encode every fallible in-memory field before mutating external storage.
    local metadata_json, encode_err = encode_json(metadata)
    if encode_err then return nil, encode_err end

    local storage_id = resources.get_storage_id(options.storage_id)

    local db, err = resources.get_db()
    if err then return nil, err end

    local existing, load_err = load_blob_by_checksum(db, storage_id, checksum)
    if load_err then
        db:release()
        return nil, load_err
    end
    if existing then
        db:release()
        return existing
    end

    local blob_id = uuid.v4()
    local requested_path: string? = nil
    if type(options.storage_path) == "string" then
        requested_path = options.storage_path :: string
    end
    local storage_path = artifact_path(storage_id, checksum, blob_id, requested_path)

    local storage, storage_err = resources.get_storage(storage_id, db)
    if storage_err or not storage then
        db:release()
        return nil, storage_err or "failed to get artifact storage"
    end

    local write_ok, write_err = storage:writefile(storage_path, content)
    if write_ok == false or write_err then
        local cleanup_err = remove_blob_bytes(storage, storage_path)
        db:release()
        if cleanup_err then
            return nil, "failed to write artifact blob: " .. tostring(write_err) .. "; " .. cleanup_err
        end
        return nil, "failed to write artifact blob: " .. tostring(write_err)
    end

    local timestamp = now()
    local query = sql.builder.insert("kickside_upload_artifact_blobs")
        :set_map({
            blob_id = blob_id,
            checksum = checksum,
            mime_type = mime_type,
            size = sql.as.int(#content),
            storage_id = storage_id,
            storage_path = storage_path,
            metadata = metadata_json,
            created_at = timestamp,
            updated_at = timestamp,
        })

    local _, insert_err = query:run_with(db):exec()
    if insert_err then
        local raced, raced_err = load_blob_by_checksum(db, storage_id, checksum)
        local cleanup_err = remove_blob_bytes(storage, storage_path)
        db:release()
        if cleanup_err then
            return nil, "failed to create artifact blob: " .. insert_err .. "; " .. cleanup_err
        end
        if raced_err then
            return nil, "failed to create artifact blob: " .. insert_err .. "; " .. raced_err
        end
        if raced then return raced end
        return nil, "failed to create artifact blob: " .. insert_err
    end

    db:release()
    return {
        blob_id = blob_id,
        checksum = checksum,
        mime_type = mime_type,
        size = #content,
        storage_id = storage_id,
        storage_path = storage_path,
        metadata = metadata or {},
        created_at = timestamp,
        updated_at = timestamp,
    }
end

-- Lock the owning attempt through the artifact write. A lease check before
-- inference cannot fence a checkpoint produced after that attempt loses ownership.
function artifact_content_repo.write_fenced(db, query, ref)
    local function execute(target)
        if type(query) == "function" then return query(target) end
        return query:run_with(target):exec()
    end
    if ref == nil then return execute(db) end
    if type(ref) ~= "table" or type(ref.job_id) ~= "string" or ref.job_id == ""
        or type(ref.lease_token) ~= "string" or ref.lease_token == ""
        or type(ref.execution_seq) ~= "number" then
        return nil, typed(errors.INVALID, "artifact write requires a complete job lease")
    end
    local dbtype, type_err = db:type()
    if type_err then return nil, type_err end
    local tx, begin_err = db:begin()
    if begin_err then return nil, begin_err end
    local current = dbtype == sql.type.POSTGRES and "CURRENT_TIMESTAMP" or "strftime('%Y-%m-%d %H:%M:%f', 'now')"
    local held, fence_err = sql.builder.update("kickside_job")
        :set("execution_seq", ref.execution_seq)
        :where("id = ? AND status = ? AND lease_token = ? AND execution_seq = ?",
            ref.job_id, "running", ref.lease_token, ref.execution_seq)
        :where("lease_until IS NOT NULL AND lease_until > " .. current)
        :where("(last_error IS NULL OR substr(last_error, 1, ?) <> ?)", #job_types.TERMINATION_PENDING_PREFIX, job_types.TERMINATION_PENDING_PREFIX)
        :run_with(tx):exec()
    if fence_err or not held or tonumber(held.rows_affected) ~= 1 then
        tx:rollback()
        return nil, fence_err or typed(errors.CONFLICT, "artifact write loses job lease")
    end
    local result, write_err = execute(tx)
    if write_err then tx:rollback(); return nil, write_err end
    local _, commit_err = tx:commit()
    if commit_err then return nil, commit_err end
    return result, nil
end

local function store_artifact(args, replace)
    args = args or {}
    local schema_ok, schema_err = artifact_schema.validate_artifact_args(args)
    if not schema_ok then return nil, schema_err end

    local blob_id = args.blob_id
    local blob
    if args.content ~= nil then
        local blob_err
        blob, blob_err = artifact_content_repo.create_blob(args.mime_type or "application/octet-stream", args.content, args.blob_metadata, {
            storage_id = args.storage_id,
            storage_path = args.storage_path,
        })
        if blob_err then return nil, blob_err end
        if not blob then return nil, "failed to create artifact blob" end
        blob_id = blob.blob_id
    end

    local db, err = resources.get_db()
    if err then return nil, err end

    if args.parent_artifact_id ~= nil and args.parent_artifact_id ~= "" then
        local parent, parent_err = load_artifact_by_id(db, args.parent_artifact_id)
        if parent_err then
            db:release()
            return nil, parent_err
        end
        if parent.upload_id ~= args.upload_id then
            db:release()
            return nil, "parent_artifact_id belongs to a different upload"
        end
    end

    if blob_id ~= nil and blob_id ~= "" and not blob then
        local blob_err
        blob, blob_err = load_blob_by_id(db, blob_id)
        if blob_err then
            db:release()
            return nil, blob_err
        end
    end

    local metadata_json, metadata_err = encode_json(args.metadata or {})
    if metadata_err then
        db:release()
        return nil, metadata_err
    end
    local locator_json, locator_err = encode_json(args.locator or {})
    if locator_err then
        db:release()
        return nil, locator_err
    end

    local artifact_id = args.artifact_id or uuid.v4()
    local timestamp = now()
    local mime_type = args.mime_type or (blob and blob.mime_type) or "application/octet-stream"
    local checksum = args.checksum or (blob and blob.checksum)
    local query = sql.builder.insert("kickside_upload_artifacts")
        :set_map({
            artifact_id = artifact_id,
            upload_id = args.upload_id,
            parent_artifact_id = nullable(args.parent_artifact_id),
            blob_id = nullable(blob_id),
            checksum = nullable(checksum),
            kind = args.kind,
            role = nullable(args.role),
            mime_type = mime_type,
            label = nullable(args.label),
            ordinal = sql.as.int(tonumber(args.ordinal) or 0),
            locator = locator_json,
            metadata = metadata_json,
            created_at = timestamp,
            updated_at = timestamp,
        })

    local _, insert_err = artifact_content_repo.write_fenced(db, function(target)
        if replace then
            local existing, find_err = sql.builder.select("artifact_id", "created_at")
                :from("kickside_upload_artifacts")
                :where("upload_id = ? AND role = ? AND ordinal = ?", args.upload_id, args.role, tonumber(args.ordinal) or 0)
                :order_by("created_at ASC, artifact_id ASC"):limit(1):run_with(target):query()
            if find_err then return nil, find_err end
            if #existing > 0 then
                artifact_id = existing[1].artifact_id
                query = sql.builder.update("kickside_upload_artifacts"):set_map({
                    parent_artifact_id = nullable(args.parent_artifact_id), blob_id = nullable(blob_id),
                    checksum = nullable(checksum), kind = args.kind, mime_type = mime_type,
                    label = nullable(args.label), locator = locator_json, metadata = metadata_json, updated_at = timestamp,
                }):where("upload_id = ? AND artifact_id = ?", args.upload_id, artifact_id)
            end
        end
        return query:run_with(target):exec()
    end, args.cancel_ref)
    db:release()
    if insert_err then return nil, "failed to create artifact: " .. tostring(insert_err) end

    return {
        artifact_id = artifact_id,
        upload_id = args.upload_id,
        parent_artifact_id = args.parent_artifact_id,
        blob_id = blob_id,
        checksum = checksum,
        kind = args.kind,
        role = args.role,
        mime_type = mime_type,
        label = args.label,
        ordinal = tonumber(args.ordinal) or 0,
        locator = args.locator or {},
        metadata = args.metadata or {},
        created_at = timestamp,
        updated_at = timestamp,
    }
end

function artifact_content_repo.create_artifact(args)
    return store_artifact(args, false)
end

-- A processing stage owns one artifact per role and ordinal (page/image index).
-- Re-entering it retains the artifact id and replaces its content and provenance.
function artifact_content_repo.upsert_artifact(args)
    if type(args) ~= "table" or type(args.role) ~= "string" or args.role == "" then
        return nil, "role is required for an idempotent artifact write"
    end
    return store_artifact(args, true)
end

-- Replace an artifact's content: stores a new (dedup-aware) blob and repoints the
-- artifact row at it. Used when a later pipeline stage supersedes an earlier stage's
-- output -- e.g. OCR replacing an empty doc2md markdown primary with transcribed text.
function artifact_content_repo.update_content(upload_id, artifact_id, content, options)
    if type(content) ~= "string" then return nil, "content must be a string" end
    options = options or {}

    local artifact, get_err = artifact_content_repo.get_artifact(upload_id, artifact_id)
    if get_err then return nil, get_err end
    if not artifact then return nil, typed(errors.NOT_FOUND, "artifact not found") end

    local mime_type = options.mime_type or artifact.mime_type or "application/octet-stream"

    local storage_id = options.storage_id
    if (not storage_id or storage_id == "") and artifact.blob_id and artifact.blob_id ~= "" then
        local existing_blob = artifact_content_repo.get_blob(artifact.blob_id)
        if existing_blob then storage_id = existing_blob.storage_id end
    end

    local updates = {mime_type = mime_type, updated_at = now()}
    if options.metadata ~= nil then
        local merged = {}
        for key, value in pairs(artifact.metadata or {}) do merged[key] = value end
        for key, value in pairs(options.metadata) do merged[key] = value end
        local encoded, metadata_err = encode_json(merged)
        if metadata_err then return nil, metadata_err end
        updates.metadata = encoded
    end

    local blob, blob_err = artifact_content_repo.create_blob(mime_type, content, options.blob_metadata, { storage_id = storage_id })
    if blob_err then return nil, blob_err end
    if not blob then return nil, "failed to create artifact blob" end

    local db, err = resources.get_db()
    if err then return nil, err end

    local timestamp = updates.updated_at
    updates.blob_id, updates.checksum = blob.blob_id, blob.checksum
    local query = sql.builder.update("kickside_upload_artifacts")
        :set_map(updates)
        :where("artifact_id = ?", artifact_id)
        :where("upload_id = ?", upload_id)
    local _, update_err = artifact_content_repo.write_fenced(db, query, options.cancel_ref)
    db:release()
    if update_err then return nil, "failed to update artifact content: " .. tostring(update_err) end
    if type(artifact.blob_id) == "string" and artifact.blob_id ~= "" and artifact.blob_id ~= blob.blob_id then
        local cleanup_db, cleanup_db_err = resources.get_db()
        if cleanup_db_err then return nil, cleanup_db_err end
        local _, cleanup_err = artifact_cleanup_repo.collect_orphan_blobs(cleanup_db, { artifact.blob_id })
        cleanup_db:release()
        if cleanup_err then return nil, cleanup_err end
    end

    return {
        artifact_id = artifact_id,
        upload_id = upload_id,
        blob_id = blob.blob_id,
        checksum = blob.checksum,
        mime_type = mime_type,
        size = blob.size,
        updated_at = timestamp,
    }
end

function artifact_content_repo.get_blob(blob_id)
    if not blob_id or blob_id == "" then return nil, "blob_id is required" end
    local db, err = resources.get_db()
    if err then return nil, err end
    local blob, blob_err = load_blob_by_id(db, blob_id)
    db:release()
    if blob_err then return nil, blob_err end
    return blob
end

-- Relocate derived blob locations as part of the caller's upload transaction.
-- A blob must be attached to the named upload: accepting an arbitrary blob id here
-- would let one stage rewrite another upload's storage authority.
function artifact_content_repo.relocate_blobs_tx(tx, upload_id, relocations)
    if not tx then return nil, typed(errors.INVALID, "Upload transaction is required") end
    if type(upload_id) ~= "string" or upload_id == "" then return nil, typed(errors.INVALID, "upload_id is required") end
    if type(relocations) ~= "table" then return nil, typed(errors.INVALID, "blob relocations are required") end

    local previous = {}
    for _, relocation in ipairs(relocations) do
        local blob_id = type(relocation) == "table" and relocation.blob_id or nil
        local storage_path = type(relocation) == "table" and relocation.storage_path or nil
        if type(blob_id) ~= "string" or blob_id == "" then return nil, typed(errors.INVALID, "blob_id is required") end
        if type(storage_path) ~= "string" or storage_path == "" then return nil, typed(errors.INVALID, "blob storage_path is required") end

        local rows, read_err = tx:query([[SELECT b.storage_id, b.storage_path
            FROM kickside_upload_artifact_blobs b
            JOIN kickside_upload_artifacts a ON a.blob_id=b.blob_id
            WHERE b.blob_id=$1 AND a.upload_id=$2 LIMIT 1]], { blob_id, upload_id })
        if read_err then return nil, read_err end
        if not rows or not rows[1] then
            return nil, typed(errors.NOT_FOUND, "artifact blob not found for upload")
        end

        local old = { blob_id = blob_id, storage_id = rows[1].storage_id, storage_path = rows[1].storage_path }
        local result, update_err = sql.builder.update("kickside_upload_artifact_blobs")
            :set("storage_path", storage_path)
            :set("updated_at", now())
            :where("blob_id = ?", blob_id)
            :run_with(tx)
            :exec()
        if update_err then return nil, update_err end
        if not result or tonumber(result.rows_affected) ~= 1 then
            return nil, typed(errors.NOT_FOUND, "artifact blob not found")
        end
        previous[#previous + 1] = old
    end
    return previous, nil
end

function artifact_content_repo.get_artifact(upload_id, artifact_id)
    if not upload_id or upload_id == "" then return nil, "upload_id is required" end
    if not artifact_id or artifact_id == "" then return nil, "artifact_id is required" end

    local db, err = resources.get_db()
    if err then return nil, err end
    local artifact, artifact_err = load_artifact_by_id(db, artifact_id)
    db:release()
    if artifact_err then return nil, artifact_err end
    if artifact.upload_id ~= upload_id then return nil, missing_artifact_reference("artifact not found for upload") end
    return artifact
end

local function read_stored_bytes(storage_id, storage_path, source, limit)
    local storage, storage_err = resources.get_storage(storage_id)
    if storage_err or not storage then
        return nil, storage_err or "failed to get artifact storage"
    end

    local content, read_err, size
    if limit then
        content, read_err, size = artifact_content_repo.read_prefix(storage, storage_path, limit)
    else
        content, read_err = storage:readfile(storage_path)
    end
    if not read_err and type(content) == "string" then return content, nil, size or #content end

    local message = source == "blob" and "failed to read artifact blob" or "failed to read artifact bytes"
    local failure = read_err and errors.wrap(read_err, message) or typed(errors.INVALID, message)
    local details = failure:details() or {}
    details.artifact_read_source = source
    return nil, errors.new({kind = failure:kind(), message = failure:message(),
        retryable = failure:retryable(), details = details})
end

function artifact_content_repo.read_blob(blob_id, limit)
    local blob, blob_err = artifact_content_repo.get_blob(blob_id)
    if blob_err then return nil, blob_err end
    if not blob then return nil, typed(errors.NOT_FOUND, "artifact blob not found") end
    if type(blob.storage_id) ~= "string" or type(blob.storage_path) ~= "string" then
        return nil, typed(errors.INVALID, "artifact blob storage location is invalid")
    end

    local content, read_err, size = read_stored_bytes(blob.storage_id, blob.storage_path, "blob", limit)
    if read_err then return nil, read_err end
    if limit then blob.size = size end
    return content, nil, blob
end

function artifact_content_repo.resolve_storage(artifact)
    if artifact.blob_id and artifact.blob_id ~= "" then
        return artifact_content_repo.get_blob(artifact.blob_id)
    end
    local locator = artifact.locator
    local storage_id, storage_path
    if artifact_schema.references_original(artifact) then
        local upload, current_err = upload_query_repo.get(artifact.upload_id)
        if current_err then return nil, current_err end
        storage_id, storage_path = locator_storage(upload)
    else
        storage_id, storage_path = locator_storage(locator)
    end
    if not storage_id or not storage_path then
        return nil, typed(errors.INVALID, "artifact has no readable bytes")
    end
    return {
        checksum = artifact.checksum,
        mime_type = artifact.mime_type,
        storage_id = storage_id :: string,
        storage_path = storage_path :: string,
        metadata = artifact.metadata or {},
    }, nil
end

-- Read at most limit bytes and return the full size reported by storage.
-- Local files are streamed and cloud storage applies the limit to its range.
function artifact_content_repo.read_prefix(storage, path, limit)
    local file, open_err, size = storage:open(path, "r", limit)
    if open_err then return nil, open_err end
    if not file then return nil, typed(errors.INTERNAL, "upload storage did not return a read handle") end
    local read_err
    if not size then
        local stat
        stat, read_err = file:stat()
        size = stat and stat.size
    end
    local remaining = math.min(limit, size or 0)
    local chunks = {}
    while not read_err and remaining > 0 do
        local chunk
        chunk, read_err = file:read(math.min(65536, remaining))
        if not read_err then
            if not chunk or #chunk == 0 then
                read_err = typed(errors.INVALID, "artifact ends before its recorded size")
            else
                chunks[#chunks + 1] = chunk
                remaining = remaining - #chunk
            end
        end
    end
    local _, close_err = file:close()
    if read_err or close_err then return nil, read_err or close_err end
    if not size then return nil, typed(errors.INVALID, "artifact size is unavailable") end
    return table.concat(chunks), nil, size
end

function artifact_content_repo.read_artifact_content(upload_id, artifact_id, limit)
    local artifact, artifact_err = artifact_content_repo.get_artifact(upload_id, artifact_id)
    if artifact_err then return nil, artifact_err end

    if artifact.blob_id and artifact.blob_id ~= "" then
        local content, content_err, blob = artifact_content_repo.read_blob(artifact.blob_id, limit)
        if content_err then return nil, content_err end
        return content, nil, blob, artifact
    end

    local location, location_err = artifact_content_repo.resolve_storage(artifact)
    if location_err then return nil, location_err end
    local content, read_err, size = read_stored_bytes(location.storage_id, location.storage_path, "locator", limit)
    if read_err then return nil, read_err end
    location.size = size
    return content, nil, location, artifact
end

return artifact_content_repo
