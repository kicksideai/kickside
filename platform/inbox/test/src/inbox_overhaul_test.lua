-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Comprehensive tests for Inbox read/unread/archive state, bulk operations,
-- search/filter queries, cross-user isolation, agent traits (inbox_reader /
-- inbox_manager), automation event ports, and decision_content formatting.

local test = require("test")
local funcs = require("funcs")
local json = require("json")
local registry = require("registry")
local security = require("security")
local uuid = require("uuid")
local test_identity = require("test_identity")
local decision_content = require("decision_content")
local projection = require("projection_worker")
local bulk_handler = require("bulk_handler")
local state_handler = require("state_handler")

local SUBMIT_TOOL = "kickside.inbox.traits:inbox_submit_tool"
local LIST_TOOL = "kickside.inbox.traits:inbox_list_tool"
local GET_TOOL = "kickside.inbox.traits:inbox_get_tool"
local UPDATE_TOOL = "kickside.inbox.traits:inbox_update_tool"
local RESOLVE_TOOL = "kickside.inbox.traits:inbox_resolve_tool"
local DELETE_TOOL = "kickside.inbox.traits:inbox_delete_tool"
local CATCHUP_PROBE = "app:inbox_catchup_probe"

local function test_scope(): any
    local policy, err = security.policy("app:user")
    if err or not policy then error("inbox overhaul test policy: " .. tostring(err)) end
    local scope, serr = security.new_scope({ policy })
    if serr or not scope then error("inbox overhaul test scope: " .. tostring(serr)) end
    return scope
end

local function as_actor(actor_id: string): any
    if actor_id ~= "" then test_identity.ensure_user(actor_id) end
    return funcs.new()
        :with_actor(security.new_actor(actor_id, { security_groups = { "app:user" } }))
        :with_scope(test_scope())
end

local function catchup(actor_id: string): ()
    local _, err = as_actor(actor_id):call(CATCHUP_PROBE, {})
    test.is_nil(err, "catchup failed: " .. tostring(err))
end

