-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local contract = require("contract")
local security = require("security")
local channel = require("channel")
local json = require("json")
local uuid = require("uuid")
local component = require("component")
local identity = require("test_identity")

local WRITE = "kickside.inbox.sink:inbox_write"

local function frame(id: string): (any, any, any)
    identity.ensure_user(id)
    local policy, err = security.policy("app:user")
    test.is_nil(err)
    local actor = security.new_actor(id, { security_groups = { "app:user" } })
    local scope = security.new_scope({ policy })
    local definition, get_err = contract.get("kickside.component:component_service")
    test.is_nil(get_err)
    local service, open_err = definition:with_actor(actor):with_scope(scope):open()
    test.is_nil(open_err)
    local writable, writable_err = contract.get("kickside.data:writable")
    test.is_nil(writable_err)
    local sink, sink_err = writable:with_actor(actor):with_scope(scope):open("kickside.inbox.sink:inbox_sink")
    test.is_nil(sink_err)
    return funcs.new():with_actor(actor):with_scope(scope), service, sink
end

local function source(service: any): string
    local result, err = service:register({ impl_id = "kickside.core:thread" })
    test.is_nil(err)
    test.is_true(result.success)
    return result.component_id
end

local function write(caller: any, source_id: string, key: string, body: string?, op: string?, delivery: string?): any
    local result, err = caller:call(WRITE, {
        origin = "aggregate-test", sink_op = "upsert",
        idempotency_key = delivery,
        input = { source_id = source_id, aggregate_key = key, content = body,
            status = op == "resolve" and "resolved" or nil,
            metadata = { count = body == "Three" and 3 or 1, link = "/review" } },
    })
    test.is_nil(err)
    test.is_true(result.success, tostring(result.error and result.error.message))
    return result
end

local function item(caller: any, id: string): any
    local _, catchup_err = caller:call("app:inbox_catchup_probe", {})
    test.is_nil(catchup_err)
    local result, err = caller:call("app:inbox_read_probe", { id = id })
    test.is_nil(err)
    return result
end

