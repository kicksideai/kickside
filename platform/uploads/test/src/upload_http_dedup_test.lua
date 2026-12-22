-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local uuid = require("uuid")
local security = require("security")
local funcs = require("funcs")
local sql = require("sql")
local fs = require("fs")
local registry = require("registry")
local http_client = require("http_client")
local json = require("json")
local env = require("env")
local time = require("time")
local provision = require("provision")
local types = require("types")
local secret_cipher = require("secret_cipher")
local upload_tokens = require("upload_tokens")

local function provision_uploader()
    local owner = uuid.v4()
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
    local scope = security.named_scope("wippy.security:process")
    local _, provision_err = provision.ensure_user(actor, scope, owner)
    test.is_nil(provision_err, tostring(provision_err))
    return owner, actor, scope
end

local function count_uploads(owner)
    local db = assert(sql.get("app:db"))
    local rows, err = db:query("SELECT COUNT(*) AS n FROM kickside_uploads WHERE actor_id = $1", { owner })
    db:release()
    test.is_nil(err, tostring(err))
    return tonumber(rows[1].n)
end

local function row(upload_id)
    local db = assert(sql.get("app:db"))
    local rows, err = db:query([[SELECT storage_state, metadata, content_sha256
        FROM kickside_uploads WHERE uuid = $1]], { upload_id })
    db:release()
    test.is_nil(err, tostring(err))
    return rows[1]
end

local function processed(upload_id)
    for _ = 1, 500 do
        local current = row(upload_id)
        if current.storage_state == "completed" then return current end
        time.sleep("20ms")
    end
    error("upload " .. upload_id .. " did not complete")
end

-- The record a transcription stage leaves on a processed upload.
local function transcription_outcome(upload_id, code)
    local metadata = assert(json.decode(processed(upload_id).metadata))
    metadata.asr_error = code
    local db = assert(sql.get("app:db"))
    local _, err = db:execute("UPDATE kickside_uploads SET metadata = $1 WHERE uuid = $2",
        { assert(json.encode(metadata)), upload_id })
    db:release()
    test.is_nil(err, tostring(err))
end

local function send(actor, scope, bytes)
    local response, err = funcs.new():with_actor(actor):with_scope(scope)
        :with_context({ upload_bytes = bytes, upload_filename = "recording.txt" })
        :call("app:upload_create_probe")
    test.is_nil(err, tostring(err))
    test.eq(response.status, 200)
    return response.body
end

