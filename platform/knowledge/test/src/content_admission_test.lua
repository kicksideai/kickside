-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local http_address = require("http_address")
local fs = require("fs")
local sql = require("sql")
local uuid = require("uuid")
local json = require("json")
local funcs = require("funcs")
local security = require("security")
local contract = require("contract")
local http_client = require("http_client")
local session = require("session")
local groups = require("groups")
local component = require("component")
local cleanup = require("fixture_cleanup")
local provision = require("provision")
local uploads = require("uploads")
local upload_links = require("upload_links")
local upload_types = require("upload_types")
local upload_records = require("upload_records")
local artifacts = require("artifacts")

local CONTENT = "The reference describes accessible travel."
local UPLOAD_LINK_SUBJECT = "knowledge.upload-publication"
local targets: { string } = {}
local upload_ids: { string } = {}
local users: { string } = {}

local function rows(statement: string, params: any?): any
    local db = assert(sql.get("app:db"))
    local result, err = db:query(statement, params or {})
    db:release()
    if err then error(tostring(err)) end
    return result
end

local function execute(statement: string, params: any?)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, params or {})
    db:release()
    if err then error(tostring(err)) end
end

-- Exercise the real cross-database boundary after Core has committed its
-- source event but before Uploads can acknowledge the deletion proof. The
-- injector is removed before assertions so it cannot affect another case.
local function reject_upload_link_ack(upload_id: string): () -> ()
    local token = uuid.v7():gsub("-", "_")
    local trigger = "reject_upload_link_ack_" .. token
    local fn = trigger .. "_fn"
    local db = assert(sql.get("app:db"))
    local postgres = db:type() == sql.type.POSTGRES
    db:release()
    if postgres then
        execute("CREATE FUNCTION " .. fn .. "() RETURNS trigger AS '"
            .. "BEGIN RAISE EXCEPTION ''fixture rejected upload link acknowledgement''; END' LANGUAGE plpgsql")
        execute("CREATE TRIGGER " .. trigger .. " BEFORE UPDATE OF state ON kickside_upload_links"
            .. " FOR EACH ROW WHEN (NEW.upload_id = '" .. upload_id .. "' AND NEW.state = 'published')"
            .. " EXECUTE FUNCTION " .. fn .. "()")
    else
        execute("CREATE TRIGGER " .. trigger .. " BEFORE UPDATE OF state ON kickside_upload_links"
            .. " WHEN NEW.upload_id = '" .. upload_id .. "' AND NEW.state = 'published'"
            .. " BEGIN SELECT RAISE(ABORT, 'fixture rejected upload link acknowledgement'); END")
    end
    return function()
        if postgres then
            execute("DROP TRIGGER IF EXISTS " .. trigger .. " ON kickside_upload_links")
            execute("DROP FUNCTION IF EXISTS " .. fn .. "()")
        else
            execute("DROP TRIGGER IF EXISTS " .. trigger)
        end
    end
end

local function executor(user: string, context: any?): any
    local e = funcs.new():with_actor(security.new_actor(user, {})):with_scope(security.named_scope("wippy.security:process"))
    return context and e:with_context(context) or e
end

local function upload_fence_version(kb_id: string): integer
    local found = rows("SELECT version FROM kickside_thread_subject WHERE thread_id=$1 AND subject=$2",
        {kb_id, UPLOAD_LINK_SUBJECT})
    return found[1] and tonumber(found[1].version) or 0
end

-- This drives Core's exact prevalidated append boundary. A direct linked
-- source checks the fence but does not advance it; only the Upload-delete
-- tombstone advances the bounded per-KB subject.
local function append_fence_probe(user: string, kb_id: string, key: string,
        version: integer?, tombstone: boolean?): (any?, any?)
    return executor(user):call("app:thread_ingest_append_probe", {
        fence_probe = true,
        kb_id = kb_id,
        key = key,
        tombstone = tombstone == true,
        expect_fence = version ~= nil,
    })
end

