local test = require("test")
local registry = require("registry")
local funcs = require("funcs")
local fs = require("fs")
local uuid_v4 = require("uuid").v4
local security = require("security")
local json = require("json")
local compress = require("compress")
local sql = require("sql")
local time = require("time")
local errors = require("errors")
local base64 = require("base64")
local hash = require("hash")
local artifact_content_repo = require("artifact_content_repo")
local artifact_parts_repo = require("artifact_parts_repo")
local metadata_sanitizer = require("metadata_sanitizer")
local execution_identity = require("execution_identity")
local upload_record_repo = require("upload_record_repo")
local upload_query_repo = require("upload_query_repo")
local upload_read_model = require("upload_read_model")
local upload_lib = require("upload_lib")
local upload_tokens = require("upload_tokens")
local uploads_events = require("uploads_events")
local upload_types = require("types")
local provision = require("provision")
local pipeline_lib = require("pipeline_lib")
local process_worker = require("process_worker")
local processing_intent_repo = require("processing_intent_repo")
local process_job = require("process_job")
local callback_job = require("callback_job")
local upload_response = require("upload_response")
local processor = require("processor")
local file_provider = require("file_provider")
local IDENTITY_META_KEY = assert(execution_identity.CONTEXT_KEY, "execution_identity.CONTEXT_KEY is required")

local function field(value: any, key: string): any
    if type(value) ~= "table" then return nil end
    return value[key]
end

local function p16(n: number): string
    return string.char(math.floor(n % 256), math.floor(n / 256) % 256)
end

local function p32(n: number): string
    return string.char(math.floor(n % 256), math.floor(n / 256) % 256, math.floor(n / 65536) % 256, math.floor(n / 16777216) % 256)
end