return { run = test.run_cases(function()
    test.describe("Inbox aggregate lifecycle", function()
        test.it("creates, updates, resolves and reopens one source-key item", function()
            local caller, service = frame("aggregate-lifecycle-" .. uuid.v4())
            local sid = source(service)
            local first = write(caller, sid, "review", "One", nil, "aggregate-first")
            local id = first.dest_ref.item_id
            test.eq(first.result, "created")
            local original = item(caller, id)
            test.not_nil(original)
            test.eq(original.status, "pending")
            local updated = write(caller, sid, "review", "Three", nil, "aggregate-update")
            test.eq(updated.dest_ref.item_id, id)
            test.eq(updated.result, "updated")
            local current = item(caller, id)
            test.eq(current.content, "Three")
            test.eq(current.metadata.count, 3)
            test.eq(current.metadata.link, "/review")
            test.eq(current.created_event_id, original.created_event_id)
            test.eq(write(caller, sid, "review", "Three", nil, "aggregate-update").result, "updated")
            local resolved = write(caller, sid, "review", nil, "resolve", "aggregate-resolve")
            test.eq(resolved.result, "updated")
            test.eq(item(caller, id).status, "resolved")
            test.eq(write(caller, sid, "review", "One").dest_ref.item_id, id)
            current = item(caller, id)
            test.eq(current.status, "pending")
            test.is_nil(current.resolved_at)
            test.is_nil(current.action)
            test.eq(current.content, "One")
            write(caller, sid, "review", nil, "resolve", "aggregate-resolve")
            test.eq(item(caller, id).status, "pending")
            test.eq(write(caller, sid, "other", "One").dest_ref.item_id == id, false)
            test.eq(write(caller, source(service), "review", "One").dest_ref.item_id == id, false)
        end)

        test.it("closes an item with the producer's note of why the work ended", function()
            local caller, service = frame("aggregate-note-" .. uuid.v4())
            local sid = source(service)
            local id = write(caller, sid, "review", "One", nil, "note-first").dest_ref.item_id
            local closed, err = caller:call("app:inbox_delivery_probe", { operation = "close", source_id = sid,
                aggregate_key = "review", delivery = "note-close", metadata = { outcome = { state = "expired" } } })
            test.is_nil(err)
            test.eq(closed.id, id)
            local current = item(caller, id)
            test.eq(current.status, "resolved")
            test.eq(current.metadata.outcome.state, "expired")
            test.eq(current.metadata.link, "/review")
            local replay, replay_err = caller:call("app:inbox_delivery_probe", { operation = "close", source_id = sid,
                aggregate_key = "review", delivery = "note-close", metadata = { outcome = { state = "expired" } } })
            test.is_nil(replay_err)
            test.eq(replay.id, id)
            local _, conflict = caller:call("app:inbox_delivery_probe", { operation = "close", source_id = sid,
                aggregate_key = "review", delivery = "note-close", metadata = { outcome = { state = "approved" } } })
            test.not_nil(conflict, "one delivery key names one closing note")
        end)

        test.it("exposes aggregate configuration through the writable contract", function()
            local caller, service, sink = frame("aggregate-contract-" .. uuid.v4())
            local sid = source(service)
            local request = { config = { source_id = sid, aggregate_key = "review" },
                sink_op = "upsert", origin = "aggregate-test", idempotency_key = "contract-first",
                input = { content = "One" } }
            local created, create_err = sink:write(request)
            test.is_nil(create_err)
            test.is_true(created.success)
            local id = created.dest_ref.item_id
            test.eq(item(caller, id).status, "pending")
            request.idempotency_key = "contract-resolve"
            request.input = { status = "resolved" }
            local resolved, resolve_err = sink:write(request)
            test.is_nil(resolve_err)
            test.is_true(resolved.success)
            test.eq(resolved.result, "updated")
            test.eq(resolved.dest_ref.item_id, id)
            test.eq(item(caller, id).status, "resolved")
            request.input = { content = "Changed" }
            local conflict, conflict_err = sink:write(request)
            test.is_nil(conflict_err)
            test.is_false(conflict.success)
            test.eq(conflict.error.code, "idempotency_conflict")
        end)

        test.it("resolving absent work stays absent and cannot close a later creation on replay", function()
            local caller, service = frame("aggregate-absent-" .. uuid.v4())
            local sid = source(service)
            local resolved = write(caller, sid, "review", nil, "resolve", "absent-resolve")
            test.is_nil(item(caller, resolved.dest_ref.item_id))
            local created = write(caller, sid, "review", "One")
            write(caller, sid, "review", nil, "resolve", "absent-resolve")
            test.eq(item(caller, created.dest_ref.item_id).status, "pending")
        end)

        test.it("keeps legacy source status and empty optional aggregate config inert", function()
            local caller = frame("aggregate-legacy-" .. uuid.v4())
            local result, err = caller:call(WRITE, { origin = "aggregate-test", identity_key = "legacy",
                config = { aggregate_key = "" }, idempotency_key = "legacy-first",
                input = { content = "One", status = "complete" } })
            test.is_nil(err)
            test.is_true(result.success)
            test.eq(result.dest_ref.item_id, "legacy")
            test.eq(item(caller, "legacy").status, "pending")
        end)

        test.it("allows a human action again after the aggregate reopens", function()
            local caller, service = frame("aggregate-actions-" .. uuid.v4())
            local sid = source(service)
            local id = write(caller, sid, "review", "One").dest_ref.item_id
            item(caller, id)
            local first, err = caller:call("app:inbox_delivery_probe", { operation = "resolve", id = id })
            test.is_nil(err)
            test.eq(first.status, "dismissed")
            write(caller, sid, "review", "Three")
            test.eq(item(caller, id).status, "pending")
            local second, second_err = caller:call("app:inbox_delivery_probe", { operation = "resolve", id = id })
            test.is_nil(second_err)
            test.eq(second.status, "dismissed")
            test.is_false(first.resolution_id == second.resolution_id)
        end)

        test.it("keeps refreshed work pending when an older human decision arrives late", function()
            local result, err = funcs.call("kickside.inbox.persist:projection_worker", {
                projection = { body = {} }, range = { to_seq = 3 }, events = {
                    { id = "created", type = "kickside.inbox.events:item.created", body = {
                        id = "item", item_type = "notice", title = "One", source_id = "source", aggregate_key = "review" } },
                    { id = "refreshed", type = "kickside.inbox.events:item.version", body = {
                        id = "item", title = "Three", source_id = "source", aggregate_key = "review", status = "pending" } },
                    { id = "late", type = "kickside.inbox.events:item.resolved", body = {
                        id = "item", status = "dismissed", resolution_id = "resolve:item:created" } },
                },
            })
            test.is_nil(err)
            test.eq(result.body.items.item.status, "pending")
            local decided, decision_err = funcs.call("kickside.inbox.persist:projection_worker", {
                projection = { body = result.body }, range = { to_seq = 4 }, events = {
                    { id = "current", type = "kickside.inbox.events:item.resolved", body = {
                        id = "item", status = "dismissed", resolution_id = "resolve:item:refreshed" } },
                },
            })
            test.is_nil(decision_err)
            test.eq(decided.body.items.item.status, "dismissed")
        end)

        test.it("racing updates share one item and retain both durable deliveries", function()
            local caller, service = frame("aggregate-race-" .. uuid.v4())
            local sid = source(service)
            local ready, start, done = channel.new(2), channel.new(2), channel.new(2)
            for n = 1, 2 do
                coroutine.spawn(function()
                    ready:send(true)
                    start:receive()
                    local result, err = caller:call(WRITE, { origin = "aggregate-test",
                        idempotency_key = "aggregate-race-" .. tostring(n),
                        input = { source_id = sid, aggregate_key = "review", content = tostring(n) } })
                    done:send({ result = result, err = err })
                end)
            end
            ready:receive(); ready:receive()
            start:send(true); start:send(true)
            local first, second = done:receive(), done:receive()
            test.is_nil(first.err); test.is_nil(second.err)
            test.is_true(first.result.success, tostring(first.result.error and first.result.error.message))
            test.is_true(second.result.success, tostring(second.result.error and second.result.error.message))
            test.eq(first.result.dest_ref.item_id, second.result.dest_ref.item_id)
            local current = item(caller, first.result.dest_ref.item_id)
            test.is_true(current.content == "1" or current.content == "2")
            local listing, list_err = caller:call("app:inbox_read_probe", { list = true })
            test.is_nil(list_err)
            test.eq(#listing.items, 1)
            test.eq(listing.counts.pending_count, 1)
            for n = 1, 2 do
                local replay, replay_err = caller:call(WRITE, { origin = "aggregate-test",
                    idempotency_key = "aggregate-race-" .. tostring(n),
                    input = { source_id = sid, aggregate_key = "review", content = tostring(n) } })
                test.is_nil(replay_err)
                test.is_true(replay.success)
            end
            test.eq(item(caller, current.id).content, current.content)
        end)

        test.it("deletes an item of a revoked source after its creation event has left the history window", function()
            local owner_id, recipient_id = "aggregate-owner-" .. uuid.v4(), "aggregate-reader-" .. uuid.v4()
            local _, service = frame(owner_id)
            local recipient = frame(recipient_id)
            local sid = source(service)
            local subject = { subject_id = recipient_id, subject_type = "user" }
            local grant, err = service:grant_subtree({ root_component_id = sid, subject = subject, access_mask = 1 })
            test.is_nil(err); test.is_true(grant.success)
            local id = write(recipient, sid, "review", "One").dest_ref.item_id
            test.not_nil(item(recipient, id))
            local swept, sweep_err = recipient:call("app:inbox_retention_probe", { items = { id } })
            test.is_nil(sweep_err)
            test.is_false(swept.created[id], "the creation event must have left the log")
            local revoked, revoke_err = service:revoke_subtree({ root_component_id = sid, subject = subject })
            test.is_nil(revoke_err); test.is_true(revoked.success)
            local deleted, delete_err = recipient:call(WRITE, { origin = "aggregate-test", sink_op = "delete",
                input = {}, identity_key = id, idempotency_key = "delete-" .. id })
            test.is_nil(delete_err)
            test.is_true(deleted.success, tostring(deleted.error and deleted.error.message))
            local restored, restore_err = service:grant_subtree({ root_component_id = sid, subject = subject, access_mask = 1 })
            test.is_nil(restore_err); test.is_true(restored.success)
            local _, catchup_err = recipient:call("app:inbox_catchup_probe", {})
            test.is_nil(catchup_err)
            test.is_nil(item(recipient, id), "the deleted item must not return with restored access")
        end)

        test.it("keeps a created item durable while the projection lags and shows it once the projection resumes", function()
            local caller, service = frame("aggregate-lag-" .. uuid.v4())
            local sid = source(service)
            for index = 1, 100 do write(caller, sid, "history-" .. index, "Historic " .. index) end
            local _, caught_up_err = caller:call("app:inbox_catchup_probe", {})
            test.is_nil(caught_up_err, tostring(caught_up_err))

            local paused, pause_err = caller:call("app:inbox_projection_control_probe", { op = "pause" })
            test.is_nil(pause_err, tostring(pause_err))
            test.eq(paused.status, "paused")

            local created = write(caller, sid, "lagging", "Created while the projection lags", nil, "lag-create")
            test.eq(created.result, "created")
            local id = created.dest_ref.item_id
            test.is_nil(caller:call("app:inbox_read_probe", { id = id }), "a lagging projection must not return a creation it has not applied")
            local _, behind_err = caller:call("app:inbox_catchup_probe", {})
            test.not_nil(behind_err, "a paused projection does not report the read model as current")

            local resumed, resume_err = caller:call("app:inbox_projection_control_probe", { op = "resume" })
            test.is_nil(resume_err, tostring(resume_err))
            test.eq(resumed.status, "active")
            local current = item(caller, id)
            test.not_nil(current)
            test.eq(current.status, "pending")
            test.eq(current.content, "Created while the projection lags")
        end)

        test.it("catches up across a multi-batch backlog and preserves review, dedup, deletion and cursor rules", function()
            local owner_id = "aggregate-backlog-" .. uuid.v4()
            local caller = frame(owner_id)
            local actor = security.new_actor(owner_id, { security_groups = { "app:user" } })
            local policy = security.policy("app:user")
            local scope = security.new_scope({ policy })
            local definition, def_err = contract.get("kickside.core:threads")
            test.is_nil(def_err)
            local threads, open_err = (definition :: any):with_actor(actor):with_scope(scope):open()
            test.is_nil(open_err)
            local seed, seed_err = caller:call("app:inbox_delivery_probe", {
                operation = "create",
                item_type = "notice",
                title = "Inbox load seed",
                content = "Historical inbox volume",
            })
            test.is_nil(seed_err, tostring(seed_err))
            test.not_nil(seed and seed.id)
            local thread_id = component.singleton_component_id(owner_id, "kickside.inbox")
            test.not_nil(thread_id)

            local prefix = uuid.v4()
            local total = 450
            local offset = 0
            while offset < total do
                local size = math.min(200, total - offset)
                local batch = {}
                for i = 1, size do
                    local index = offset + i
                    local key = prefix .. "-" .. tostring(index)
                    batch[i] = {
                        type = "kickside.inbox.events:item.created",
                        role = "user",
                        body = {
                            id = key,
                            item_type = "notice",
                            title = "Historical notice " .. tostring(index),
                            content = "Historical committed notice",
                            actor_id = owner_id,
                            created_at = os.time() - 3600,
                            priority = "normal",
                            metadata = {},
                            source_id = key,
                        },
                        external = {
                            external_source = "kickside.inbox.backlog",
                            external_id = key,
                            external_version = "1",
                        },
                    }
                end
                local receipt, batch_err = threads:append_events({ thread_id = thread_id, events = batch })
                test.is_nil(batch_err, tostring(batch_err))
                test.eq(receipt.inserted, size)
                offset = offset + size
            end

            local created, create_err = caller:call("app:inbox_delivery_probe", {
                operation = "create",
                item_type = "notice",
                title = "Backlog version " .. prefix,
                content = "Original delivery",
            })
            test.is_nil(create_err, tostring(create_err))
            test.not_nil(created and created.id)
            local id = created.id
            test.not_nil(item(caller, id))

            local resolved, resolve_err = caller:call("app:inbox_delivery_probe", { operation = "resolve", id = id })
            test.is_nil(resolve_err, tostring(resolve_err))
            test.eq(resolved.status, "dismissed")
            test.eq(item(caller, id).status, "dismissed")
            local resolution_id = resolved.resolution_id
            local genesis_id = resolved.created_event_id

            local version_event = {
                type = "kickside.inbox.events:item.version",
                role = "user",
                body = {
                    id = id,
                    item_type = "notice",
                    title = "Updated inbox content",
                    content = "Updated delivery after the review",
                    metadata = { revision = 2 },
                    delivery_key = "version-" .. id,
                },
                external = {
                    external_source = "kickside.inbox",
                    external_id = "delivery:" .. id,
                    external_version = "1",
                },
            }
            local appended, append_err = threads:append_event({ thread_id = thread_id, event = version_event })
            test.is_nil(append_err, tostring(append_err))
            test.eq(appended.inserted, 1)

            local updated = item(caller, id)
            test.not_nil(updated)
            test.eq(updated.title, "Updated inbox content")
            test.eq(updated.content, "Updated delivery after the review")
            test.eq(updated.status, "dismissed")
            test.eq(updated.action, "dismiss")
            test.eq(updated.resolved_at, resolved.resolved_at)
            local updated_form, updated_form_err = json.encode(updated.form)
            test.is_nil(updated_form_err)
            local resolved_form, resolved_form_err = json.encode(resolved.form)
            test.is_nil(resolved_form_err)
            test.eq(updated_form, resolved_form)
            test.eq(updated.created_event_id, genesis_id)
            test.eq(updated.metadata.revision, 2)

            local cursor = 1
            local has_genesis = false
            local resolutions = {}
            while cursor <= appended.max_seq do
                local page, list_err = threads:list_events({
                    thread_id = thread_id,
                    from_seq = cursor,
                    to_seq = appended.max_seq,
                    ascending = true,
                    limit = 200,
                })
                test.is_nil(list_err, tostring(list_err))
                test.is_false(page.source_gap == true)
                local rows = page.events or {}
                test.is_true(#rows > 0)
                local prev = cursor - 1
                for _, ev in ipairs(rows) do
                    test.is_true(ev.seq > prev and ev.seq <= appended.max_seq)
                    prev = ev.seq
                    if ev.id == genesis_id then has_genesis = true end
                    if ev.type == "kickside.inbox.events:item.resolved" then
                        local body = type(ev.body) == "string" and json.decode(ev.body) or ev.body
                        if type(body) == "table" and body.id == id then
                            resolutions[#resolutions + 1] = body
                        end
                    end
                end
                cursor = prev + 1
            end
            test.is_true(has_genesis)
            test.eq(#resolutions, 1)
            test.eq(resolutions[1].resolution_id, resolution_id)

            local replay, replay_err = threads:append_event({ thread_id = thread_id, event = version_event })
            test.is_nil(replay_err, tostring(replay_err))
            test.eq(replay.inserted, 0)
            test.eq(replay.duplicates, 1)

            local absent_id = uuid.v4()
            local _, absent_resolve_err = caller:call("app:inbox_delivery_probe", { operation = "resolve", id = absent_id })
            test.is_true(errors.is(absent_resolve_err, errors.NOT_FOUND), tostring(absent_resolve_err))
            local _, absent_delete_err = caller:call("app:inbox_delivery_probe", { operation = "delete", id = absent_id })
            test.is_true(errors.is(absent_delete_err, errors.NOT_FOUND), tostring(absent_delete_err))

            local deleted_once, del_err_1 = caller:call("app:inbox_delivery_probe", { operation = "delete", id = id })
            test.is_nil(del_err_1, tostring(del_err_1))
            test.is_true(deleted_once == true)
            local deleted_twice, del_err_2 = caller:call("app:inbox_delivery_probe", { operation = "delete", id = id })
            test.is_nil(del_err_2, tostring(del_err_2))
            test.is_true(deleted_twice == true)
            test.is_nil(item(caller, id))

            local late_event = {
                type = "kickside.inbox.events:item.version",
                role = "user",
                body = {
                    id = id,
                    item_type = "notice",
                    title = "Updated inbox content",
                    content = "Late delivery after deletion",
                    metadata = { revision = 3 },
                    delivery_key = "version-" .. id .. "-late",
                },
                external = {
                    external_source = "kickside.inbox",
                    external_id = "delivery:" .. id .. "-late",
                    external_version = "1",
                },
            }
            local late, late_err = threads:append_event({ thread_id = thread_id, event = late_event })
            test.is_nil(late_err, tostring(late_err))
            test.eq(late.inserted, 1)
            local after_late = item(caller, id)
            test.is_nil(after_late)
            local pair, cur_err = threads:get_projection_cursor({
                thread_id = thread_id,
                kind = "kickside.inbox:items",
            })
            test.is_nil(cur_err, tostring(cur_err))
            test.is_true(pair.cursor.last_seq >= late.max_seq)
        end)

        test.it("requires live source authority for writes and reads", function()
            local owner_id, recipient_id = "aggregate-owner-" .. uuid.v4(), "aggregate-reader-" .. uuid.v4()
            local owner, service = frame(owner_id)
            local recipient = frame(recipient_id)
            local sid = source(service)
            local grant, err = service:grant_subtree({ root_component_id = sid,
                subject = { subject_id = recipient_id, subject_type = "user" }, access_mask = 1 })
            test.is_nil(err); test.is_true(grant.success)
            local id = write(recipient, sid, "review", "One").dest_ref.item_id
            test.not_nil(item(recipient, id))
            local other_id = write(owner, sid, "review", "Three").dest_ref.item_id
            test.not_nil(item(owner, other_id))
            test.is_nil(item(owner, id))
            local revoked, revoke_err = service:revoke_subtree({ root_component_id = sid,
                subject = { subject_id = recipient_id, subject_type = "user" } })
            test.is_nil(revoke_err); test.is_true(revoked.success)
            test.is_nil(item(recipient, id))
            local listing, list_err = recipient:call("app:inbox_read_probe", { list = true })
            test.is_nil(list_err)
            test.eq(#listing.items, 0)
            test.eq(listing.counts.pending_count, 0)
            for _, op in ipairs({ "upsert", "resolve" }) do
                local denied, denied_err = recipient:call(WRITE, { origin = "aggregate-test", sink_op = "upsert",
                    input = { source_id = sid, aggregate_key = "review", content = "Private",
                        status = op == "resolve" and "resolved" or "pending" } })
                test.is_nil(denied_err)
                test.is_false(denied.success)
                test.eq(denied.error.code, "permission_denied")
            end
        end)
    end)
end) }