local function owner(): string
    local id = "admission-" .. uuid.v7()
    users[#users + 1] = id
    local db = assert(sql.get("app:db"))
    local sqlite = db:type() == sql.type.SQLITE
    db:release()
    local now = sqlite and "strftime('%s', 'now')" or "now()"
    execute("INSERT INTO app_users (user_id, email, full_name, password_hash, status, created_at, updated_at) VALUES ($1, $2, 'Test user', '!test', 'active', " .. now .. ", " .. now .. ")", { id, id .. "@knowledge.test" })
    execute("INSERT INTO app_user_groups (user_id, group_id, created_at) VALUES ($1, 'app:user', " .. now .. ")", { id })
    return id
end

local function target(user: string, engine: string, without_thread: boolean?): string
    local id = uuid.v7()
    targets[#targets + 1] = id
    local impl_id = ({receipt = "app:admission_accepting_engine", files = "knowledge.fixture:test_engine_files",
        delivery = "app:admission_delivery_engine",
        files_unversioned = "knowledge.fixture:test_engine_files_unversioned"})[engine]
        or "test.kb:embeddable"
    execute("INSERT INTO kickside_components (component_id, impl_id, private_context, created_at, updated_at) VALUES ($1, $2, '{}', 0, 0)", { id, impl_id })
    execute("INSERT INTO kickside_component_access (access_id, subject_id, subject_type, component_id, source_component_id, access_mask, inherited, created_at) VALUES ($1, $2, 'user', $3, $4, 15, 0, 0)", { uuid.v7(), user, id, id })
    for k, v in pairs({ class = "knowledge_base", kb_type = "wiki", status = "ready", title = "Admission test" }) do
        execute("INSERT INTO kickside_component_meta (meta_id, component_id, key, value, created_at, updated_at) VALUES ($1, $2, $3, $4, 0, 0)", { uuid.v7(), id, k, v })
    end
    if without_thread then return id end
    local def = assert(contract.get("kickside.core:threads"))
    local threads = assert(def:with_actor(security.new_actor(user, {})):with_scope(security.named_scope("wippy.security:process")):open())
    local _, err = threads:ensure_thread({ component_id = id,
        impl_id = (engine == "files" or engine == "files_unversioned") and impl_id or "knowledge.fixture:test_engine_wiki",
        thread_class = "kickside.knowledge.injection" })
    test.is_nil(err, tostring(err))
    return id
end

local function upload(user: string, original_only: boolean?, fixture: any?): string
    local actor = security.new_actor(user, {})
    local _, provision_err = provision.ensure_user(actor, security.named_scope("wippy.security:process"), user)
    test.is_nil(provision_err, tostring(provision_err))
    local id = uuid.v7()
    upload_ids[#upload_ids + 1] = id
    fixture = fixture or {}
    local content = fixture.content or CONTENT
    local mime = fixture.mime or "text/plain"
    local filename = fixture.filename or "reference.txt"
    local metadata = { filename = filename, asr_error = fixture.asr_error,
        _missing_text = fixture.missing_text }
    local _, err = upload_records.create(id, user, #content, mime, "app:uploads", id .. ".txt", "documents", metadata, "completed")
    test.is_nil(err, tostring(err))
    if fixture.stored then assert(assert(fs.get("app:uploads")):writefile(id .. ".txt", content)) end
    if original_only then return id end
    local artifact, artifact_err = artifacts.create_artifact({
        upload_id = id, kind = fixture.kind or "text", role = "primary", mime_type = mime,
        content = content, storage_id = "app:uploads",
    })
    test.is_nil(artifact_err, tostring(artifact_err))
    test.not_nil(artifact)
    return id
end

local function content_request(user: string, method: string, path: string, body: string): any
    local token = assert(session.mint(assert(groups.get_user_with_groups(user)))).token
    local response, err = http_client.request(method, assert(http_address.url("app:gateway")) .. path, {
        headers = {Authorization = "Bearer " .. token, ["Content-Type"] = "application/json"}, body = body,
    })
    test.is_nil(err, tostring(err))
    return response
end

local function admit(user: string, id: string, caller: string, refused: boolean?, fixture: any?): any
    local args = { kb_id = id, content = CONTENT, content_type = "text/plain", title = "Reference", external_id = "admission:" .. caller, external_version = "v1" }
    if caller == "content" or caller == "existing_upload" then
        local path = "/ingest"
        if caller == "existing_upload" then
            path = "/ingest-upload"
            args = { upload_id = upload(user, false, fixture) }
        end
        local response = content_request(user, "POST", "/api/knowledge/" .. id .. path, assert(json.encode(args)))
        test.eq(response.status_code, refused and caller == "content" and 500 or 200, response.body)
        local body = assert(json.decode(response.body))
        return caller == "existing_upload" and body.results[1] or body
    elseif caller == "callback" then
        local result, err = executor(user):call("kickside.knowledge.injection:on_upload_complete", { upload_id = upload(user), params = { kb_id = id } })
        if refused then
            test.is_nil(result)
            test.contains(tostring(err), "content admission refused")
        else test.is_nil(err, tostring(err)) end
        return result
    elseif caller == "upload" or caller == "archive" then
        local upload_id = upload(user, caller == "archive")
        local file = caller == "archive" and { metadata = { child_upload_ids = { upload(user) } } } or nil
        local result, err = executor(user):call("app:ingest_upload_probe", { kb_id = id, upload_id = upload_id, file = file })
        test.is_nil(err, tostring(err))
        if refused then
            test.is_nil(result.result)
            test.contains(result.error, "content admission refused")
        else
            test.not_nil(result.result, result.error)
        end
        return caller == "archive" and result.result and result.result.results[1] or result.result
    elseif caller == "reference" then
        args.reference = { component_id = "app:admission_content_provider", context = {} }
        local result, err = executor(user, { component_id = id }):call("kickside.knowledge.binding:embed_reference_func", args)
        test.is_nil(err, tostring(err))
        return result
    end
    local fn = caller == "trait" and "kickside.knowledge.traits:kb_embed_tool" or "kickside.knowledge.traits.kb_ingest:embed_content"
    local result, err = executor(user, { kb_ids = { id }, kb_id = id }):call(fn, args)
    if refused then
        test.is_nil(result)
        test.contains(tostring(err), "content admission refused")
    else
        test.is_nil(err, tostring(err))
    end
    return result
end

local function cleanup_fixtures()
    for _, id in ipairs(targets) do cleanup.cleanup(id) end
    targets = {}
    for _, id in ipairs(upload_ids) do
        local _, err = uploads.delete_upload(id)
        test.is_nil(err, tostring(err))
    end
    upload_ids = {}
    for _, id in ipairs(users) do
        cleanup.cleanup(assert(upload_types.component_id_for_owner(id)))
        execute("DELETE FROM app_user_groups WHERE user_id = $1", { id })
        execute("DELETE FROM app_users WHERE user_id = $1", { id })
    end
    users = {}
end

local function define_tests()
    test.describe("content admission through bound engines", function()
        test.after_each(cleanup_fixtures)
        test.it("queues an uploaded file into the single bound Writer target without kb_id", function()
            local user = owner()
            local id = target(user, "document")
            local upload_id = upload(user)
            local result, err = executor(user, { kb_ids = { id } })
                :call("kickside.knowledge.traits:kb_embed_tool", { upload_id = upload_id })
            test.is_nil(err, tostring(err))
            test.is_true(result.success)
            test.eq(result.status, "queued")
            test.eq(result.kb_id, id)
            test.eq(result.upload_id, upload_id)
            local events = rows("SELECT body FROM kickside_event WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted'", { id })
            test.eq(#events, 1)
            local body = assert(json.decode(events[1].body))
            test.eq(body.content, CONTENT)
        end)
        test.it("reaps the exact published upload when its source is deleted", function()
            local user = owner()
            local id = target(user, "document")
            local result = admit(user, id, "existing_upload")
            test.is_true(result.success, assert(json.encode(result)))
            local upload_id = upload_ids[#upload_ids]
            local publications = rows([[SELECT id, body FROM kickside_event
                WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted']], {id})
            test.eq(#publications, 1)
            local published_body = assert(json.decode(publications[1].body))
            local relation, relation_err = upload_links.get_for_publish(published_body.metadata.upload_link_id,
                upload_id, user, "knowledge.content", id, result.external_id, published_body.metadata.external_version)
            test.is_nil(relation_err, tostring(relation_err))
            test.eq(relation.link_id, publications[1].id)
            test.eq(relation.state, "published")

            local deleted, delete_err = uploads.delete_upload(upload_id)
            test.is_nil(delete_err, tostring(delete_err))
            test.not_nil(deleted)
            upload_ids[#upload_ids] = nil

            local tombstones = rows([[SELECT body FROM kickside_event
                WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.deleted']], {id})
            test.eq(#tombstones, 1)
            test.eq(assert(json.decode(tombstones[1].body)).expected_publication_id, publications[1].id)
        end)
        test.it("does not let another consumer's link block Knowledge cleanup", function()
            local user = owner()
            local id = target(user, "document")
            local result = admit(user, id, "existing_upload")
            test.is_true(result.success, assert(json.encode(result)))
            local upload_id = upload_ids[#upload_ids]
            local foreign, foreign_err = upload_links.reserve(upload_id, user, "example.consumer", "other-target",
                "other-document", "v1", 0)
            test.is_nil(foreign_err, tostring(foreign_err))
            test.not_nil(foreign)

            local deleted, delete_err = uploads.delete_upload(upload_id)
            test.is_nil(delete_err, tostring(delete_err))
            test.not_nil(deleted)
            upload_ids[#upload_ids] = nil
            local tombstones = rows([[SELECT body FROM kickside_event
                WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.deleted']], {id})
            test.eq(#tombstones, 1)
        end)
        test.it("keeps a pending delivery reservation when its source CAS conflicts", function()
            local user = owner()
            local id = target(user, "document")
            local upload_id = upload(user)
            local result, probe_err = executor(user):call("app:ingest_upload_probe", {
                kb_id = id, upload_id = upload_id,
                delivery = {key = "stale-" .. upload_id, external_id = "delivery:" .. upload_id,
                    external_version = "delivery:v1", source_version = "1", expected_head = 999},
            })
            test.is_nil(probe_err, tostring(probe_err))
            test.is_nil(result.result)
            test.contains(result.error, "thread head mismatch")
            test.eq(rows("SELECT state FROM kickside_upload_links WHERE upload_id = $1", {upload_id})[1].state, "pending")
        end)
        local MISSING = "This audio has no text because no transcriber is installed. "
            .. "An administrator can add one in System > Modules. Then upload the file again."
        local NOTHING = "This file has no text to add."
        local TEXTLESS = {
            {name = "silent", mime = "audio/wav", filename = "silent.wav", sentence = NOTHING},
            {name = "unheard", mime = "audio/wav", filename = "unheard.wav", reason = "transcriber_missing",
                sentence = MISSING},
            {name = "scan", mime = "image/png", filename = "scan.png", missing_text = "model_missing",
                sentence = "No text was read from this file because no model is set up for reading images. "
                    .. "An administrator can add one in System > Models. Then upload the file again."},
            {name = "blank", mime = "application/pdf", filename = "blank.pdf", sentence = NOTHING},
        }

        local function library(class: string): (string, string, any)
            local user = owner()
            local id = target(user, class)
            local sink = assert(assert(contract.get("kickside.data:writable"))
                :with_actor(security.new_actor(user, {})):with_scope(security.named_scope("wippy.security:process"))
                :open("kickside.knowledge.sink:kb_upload_sink"))
            return user, id, sink
        end

        local function deliver(sink: any, id: string, upload_id: string, name: string, version: string): any
            return assert(sink:write({origin = "recordings", config = {kb_id = id}, sink_op = "upsert",
                identity_key = "file:" .. name, idempotency_key = "delivery:" .. name .. ":" .. version,
                input = {upload_id = upload_id, source_version = version}}))
        end

        local function textless(user: string, file: any): string
            return upload(user, true, {mime = file.mime, filename = file.filename, asr_error = file.reason,
                missing_text = file.missing_text,
                stored = true})
        end

        local function transcribe(upload_id: string)
            local artifact, err = artifacts.create_artifact({upload_id = upload_id, kind = "text", role = "primary",
                mime_type = "text/markdown", content = CONTENT, storage_id = "app:uploads"})
            test.is_nil(err, tostring(err))
            test.not_nil(artifact)
        end

        -- The documents a library has been sent, by identity, and how often each one was published.
        local function published(id: string): string
            local counts: {[string]: integer} = {}
            for _, row in ipairs(rows([[SELECT body FROM kickside_event
                WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted']], {id})) do
                local document = assert(json.decode(row.body)).metadata.external_id
                counts[document] = (counts[document] or 0) + 1
            end
            local summary: {string} = {}
            for document, count in pairs(counts) do summary[#summary + 1] = document .. "=" .. count end
            table.sort(summary)
            return table.concat(summary, ", ")
        end

        for _, file in ipairs(TEXTLESS) do
            test.it("takes " .. file.name .. " without text into a files library once", function()
                local user, id, sink = library("files")
                local upload_id = textless(user, file)
                local first = deliver(sink, id, upload_id, file.name, "1")
                test.is_true(first.success, tostring(first.error and first.error.message))
                test.eq(first.result, "created")
                local again = deliver(sink, id, upload_id, file.name, "1")
                test.is_true(again.success, tostring(again.error and again.error.message))
                test.eq(again.result, "noop")
                test.eq(again.dest_version, first.dest_version)
                test.eq(published(id), "file:" .. file.name .. "=1")
            end)

            test.it("ends the delivery of " .. file.name .. " to a document library with a reason", function()
                local user, id, sink = library("delivery")
                local outcome = deliver(sink, id, textless(user, file), file.name, "1")
                test.is_false(outcome.success)
                test.is_true(not outcome.error.retryable)
                test.eq(outcome.error.message, file.sentence)
                test.eq(published(id), "")
            end)
        end

        test.it("gives a files library the later text of a file on the same document", function()
            local user, id, sink = library("files")
            local upload_id = textless(user, TEXTLESS[2])
            local first = deliver(sink, id, upload_id, "later", "1")
            test.is_true(first.success, tostring(first.error and first.error.message))
            transcribe(upload_id)
            local replayed = deliver(sink, id, upload_id, "later", "1")
            test.is_true(replayed.success, tostring(replayed.error and replayed.error.message))
            test.eq(replayed.result, "noop")
            local second = deliver(sink, id, upload_id, "later", "2")
            test.is_true(second.success, tostring(second.error and second.error.message))
            test.eq(second.dest_ref.external_id, first.dest_ref.external_id)
            test.eq(published(id), "file:later=2")
        end)

        test.it("gives a document library the text of a file it refused before", function()
            local user, id, sink = library("delivery")
            local upload_id = textless(user, TEXTLESS[2])
            test.is_false(deliver(sink, id, upload_id, "refused", "1").success)
            transcribe(upload_id)
            local accepted = deliver(sink, id, upload_id, "refused", "2")
            test.is_true(accepted.success, tostring(accepted.error and accepted.error.message))
            local replayed = deliver(sink, id, upload_id, "refused", "2")
            test.eq(replayed.result, "noop")
            test.eq(published(id), "file:refused=1")
        end)

        test.it("recognizes a second delivery of a file with text as the same", function()
            for _, class in ipairs({"files", "delivery"}) do
                local user, id, sink = library(class)
                local upload_id = upload(user)
                local first = deliver(sink, id, upload_id, "normal", "1")
                test.is_true(first.success, tostring(first.error and first.error.message))
                local again = deliver(sink, id, upload_id, "normal", "1")
                test.eq(again.result, "noop")
                test.eq(again.dest_version, first.dest_version)
                test.eq(published(id), "file:normal=1")
            end
        end)
        test.it("publishes both files from a delivery batch after a head conflict", function()
            local user = owner()
            local id = target(user, "files")
            local sink = assert(assert(contract.get("kickside.data:writable"))
                :with_actor(security.new_actor(user, {})):with_scope(security.named_scope("wippy.security:process"))
                :open("kickside.knowledge.sink:kb_upload_sink"))
            local requests: {any} = {}
            for i, name in ipairs({"first", "second"}) do
                local upload_id = upload(user, false, {filename = name .. ".txt", content = name .. " document"})
                execute("UPDATE kickside_uploads SET storage_state='processing' WHERE uuid=$1", {upload_id})
                requests[i] = {origin = "drive-round", config = {kb_id = id}, sink_op = "upsert",
                    identity_key = "google:drive:" .. name, idempotency_key = "drive-delivery:" .. name,
                    resume_effect = false, input = {upload_id = upload_id, source_version = "1"}}
                local pending = assert(sink:write(requests[i]))
                test.eq(pending.error.code, "effect_pending")
                requests[i].resume_effect = true
                execute("UPDATE kickside_uploads SET storage_state='completed' WHERE uuid=$1", {upload_id})
            end

            -- Both completions start at this head. Let the first file publish,
            -- then finish the second file's already-started publication at the old head.
            local head = tonumber(rows("SELECT event_count FROM kickside_thread WHERE id=$1", {id})[1].event_count)
            local first, second = requests[1], requests[2]
            local winner = assert(sink:write(first))
            test.is_true(winner.success, tostring(winner.error and winner.error.message))
            local conflict = assert(executor(user):call("app:ingest_upload_probe", {
                kb_id = id, upload_id = second.input.upload_id,
                delivery = {key = second.idempotency_key, external_id = second.identity_key,
                    external_version = "delivery:" .. second.idempotency_key,
                    source_version = second.input.source_version, expected_head = head},
            }))
            test.contains(conflict.error, "thread head mismatch")
            local pending = rows("SELECT link_id, state FROM kickside_upload_links WHERE upload_id=$1",
                {second.input.upload_id})[1]
            test.eq(pending.state, "pending")

            local resumed = assert(sink:write(second))
            test.is_true(resumed.success, tostring(resumed.error and resumed.error.message))
            test.eq(resumed.dest_ref.publication_id, pending.link_id)
            local replay = assert(sink:write(second))
            test.eq(replay.result, "noop")
            test.eq(replay.dest_ref.publication_id, pending.link_id)
            local events = rows([[SELECT id, external_id, body FROM kickside_event
                WHERE thread_id=$1 AND type='kickside.knowledge.events:content.upserted' ORDER BY seq]], {id})
            test.eq(#events, 2)
            for i, result in ipairs({winner, resumed}) do
                test.eq(events[i].id, result.dest_ref.publication_id)
                test.eq(events[i].external_id, requests[i].identity_key)
                test.eq(assert(json.decode(events[i].body)).source_ref.upload_id, requests[i].input.upload_id)
            end
        end)
        test.it("admits a direct linked upload after unrelated KB progress", function()
            local user = owner()
            local id = target(user, "document")
            local upload_id = upload(user)
            local unrelated, unrelated_err = executor(user):call("app:thread_ingest_append_probe", {
                kb_id = id, content = "unrelated progress", external_id = "unrelated:" .. upload_id,
                external_version = "v1",
            })
            test.is_nil(unrelated_err, tostring(unrelated_err))
            test.not_nil(unrelated)
            local result, ingest_err = executor(user):call("app:ingest_upload_probe", {
                kb_id = id, upload_id = upload_id,
            })
            test.is_nil(ingest_err, tostring(ingest_err))
            test.not_nil(result.result, result.error)
            local source = rows([[SELECT subject FROM kickside_event
                WHERE thread_id=$1 AND type='kickside.knowledge.events:content.upserted'
                ORDER BY seq DESC LIMIT 1]], {id})
            test.is_nil(source[1].subject)
            local link = rows("SELECT expected_head, expected_subject_version FROM kickside_upload_links WHERE upload_id=$1", {upload_id})
            test.is_nil(link[1].expected_head)
            test.eq(tonumber(link[1].expected_subject_version), 0)
        end)
        test.it("allows prepared direct sources together and fences either append/delete ordering", function()
            local user = owner()
            local id = target(user, "document")
            local version = upload_fence_version(id)
            local first, first_err = append_fence_probe(user, id, "source-first", version)
            test.is_nil(first_err, tostring(first_err))
            test.not_nil(first)
            local second, second_err = append_fence_probe(user, id, "source-second", version)
            test.is_nil(second_err, tostring(second_err))
            test.not_nil(second)
            local tombstone, tombstone_err = append_fence_probe(user, id, "delete-after-sources", nil, true)
            test.is_nil(tombstone_err, tostring(tombstone_err))
            test.not_nil(tombstone)
            test.eq(upload_fence_version(id), version + 1)
            local late, late_err = append_fence_probe(user, id, "source-after-delete", version)
            test.is_nil(late)
            test.contains(tostring(late_err), "subject version mismatch")

            local other = target(user, "document")
            local other_version = upload_fence_version(other)
            local delete_first, delete_first_err = append_fence_probe(user, other, "delete-first", nil, true)
            test.is_nil(delete_first_err, tostring(delete_first_err))
            test.not_nil(delete_first)
            local stale, stale_err = append_fence_probe(user, other, "source-after-delete-first", other_version)
            test.is_nil(stale)
            test.contains(tostring(stale_err), "subject version mismatch")
        end)
        test.it("leaves an explicitly unpublished upload relation pending", function()
            local user = owner()
            local id = target(user, "receipt")
            local result = admit(user, id, "existing_upload")
            test.is_true(result.success, assert(json.encode(result)))
            local upload_id = upload_ids[#upload_ids]
            test.eq(rows("SELECT state FROM kickside_upload_links WHERE upload_id = $1", {upload_id})[1].state, "pending")
        end)
        test.it("reuses a pending reservation when the same upload is retried", function()
            local user = owner()
            local id = target(user, "document")
            execute("UPDATE kickside_components SET impl_id = 'app:admission_refusing_engine' WHERE component_id = $1", {id})
            local refused = admit(user, id, "existing_upload", true)
            test.is_false(refused.success)
            local upload_id = upload_ids[#upload_ids]
            local pending = rows("SELECT link_id, state FROM kickside_upload_links WHERE upload_id = $1", {upload_id})[1]
            test.eq(pending.state, "pending")

            execute("UPDATE kickside_components SET impl_id = 'test.kb:embeddable' WHERE component_id = $1", {id})
            local response = content_request(user, "POST", "/api/knowledge/" .. id .. "/ingest-upload",
                assert(json.encode({upload_id = upload_id})))
            test.eq(response.status_code, 200, response.body)
            local retried = assert(json.decode(response.body)).results[1]
            test.is_true(retried.success, assert(json.encode(retried)))
            local links = rows("SELECT link_id, state FROM kickside_upload_links WHERE upload_id = $1", {upload_id})
            test.eq(#links, 1)
            test.eq(links[1].state, "published")
            test.eq(links[1].link_id, pending.link_id)
        end)
        test.it("retains a pending deletion proof when publication commits before acknowledgement fails", function()
            local user = owner()
            local id = target(user, "document")
            local upload_id = upload(user)
            local remove_fault = reject_upload_link_ack(upload_id)
            local ok, response_or_err = pcall(content_request, user, "POST", "/api/knowledge/" .. id .. "/ingest-upload",
                assert(json.encode({upload_id = upload_id})))
            remove_fault()
            test.is_true(ok, tostring(response_or_err))
            local response = response_or_err
            test.eq(response.status_code, 200, response.body)
            local failed = assert(json.decode(response.body)).results[1]
            test.is_false(failed.success, assert(json.encode(failed)))

            local publications = rows([[SELECT id FROM kickside_event
                WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted']], {id})
            test.eq(#publications, 1)
            local links = rows("SELECT link_id, state FROM kickside_upload_links WHERE upload_id = $1", {upload_id})
            test.eq(#links, 1)
            test.eq(links[1].state, "pending")
            test.eq(links[1].link_id, publications[1].id)

            local deleted, delete_err = uploads.delete_upload(upload_id)
            test.is_nil(delete_err, tostring(delete_err))
            test.not_nil(deleted)
            upload_ids[#upload_ids] = nil
            local tombstones = rows([[SELECT body FROM kickside_event
                WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.deleted']], {id})
            test.eq(#tombstones, 1)
            test.eq(assert(json.decode(tombstones[1].body)).expected_publication_id, publications[1].id)
        end)
        test.it("keeps a committed publication proof when a later duplicate attempt refuses the upload", function()
            local user = owner()
            local id = target(user, "document")
            local upload_id = upload(user)
            local path = "/api/knowledge/" .. id .. "/ingest-upload"
            local payload = assert(json.encode({upload_id = upload_id}))
            local remove_fault = reject_upload_link_ack(upload_id)
            local ok, accepted = pcall(content_request, user, "POST", path, payload)
            remove_fault()
            test.is_true(ok, tostring(accepted))
            test.is_false(assert(json.decode(accepted.body)).results[1].success)

            local publication = rows([[SELECT id, external_id, external_version FROM kickside_event
                WHERE thread_id=$1 AND type='kickside.knowledge.events:content.upserted']], {id})[1]
            local pending = rows("SELECT link_id, state FROM kickside_upload_links WHERE upload_id=$1", {upload_id})[1]
            test.eq(pending.link_id, publication.id)
            test.eq(pending.state, "pending")

            execute("UPDATE kickside_components SET impl_id='app:admission_refusing_engine' WHERE component_id=$1", {id})
            local refused = content_request(user, "POST", path, payload)
            test.is_false(assert(json.decode(refused.body)).results[1].success)
            local remaining = rows("SELECT link_id FROM kickside_upload_links WHERE upload_id=$1", {upload_id})
            test.eq(#remaining, 1)
            test.eq(remaining[1].link_id, publication.id)

            execute("UPDATE kickside_components SET impl_id='test.kb:embeddable' WHERE component_id=$1", {id})
            local replacement, replacement_err = executor(user):call("app:thread_ingest_append_probe", {
                kb_id = id, content = "replacement", external_id = publication.external_id,
                external_version = "replacement-v2",
            })
            test.is_nil(replacement_err, tostring(replacement_err))
            test.not_nil(replacement)
            -- Simulate pruning the original event before fenced upload deletion.
            execute("DELETE FROM kickside_event WHERE thread_id=$1 AND id=$2", {id, publication.id})

            local deleted, delete_err = uploads.delete_upload(upload_id)
            test.is_nil(delete_err, tostring(delete_err))
            test.not_nil(deleted)
            upload_ids[#upload_ids] = nil
            local tombstones = rows([[SELECT body FROM kickside_event
                WHERE thread_id=$1 AND type='kickside.knowledge.events:content.deleted']], {id})
            test.eq(#tombstones, 1)
            local tombstone = assert(json.decode(tombstones[1].body))
            test.eq(tombstone.expected_publication_id, publication.id)
            test.eq(tombstone.source_ref.external_version, publication.external_version)
            test.eq(#rows([[SELECT id FROM kickside_event
                WHERE thread_id=$1 AND external_id=$2 AND external_version='replacement-v2']],
                {id, publication.external_id}), 1)
        end)

        test.it("runs universal cleanup for a legacy upload with no type", function()
            local user = owner()
            local id = target(user, "document")
            local result = admit(user, id, "existing_upload")
            test.is_true(result.success, assert(json.encode(result)))
            local upload_id = upload_ids[#upload_ids]
            -- type_id was nullable in the original Uploads schema. Its old
            -- type-specific stages cannot be reconstructed, but universal
            -- consumers must still clean their fenced publications.
            execute("UPDATE kickside_uploads SET type_id = NULL WHERE uuid = $1", {upload_id})
            local deleted, delete_err = uploads.delete_upload(upload_id)
            test.is_nil(delete_err, tostring(delete_err))
            test.not_nil(deleted)
            upload_ids[#upload_ids] = nil
            local tombstones = rows([[SELECT body FROM kickside_event
                WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.deleted']], {id})
            test.eq(#tombstones, 1)
        end)
        test.it("cleans a fenced publication after the uploader loses KB write access", function()
            local user = owner()
            local id = target(user, "document")
            local result = admit(user, id, "existing_upload")
            test.is_true(result.success, assert(json.encode(result)))
            local upload_id = upload_ids[#upload_ids]
            -- Deletion is Uploads-owned maintenance. It must not replay the
            -- uploader's authority or depend on a still-valid KB grant.
            execute("DELETE FROM kickside_component_access WHERE component_id = $1 AND subject_id = $2", {id, user})
            local deleted, delete_err = uploads.delete_upload(upload_id)
            test.is_nil(delete_err, tostring(delete_err))
            test.not_nil(deleted)
            upload_ids[#upload_ids] = nil
            local tombstones = rows([[SELECT body FROM kickside_event
                WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.deleted']], {id})
            test.eq(#tombstones, 1)
            test.eq(assert(json.decode(tombstones[1].body)).expected_publication_id,
                rows([[SELECT id FROM kickside_event WHERE thread_id = $1
                    AND type = 'kickside.knowledge.events:content.upserted']], {id})[1].id)
        end)
        test.it("deletes an upload via HTTP when its linked knowledge base thread is being deleted", function()
            local user = owner()
            local id = target(user, "document")
            local result = admit(user, id, "existing_upload")
            test.is_true(result.success, assert(json.encode(result)))
            local upload_id = upload_ids[#upload_ids]
            execute("UPDATE kickside_thread SET deleting_at = $1 WHERE id = $2", {"2026-01-01T00:00:00Z", id})
            local response = content_request(user, "DELETE", "/api/uploads/" .. upload_id, "")
            test.eq(response.status_code, 200, response.body)
            upload_ids[#upload_ids] = nil
            test.eq(tonumber(rows("SELECT COUNT(*) AS n FROM kickside_uploads WHERE uuid = $1", {upload_id})[1].n), 0)
            test.eq(tonumber(rows("SELECT COUNT(*) AS n FROM kickside_upload_links WHERE upload_id = $1", {upload_id})[1].n), 0)
        end)
        test.it("ingests a legacy binary-labelled table into a text-only knowledge base", function()
            local user = owner()
            local id = target(user, "document")
            local content = "item\tquantity\nPencils\t12\n"
            local result = admit(user, id, "existing_upload", false, {
                kind = "table", mime = "application/octet-stream", filename = "inventory.tsv", content = content,
            })
            test.is_true(result.success, assert(json.encode(result)))
            local events = rows("SELECT body FROM kickside_event WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted'", { id })
            test.eq(#events, 1)
            local body = assert(json.decode(events[1].body))
            test.eq(body.content, content)
            test.eq(body.content_type, "text/tab-separated-values")
        end)
        test.it("rejects a concrete binary MIME even when the artifact is labelled Markdown", function()
            local user = owner()
            local id = target(user, "document")
            local result = admit(user, id, "existing_upload", false, {
                kind = "markdown", mime = "image/png", filename = "image.md", content = "image bytes",
            })
            test.is_false(result.success)
            test.contains(result.error, "This file has no text to add.")
            test.eq(#rows("SELECT id FROM kickside_event WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted'", { id }), 0)
        end)
        test.it("rejects a null selected document UUID before appending a delete", function()
            local user = owner()
            local id = target(user, "document")
            local response = content_request(user, "DELETE", "/api/knowledge/" .. id .. "/content",
                '{"external_id":"source-document","metadata":{"node_id":null}}')
            test.eq(response.status_code, 400, response.body)
            test.contains(response.body, "invalid selected document node ID")
            test.eq(#rows("SELECT id FROM kickside_event WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.deleted'", {id}), 0)
        end)
        for _, caller in ipairs({ "content", "upload", "archive", "callback", "existing_upload", "reference", "ingest_trait", "trait" }) do
            test.it("returns the binding's refusal for " .. caller, function()
                local user = owner()
                local id = target(user, "document")
                execute("UPDATE kickside_components SET impl_id = 'app:admission_refusing_engine' WHERE component_id = $1", { id })
                local result = admit(user, id, caller, true)
                if caller == "content" or caller == "reference" or caller == "existing_upload" then
                    test.is_false(result.success)
                    test.contains(result.error, "content admission refused")
                end
                test.eq(#rows("SELECT id FROM kickside_event WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted'", { id }), 0)
            end)
        end
        for _, engine in ipairs({ "document", "wiki", "receipt" }) do
            for _, caller in ipairs({ "content", "upload", "archive", "callback", "existing_upload", "reference", "ingest_trait", "trait" }) do
                test.it("admits " .. caller .. " through the " .. engine .. " binding", function()
                    local user = owner()
                    local id = target(user, engine)
                    local result = admit(user, id, caller)
                    test.is_true(result.success, assert(json.encode(result)))
                    test.eq(result.thread_id, id)
                    if engine == "receipt" then
                        test.eq(result.run_id, "run:" .. id)
                        test.eq(result.external_id, "admitted:" .. id)
                    else
                        test.is_nil(result.run_id)
                    end
                    local events = rows("SELECT body, external_id FROM kickside_event WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted'", { id })
                    if engine ~= "receipt" then
                        test.not_nil(result.projection_id)
                        test.eq(#events, 1)
                        local body = assert(json.decode(events[1].body))
                        test.eq(body.content, CONTENT)
                        test.eq(events[1].external_id, result.external_id)
                        test.not_nil(body.source_ref)
                        if caller ~= "archive" then test.not_nil(result.trace_context) end
                    else
                        test.eq(#events, 0)
                        test.is_nil(result.projection_id)
                    end
                end)
            end
        end
    end)
end

local function define_published_tests()
    test.describe("published upload content provider contract", function()
        test.after_each(cleanup_fixtures)
        test.it("admits a text upload and preserves its MIME parameters", function()
            local user = owner()
            local id = target(user, "document")
            local content_type = "application/vnd.example+json; charset=utf-8"
            local result = admit(user, id, "existing_upload", false, {
                mime = content_type, filename = "reference.json", content = CONTENT,
            })
            test.is_true(result.success, assert(json.encode(result)))
            local events = rows("SELECT body FROM kickside_event WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted'", { id })
            test.eq(#events, 1)
            local body = assert(json.decode(events[1].body))
            test.eq(body.content, CONTENT)
            test.eq(body.content_type, content_type)
        end)
        test.it("rejects binary content for an engine that accepts only text", function()
            local user = owner()
            local id = target(user, "document")
            local result = admit(user, id, "existing_upload", false, {
                kind = "text", mime = "image/png", filename = "reference.png", content = "Image bytes",
            })
            test.is_false(result.success)
            test.contains(result.error, "This file has no text to add.")
            test.eq(#rows("SELECT id FROM kickside_event WHERE thread_id = $1 AND type = 'kickside.knowledge.events:content.upserted'", { id }), 0)
        end)
    end)
end

local function define_retry_tests()
    test.describe("Knowledge source retry", function()
        test.after_each(cleanup_fixtures)
        test.it("routes Retry through the member endpoint and KB write gate", function()
            local user = owner()
            local id = target(user, "document", true)
            local path = "/api/knowledge/" .. id .. "/retry-source"
            local invalid = content_request(user, "POST", path, "{}")
            test.eq(invalid.status_code, 400, invalid.body)
            local request = assert(json.encode({node_id = uuid.v7(), failed_event_id = uuid.v7()}))
            local outsider = content_request(owner(), "POST", path, request)
            test.eq(outsider.status_code, 403, outsider.body)
            local unsupported = content_request(user, "POST", path, request)
            test.eq(unsupported.status_code, 400, unsupported.body)
            test.contains(unsupported.body, "does not support retrying failed sources")
        end)
    end)
end

local KEPT = "This document was changed after the import, so it was kept. Delete it in the knowledge base if you no longer need it."
local UPSERTED, DELETED = "kickside.knowledge.events:content.upserted", "kickside.knowledge.events:content.deleted"

-- One source per sink that removes documents, delivering its own input shape.
local SOURCES = {
    upload = {binding = "kickside.knowledge.sink:kb_upload_sink", input = function(user: string, revision: string): any
        return {upload_id = upload(user), source_version = revision}
    end},
    plain = {binding = "kickside.knowledge.sink:kb_embed_sink", input = function(_: string, revision: string): any
        return {title = "Reference", content = "The reference, revision " .. revision .. ".", content_type = "text/plain"}
    end},
}

local function define_source_delete_tests()
    for name, source in pairs(SOURCES) do
        test.describe("source deletion through the " .. name .. " sink", function()
            test.after_each(cleanup_fixtures)
            local user, id, identity, delivered = "", "", "", nil :: any

            local function write(origin: string, op: string, key: string, input: any, receipt: any?): any
                local sink = assert(assert(contract.get("kickside.data:writable"))
                    :with_actor(security.new_actor(user, {})):with_scope(security.named_scope("wippy.security:process"))
                    :open(source.binding))
                return assert(sink:write({origin = origin, config = {kb_id = id}, sink_op = op, identity_key = identity,
                    idempotency_key = key, resume_effect = false, input = input,
                    dest_ref = receipt and receipt.dest_ref, dest_version = receipt and receipt.dest_version}))
            end

            local function deliver(origin: string, key: string, revision: string): any
                local answer = write(origin, "upsert", key, source.input(user, revision))
                test.is_true(answer.success, tostring(answer.error and answer.error.message))
                return answer
            end

            local function prepare(engine: string?): ()
                user = owner()
                id = target(user, engine or "files")
                identity = "fixture:drive:" .. uuid.v7()
                delivered = deliver("first-automation", "first:1", "1")
            end

            local function change(): ()
                local edited = content_request(user, "POST", "/api/knowledge/" .. id .. "/ingest", assert(json.encode({
                    title = "Reference", content = "The reference, corrected by a person.", content_type = "text/plain",
                    external_id = identity})))
                test.eq(edited.status_code, 200, edited.body)
            end

            local function remove(key: string?): any
                return write("first-automation", "delete", key or "first:delete", {}, delivered)
            end

            local function events(kind: string): any
                return rows("SELECT external_version, body FROM kickside_event WHERE thread_id=$1 AND external_id=$2 AND type=$3 ORDER BY seq",
                    {id, identity, kind})
            end

            -- The engine holds the document after its events leave the thread.
            local function prune(document: any): ()
                execute("DELETE FROM kickside_event WHERE thread_id=$1 AND external_id=$2", {id, identity})
                execute("INSERT INTO kickside_component_meta (meta_id, component_id, key, value, created_at, updated_at) VALUES ($1, $2, 'fixture_document', $3, 0, 0)",
                    {uuid.v7(), id, assert(json.encode(document))})
            end

            local function kept(answer: any): ()
                test.is_false(answer.success)
                test.eq(answer.error.message, KEPT)
                test.eq(answer.error.code, "conflict")
                test.is_false(answer.error.retriable)
                test.eq(answer.error.scope, "item")
                test.is_nil(answer.dest_ref)
                test.eq(#events(DELETED), 0)
            end

            local function removed(answer: any, removals: integer): ()
                test.is_true(answer.success, tostring(answer.error and answer.error.message))
                test.eq(answer.result, "deleted")
                test.eq(answer.dest_ref.external_id, identity)
                test.eq(#events(DELETED), removals)
            end

            test.it("removes the document that still holds the delivery", function()
                prepare()
                removed(remove(), 1)
            end)
            test.it("leaves the document another automation delivered since", function()
                prepare()
                local second = deliver("second-automation", "second:1", "2")
                removed(remove(), 0)
                local texts = events(UPSERTED)
                test.eq(texts[#texts].external_version, second.dest_version)
            end)
            test.it("keeps a document changed since the delivery and says so on every attempt", function()
                prepare()
                change()
                kept(remove())
                kept(remove())
                kept(remove("first:delete-again"))
                local texts = events(UPSERTED)
                test.eq(#texts, 2)
                test.eq(assert(json.decode(texts[2].body)).content, "The reference, corrected by a person.")
            end)
            test.it("removes a changed document that the source delivered again", function()
                prepare()
                change()
                delivered = deliver("first-automation", "first:2", "2")
                removed(remove(), 1)
            end)
            test.it("asks the engine when the thread no longer holds the document's events", function()
                prepare()
                prune({exists = true, external_version = delivered.dest_version, publication_id = delivered.dest_ref.publication_id})
                removed(remove(), 1)

                prepare()
                prune({exists = true, external_version = "delivery:second:1"})
                removed(remove(), 0)

                prepare()
                prune({exists = true, external_version = "edited"})
                kept(remove())
            end)
            test.it("keeps its earlier answer for an engine that does not name the version", function()
                prepare("files_unversioned")
                prune({exists = true, external_version = delivered.dest_version, publication_id = delivered.dest_ref.publication_id})
                removed(remove(), 1)

                prepare("files_unversioned")
                prune({exists = true, external_version = "edited", publication_id = uuid.v7()})
                local answer = remove()
                if name == "plain" then return removed(answer, 1) end
                test.is_false(answer.success)
                test.contains(answer.error.message, "Upgrade the destination Knowledge engine")
                test.eq(#events(DELETED), 0)
            end)
            test.it("refuses read-only callers even without an idempotency key and avoids redundant deletes when gone", function()
                prepare()
                change()
                local reader = owner()
                execute("INSERT INTO kickside_component_access (access_id, subject_id, subject_type, component_id, source_component_id, access_mask, inherited, created_at) VALUES ($1, $2, 'user', $3, $4, 1, 0, 0)",
                    {uuid.v7(), reader, id, id})
                local ro_sink = assert(assert(contract.get("kickside.data:writable"))
                    :with_actor(security.new_actor(reader, {})):with_scope(security.named_scope("wippy.security:process"))
                    :open(source.binding))
                local denied = assert(ro_sink:write({origin = "first-automation", config = {kb_id = id},
                    sink_op = "delete", identity_key = identity, idempotency_key = "", resume_effect = false,
                    input = {}, dest_ref = delivered.dest_ref, dest_version = delivered.dest_version}))
                test.is_false(denied.success)
                if name == "plain" then
                    test.eq(denied.error.code, "permission_denied")
                end
                test.eq(#events(DELETED), 0)

                if name == "plain" then
                    prepare()
                    removed(remove("first:delete:1"), 1)
                    removed(remove("first:delete:2"), 1)
                end
            end)
            test.it("rejects spoofed delivery: external_version from public ingest and tool boundaries", function()
                prepare()
                local spoof_http = content_request(user, "POST", "/api/knowledge/" .. id .. "/ingest", assert(json.encode({
                    title = "Spoof", content = "Attempted delivery spoof.", content_type = "text/plain",
                    external_id = identity, external_version = "delivery:spoofed:1"})))
                test.eq(spoof_http.status_code, 400, spoof_http.body)
                test.contains(spoof_http.body, "delivery:")

                local spoof_meta = content_request(user, "POST", "/api/knowledge/" .. id .. "/ingest", assert(json.encode({
                    title = "Spoof", content = "Attempted metadata delivery spoof.", content_type = "text/plain",
                    external_id = identity, metadata = {external_version = "delivery:spoofed:2"}})))
                test.eq(spoof_meta.status_code, 400, spoof_meta.body)

                local tool_res, tool_err = funcs.new()
                    :with_actor(security.new_actor(user, {}))
                    :with_scope(security.named_scope("wippy.security:process"))
                    :with_context({kb_ids = {id}})
                    :call("kickside.knowledge.traits:kb_embed_tool", {
                        title = "Spoof", content = "Tool delivery spoof.", external_id = identity,
                        external_version = "delivery:spoofed:3"})
                test.is_nil(tool_res)
                test.not_nil(tool_err)
                test.is_true(errors.is(tool_err, errors.INVALID))
            end)
        end)
    end
end

return {
    run = test.run_cases(define_tests),
    run_published = test.run_cases(define_published_tests),
    run_retry = test.run_cases(define_retry_tests),
    run_source_delete = test.run_cases(define_source_delete_tests),
}
