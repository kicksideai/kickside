local test = require("test")
local uuid = require("uuid")
local security = require("security")
local funcs = require("funcs")
local contract = require("contract")
local provision = require("provision")
local records = require("records")
local query = require("query")
local types = require("types")
local sql = require("sql")
local json = require("json")
local fs = require("fs")
local hash = require("hash")
local time = require("time")
local channel = require("channel")
local artifacts_repo = require("artifacts")
local component_assets = require("component_assets")

local function run_as(id, target, upload_id, args)
    local actor = security.new_actor(id, { security_groups = { "app:uploads_test" } })
    local scope = security.named_scope("wippy.security:process")
    if target == "kickside.uploads.binding:get_info_func" or target == "kickside.uploads.binding:get_content_func" then
        local provider, open_err = assert(contract.get("kickside.contract:content_provider"))
            :with_actor(actor):with_scope(scope):with_context({upload_id = upload_id})
            :open("kickside.uploads:content_provider")
        if open_err then return nil, open_err end
        if target == "kickside.uploads.binding:get_info_func" then return provider:get_info(args or {}) end
        return provider:get_content(args or {})
    end
    return funcs.new():with_actor(actor):with_scope(scope):with_context({ upload_id = upload_id }):call(target, args or {})
end

local function component_copy_fixture()
    local owner = uuid.v4()
    local db = assert(sql.get("app:db"))
    assert(db:execute([[INSERT INTO app_users (user_id,email,full_name,password_hash,status)
        VALUES ($1,$2,$1,'test-only','active')]], {owner, owner .. "@uploads.test"}))
    for _, group_id in ipairs({"app:uploads_test", "wippy.security:process"}) do
        assert(db:execute("INSERT INTO app_user_groups (user_id,group_id) VALUES ($1,$2)", {owner, group_id}))
    end
    db:release()
    local actor = security.new_actor(owner, {security_groups = {"app:uploads_test"}})
    local scope = security.named_scope("wippy.security:process")
    assert(provision.ensure_user(actor, scope, owner))
    local source = uuid.v4()
    local component_id = assert(types.component_id_for_owner(owner))
    local storage = assert(fs.get("app:uploads"))
    local digest = assert(hash.sha256("bytes"))
    assert(storage:writefile(source, "bytes"))
    assert(records.create(source, owner, 5, "text/plain", "app:uploads", source, "kickside.uploads:types.generic",
        {filename = "file.txt"}, "completed", digest))
    return {owner = owner, actor = actor, scope = scope, source = source, digest = digest,
        component_id = component_id, owner_key = types.component_owner_key(component_id), storage = storage}
end

local function check_exists(expected: boolean, exists: boolean?, err: error?)
    test.is_nil(err, tostring(err))
    test.eq(exists, expected)
end

local function staged_copy(fixture, deadline_ms: integer, storage_id: string?)
    local version, path = uuid.v4(), uuid.v4()
    local metadata = {filename = "file.txt", _component_owner_impl = types.IMPL,
        _component_write_until_ms = deadline_ms}
    local backend = storage_id or "app:uploads"
    assert(records.create(version, fixture.owner_key, 5, "text/plain", backend, path,
        "kickside.uploads:types.generic", metadata, types.ASSET_STAGING, fixture.digest))
    local writer = assert(records.open_component_upload(version, fixture.owner_key, path, assert(fs.get(backend))))
    return version, path, writer, metadata
end

local function adoption_request(fixture, version: string)
    return {upload_id = fixture.source, component_id = fixture.component_id, version_id = version,
        lease_until = time.now():utc():add(60 * time.SECOND):format(time.RFC3339)}
end

local function verify_copy(fixture, version: string)
    local raw = assert(run_as(fixture.owner, "app:upload_raw_probe", version))
    test.eq(raw.status, 200)
    test.eq(raw.body, "bytes")
    return assert(query.get(version)).storage_path
end