local function stored_files(storage)
    local names = {}
    for entry in assert(storage:readdir(".")) do
        names[#names + 1] = entry.name
    end
    table.sort(names)
    return table.concat(names, "\n")
end

return { run = test.run_cases(function()
    test.describe("Upload HTTP deduplication response", function()
        test.it("returns the existing UUID and deduped only for identical bytes uploaded again by the same user", function()
            local owner, actor, scope = provision_uploader()
            local bytes = "HTTP upload content " .. uuid.v4()
            local function upload(filename)
                local response, err = funcs.new():with_actor(actor):with_scope(scope)
                    :with_context({ upload_bytes = bytes, upload_filename = filename })
                    :call("app:upload_create_probe")
                test.is_nil(err, tostring(err))
                test.not_nil(response)
                test.eq(response.status, 200)
                test.is_true(response.body.success)
                test.eq(response.body.component_id, types.component_id_for_owner(owner))
                test.not_nil(response.body.uuid)
                return response.body
            end

            local first = upload("first.txt")
            test.is_nil(first.deduped)
            local second = upload("second.txt")
            test.eq(second.uuid, first.uuid)
            test.is_true(second.deduped, "duplicate HTTP response includes deduped = true")
        end)

        test.it("runs the placement stages for each request that resolves to an existing upload", function()
            local owner, actor, scope = provision_uploader()
            local bytes = "HTTP upload content " .. uuid.v4()
            local function upload(filename, marker)
                local response, err = funcs.new():with_actor(actor):with_scope(scope)
                    :with_context({ upload_bytes = bytes, upload_filename = filename,
                        upload_metadata = json.encode({ duplicate_marker = marker }) })
                    :call("app:upload_create_probe")
                test.is_nil(err, tostring(err))
                test.eq(response.status, 200)
                return response.body
            end
            local function placements(upload_id)
                local db = assert(sql.get("app:db"))
                local rows, err = db:query("SELECT marker FROM upload_duplicate_probe WHERE upload_id = $1 ORDER BY marker",
                    { upload_id })
                db:release()
                test.is_nil(err, tostring(err))
                local markers = {}
                for _, row in ipairs(rows) do markers[#markers + 1] = row.marker end
                return table.concat(markers, ",")
            end

            local first = upload("first.txt", "a-first")
            local second = upload("second.txt", "b-second")
            test.eq(second.uuid, first.uuid)
            test.is_true(second.deduped)
            test.eq(count_uploads(owner), 1)
            test.eq(placements(first.uuid), "b-second")
        end)
    end)

    test.describe("Deduplication of an upload a missing transcriber left without text", function()
        for _, code in ipairs({ "transcriber_missing", "transcriber_unavailable" }) do
            test.it("processes the same bytes again after " .. code .. " and keeps the earlier upload", function()
                local owner, actor, scope = provision_uploader()
                local bytes = "recording " .. uuid.v4()
                local first = send(actor, scope, bytes)
                transcription_outcome(first.uuid, code)
                local before = row(first.uuid)

                local second = send(actor, scope, bytes)
                test.is_true(second.uuid ~= first.uuid)
                test.is_nil(second.deduped)
                test.eq(count_uploads(owner), 2)
                local after = row(first.uuid)
                test.eq(after.storage_state, before.storage_state)
                test.eq(after.metadata, before.metadata)

                processed(second.uuid)
                local third = send(actor, scope, bytes)
                test.eq(third.uuid, second.uuid)
                test.is_true(third.deduped)
            end)
        end

        test.it("keeps an upload whose transcriber answered as the duplicate", function()
            for _, code in ipairs({ "transcription_failed", "too_large" }) do
                local _, actor, scope = provision_uploader()
                local bytes = "recording " .. uuid.v4()
                local first = send(actor, scope, bytes)
                transcription_outcome(first.uuid, code)
                local second = send(actor, scope, bytes)
                test.eq(second.uuid, first.uuid)
                test.is_true(second.deduped)
            end
        end)

        test.it("resolves two uploads of the same bytes at the same moment to one new upload", function()
            local owner, actor, scope = provision_uploader()
            local bytes = "recording " .. uuid.v4()
            local first = send(actor, scope, bytes)
            transcription_outcome(first.uuid, "transcriber_missing")

            local pending = {}
            for index = 1, 2 do
                local future, err = funcs.new():with_actor(actor):with_scope(scope)
                    :with_context({ upload_bytes = bytes, upload_filename = "recording.txt" })
                    :async("app:upload_create_probe")
                test.is_nil(err, tostring(err))
                pending[index] = future
            end
            local ids = {}
            for index, future in ipairs(pending) do
                local _, open = future:response():receive()
                test.is_true(open)
                local payload, err = future:result()
                test.is_nil(err, tostring(err))
                local response = payload:data()
                test.eq(response.status, 200)
                ids[index] = response.body.uuid
            end
            test.eq(ids[1], ids[2])
            test.is_true(ids[1] ~= first.uuid)
            test.eq(count_uploads(owner), 2)
        end)

        test.it("leaves another account's upload of the same bytes as its duplicate", function()
            local _, actor, scope = provision_uploader()
            local _, other, other_scope = provision_uploader()
            local bytes = "recording " .. uuid.v4()
            local mine = send(actor, scope, bytes)
            local theirs = send(other, other_scope, bytes)
            processed(theirs.uuid)
            transcription_outcome(mine.uuid, "transcriber_missing")
            send(actor, scope, bytes)

            local again = send(other, other_scope, bytes)
            test.eq(again.uuid, theirs.uuid)
            test.is_true(again.deduped)
        end)
    end)

    test.describe("Multipart completion tokens", function()
        test.it("keeps the authenticated issuance time when binding a callback to a child upload", function()
            local key = assert(secret_cipher.load_key(assert(env.get("kickside.uploads.env:encryption_key"))))
            local issued = os.time() - 86000
            local prior = {upload_id = uuid.v4(), function_id = "app:callback_probe", actor_id = uuid.v4(),
                actor_context = "{}", issued_at = issued}
            local metadata = {__upload_token = assert(secret_cipher.seal(assert(json.encode(prior)),key))}
            local child = uuid.v4()
            test.is_nil(require("token_flow").rebind_child_tokens(metadata,child))
            local rebound = assert(upload_tokens.unpack(metadata.__upload_token))
            test.eq(rebound.upload_id,child)
            test.eq(rebound.actor_id,prior.actor_id)
            test.eq(rebound.issued_at,issued)
            prior.issued_at = os.time() + 86400
            local fresh = assert(upload_tokens.unpack(assert(upload_tokens.pack(prior))))
            test.is_true(fresh.issued_at <= os.time())
        end)

        test.it("rejects malformed and expired tokens without creating uploads or storing files", function()
            local owner, actor, scope = provision_uploader()
            local auth_store = assert(security.token_store("kickside.users.security:tokens"))
            local bearer = assert(auth_store:create(actor, scope, {expiration = "1h"}))
            auth_store:close()
            local gateway = assert(registry.get("app:gateway"))
            local port = assert(tostring(gateway.data.addr):match(":(%d+)$"))
            local url = "http://127.0.0.1:" .. port .. "/reference/uploads"
            local boundary = "upload-token-fixture-" .. uuid.v4()
            local file = '--' .. boundary .. '\r\nContent-Disposition: form-data; name="file"; filename="token.txt"'
                .. '\r\nContent-Type: text/plain\r\n\r\nfixture ' .. uuid.v4() .. '\r\n'
            local function upload(fields)
                local body = file
                for _, field in ipairs(fields) do
                    body = body .. '--' .. boundary .. '\r\nContent-Disposition: form-data; name="upload_token"'
                        .. '\r\n\r\n' .. field .. '\r\n'
                end
                local response, err = http_client.post(url, {
                    timeout = 10,
                    headers = {Authorization = "Bearer " .. bearer,
                        ["Content-Type"] = "multipart/form-data; boundary=" .. boundary},
                    body = body .. '--' .. boundary .. '--\r\n',
                })
                test.is_nil(err, tostring(err))
                return response.status_code, assert(json.decode(response.body))
            end

            local key = assert(secret_cipher.load_key(assert(env.get("kickside.uploads.env:encryption_key"))))
            local issued_id = uuid.v4()
            local declaration = {upload_id = issued_id, function_id = "app:callback_probe",
                actor_id = owner, actor_context = "{}"}
            local valid = assert(upload_tokens.pack(declaration))
            declaration.issued_at = os.time() - 86401
            local expired = assert(secret_cipher.seal(assert(json.encode(declaration)), key))
            local token_flow = require("token_flow")
            local expired_id, expired_err = token_flow.bound_token_upload_id({__upload_token = expired})
            test.is_nil(expired_err)
            test.is_nil(expired_id)
            local mixed_id, mixed_err = token_flow.bound_token_upload_id({__upload_tokens = {valid, "not a token"}})
            test.is_nil(mixed_err)
            test.eq(mixed_id, issued_id)
            local storage = assert(fs.get("app:uploads"))
            local before = stored_files(storage)
            for _, fields in ipairs({{""}, {"not a token"}, {expired}, {valid, valid}}) do
                local status, body = upload(fields)
                test.eq(status, 400)
                test.is_false(body.success)
                test.is_nil(body.uuid)
                test.eq(count_uploads(owner), 0)
                test.eq(stored_files(storage), before)
            end

            local fixture_db = assert(sql.get("app:db"))
            assert(fixture_db:execute([[CREATE TABLE IF NOT EXISTS kickside_mcp_credentials
                (credential_id TEXT PRIMARY KEY, actor_id TEXT NOT NULL, whitelist_json TEXT NOT NULL)]]))
            assert(fixture_db:release())
            local stamp = os.time() - 300
            local identity = {version = 2, principal = {kind = "user", id = owner},
                authorized_by = {kind = "user", id = owner}, captured_at = "2026-11-23T11:15:45Z", credential_id = uuid.v4()}
            declaration.actor_context, declaration.issued_at = assert(json.encode(identity)), stamp
            valid = assert(secret_cipher.seal(assert(json.encode(declaration)), key))
            local db_with_key = assert(sql.get("app:db"))
            assert(db_with_key:execute("INSERT INTO kickside_mcp_credentials (credential_id,actor_id,whitelist_json) VALUES ($1,$2,$3)",
                {identity.credential_id, owner, assert(json.encode({uuid.v4()}))}))
            assert(db_with_key:release())
            local upload_scope = security.new_scope({
                assert(security.policy("kickside.uploads:token_call")),
                assert(security.policy("kickside.uploads.security:uploads_resource_access")),
                assert(security.policy("kickside.uploads.security:retention_db_access")),
            })
            local receipt, scope_err = funcs.new():with_actor(actor):with_scope(upload_scope)
                :call("kickside.uploads.persist:token_unpack", valid, true)
            test.is_nil(scope_err, tostring(scope_err))
            test.is_nil(receipt.error, tostring(receipt.error))
            local scoped, frozen = receipt.value, receipt.token
            local admitted = assert(json.decode(scoped.actor_context))
            test.eq(admitted.version, 3)
            test.not_nil(admitted.workload_scope.prefixes)
            test.eq(#admitted.workload_scope.prefixes, 0)
            local remove = assert(sql.get("app:db"))
            assert(remove:execute("DELETE FROM kickside_mcp_credentials WHERE credential_id=$1", {identity.credential_id}))
            assert(remove:release())
            test.eq(assert(upload_tokens.unpack(frozen)).actor_context, scoped.actor_context)
            local status, accepted = upload({valid})
            test.eq(status, 200, tostring(accepted.details or accepted.error))
            test.is_true(accepted.success)
            test.eq(accepted.uuid, issued_id)
            test.eq(count_uploads(owner), 1)
            local db = assert(sql.get("app:db"))
            local row = assert(db:query("SELECT metadata FROM kickside_uploads WHERE uuid=$1", {issued_id}))[1]
            assert(db:release())
            local saved = assert(upload_tokens.unpack(assert(json.decode(row.metadata)).__upload_token))
            test.eq(saved.issued_at, stamp)
            test.eq(saved.actor_id, owner)
            test.is_nil(assert(json.decode(saved.actor_context)).credential_id)
            local admitted_files = stored_files(storage)
            test.is_true(admitted_files ~= before)
            local duplicate_status, duplicate = upload({valid})
            test.eq(duplicate_status, 409)
            test.is_false(duplicate.success)
            test.eq(count_uploads(owner), 1)
            test.eq(stored_files(storage), admitted_files)
        end)
    end)
end) }