-- Build a minimal zip from { {name, data, method} } where method is 0 (store) or 8
-- (deflate). Mirrors the zip_reader round-trip helper; CRC fields are left zero.
local function build_zip(files: any): string
    local locals = {}
    local centrals = {}
    local offset = 0
    for _, f in ipairs(files) do
        local raw = f.data
        local method = f.method or 0
        local payload = raw
        if method == 8 then
            local enc, err = compress.deflate.encode(raw :: string)
            if err then error("deflate encode failed: " .. tostring(err)) end
            payload = enc
        end
        local fn = f.name
        local lfh = p32(0x04034b50) .. p16(20) .. p16(0) .. p16(method) .. p16(0) .. p16(0)
            .. p32(0) .. p32(#payload) .. p32(#raw) .. p16(#fn) .. p16(0) .. fn .. payload
        local cdh = p32(0x02014b50) .. p16(20) .. p16(20) .. p16(0) .. p16(method) .. p16(0) .. p16(0)
            .. p32(0) .. p32(#payload) .. p32(#raw) .. p16(#fn) .. p16(0) .. p16(0) .. p16(0) .. p16(0)
            .. p32(0) .. p32(offset) .. fn
        locals[#locals + 1] = lfh
        centrals[#centrals + 1] = cdh
        offset = offset + #lfh
    end
    local local_blob = table.concat(locals)
    local central_blob = table.concat(centrals)
    local eocd = p32(0x06054b50) .. p16(0) .. p16(0) .. p16(#files) .. p16(#files)
        .. p32(#central_blob) .. p32(#local_blob) .. p16(0)
    return local_blob .. central_blob .. eocd
end

local function value(entry: any, key: string): any
    if type(entry) ~= "table" then return nil end
    if entry[key] ~= nil then return entry[key] end
    if type(entry.data) == "table" then return entry.data[key] end
    return nil
end

local function meta(entry: any): any
    return type(entry) == "table" and (entry.meta or (entry.data and entry.data.meta)) or nil
end

local function entry(id: string): any
    local found, err = registry.get(id)
    test.is_nil(err)
    test.not_nil(found, id .. " is missing")
    return found
end

local function executor(user_id: string): any
    local actor: any = security.new_actor(user_id, { security_groups = { "app:uploads_test" } })
    local scope: any = security.named_scope("wippy.security:process")
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function seed_user(user_id: string): ()
    local db, db_err = sql.get("app:db")
    test.is_nil(db_err)
    local _, user_err = db:execute([[INSERT INTO app_users
        (user_id, email, full_name, password_hash, status)
        VALUES ($1, $2, $3, $4, 'active') ON CONFLICT (user_id) DO NOTHING]],
        { user_id, user_id .. "@uploads.test", user_id, "test-only" })
    test.is_nil(user_err)
    for _, group_id in ipairs({ "app:uploads_test", "wippy.security:process" }) do
        local _, group_err = db:execute([[INSERT INTO app_user_groups (user_id, group_id)
            VALUES ($1, $2) ON CONFLICT (user_id, group_id) DO NOTHING]], { user_id, group_id })
        test.is_nil(group_err)
    end
    db:release()
end

local function require_integration_schema(): ()
    local last_err: any = nil
    for _ = 1, 100 do
        local db, db_err = sql.get("app:db")
        if db_err or not db then
            last_err = db_err
        else
            local _, core_err = db:query("SELECT max_pruned_seq FROM kickside_thread LIMIT 0")
            local _, users_err = db:query("SELECT auth_generation FROM app_users LIMIT 0")
            db:release()
            if not core_err and not users_err then return end
            last_err = core_err or users_err
        end
        time.sleep("100ms")
    end
    error("upload integration schema did not become ready: " .. tostring(last_err))
end

local function ensure_uploads_component(user_id: string): ()
    seed_user(user_id)
    local actor: any = security.new_actor(user_id, { security_groups = { "app:uploads_test" } })
    local scope: any = security.named_scope("wippy.security:process")
    local ids, err = provision.ensure_user(actor, scope, user_id)
    test.is_nil(err)
    test.is_true(type(ids) == "table")
end

local function upload_metadata(user_id: string, filename: string): any
    seed_user(user_id)
    local row, err = execution_identity.to_row({
        version = execution_identity.VERSION,
        principal = { kind = execution_identity.KIND.USER, id = user_id },
        authorized_by = { kind = execution_identity.KIND.USER, id = user_id },
        captured_at = execution_identity.utc_now(),
    })
    test.is_nil(err)
    return {
        filename = filename,
        [IDENTITY_META_KEY] = { actor_id = row.actor_id, actor_context = row.actor_context },
    }
end

local function actor_context(user_id: string): string
    local row = upload_metadata(user_id, "fixture.txt")[IDENTITY_META_KEY]
    return row.actor_context
end

local function metadata_with_identity(user_id: string, filename: string, metadata: any): any
    local out: any = {}
    if type(metadata) == "table" then
        for k, v in pairs(metadata) do out[k] = v end
    end
    local identity = upload_metadata(user_id, filename)
    out[IDENTITY_META_KEY] = identity[IDENTITY_META_KEY]
    if out.filename == nil then out.filename = filename end
    return out
end

local function client_metadata(filename: string, metadata: any): any
    local out: any = { filename = filename }
    if type(metadata) == "table" then
        for k, v in pairs(metadata) do out[k] = v end
    end
    return out
end

local function upload_as(actor_id: string, bytes: string, filename: string, size: number,
    mime_type: string, storage_id: string?, metadata: any): (any?, any?)
    seed_user(actor_id)
    return executor(actor_id):call("app:admit_upload", {
        action = "upload", actor_id = actor_id, bytes = bytes, filename = filename,
        size = size, mime_type = mime_type, storage_id = storage_id, metadata = metadata,
    })
end

local function complete_as(actor_id: string, upload_id: string, etag: string, metadata: any): (any?, any?)
    seed_user(actor_id)
    return executor(actor_id):call("app:admit_upload", {
        action = "complete", actor_id = actor_id, upload_id = upload_id,
        etag = etag, metadata = metadata,
    })
end

local function create_completed_upload(upload_id: string, user_id: string, mime_type: string, filename: string, size: integer): any
    local upload, upload_err = upload_record_repo.create(
        upload_id,
        user_id,
        size,
        mime_type,
        "app:uploads",
        upload_id .. ".bin",
        "documents",
        { filename = filename },
        "completed"
    )
    test.is_nil(upload_err)
    test.not_nil(upload)
    return upload
end

local function create_completed_upload_with_bytes(upload_id: string, user_id: string, mime_type: string, filename: string, bytes: string, type_id: string?): any
    local storage = fs.get("app:uploads")
    test.not_nil(storage)
    local path = upload_id .. ".bin"
    local ok, write_err = storage:writefile(path, bytes)
    test.is_nil(write_err)
    test.is_true(ok)

    local upload, upload_err = upload_record_repo.create(
        upload_id,
        user_id,
        #bytes,
        mime_type,
        "app:uploads",
        path,
        type_id or "images",
        { filename = filename },
        "completed"
    )
    test.is_nil(upload_err)
    test.not_nil(upload)
    return upload
end

local function storage_has_prefix(storage, prefix: string): boolean
    local iter, state = storage:readdir(".")
    if not iter then error("failed to list upload test storage: " .. tostring(state)) end
    for item in iter, state do
        if type(item.name) == "string" and item.name:sub(1, #prefix) == prefix then
            return true
        end
    end
    return false
end

local function define_tests()
    test.describe("kickside.uploads packaging", function()
        test.before_all(require_integration_schema)
        for _, token_key in ipairs({ "__upload_token", "__upload_tokens" }) do
            test.it("preserves original bytes when " .. token_key .. " is replayed", function()
                local user_id, upload_id = "token-replay-" .. uuid_v4(), uuid_v4()
                local identity = upload_metadata(user_id, "original.txt")[IDENTITY_META_KEY]
                local token, token_err = upload_tokens.pack({
                    upload_id = upload_id, function_id = "app:callback_probe",
                    actor_id = identity.actor_id, actor_context = identity.actor_context,
                })
                test.is_nil(token_err)
                local function metadata()
                    return { [token_key] = token_key == "__upload_tokens" and { token } or token }
                end
                local bytes = "original upload bytes"
                local original, original_err = upload_as(user_id, bytes, "original.txt", #bytes,
                    "text/plain", nil, metadata())
                test.is_nil(original_err)
                test.not_nil(original)
                test.eq(original.uuid, upload_id)
                local storage = assert(fs.get("app:uploads"))
                for _, filename in ipairs({ "replacement.txt", "replacement.bin" }) do
                    local replay, replay_err = upload_as(user_id, "replacement", filename, 11,
                        "text/plain", nil, metadata())
                    local stored, read_err = storage:readfile(original.storage_path)
                    test.is_nil(read_err)
                    test.eq(stored, bytes)
                    test.is_nil(replay)
                    test.not_nil(replay_err)
                    test.eq(replay_err:kind(), errors.CONFLICT)
                    test.contains(tostring(replay_err), "upload already exists")
                end
                local attachment, attachment_err = executor(user_id):call("app:admit_upload", {
                    action = "attachment", bytes = "replacement",
                    attachment = {
                        actor_id = user_id, filename = "replacement.txt", content_type = "text/plain",
                        url = "https://example.com/attachment.txt", metadata = metadata(),
                    },
                })
                test.eq(storage:readfile(original.storage_path), bytes)
                test.is_nil(attachment)
                test.not_nil(attachment_err)
                test.eq(attachment_err:kind(), errors.CONFLICT)
                test.contains(tostring(attachment_err), "upload already exists")
                local unexpected = storage:stat(upload_id .. ".bin")
                test.is_nil(unexpected)
                local unchanged = assert(upload_query_repo.get(upload_id))
                test.eq(unchanged.size, #bytes)
                test.eq(unchanged.metadata.filename, "original.txt")
                test.eq(unchanged.processing_job_id, original.processing_job_id)
            end)
        end

        test.it("keeps the winning blob readable after concurrent same-id writes", function()
            local user_id, upload_id = "concurrent-upload-" .. uuid_v4(), uuid_v4()
            local identity = upload_metadata(user_id, "original.txt")[IDENTITY_META_KEY]
            local token = assert(upload_tokens.pack({
                upload_id = upload_id, function_id = "app:callback_probe",
                actor_id = identity.actor_id, actor_context = identity.actor_context,
            }))
            local result, err = executor(user_id):call("app:admit_upload", {
                action = "concurrent", actor_id = user_id, token = token,
                bytes = { "first upload bytes", "second upload bytes" },
                filename = "original.txt", mime_type = "text/plain",
            })
            test.is_nil(err, tostring(err))
            test.not_nil(result)
            test.is_nil(result.winner.kind)
            test.eq(result.winner.upload.uuid, upload_id)
            test.is_nil(result.loser.upload)
            test.eq(result.loser.kind, errors.CONFLICT)
            test.contains(result.loser.message, "upload already exists")
            test.is_nil(result.read_error)
            test.eq(result.bytes, "first upload bytes")
            local row = assert(upload_query_repo.get(upload_id))
            test.eq(row.storage_path, result.winner.upload.storage_path)
            local artifact, artifact_err = artifact_content_repo.create_artifact({
                upload_id = upload_id, role = "primary", kind = "text", mime_type = "text/plain",
                locator = { type = "upload.original" },
            })
            test.is_nil(artifact_err, tostring(artifact_err))
            local original, read_err = artifact_content_repo.read_artifact_content(upload_id, artifact.artifact_id)
            test.is_nil(read_err, tostring(read_err))
            test.eq(original, result.bytes)
            local db = assert(sql.get("app:db"))
            local rows = assert(db:query("SELECT COUNT(*) AS n FROM kickside_uploads WHERE uuid=$1", {upload_id}))
            db:release()
            test.eq(tonumber(rows[1].n), 1)
        end)

        test.it("rolls presigned completion back with enqueue and preserves retried metadata", function()
            local user_id = "presigned-outage-" .. uuid_v4()
            local upload_id = uuid_v4()
            local path = "presigned-" .. upload_id .. ".txt"
            local _, write_err = assert(fs.get("app:uploads")):writefile(path, string.rep("x", 42))
            test.is_nil(write_err)
            local pending_upload, create_err = upload_record_repo.create(
                upload_id, user_id, 42, "text/plain", "app:uploads", path,
                "text", upload_metadata(user_id, "pending.txt"), "pending")
            test.is_nil(create_err)
            test.not_nil(pending_upload)

            local db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            local _, hide_err = db:execute("ALTER TABLE kickside_job RENAME TO kickside_job_unavailable")
            test.is_nil(hide_err)
            db:release()

            local completed, completion_err = complete_as(user_id, upload_id, "etag-outage",
                client_metadata("pending.txt"))
            local pending, pending_err = upload_query_repo.get(upload_id)
            test.is_nil(pending_err)

            local restore_db, restore_db_err = sql.get("app:db")
            test.is_nil(restore_db_err)
            local _, restore_err = restore_db:execute("ALTER TABLE kickside_job_unavailable RENAME TO kickside_job")
            test.is_nil(restore_err)
            restore_db:release()

            test.is_nil(completed)
            test.not_nil(completion_err)
            test.eq("pending", pending.storage_state)
            test.is_nil(pending.processing_intent_state)
            test.is_nil(pending.metadata.s3_etag)
            local recovered, recover_err = complete_as(user_id, upload_id, "etag-retry", client_metadata("pending.txt"))
            test.is_nil(recover_err)
            test.not_nil(recovered)
            local acknowledged = assert(upload_query_repo.get(upload_id))
            test.eq("acknowledged", acknowledged.processing_intent_state)
            test.not_nil(acknowledged.processing_job_id)
            local repeated, repeat_err = complete_as(user_id, upload_id, "etag-repeated", client_metadata("pending.txt"))
            test.is_nil(repeat_err)
            test.eq(repeated.metadata.s3_etag, "etag-repeated")
            local restored = assert(upload_query_repo.get(upload_id))
            test.eq(acknowledged.processing_job_id, restored.processing_job_id)
        end)

        test.it("complete_presigned_url stores trace on the row and strips metadata", function()
            local user_id = "s3-complete-user-" .. uuid_v4()
            local upload_id = "s3-complete-" .. uuid_v4()
            local trace_context = {
                trace_id = "trace-" .. uuid_v4(),
                run_id = "run-" .. uuid_v4(),
                correlation_key = "upload:complete:" .. uuid_v4(),
            }
            local path = "presigned-" .. upload_id .. ".txt"
            local _, write_err = assert(fs.get("app:uploads")):writefile(path, string.rep("x", 42))
            test.is_nil(write_err)
            local upload, upload_err = upload_record_repo.create(
                upload_id,
                user_id,
                42,
                "text/plain",
                "app:uploads",
                path,
                "text",
                upload_metadata(user_id, "pending.txt"),
                "pending"
            )
            test.is_nil(upload_err)
            test.not_nil(upload)

            local completed, complete_err = complete_as(
                user_id,
                upload_id,
                "etag-complete",
                client_metadata("pending.txt", { title = "Completed", trace_context = trace_context })
            )
            test.is_nil(complete_err)
            test.not_nil(completed)
            test.eq("uploaded", completed.storage_state)
            local persisted, persisted_err = upload_query_repo.get(upload_id)
            test.is_nil(persisted_err)
            test.eq("acknowledged", persisted.processing_intent_state)
            test.not_nil(persisted.processing_job_id)
            test.eq("Completed", completed.metadata.title)
            test.is_nil(completed.metadata.trace_context)
            test.eq(trace_context.trace_id, completed.trace_context.trace_id)
            test.eq(trace_context.run_id, completed.trace_context.run_id)
            test.eq(trace_context.correlation_key, completed.trace_context.correlation_key)
        end)

        test.it("generate_presigned_url validates trace before S3 side effects", function()
            local result, err = upload_lib.generate_presigned_url(
                "s3-invalid-trace-" .. uuid_v4(),
                "bad-trace.txt",
                12,
                "text/plain",
                900,
                { trace_context = "bad" }
            )
            test.is_nil(result)
            test.eq(err:kind(), errors.INVALID)
            test.eq(tostring(err), "trace_context must be an object")
        end)

        test.it("text processor preserves canonical upload identity metadata", function()
            local storage = fs.get("app:uploads")
            test.not_nil(storage)
            local upload_id = "text-meta-" .. uuid_v4()
            local path = upload_id .. ".txt"
            local bytes = "source text"
            local ok, write_err = storage:writefile(path, bytes)
            test.is_nil(write_err)
            test.is_true(ok ~= false)

            local source_url = "https://example.com/source.txt"
            local external_id = "url:" .. source_url
            local upload, upload_err = upload_record_repo.create(
                upload_id,
                "test-user",
                #bytes,
                "text/plain",
                "app:uploads",
                path,
                "text",
                {
                    filename = "source.txt",
                    source = "agent.fetch_url",
                    source_url = source_url,
                    external_id = external_id,
                    external_version = "v1",
                    __upload_token = "do-not-store",
                    source_ref = {
                        kind = "url",
                        origin = "agent.fetch_url",
                        source_url = source_url,
                        external_id = external_id,
                    },
                },
                "uploaded"
            )
            test.is_nil(upload_err)
            test.not_nil(upload)

            local exec = funcs.new()
            local result, call_err = exec:call("kickside.uploads.text:processor", {
                upload_id = upload_id,
                storage_id = "app:uploads",
                storage_path = path,
                mime_type = "text/plain",
                size = 11,
                metadata = {
                    filename = "source.txt",
                    source = "agent.fetch_url",
                    source_url = source_url,
                    external_id = external_id,
                    external_version = "v1",
                    __upload_token = "do-not-store",
                    source_ref = {
                        kind = "url",
                        origin = "agent.fetch_url",
                        source_url = source_url,
                        external_id = external_id,
                    },
                },
            })
            test.is_nil(call_err)
            test.is_true(result.success, "text processor failed")

            local primary, primary_err = artifact_parts_repo.read_primary_content(upload_id)
            test.is_nil(primary_err)
            test.not_nil(primary)
            test.eq(bytes, primary.content)
            test.eq("text/plain", primary.mime_type)
            test.not_nil(primary.artifact)
            test.eq("primary", primary.artifact.role)
            test.eq("upload.original", (primary.artifact.locator or {}).type)

            local metadata = primary.metadata or {}
            test.eq("agent.fetch_url", metadata.source)
            test.eq(source_url, metadata.source_url)
            test.eq(external_id, metadata.external_id)
            test.eq("v1", metadata.external_version)
            local source_ref = metadata.source_ref or {}
            test.eq("url", source_ref.kind)
            test.eq(source_url, source_ref.source_url)
            test.eq("text/plain", metadata.original_mime_type)
            test.eq("source.txt", metadata.original_filename)
            test.eq(nil, metadata.__upload_token)
        end)

    end)
end
local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