local function run()
    test.describe("Inbox read/unread/archive projection fold", function()
        test.it("tracks read_at, archived_at, unread_count, and archived_count cleanly", function()
            local created, err1 = projection.run({
                projection = { body = {} },
                range = { to_seq = 1 },
                events = {
                    {
                        id = "ev-1",
                        type = "kickside.inbox.events:item.created",
                        body = {
                            id = "i1", item_type = "notice", title = "First", content = "Alpha",
                            priority = "high", actor_id = "u1", created_at = 100, metadata = {},
                        },
                    },
                    {
                        id = "ev-2",
                        type = "kickside.inbox.events:item.created",
                        body = {
                            id = "i2", item_type = "notice", title = "Second", content = "Beta",
                            priority = "urgent", actor_id = "u1", created_at = 200, metadata = {},
                        },
                    },
                },
            })
            test.is_nil(err1)
            test.eq(created.body.counts.item_count, 2)
            test.eq(created.body.counts.pending_count, 2)
            test.eq(created.body.counts.unread_count, 2)
            test.eq(created.body.counts.archived_count, 0)
            test.eq(created.body.counts.urgent_count, 1)
            test.eq(created.body.counts.high_count, 1)

            local after_state, err2 = projection.run({
                projection = { body = created.body },
                range = { to_seq = 3 },
                events = {
                    {
                        id = "ev-3",
                        type = "kickside.inbox.events:item.state_updated",
                        body = { id = "i1", read = true, read_at = 150, updated_at = 150 },
                    },
                    {
                        id = "ev-4",
                        type = "kickside.inbox.events:item.state_updated",
                        body = { id = "i2", archived = true, archived_at = 250, updated_at = 250 },
                    },
                },
            })
            test.is_nil(err2)
            test.eq(after_state.body.items.i1.read_at, 150)
            test.is_nil(after_state.body.items.i1.archived_at)
            test.eq(after_state.body.items.i2.archived_at, 250)
            test.eq(after_state.body.counts.item_count, 2)
            test.eq(after_state.body.counts.pending_count, 1)
            test.eq(after_state.body.counts.unread_count, 0)
            test.eq(after_state.body.counts.archived_count, 1)
            test.eq(after_state.body.counts.urgent_count, 0)
            test.eq(after_state.body.counts.high_count, 1)

            local restored, err3 = projection.run({
                projection = { body = after_state.body },
                range = { to_seq = 5 },
                events = {
                    {
                        id = "ev-5",
                        type = "kickside.inbox.events:item.state_updated",
                        body = { id = "i1", read = false, updated_at = 300 },
                    },
                    {
                        id = "ev-6",
                        type = "kickside.inbox.events:item.state_updated",
                        body = { id = "i2", archived = false, updated_at = 300 },
                    },
                },
            })
            test.is_nil(err3)
            test.is_nil(restored.body.items.i1.read_at)
            test.is_nil(restored.body.items.i2.archived_at)
            test.eq(restored.body.counts.pending_count, 2)
            test.eq(restored.body.counts.unread_count, 2)
            test.eq(restored.body.counts.archived_count, 0)
        end)
    end)

    test.describe("Inbox agent traits, search/filter, state transitions, and cross-user isolation", function()
        test.it("registers public inbox_reader and inbox_manager traits with approval guards on sensitive tools", function()
            local reader_trait, rerr = registry.get("kickside.inbox.traits:inbox_reader")
            test.is_nil(rerr)
            test.not_nil(reader_trait)
            test.is_true((reader_trait :: any).meta.public)
            test.eq((reader_trait :: any).meta.type, "agent.trait")

            local manager_trait, merr = registry.get("kickside.inbox.traits:inbox_manager")
            test.is_nil(merr)
            test.not_nil(manager_trait)
            test.is_true((manager_trait :: any).meta.public)
            test.eq((manager_trait :: any).meta.type, "agent.trait")

            local resolve_entry = registry.get("kickside.inbox.traits:inbox_resolve_tool")
            test.not_nil(resolve_entry)
            test.is_true((resolve_entry :: any).meta.approval.required)

            local delete_entry = registry.get("kickside.inbox.traits:inbox_delete_tool")
            test.not_nil(delete_entry)
            test.is_true((delete_entry :: any).meta.approval.required)
        end)

        test.it("declares automation event ports and state_updated event output on inbox_binding", function()
            local created_port = registry.get("kickside.inbox:item_created")
            test.not_nil(created_port)
            test.eq((created_port :: any).meta.type, "kickside.automation.port")
            test.eq((created_port :: any).data.binding, "kickside.inbox:inbox_binding")
            test.eq((created_port :: any).data.event, "kickside.inbox.events:item.created")

            local resolved_port = registry.get("kickside.inbox:item_resolved")
            test.not_nil(resolved_port)
            test.eq((resolved_port :: any).meta.type, "kickside.automation.port")
            test.eq((resolved_port :: any).data.binding, "kickside.inbox:inbox_binding")
            test.eq((resolved_port :: any).data.event, "kickside.inbox.events:item.resolved")

            local state_event = registry.get("kickside.inbox.events:item.state_updated")
            test.not_nil(state_event)
            test.eq((state_event :: any).meta.type, "kickside.core.threads.event")
        end)

        test.it("supports full read/unread, archive, search, resolve, delete, and strict actor isolation", function()
            local alice = "inbox-overhaul-alice-" .. uuid.v4()
            local bob = "inbox-overhaul-bob-" .. uuid.v4()

            local s1, e1 = as_actor(alice):call(SUBMIT_TOOL, {
                title = "Quarterly Vendor Renewal",
                content = "Review Kestrel Labs annual contract terms.",
                priority = "high",
                item_type = "notice",
            })
            test.is_nil(e1)
            test.is_true(s1.success)

            local s2, e2 = as_actor(alice):call(SUBMIT_TOOL, {
                title = "Security Rotation Notice",
                content = "Rotate staging API key before Friday.",
                priority = "urgent",
                item_type = "system",
            })
            test.is_nil(e2)
            test.is_true(s2.success)
            catchup(alice)

            -- List pending & unread
            local listed, lerr = as_actor(alice):call(LIST_TOOL, { status = "pending", unread = true })
            test.is_nil(lerr)
            test.eq(listed.total_count, 2)
            test.eq(listed.items[1].id, s2.id) -- urgent sorted first
            test.is_false(listed.items[1].is_read)

            -- Search query filter
            local searched, qerr = as_actor(alice):call(LIST_TOOL, { status = "pending", query = "kestrel" })
            test.is_nil(qerr)
            test.eq(searched.total_count, 1)
            test.eq(searched.items[1].id, s1.id)

            -- Get full item
            local got, gerr = as_actor(alice):call(GET_TOOL, { id = s1.id })
            test.is_nil(gerr)
            test.eq(got.item.title, "Quarterly Vendor Renewal")
            test.is_false(got.item.is_read)

            -- Mark read & archive via UpdateInboxItems
            local upd, uerr = as_actor(alice):call(UPDATE_TOOL, { action = "mark_read", id = s1.id })
            test.is_nil(uerr)
            test.is_true(upd.success)
            test.eq(#upd.succeeded, 1)

            local unread_after, urerr = as_actor(alice):call(LIST_TOOL, { status = "pending", unread = true })
            test.is_nil(urerr)
            test.eq(unread_after.total_count, 1)
            test.eq(unread_after.items[1].id, s2.id)

            local arch, aerr = as_actor(alice):call(UPDATE_TOOL, { action = "archive", ids = { s1.id } })
            test.is_nil(aerr)
            test.is_true(arch.success)

            local archived_list, alerr = as_actor(alice):call(LIST_TOOL, { status = "archived" })
            test.is_nil(alerr)
            test.eq(archived_list.total_count, 1)
            test.eq(archived_list.items[1].id, s1.id)
            test.is_true(archived_list.items[1].is_archived)

            -- Cross-user isolation: Bob sees zero items and cannot read/update/resolve/delete Alice's items
            local bob_list, blerr = as_actor(bob):call(LIST_TOOL, { status = "all" })
            test.is_nil(blerr)
            test.eq(bob_list.total_count, 0)

            local bob_get, bgerr = as_actor(bob):call(GET_TOOL, { id = s1.id })
            test.is_nil(bob_get)
            test.is_true(errors.is(bgerr, errors.NOT_FOUND))

            local bob_upd, buerr = as_actor(bob):call(UPDATE_TOOL, { action = "mark_read", id = s2.id })
            test.is_nil(buerr)
            test.is_false(bob_upd.success)
            test.eq(#bob_upd.succeeded, 0)
            test.eq(#bob_upd.failed, 1)

            local bob_res, brerr = as_actor(bob):call(RESOLVE_TOOL, { id = s2.id, action = "approve" })
            test.is_nil(bob_res)
            test.is_true(errors.is(brerr, errors.NOT_FOUND))

            local bob_del, bderr = as_actor(bob):call(DELETE_TOOL, { id = s2.id })
            test.is_nil(bob_del)
            test.is_true(errors.is(bderr, errors.NOT_FOUND))

            -- Anonymous actor refused
            local anon_list, anerr = as_actor(""):call(LIST_TOOL, {})
            test.is_nil(anon_list)
            test.is_true(errors.is(anerr, errors.PERMISSION_DENIED))

            -- Alice resolves s2 and deletes s1
            local resolved, res_err = as_actor(alice):call(RESOLVE_TOOL, { id = s2.id, action = "approve" })
            test.is_nil(res_err)
            test.is_true(resolved.success)
            test.eq(resolved.status, "approved")

            local deleted, del_err = as_actor(alice):call(DELETE_TOOL, { id = s1.id })
            test.is_nil(del_err)
            test.is_true(deleted.success)
            catchup(alice)

            local after_del, aderr = as_actor(alice):call(GET_TOOL, { id = s1.id })
            test.is_nil(after_del)
            test.is_true(errors.is(aderr, errors.NOT_FOUND))
        end)
    end)

    test.describe("Decision content nested formatting", function()
        test.it("renders shallow nested objects as readable Markdown lists instead of raw JSON fences", function()
            local rendered, err = decision_content.render({
                account = "Kestrel Labs",
                summary = {
                    owner = "Maya Chen",
                    amount = 4200,
                    tags = { "renewal", "annual" },
                },
            }, {})
            test.is_nil(err)
            test.contains(rendered, "- account: Kestrel Labs")
            test.contains(rendered, "**summary**")
            test.contains(rendered, "- owner: Maya Chen")
            test.contains(rendered, "- amount: 4200")
            test.contains(rendered, "- tags: renewal, annual")
            local fence_pos = tostring(rendered):find("```json", 1, true)
            test.is_nil(fence_pos, "shallow nested object should not fall back to raw JSON fence")
        end)
    end)

    test.describe("Inbox HTTP state and bulk endpoints", function()
        local function mock_http(raw_body: string?, id_param: string?)
            local state: { status: integer?, output: any } = { status = nil, output = nil }
            local h = {
                CONTENT = { JSON = "application/json" },
                STATUS = { OK = 200, UNAUTHORIZED = 401, BAD_REQUEST = 400, NOT_FOUND = 404, INTERNAL_ERROR = 500 },
                request = function()
                    return {
                        body = function() return raw_body, nil end,
                        param = function(_self: any, name: string) return name == "id" and id_param or nil end,
                    }
                end,
                response = function()
                    return {
                        set_content_type = function() end,
                        set_status = function(_self: any, code: integer) state.status = code end,
                        write_json = function(_self: any, body: any) state.output = body end,
                    }
                end,
            }
            return h, state
        end

        test.it("rejects unauthenticated requests and invalid bulk actions", function()
            local h1, s1 = mock_http('{"action":"mark_read","ids":["a"]}')
            bulk_handler._modules = { http = h1, security = { actor = function() return nil end }, json = json }
            bulk_handler.handler()
            bulk_handler._modules = {}
            test.eq(s1.status, 401)

            local h2, s2 = mock_http('{"action":"explode","ids":["a"]}')
            bulk_handler._modules = { http = h2, security = { actor = function() return { id = function() return "u1" end } end }, json = json }
            bulk_handler.handler()
            bulk_handler._modules = {}
            test.eq(s2.status, 400)
        end)

        test.it("deduplicates bulk ids, reports partial failures, and handles state updates", function()
            local calls: { string } = {}
            local h, st = mock_http('{"action":"archive","ids":["ok-1","ok-1","missing-2"]}')
            bulk_handler._modules = {
                http = h,
                json = json,
                security = { actor = function() return { id = function() return "u1" end } end },
                writer = {
                    update_state = function(id: string, patch: any)
                        calls[#calls + 1] = id .. ":" .. tostring(patch.archived)
                        if id == "missing-2" then
                            return nil, errors.new({ kind = errors.NOT_FOUND, message = "inbox.not_found" })
                        end
                        return { id = id, archived_at = 100 }, nil
                    end,
                },
                reader = { counts = function() return { item_count = 1, pending_count = 0, resolved_count = 0, archived_count = 1, unread_count = 0 } end },
            }
            bulk_handler.handler()
            bulk_handler._modules = {}
            test.eq(st.status, 200)
            test.eq(#calls, 2)
            test.eq(#st.output.succeeded, 1)
            test.eq(st.output.succeeded[1], "ok-1")
            test.eq(#st.output.failed, 1)
            test.eq(st.output.failed[1].id, "missing-2")
            test.eq(st.output.counts.archived_count, 1)

            local sh, sst = mock_http('{"read":true}', "item-9")
            state_handler._modules = {
                http = sh,
                json = json,
                security = { actor = function() return { id = function() return "u1" end } end },
                writer = {
                    update_state = function(id: string, patch: any)
                        test.eq(id, "item-9")
                        test.eq(patch.read, true)
                        return { id = id, item_type = "notice", title = "T", status = "pending", priority = "normal", read_at = 555 }, nil
                    end,
                },
            }
            state_handler.handler()
            state_handler._modules = {}
            test.eq(sst.status, 200)
            test.is_true(sst.output.success)
            test.is_true(sst.output.item.is_read)
            test.eq(sst.output.item.read_at, 555)
        end)

        test.it("orders equal-priority equal-timestamp items deterministically by id across state updates", function()
            local actor = "inbox-tiebreak-" .. uuid.v4()
            for i = 1, 8 do
                local submitted, err = as_actor(actor):call(SUBMIT_TOOL, {
                    item_type = "notice",
                    title = "Delivery " .. tostring(i),
                    content = "Body " .. tostring(i),
                    priority = "normal",
                })
                test.is_nil(err, "submit failed: " .. tostring(err))
                test.is_true(submitted.success)
            end
            catchup(actor)
            local before, berr = as_actor(actor):call(LIST_TOOL, { status = "pending", limit = 50 })
            test.is_nil(berr)
            test.eq(#before.items, 8)
            local order_before: { string } = {}
            for i, it in ipairs(before.items) do order_before[i] = it.id end
            for i = 2, #before.items do
                local prev, curr = before.items[i - 1], before.items[i]
                if prev.created_at == curr.created_at then
                    test.is_true(prev.id > curr.id, "expected descending id tie-break")
                end
            end

            -- Mark the last item read and verify the list order does not jump.
            local _, uerr = as_actor(actor):call(UPDATE_TOOL, { action = "mark_read", id = order_before[8] })
            test.is_nil(uerr)
            catchup(actor)
            local after, aerr = as_actor(actor):call(LIST_TOOL, { status = "pending", limit = 50 })
            test.is_nil(aerr)
            test.eq(#after.items, 8)
            for i, it in ipairs(after.items) do
                test.eq(it.id, order_before[i], "order must remain stable after marking item read")
            end
        end)
    end)
end

return { run = test.run_cases(run) }