return { run = test.run_cases(function()
    test.describe("Shared upload access", function()
        test.it("copies a proven completed upload for a component independently of the uploader", function()
            local fixture = component_copy_fixture()
            local version = uuid.v4()
            local request = {upload_id = fixture.source, component_id = fixture.component_id, version_id = version,
                owner_impl = types.IMPL, lease_ms = time.now():unix_nano() // 1000000 + 60000, max_bytes = 5}
            local unproven, unproven_err = component_assets.copy_completed_upload(request, nil)
            test.is_nil(unproven)
            test.eq(unproven_err:details().code, "invalid_asset_request")
            local denied, denied_err = component_assets.copy_completed_upload(request, function() return false, nil end)
            test.is_nil(denied)
            test.eq(denied_err:details().code, "upload_source_denied")
            local _, missing = query.get(version)
            test.is_true(errors.is(missing, errors.NOT_FOUND))

            local function proven(source)
                test.eq(source.filename, "file.txt")
                test.eq(source.mime_type, "text/plain")
                test.is_nil(source.storage_path)
                test.is_nil(source.bytes)
                return true, nil
            end
            request.max_bytes = 4
            local large, large_err = component_assets.copy_completed_upload(request, proven)
            test.is_nil(large)
            test.eq(large_err:details().code, "asset_too_large")
            request.max_bytes = 5
            local copied, err = component_assets.copy_completed_upload(request, proven)
            test.is_nil(err, tostring(err))
            test.eq(copied.upload_id, version)
            local path = verify_copy(fixture, version)
            test.eq(assert(component_assets.copy_completed_upload(request, proven)).upload_id, version)
            test.eq(verify_copy(fixture, version), path)
        end)

        for _, code in ipairs({"transcriber_missing", "transcriber_unavailable"}) do
            test.it("copies audio without text for a component after " .. code, function()
                local fixture = component_copy_fixture()
                local source, version = uuid.v4(), uuid.v4()
                assert(fixture.storage:writefile(source, "bytes"))
                -- another uploader, so the same bytes make a record of their own
                assert(records.create(source, uuid.v4(), 5, "audio/wav", "app:uploads", source,
                    "kickside.uploads:types.generic", {filename = "call.wav", asr_error = code}, "completed",
                    fixture.digest))
                local copied, err = component_assets.copy_completed_upload({upload_id = source,
                    component_id = fixture.component_id, version_id = version, owner_impl = types.IMPL,
                    lease_ms = time.now():unix_nano() // 1000000 + 60000, max_bytes = 5},
                    function() return true, nil end)
                test.is_nil(err, tostring(err))
                test.eq(copied.upload_id, version)
                verify_copy(fixture, version)
            end)
        end

        for code, sentence in pairs({
            transcriber_missing = "This audio has no text because no transcriber is installed. "
                .. "An administrator can add one in System > Modules. Then upload the file again.",
            transcriber_unavailable = "This audio has no text because the transcriber could not be started. "
                .. "An administrator can check it in System > Modules. Then upload the file again.",
        }) do
            test.it("tells a reader why audio has no text after " .. code, function()
                local fixture = component_copy_fixture()
                local function audio(metadata)
                    local id = uuid.v4()
                    assert(fixture.storage:writefile(id, "bytes"))
                    assert(records.create(id, fixture.owner, 5, "audio/wav", "app:uploads", id,
                        "kickside.uploads:types.generic", metadata, "completed"))
                    return id
                end
                local silent = audio({filename = "call.wav", asr_error = code})
                local content = assert(run_as(fixture.owner, "kickside.uploads.binding:get_content_func", silent))
                test.eq(content.content, "bytes")
                test.eq(content.missing_text_reason, sentence)
                local original = assert(run_as(fixture.owner, "kickside.uploads.binding:get_content_func", silent,
                    {format = "raw"}))
                test.is_nil(original.missing_text_reason)
                local viewed = assert(run_as(fixture.owner, "kickside.uploads.traits:view_files", silent,
                    {upload_ids = {silent}}))
                test.eq(viewed.files[1].missing_text_reason, sentence)
                local ordinary = assert(run_as(fixture.owner, "kickside.uploads.binding:get_content_func",
                    audio({filename = "plain.wav"})))
                test.is_nil(ordinary.missing_text_reason)
            end)
        end

        test.it("tells a reader why an image or a document has no text, and only while it has none", function()
            local sentence = "No text was read from this file because no model is set up for reading images. "
                .. "An administrator can add one in System > Models. Then upload the file again."
            local fixture = component_copy_fixture()
            local function read(mime, filename, metadata, artifact)
                local id = uuid.v4()
                assert(fixture.storage:writefile(id, "bytes"))
                metadata.filename = filename
                assert(records.create(id, fixture.owner, 5, mime, "app:uploads", id,
                    "kickside.uploads:types.generic", metadata, "completed"))
                if artifact then
                    artifact.upload_id, artifact.role, artifact.storage_id = id, "primary", "app:uploads"
                    assert(artifacts.create_artifact(artifact))
                end
                local content = assert(run_as(fixture.owner, "kickside.uploads.binding:get_content_func", id))
                local viewed = assert(run_as(fixture.owner, "kickside.uploads.traits:view_files", id,
                    {upload_ids = {id}}))
                test.eq(viewed.files[1].missing_text_reason, content.missing_text_reason)
                return content.missing_text_reason
            end
            local function unread() return {ocr_error = "model_missing", _missing_text = "model_missing"} end
            test.eq(read("image/png", "scan.png", unread()), sentence)
            test.eq(read("image/png", "stored.png", unread(),
                {kind = "image", mime_type = "image/png", content = "bytes"}), sentence)
            test.eq(read("application/pdf", "blank.pdf", unread(),
                {kind = "markdown", mime_type = "text/markdown", content = " \n"}), sentence)
            test.is_nil(read("application/pdf", "typed.pdf", {ocr_error = "model_missing"},
                {kind = "markdown", mime_type = "text/markdown", content = "Text layer"}))
        end)

        test.it("re-adopts an expired stage at the same version and fences the stale writer", function()
            local fixture = component_copy_fixture()
            local active_ms = time.now():unix_nano() // 1000000 + 60000
            local version, old_path, stale_writer, metadata = staged_copy(fixture, active_ms)
            local request = adoption_request(fixture, version)
            local adopted, active_err = run_as(fixture.owner, "kickside.uploads:adopt_component_upload", fixture.source, request)
            test.is_nil(adopted)
            test.is_true(errors.is(active_err, errors.CONFLICT) and active_err:retryable(), tostring(active_err))
            test.eq(assert(query.get(version)).storage_path, old_path)
            check_exists(true, fixture.storage:exists(old_path))
            test.eq(assert(run_as(fixture.owner, "app:upload_raw_probe", version)).status, 404)

            metadata._component_write_until_ms = 0
            local db = assert(sql.get("app:db"))
            assert(db:execute("UPDATE kickside_uploads SET metadata = $1 WHERE uuid = $2", {json.encode(metadata), version}))
            db:release()

            local executor = funcs.new():with_actor(fixture.actor):with_scope(fixture.scope)
            local pending = {}
            for i = 1, 2 do
                pending[i] = assert(executor:async("kickside.uploads:adopt_component_upload", request))
            end
            local completed = 0
            for _, task in ipairs(pending) do
                local response = task:response()
                local selected = channel.select({response:case_receive(), time.after("10s"):case_receive()})
                test.eq(selected.channel, response, "component adoption timed out")
                local result, err = task:result()
                if result then
                    local receipt = result:data()
                    test.eq(receipt.upload_id, version)
                    completed = completed + 1
                else
                    test.is_true(errors.is(err, errors.CONFLICT) and err:retryable(), tostring(err))
                end
            end
            test.is_true(completed > 0, "at least one expired-stage adoption must succeed")
            local new_path = verify_copy(fixture, version)
            test.is_true(new_path ~= old_path)
            check_exists(false, fixture.storage:exists(old_path))
            local stale_fence = records.fence_component_reap(version, fixture.owner_key, old_path, "app:uploads")
            test.is_true(errors.is(stale_fence, errors.NOT_FOUND), tostring(stale_fence))
            local current_db = assert(sql.get("app:db"))
            local current = assert(current_db:query("SELECT delete_fence FROM kickside_uploads WHERE uuid = $1", {version}))
            current_db:release()
            test.eq(current[1].delete_fence, 0)

            assert(stale_writer:write("late bytes"))
            assert(stale_writer:close())
            check_exists(false, fixture.storage:exists(old_path))
            local stale_completed, stale_err = records.complete_component_upload(version, fixture.owner_key, old_path)
            test.is_nil(stale_err, tostring(stale_err))
            test.is_false(stale_completed)
            local replay = assert(run_as(fixture.owner, "kickside.uploads:adopt_component_upload", fixture.source, request))
            test.eq(replay.upload_id, version)
            test.eq(verify_copy(fixture, version), new_path)
            local reaped = assert(run_as(fixture.owner, "kickside.uploads:reap_component_upload", version,
                {component_id = fixture.component_id, version_id = version, owner_impl = types.IMPL}))
            test.is_true(reaped.deleted)
            check_exists(false, fixture.storage:exists(new_path))
        end)

        test.it("recovers each interrupted write on the original backend", function()
            local backend = "app:other_uploads"
            local storage = assert(fs.get(backend))
            for _, phase in ipairs({"before unlink", "after unlink", "after rotation"}) do
                local fixture = component_copy_fixture()
                local version, old_path, stale_writer, metadata = staged_copy(fixture, 0, backend)
                assert(stale_writer:write("old"))
                assert(stale_writer:close())
                local previous = {storage_id = backend, storage_path = old_path}
                assert(records.hold_component_retirement(version, fixture.owner_key, previous))
                local durable = assert(query.get(version))
                test.eq(durable.storage_id, backend)
                test.eq(durable.storage_path, old_path)
                test.eq(durable.storage_state, types.ASSET_COLLECTING)
                test.eq(assert(run_as(fixture.owner, "app:upload_raw_probe", version)).status, 404)
                local reopened = records.open_component_upload(version, fixture.owner_key, old_path, storage)
                test.is_nil(reopened)
                local stale_completed, stale_err = records.complete_component_upload(version, fixture.owner_key, old_path)
                test.is_nil(stale_err, tostring(stale_err))
                test.is_false(stale_completed)
                local interrupted_path
                if phase ~= "before unlink" then assert(storage:remove(old_path)) end
                if phase == "after rotation" then
                    interrupted_path = uuid.v4()
                    assert(records.renew_component_upload(version, fixture.owner_key, previous, interrupted_path, metadata))
                    assert(storage:writefile(interrupted_path, "partial"))
                end

                local request = adoption_request(fixture, version)
                local recovered = assert(run_as(fixture.owner, "kickside.uploads:adopt_component_upload", fixture.source, request))
                test.eq(recovered.upload_id, version)
                local path = verify_copy(fixture, version)
                test.is_true(path ~= old_path and path ~= interrupted_path)
                check_exists(false, storage:exists(old_path))
                if interrupted_path then check_exists(false, storage:exists(interrupted_path)) end
                test.eq(assert(storage:readfile(path)), "bytes")
                check_exists(false, fixture.storage:exists(path))
                test.eq(assert(query.get(version)).storage_id, backend)
            end
        end)

        test.it("preserves a staged copy that completes before retirement", function()
            local fixture = component_copy_fixture()
            local version, path, writer = staged_copy(fixture, 0)
            assert(writer:write("bytes"))
            assert(writer:close())
            local previous = {storage_id = "app:uploads", storage_path = path}
            -- A publisher that already passed its clock check can win the row lock.
            assert(records.complete_component_upload(version, fixture.owner_key, path))
            local held, err = records.hold_component_retirement(version, fixture.owner_key, previous)
            test.is_nil(err, tostring(err))
            test.is_false(held)
            local replay = assert(run_as(fixture.owner, "kickside.uploads:adopt_component_upload",
                fixture.source, adoption_request(fixture, version)))
            test.eq(replay.upload_id, version)
            test.eq(verify_copy(fixture, version), path)
        end)

        test.it("collects interrupted reaps without renewing them", function()
            for _, state in ipairs({"legacy collecting", "fenced staging", "fenced collecting", "reap wins retirement"}) do
                local fixture = component_copy_fixture()
                local version, path, writer, metadata = staged_copy(fixture, 0)
                assert(writer:write("old"))
                assert(writer:close())
                local previous = {storage_id = "app:uploads", storage_path = path}
                if state == "legacy collecting" then
                    local db = assert(sql.get("app:db"))
                    assert(db:execute("UPDATE kickside_uploads SET storage_state = $1 WHERE uuid = $2",
                        {types.ASSET_COLLECTING, version}))
                    db:release()
                elseif state == "fenced staging" then
                    assert(records.fence_delete(version))
                else
                    if state == "reap wins retirement" then
                        assert(records.hold_component_retirement(version, fixture.owner_key, previous))
                    end
                    assert(not records.fence_component_reap(version, fixture.owner_key, path, previous.storage_id))
                end
                local renewed, renew_err = records.renew_component_upload(version, fixture.owner_key, previous, uuid.v4(), metadata)
                test.is_nil(renew_err, tostring(renew_err))
                test.is_false(renewed)
                local adopted, adopt_err = run_as(fixture.owner, "kickside.uploads:adopt_component_upload",
                    fixture.source, adoption_request(fixture, version))
                test.is_nil(adopted)
                test.is_true(errors.is(adopt_err, errors.CONFLICT) and adopt_err:retryable(), tostring(adopt_err))
                test.eq(assert(fixture.storage:readfile(path)), "old")
                local reaped = assert(run_as(fixture.owner, "kickside.uploads:reap_component_upload", version,
                    {component_id = fixture.component_id, version_id = version, owner_impl = types.IMPL}))
                test.is_true(reaped.deleted)
                check_exists(false, fixture.storage:exists(path))
            end
        end)

        test.it("READ grants expose the owner's upload and revocation removes access", function()
            local owner, reader, stranger = uuid.v4(), uuid.v4(), uuid.v4()
            local db = assert(sql.get("app:db"))
            local _, user_err = db:execute([[INSERT INTO app_users
                (user_id,email,full_name,password_hash,status)
                VALUES ($1,$2,$1,'test-only','active')]], { owner, owner .. "@uploads.test" })
            test.is_nil(user_err, tostring(user_err))
            for _, group_id in ipairs({ "app:uploads_test", "wippy.security:process" }) do
                local _, group_err = db:execute([[INSERT INTO app_user_groups (user_id,group_id)
                    VALUES ($1,$2)]], { owner, group_id })
                test.is_nil(group_err, tostring(group_err))
            end
            db:release()
            local actor = security.new_actor(owner, { security_groups = { "app:uploads_test" } })
            local _, provision_err = provision.ensure_user(actor, security.named_scope("wippy.security:process"), owner)
            test.is_nil(provision_err, tostring(provision_err))
            local component_id = types.component_id_for_owner(owner)
            local id = uuid.v4()
            local storage = assert(fs.get("app:uploads"))
            local _, stored_err = storage:writefile(id, "bytes")
            test.is_nil(stored_err, tostring(stored_err))
            local frozen, frozen_err = run_as(owner, "app:upload_identity_probe", id)
            test.is_nil(frozen_err, tostring(frozen_err))
            local _, create_err = records.create(id, owner, 5, "text/plain", "app:uploads", id, "kickside.uploads:types.generic", { _execution_identity = frozen, filename = "notes.txt" }, "completed")
            test.is_nil(create_err, tostring(create_err))
            local owned, owner_err = run_as(owner, "app:upload_read_probe", id)
            test.is_nil(owner_err, tostring(owner_err))
            test.eq(owned.status, 200)
            test.eq("/uploads/" .. id, owned.body.upload.view_url)
            test.eq("/api/v1/uploads/" .. id .. "/raw", owned.body.upload.raw_url)
            local grant, grant_err = run_as(owner, "kickside.component.binding:grant_subtree_func", id, {
                root_component_id = component_id, subject = { subject_id = reader, subject_type = "user" }, access_mask = 1 })
            test.is_nil(grant_err, tostring(grant_err))
            test.is_true(grant.success, grant.error)
            local shared, shared_err = run_as(reader, "app:upload_read_probe", id)
            test.is_nil(shared_err, tostring(shared_err))
            test.eq(shared.status, 200)
            test.eq(shared.body.component_id, component_id)
            test.eq(shared.body.upload.uuid, id)
            test.eq("/uploads/" .. id, shared.body.upload.view_url)
            local artifacts, artifacts_err = run_as(reader, "app:upload_artifacts_probe", id)
            test.is_nil(artifacts_err, tostring(artifacts_err))
            test.eq(artifacts.status, 200)
            local raw, raw_err = run_as(reader, "app:upload_raw_probe", id)
            test.is_nil(raw_err, tostring(raw_err))
            test.eq(raw.status, 200)
            test.eq(raw.body, "bytes")
            local remote_path = "s3://app:objects/" .. id .. ".pdf"
            local remote_db = assert(sql.get("app:db"))
            assert(remote_db:execute("UPDATE kickside_uploads SET storage_path=$1 WHERE uuid=$2", {remote_path, id}))
            remote_db:release()
            local artifact = assert(artifacts_repo.create_artifact({upload_id = id, kind = "image", role = "part",
                mime_type = "image/png", label = "page.png", locator = {type = "storage", storage_id = "app:uploads", storage_path = "s3://app:objects/page.png"}}))
            local source = assert(artifacts_repo.create_artifact({upload_id = id, kind = "document", role = "part",
                mime_type = "application/pdf", label = "source.pdf", locator = {type = "upload.original", storage_id = "app:uploads", storage_path = id}}))
            local blob = assert(artifacts_repo.create_artifact({upload_id = id, kind = "image", role = "part",
                mime_type = "image/png", label = "blob.png", content = "image bytes"}))
            local stored_blob = assert(artifacts_repo.get_blob(blob.blob_id))
            local blob_db = assert(sql.get("app:db"))
            assert(blob_db:execute("UPDATE kickside_upload_artifact_blobs SET storage_path=$1 WHERE blob_id=$2",
                {"s3://app:objects/blob.png", blob.blob_id}))
            blob_db:release()
            for _, who in ipairs({owner, reader}) do
                local remote = assert(run_as(who, "app:upload_read_probe", id))
                test.eq(200, remote.status)
                test.eq("/uploads/" .. id, remote.body.upload.view_url)
                test.eq("https://objects.example/" .. id .. ".pdf?expiration=900", remote.body.upload.raw_url)
                local remote_artifacts = assert(run_as(who, "app:upload_artifacts_probe", id))
                test.eq(200, remote_artifacts.status)
                local urls = {}
                for _, item in ipairs(remote_artifacts.body.artifacts) do urls[item.artifact_id] = item.raw_url end
                test.eq("https://objects.example/page.png?expiration=900", urls[artifact.artifact_id])
                test.eq("https://objects.example/" .. id .. ".pdf?expiration=900", urls[source.artifact_id])
                test.eq("https://objects.example/blob.png?expiration=900", urls[blob.artifact_id])
            end
            local listed = assert(run_as(owner, "app:signed_upload_list_probe", id))
            test.eq(200, listed.status)
            test.eq("/uploads/" .. id, listed.body.uploads[1].view_url)
            test.eq("https://objects.example/" .. id .. ".pdf?expiration=900", listed.body.uploads[1].raw_url)
            local private = assert(run_as(stranger, "app:upload_read_probe", id))
            test.is_true(private.status == 403 or private.status == 404)
            test.is_nil(private.body.upload)
            local private_list = assert(run_as(stranger, "app:signed_upload_list_probe", id))
            test.eq(200, private_list.status)
            test.eq(0, #private_list.body.uploads)
            local private_artifacts = assert(run_as(stranger, "app:upload_artifacts_probe", id))
            test.is_true(private_artifacts.status == 403 or private_artifacts.status == 404)
            test.is_nil(private_artifacts.body.artifacts)
            local restored = assert(sql.get("app:db"))
            assert(restored:execute("UPDATE kickside_uploads SET storage_path=$1 WHERE uuid=$2", {id, id}))
            restored:release()
                local extracted = assert(artifacts_repo.create_artifact({
                    upload_id = id,
                    kind = "markdown",
                    role = "primary",
                    mime_type = "text/markdown",
                    label = "extracted.md",
                    content = "Derived document text",
                    metadata = { filename = "extracted.md", original_size = 5 },
                }))
                local extracted_blob = assert(artifacts_repo.get_blob(extracted.blob_id))
                for _, who in ipairs({ owner, reader }) do
                    local info, info_err = run_as(who, "kickside.uploads.binding:get_info_func", id, { format = "raw" })
                    test.is_nil(info_err, tostring(info_err))
                    test.eq(info.filename, "notes.txt")
                    test.eq(info.size, 5)
                    test.eq(info.content_type, "text/plain")
                    test.is_nil(info.artifact_id)
                    local extracted_info, extracted_info_err = run_as(who, "kickside.uploads.binding:get_info_func", id)
                    test.is_nil(extracted_info_err, tostring(extracted_info_err))
                    test.eq(extracted_info.filename, "extracted.md")
                    test.eq(extracted_info.content_type, "text/markdown")
                    test.eq(extracted_info.size, #"Derived document text")
                    test.eq(extracted_info.artifact_id, extracted.artifact_id)
                    local content, content_err = run_as(who, "kickside.uploads.binding:get_content_func", id)
                    test.is_nil(content_err, tostring(content_err))
                    test.eq(content.content, "Derived document text")
                    local original, original_err =
                        run_as(who, "kickside.uploads.binding:get_content_func", id, { format = "raw" })
                    test.is_nil(original_err, tostring(original_err))
                    test.eq(original.content, "bytes")
                    test.eq(original.content_type, "text/plain")
                    test.eq(original.size, 5)
                end
            local version = uuid.v4()
            local lease = time.now():utc():add(60 * time.SECOND)
            local request = {upload_id = id, component_id = component_id, version_id = version,
                lease_until = lease:format(time.RFC3339)}
            local mismatched = assert(sql.get("app:db"))
            assert(mismatched:execute("UPDATE kickside_uploads SET content_sha256=$1 WHERE uuid=$2", {hash.sha256("other"), id}))
            local no_copy, digest_err = run_as(owner, "kickside.uploads:adopt_component_upload", id, request)
            test.is_nil(no_copy)
            test.eq(digest_err:details().code, "upload_checksum_mismatch")
            assert(mismatched:execute("UPDATE kickside_uploads SET content_sha256=$1 WHERE uuid=$2", {hash.sha256("bytes"), id}))
            mismatched:release()
            local adopted, adopt_err = run_as(owner, "kickside.uploads:adopt_component_upload", id, request)
            test.is_nil(adopt_err, tostring(adopt_err))
            test.eq(adopted.upload_id, version)
            local media = assert(run_as(reader, "kickside.uploads.binding:get_info_func", version, { format = "raw" }))
            test.eq(media.source_ref.component_id, component_id)
            test.eq(media.size, 5)
            test.eq(media.content_type, "text/plain")
            local checksum = assert(hash.sha256("bytes"))
            test.eq(media.checksum, checksum)
            local replay = assert(run_as(owner, "kickside.uploads:adopt_component_upload", id, request))
            test.eq(replay.upload_id, version)
            local metadata = assert(run_as(reader, "app:upload_read_probe", version))
            test.eq(metadata.status, 200)
            test.eq(metadata.body.upload.raw_url, "/api/v1/uploads/" .. version .. "/raw")
            local content = assert(run_as(reader, "kickside.uploads.binding:get_content_func", version, { format = "raw" }))
            test.eq(content.content, "bytes")
            test.eq(assert(run_as(reader, "app:upload_raw_probe", version)).body, "bytes")
            local foreign_writer = assert(run_as(owner, "kickside.component.binding:grant_subtree_func", id, {
                root_component_id = component_id, subject = {subject_id = stranger, subject_type = "user"}, access_mask = 2,
            }))
            test.is_true(foreign_writer.success)
            local _, foreign_err = run_as(stranger, "kickside.uploads:adopt_component_upload", id, request)
            test.is_true(errors.is(foreign_err, errors.PERMISSION_DENIED), tostring(foreign_err))
            local _, wrong_owner = run_as(owner, "kickside.uploads:reap_component_upload", version,
                {component_id = uuid.v4(), version_id = version, owner_impl = types.IMPL})
            test.is_true(errors.is(wrong_owner, errors.PERMISSION_DENIED))
            local rejected = assert(run_as(owner, "app:upload_delete_probe", version))
            test.eq(rejected.status, 403)
            local rejected_reap = assert(run_as(owner, "kickside.uploads.binding:get_info_func", version, {format = "raw"}))
            test.eq(rejected_reap.checksum, media.checksum)
            local denied_info, denied_info_err = run_as(stranger, "kickside.uploads.binding:get_info_func", id)
            test.is_nil(denied_info)
            test.is_true(errors.is(denied_info_err, errors.PERMISSION_DENIED))
            local denied_content, denied_content_err = run_as(stranger, "kickside.uploads.binding:get_content_func", id)
            test.is_nil(denied_content)
            test.is_true(errors.is(denied_content_err, errors.PERMISSION_DENIED))
            assert(storage:remove(extracted_blob.storage_path))
            assert(storage:remove(stored_blob.storage_path))
            local cleanup = assert(sql.get("app:db"))
            assert(cleanup:execute("DELETE FROM kickside_upload_artifacts WHERE upload_id=$1", {id}))
            assert(cleanup:execute("DELETE FROM kickside_upload_artifact_blobs WHERE blob_id=$1", {blob.blob_id}))
            cleanup:release()
            local direct, direct_err = run_as(reader, "kickside.uploads:delete_owned", id, { upload_id = id })
            test.is_nil(direct)
            test.not_nil(direct_err)
            local no_delete, no_delete_err = run_as(reader, "app:upload_delete_probe", id)
            test.is_nil(no_delete_err, tostring(no_delete_err))
            test.eq(no_delete.status, 403)
            local hidden, hidden_err = run_as(stranger, "app:upload_read_probe", id)
            test.is_nil(hidden_err, tostring(hidden_err))
            test.is_true(hidden.status == 403 or hidden.status == 404)
            test.is_nil(hidden.body.upload)
            local revoked, revoke_err = run_as(owner, "kickside.component.binding:revoke_subtree_func", id, {
                root_component_id = component_id, subject = { subject_id = reader, subject_type = "user" } })
            test.is_nil(revoke_err, tostring(revoke_err))
            test.is_true(revoked.success, revoked.error)
            local no_asset, no_asset_err = run_as(reader, "kickside.uploads.binding:get_info_func", version, {format = "raw"})
            test.is_nil(no_asset)
            test.is_true(errors.is(no_asset_err, errors.PERMISSION_DENIED), tostring(no_asset_err))
            local no_bytes, bytes_err = run_as(reader, "kickside.uploads.binding:get_content_func", version, {format = "raw"})
            test.is_nil(no_bytes)
            test.is_true(errors.is(bytes_err, errors.PERMISSION_DENIED), tostring(bytes_err))
            local no_download = assert(run_as(reader, "app:upload_raw_probe", version))
            test.eq(no_download.status, 403)
            local no_metadata = assert(run_as(reader, "app:upload_read_probe", version))
            test.eq(no_metadata.status, 403)
            test.is_nil(no_metadata.body.upload)
            local version_row = assert(query.get(version))
            local exists, exists_err = storage:exists(version_row.storage_path)
            test.is_nil(exists_err)
            test.is_true(exists)
            local reap_args = {component_id = component_id, version_id = version, owner_impl = types.IMPL}
            local reaped = assert(run_as(owner, "kickside.uploads:reap_component_upload", version, reap_args))
            test.is_true(reaped.deleted)
            local still_exists, check_err = storage:exists(version_row.storage_path)
            test.is_nil(check_err)
            test.is_false(still_exists)
            test.is_false(assert(run_as(owner, "kickside.uploads:reap_component_upload", version, reap_args)).deleted)
            local incomplete = uuid.v4()
            assert(records.create(incomplete, types.component_owner_key(component_id), 5, "text/plain",
                "app:uploads", incomplete, "kickside.uploads:types.generic",
                {filename = "pending.txt", _component_owner_impl = types.IMPL,
                    _component_write_until_ms = lease:unix_nano() // 1000000}, types.ASSET_STAGING, hash.sha256("bytes")))
            local live_writer = assert(records.open_component_upload(
                incomplete, types.component_owner_key(component_id), incomplete, storage))
            local unpublished, unpublished_err = run_as(owner, "kickside.uploads.binding:get_info_func", incomplete)
            test.is_nil(unpublished)
            test.is_true(errors.is(unpublished_err, errors.NOT_FOUND), tostring(unpublished_err))
            test.eq(assert(run_as(owner, "app:upload_raw_probe", incomplete)).status, 404)
            local wrong_kind, wrong_kind_err = run_as(owner, "kickside.uploads:reap_component_upload", incomplete,
                {component_id = component_id, version_id = incomplete, owner_impl = "app:other"})
            test.is_nil(wrong_kind)
            test.is_true(errors.is(wrong_kind_err, errors.PERMISSION_DENIED), tostring(wrong_kind_err))
            local pending_args = {component_id = component_id, version_id = incomplete, owner_impl = types.IMPL}
            local pending, pending_err = run_as(owner, "kickside.uploads:reap_component_upload", incomplete, pending_args)
            test.is_nil(pending)
            test.is_true(errors.is(pending_err, errors.CONFLICT), tostring(pending_err))
            test.is_true(pending_err:retryable(), "pending write defers collection")
            test.is_true(storage:exists(incomplete), "a staged write retains its address during collection deferral")
            local duplicate, duplicate_err = run_as(owner, "kickside.uploads:adopt_component_upload", id, {
                upload_id = id, component_id = component_id, version_id = incomplete, lease_until = request.lease_until,
            })
            test.is_nil(duplicate)
            test.is_true(errors.is(duplicate_err, errors.CONFLICT), tostring(duplicate_err))
            local stale, stale_err = records.complete_component_upload(incomplete, types.component_owner_key(component_id), "stale-address")
            test.is_nil(stale_err, tostring(stale_err))
            test.is_false(stale)
            local expired = assert(sql.get("app:db"))
            assert(expired:execute("UPDATE kickside_uploads SET metadata=$1 WHERE uuid=$2",
                {json.encode({filename = "pending.txt", _component_owner_impl = types.IMPL, _component_write_until_ms = 0}), incomplete}))
            expired:release()
            local recovered = assert(run_as(owner, "kickside.uploads:reap_component_upload", incomplete, pending_args))
            test.is_true(recovered.deleted)
            assert(live_writer:write("late bytes"))
            assert(live_writer:close())
            test.is_false(storage:exists(incomplete), "a late write cannot recreate the collected path")
            local reopen, reopen_err = records.open_component_upload(
                incomplete, types.component_owner_key(component_id), incomplete, storage)
            test.is_nil(reopen)
            test.is_true(errors.is(reopen_err, errors.CONFLICT), tostring(reopen_err))
            local denied, denial_err = run_as(reader, "app:upload_read_probe", id)
            test.is_nil(denial_err, tostring(denial_err))
            test.is_true(denied.status == 403 or denied.status == 404)
            test.is_nil(denied.body.upload)
            local revoked_info, revoked_info_err = run_as(reader, "kickside.uploads.binding:get_info_func", id)
            test.is_nil(revoked_info)
            test.is_true(errors.is(revoked_info_err, errors.PERMISSION_DENIED))
            local revoked_content, revoked_content_err = run_as(reader, "kickside.uploads.binding:get_content_func", id)
            test.is_nil(revoked_content)
            test.is_true(errors.is(revoked_content_err, errors.PERMISSION_DENIED))
            local delete_grant, delete_grant_err = run_as(owner, "kickside.component.binding:grant_subtree_func", id, {
                root_component_id = component_id, subject = { subject_id = reader, subject_type = "user" }, access_mask = 4 })
            test.is_nil(delete_grant_err, tostring(delete_grant_err))
            test.is_true(delete_grant.success, delete_grant.error)
            local deleted, delete_err = run_as(reader, "app:upload_delete_probe", id)
            test.is_nil(delete_err, tostring(delete_err))
            test.eq(deleted.status, 200, json.encode(deleted.body))
            local owner_events, events_err = run_as(owner, "app:upload_events_probe", id)
            test.is_nil(events_err, tostring(events_err))
            local found = false
            for _, event in ipairs(owner_events.events or {}) do
                if event.type == types.EVENT.DELETED and json.decode(event.body).upload_id == id then found = true end
            end
            test.is_true(found, "shared deletion is missing from the owner's durable upload events: " .. json.encode(owner_events))
            local absent = run_as(owner, "app:upload_read_probe", id)
            test.eq(absent.status, 404)
            local missing_info, missing_info_err = run_as(owner, "kickside.uploads.binding:get_info_func", id)
            test.is_nil(missing_info)
            test.is_true(errors.is(missing_info_err, errors.NOT_FOUND))
        end)
    end)
end) }
