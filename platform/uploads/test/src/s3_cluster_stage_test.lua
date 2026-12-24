-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local fs = require("fs")
local uuid = require("uuid")
local time = require("time")
local security = require("security")
local sql = require("sql")
local registry = require("registry")

local uploads = require("uploads")
local artifacts = require("artifacts")
local resources = require("resources")
local cloud = require("cloud")
local adapter = require("adapter")
local query_repo = require("query_repo")
local provision = require("provision")

local function count_files_with_prefix(volume: any, prefix: string): number
    local count = 0
    for entry in assert(volume:readdir(".")) do
        if entry.name:sub(1, #prefix) == prefix then
            count = count + 1
        end
    end
    return count
end

local function ensure_container_access(actor_id: string)
    local db = assert(sql.get("app:db"))
    assert(db:execute([[INSERT INTO app_users (user_id, email, full_name, password_hash, status)
        VALUES ($1, $2, $1, 'test-only', 'active') ON CONFLICT DO NOTHING]], { actor_id, actor_id .. "@uploads.test" }))
    for _, group_id in ipairs({ "app:uploads_test", "wippy.security:process" }) do
        assert(db:execute([[INSERT INTO app_user_groups (user_id, group_id)
            VALUES ($1, $2) ON CONFLICT DO NOTHING]], { actor_id, group_id }))
    end
    db:release()
    local actor = assert(security.actor())
    local scope = security.named_scope("wippy.security:process")
    local _, ensure_err = provision.ensure_user(actor, scope, actor_id)
    test.is_nil(ensure_err, tostring(ensure_err))
end

return {
    run = test.run_cases(function()
        test.describe("2-stage S3-first and local/shared-FS cluster upload modes", function()
            test.it("Mode 1 & 2 (local / shared-FS without S3): keeps local fs behavior unchanged", function()
                resources.set_s3_id("")
                resources.set_storage_id("app:uploads")
                local actor_id = assert(security.actor()):id()
                ensure_container_access(actor_id)

                local cloud_before = cloud.count()
                local body = "shared-fs upload bytes " .. uuid.v4()
                local saved, err = uploads.store_file(actor_id, body, "notes.txt", #body, "text/plain", nil, {})
                test.is_nil(err, tostring(err))
                test.not_nil(saved)
                -- Relative fs path, zero S3 objects written
                test.is_nil(saved.storage_path:find("s3://", 1, true))
                test.eq(cloud_before, cloud.count())

                -- Local/shared fs volume holds the bytes
                local vol = assert(fs.get("app:uploads"))
                local exists_orig = vol:exists(saved.storage_path)
                test.is_true(exists_orig)
                test.eq(body, assert(vol:readfile(saved.storage_path)))

                -- Derived artifact also lands on local/shared fs when S3 is unset
                local art_bytes = "# Extracted Markdown " .. uuid.v4()
                local art, art_err = artifacts.create_artifact({
                    upload_id = saved.uuid,
                    kind = "markdown",
                    role = "primary",
                    mime_type = "text/markdown",
                    content = art_bytes,
                    label = "Extracted",
                    ordinal = 0,
                })
                test.is_nil(art_err, tostring(art_err))
                test.not_nil(art)
                local blob = assert(artifacts.get_blob(art.blob_id))
                test.is_nil(blob.storage_path:find("s3://", 1, true))
                test.eq(cloud_before, cloud.count())
                test.eq(art_bytes, assert(artifacts.read_artifact_content(saved.uuid, art.artifact_id)))

                -- Delete cleans both fs original and fs artifact blob
                local _, del_err = uploads.delete_upload(saved.uuid)
                test.is_nil(del_err, tostring(del_err))
                local exists_after = vol:exists(saved.storage_path)
                local blob_exists_after = vol:exists(blob.storage_path)
                test.is_false(exists_after)
                test.is_false(blob_exists_after)
            end)

            test.it("Mode 3 (S3 cloud cluster): Stage 1 writes straight to S3, dedups, inspects .dot, and leaves zero local files", function()
                resources.set_s3_id("app:objects")
                resources.set_storage_id("app:uploads")
                local actor_id = assert(security.actor()):id()
                ensure_container_access(actor_id)

                local node1_vol = assert(fs.get("app:uploads"))
                local node2_vol = assert(fs.get("app:other_uploads"))
                local tmp_write_before = count_files_with_prefix(node1_vol, ".upload-write-")
                local tmp_read_before = count_files_with_prefix(node2_vol, ".upload-read-")

                -- 1) String ingest lands directly in S3 with zero persistent file on Node 1 disk
                local content = "s3-first cluster payload " .. uuid.v4()
                local saved, err = uploads.upload_file(actor_id, content, "report.txt", #content, "text/plain", nil, {})
                test.is_nil(err, tostring(err))
                test.not_nil(saved)
                test.eq("s3://app:objects/", saved.storage_path:sub(1, 17))
                local s3_key = saved.storage_path:sub(18)
                test.is_true(cloud.has_key(s3_key))
                test.eq(content, cloud.get_bytes(s3_key))
                test.eq(tmp_write_before, count_files_with_prefix(node1_vol, ".upload-write-"))

                -- 2) Stream / io.Reader ingest (simulating multipart file_part:stream()) spools cleanly to S3 and removes scratch
                local stream_content = "streamed multipart payload " .. uuid.v4()
                local src_file = "multipart-sim-" .. uuid.v4()
                assert(node1_vol:writefile(src_file, stream_content))
                local stream_reader = assert(node1_vol:open(src_file, "r"))
                local streamed, stream_err = uploads.upload_file(actor_id, stream_reader, "stream.txt", #stream_content, "text/plain", nil, {})
                stream_reader:close()
                node1_vol:remove(src_file)
                test.is_nil(stream_err, tostring(stream_err))
                test.not_nil(streamed)
                test.eq("s3://app:objects/", streamed.storage_path:sub(1, 17))
                local stream_key = streamed.storage_path:sub(18)
                test.is_true(cloud.has_key(stream_key))
                test.eq(stream_content, cloud.get_bytes(stream_key))
                test.eq(tmp_write_before, count_files_with_prefix(node1_vol, ".upload-write-"))
                test.eq(tmp_read_before, count_files_with_prefix(node1_vol, ".upload-read-"))

                -- 3) Content-hash dedup over S3 resolves to existing record and removes duplicate S3 blob
                local cloud_before_dup = cloud.count()
                local dup, dup_err = uploads.upload_file(actor_id, content, "report-copy.txt", #content, "text/plain", nil, {})
                test.is_nil(dup_err, tostring(dup_err))
                test.not_nil(dup)
                test.is_true(dup.deduped)
                test.eq(saved.uuid, dup.uuid)
                test.eq(cloud_before_dup, cloud.count())
                test.is_true(cloud.has_key(s3_key))

                -- 4) .dot OLE magic inspection works over S3 (8-byte range read) and reclassifies to application/msword
                local ole_bytes = string.char(0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1) .. "word-template-" .. uuid.v4()
                local dot_saved, dot_err = uploads.store_file(actor_id, ole_bytes, "legacy.dot", #ole_bytes, "text/vnd.graphviz", nil, {})
                test.is_nil(dot_err, tostring(dot_err))
                test.not_nil(dot_saved)
                test.eq("s3://app:objects/", dot_saved.storage_path:sub(1, 17))
                test.eq("application/msword", dot_saved.mime_type)

                -- 5) Stage 2 on headless Node 2 (separate local scratch volume, zero shared disk with Node 1!)
                resources.set_storage_id("app:other_uploads")
                local node2_storage = assert(adapter.get("app:other_uploads", "app:db", "app:other_uploads", "app:objects"))
                local reader, open_err = node2_storage:open(saved.storage_path, "r")
                test.is_nil(open_err, tostring(open_err))
                test.eq(content, assert(reader:read(#content)))
                assert(reader:close())
                test.eq(tmp_read_before, count_files_with_prefix(node2_vol, ".upload-read-"))

                -- Node 2 creates derived artifact (e.g. rasterized page PNG / extracted markdown) -> lands in S3!
                local page_png = "\137PNG\r\n\26\npage-image-" .. uuid.v4()
                local page_art, page_err = artifacts.create_artifact({
                    upload_id = saved.uuid,
                    kind = "image",
                    role = "rendered-page",
                    mime_type = "image/png",
                    content = page_png,
                    label = "Page 1",
                    ordinal = 1,
                })
                test.is_nil(page_err, tostring(page_err))
                test.not_nil(page_art)
                local page_blob = assert(artifacts.get_blob(page_art.blob_id))
                test.eq("s3://app:objects/", page_blob.storage_path:sub(1, 17))
                local page_key = page_blob.storage_path:sub(18)
                test.is_true(cloud.has_key(page_key))
                test.eq(page_png, cloud.get_bytes(page_key))

                -- Node 1 reads the derived artifact produced on Node 2 + gets presigned S3 delivery URL
                resources.set_storage_id("app:uploads")
                test.eq(page_png, assert(artifacts.read_artifact_content(saved.uuid, page_art.artifact_id)))
                local url, url_err = uploads.delivery_url(saved.uuid, { expires_in = 120 })
                test.is_nil(url_err, tostring(url_err))
                test.eq("https://objects.example/" .. s3_key .. "?expiration=120", url)

                -- 6) Delete releases BOTH original S3 object and derived S3 artifact blob
                local _, del1_err = uploads.delete_upload(saved.uuid)
                test.is_nil(del1_err, tostring(del1_err))
                test.is_false(cloud.has_key(s3_key))
                test.is_false(cloud.has_key(page_key))

                local _, del2_err = uploads.delete_upload(streamed.uuid)
                test.is_nil(del2_err, tostring(del2_err))
                test.is_false(cloud.has_key(stream_key))

                local _, del3_err = uploads.delete_upload(dot_saved.uuid)
                test.is_nil(del3_err, tostring(del3_err))
                test.is_false(cloud.has_key(dot_saved.storage_path:sub(18)))

                resources.set_s3_id("")
                resources.set_storage_id("app:uploads")
            end)

            test.it("Mode 3 (S3 cloud cluster): store_component_file writes to S3 and reap deletes from S3", function()
                resources.set_s3_id("app:objects")
                resources.set_storage_id("app:uploads")

                local component_id = uuid.v4()
                local version_id = uuid.v4()
                local data = "component-owned asset bytes " .. uuid.v4()
                local lease_ms = (time.now():unix_nano() // 1000000) + 60000

                local asset, err = uploads.store_component_file(
                    component_id, version_id, data, "logo.png", "image/png", "test:impl", lease_ms)
                test.is_nil(err, tostring(err))
                test.not_nil(asset)
                test.eq("s3://app:objects/", asset.storage_path:sub(1, 17))
                local key = asset.storage_path:sub(18)
                test.is_true(cloud.has_key(key))
                test.eq(data, cloud.get_bytes(key))

                local reloaded = assert(query_repo.get(version_id))
                test.eq("completed", reloaded.storage_state)
                test.eq(asset.storage_path, reloaded.storage_path)

                local _, reap_err = uploads.reap_component_file(component_id, version_id, "test:impl")
                test.is_nil(reap_err, tostring(reap_err))
                test.is_false(cloud.has_key(key))

                resources.set_s3_id("")
            end)

            test.it("storage_runtime_policy targets token raw delivery and dead-letter cleanup", function()
                local req, err = registry.get("kickside.uploads:storage_runtime_policy")
                test.is_nil(err)
                test.not_nil(req)
                local data = req and req.data
                local list = (type(data) == "table" and data.targets) or {}
                local targets = {}
                for _, t in ipairs(list) do
                    targets[tostring(t.entry)] = true
                end
                test.is_true(targets["kickside.uploads.api:token_raw_handler"])
                test.is_true(targets["kickside.uploads.api:token_artifact_raw_handler"])
                test.is_true(targets["kickside.uploads.service:process_dead"])
            end)
        end)
    end),
}
