-- Threads binding integration. Drives the kickside.core:threads contract under real
-- actors through contract.get():with_actor():with_scope():open() so the component
-- contract resolves the acting actor: create registers a component (visible via a
-- kickside_components row), list is access-filtered to the owner, a non-member is
-- excluded, upsert is idempotent on a natural key, and a registered
-- projection is removed via its rollback. Runs on SQLite and PostgreSQL.

local test = require("test")
local security = require("security")
local json = require("json")
local registry = require("registry")
local uuid = require("uuid")
local sql = require("sql")
local pin = require("pin")
local retention_repo = require("retention_repo")

local CREATE = "create"
local FIND = "find"
local LOCATE = "upsert"
local UPDATE = "update"
local DELETE = "delete"
local LIST = "list"
local LIST_EVENTS = "list_events"
local FIND_EXTERNAL = "find_event_by_external"
local APPEND_EVENTS = "append_events"
local APPEND_EVENT = "append_event"
local EMIT = "emit"
local LIST_CHILDREN = "list_children"
local LIST_EDGES = "list_edges"
local LIST_CLASSES = "list_classes"
local REGISTER_PROJECTION = "register_projection"
local LIST_PROJECTIONS = "list_projections"
local PAUSE_PROJECTION = "pause_projection"
local RESUME_PROJECTION = "resume_projection"
local REMOVE_PROJECTION = "remove_projection"
local TEST_WORKER = "app:test_count_worker"
local fixture = require("fixture")

local function append_input_schema(method_name: string): string
    local entry = assert(registry.get("kickside.core:threads"))
    for _, method in ipairs(entry.data.methods) do
        if method.name == method_name then return method.input_schemas[1].definition end
    end
    error("missing Threads contract method " .. method_name)
end

local function define_tests()
    test.describe("Threads Contract", function()
        local context = fixture.new()
        local suffix, owner, stranger = context.suffix, context.owner, context.stranger
        local test_scope = context.test_scope
        local run_as = context.run_as
        local as_owner = context.as_owner
        local publish_as_owner = context.publish_as_owner
        local component_id_of = context.component_id_of
        local component_row_exists = context.component_row_exists
        local component_meta = context.component_meta
        local register_bare_component = context.register_bare_component
        local projection_count = context.projection_count
        local projection_body_of = context.projection_body_of
        local set_private_context_raw = context.set_private_context_raw
        local private_context_raw = context.private_context_raw
        local insert_orphan_thread = context.insert_orphan_thread
        local event_type_count = context.event_type_count
        local delete_thread_only = context.delete_thread_only
        local thread_ids = context.thread_ids
        local index_of = context.index_of

        for _, actor_id in ipairs({"system:knowledge.injection", "system:unlisted"}) do
            test.it("refuses cross-component publication from " .. actor_id, function()
                local created = as_owner(CREATE, {thread_class = "exact_actor_" .. suffix,
                    impl_id = "app:threads_test_event_kind"})
                local result, err = run_as(actor_id, APPEND_EVENTS, {thread_id = created.thread_id,
                    events = {{type = "app:threads_knowledge_created", role = "system", body = {},
                        external = {external_source = "test", external_id = uuid.v4()}}}},
                    assert(security.new_scope({assert(security.policy("app:threads_test_user_append_scope"))})))
                test.is_nil(result)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
                local events, read_err = as_owner(LIST_EVENTS, {thread_id = created.thread_id})
                test.is_nil(read_err); test.eq(#events.events, 0)
            end)
        end

        test.it("carries subject expectations, append versions and subject reads through the binding", function()
            local created, create_err = as_owner(CREATE, { title = "Subject contracts", impl_id = "app:threads_test_event_kind" })
            test.is_nil(create_err)
            local id = created.thread_id
            local before, read_err = as_owner(FIND, { thread_id = id, subject = "settings" })
            test.is_nil(read_err)
            test.eq(before.subject_version, 0)
            local appended, err = as_owner(APPEND_EVENT, { thread_id = id,
                expect = { subject = "settings", version = 0, also = { subject = "schema", version = 0 } },
                event = { type = "app:threads_test_external", subject = "settings", body = {} } })
            test.is_nil(err)
            test.eq(appended.events[1].subject_version, 1)
            local _, stale = as_owner(APPEND_EVENTS, { thread_id = id,
                expect = { subject = "settings", version = 0 },
                events = { { type = "app:threads_test_external", subject = "settings", body = {} } } })
            test.eq(stale:kind(), errors.CONFLICT)
            local found, find_err = as_owner(FIND, { thread_id = id, subject = "settings" })
            test.is_nil(find_err)
            test.eq(found.subject, "settings")
            test.eq(found.subject_version, 1)
            local page, list_err = as_owner(LIST_EVENTS, { thread_id = id, ascending = true })
            test.is_nil(list_err)
            local event = page.events[#page.events]
            test.eq(event.subject, "settings")
            test.eq(event.subject_version, 1)
            local _, schema_err = as_owner(APPEND_EVENT, { thread_id = id,
                event = { type = "app:threads_test_external", subject = "schema", body = {} } })
            test.is_nil(schema_err)
            local _, stale_schema = as_owner(APPEND_EVENTS, { writes = { {
                thread_id = id,
                expect = { subject = "settings", version = 1, also = { subject = "schema", version = 0 } },
                events = { { type = "app:threads_test_external", subject = "settings", body = {} } },
            } } })
            test.is_true(errors.is(stale_schema, errors.CONFLICT))
            test.eq(stale_schema:details().reason, "version_mismatch")
            test.eq(stale_schema:details().subject, "schema")
            test.eq(stale_schema:details().version, 1)
            test.eq(stale_schema:details().expected, 0)
            local hidden, hidden_err = run_as(stranger, FIND, { thread_id = id, subject = "settings" })
            test.is_nil(hidden_err)
            test.is_nil(hidden)
        end)

        test.it("refuses a top-level expectation alongside writes before appending", function()
            local created, create_err = as_owner(CREATE, { impl_id = "app:threads_test_event_kind" })
            test.is_nil(create_err)
            local id = created.thread_id
            local _, seed_err = as_owner(APPEND_EVENT, { thread_id = id,
                event = { type = "app:threads_test_external", subject = "schema", body = {} } })
            test.is_nil(seed_err)

            local args = {
                writes = { { thread_id = id,
                    events = { { type = "app:threads_test_external", subject = "item", body = {} } },
                } },
                expect = { subject = "item", version = 0, also = { { subject = "schema", version = 0 } } },
            }
            local result, err = as_owner(APPEND_EVENTS, args)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.INVALID))
            test.eq(err:message(), "put expect inside each write when using writes")
            local page, read_err = as_owner(LIST_EVENTS, { thread_id = id })
            test.is_nil(read_err)
            test.eq(#page.events, 1)
        end)

        test.it("declares expectations at write level for the writes input", function()
            local schema = append_input_schema(APPEND_EVENTS)
            local write = { thread_id = "thread", events = { { type = "app:threads_test_external" } },
                expect = { head = 0 } }
            test.is_true((json.validate_string(schema, assert(json.encode(write)))))
            test.is_true((json.validate_string(schema, assert(json.encode({ writes = { write } })))))
            test.is_false((json.validate_string(schema, assert(json.encode({ writes = { write }, expect = { head = 0 } })))))
        end)

        test.it("rejects malformed writes even with a valid single append", function()
            local created, create_err = as_owner(CREATE, { impl_id = "app:threads_test_event_kind" })
            test.is_nil(create_err)
            local id = created.thread_id
            local args: any = { thread_id = id,
                events = { { type = "app:threads_test_external", subject = "item", body = {} } } }
            for _, writes in ipairs({ false, "writes", 1, { invalid = true } }) do
                args.writes = writes
                args.expect = { subject = "item", version = 0 }
                local result, err = as_owner(APPEND_EVENTS, args)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID))
                test.eq(err:message(), "put expect inside each write when using writes")

                args.expect = nil
                result, err = as_owner(APPEND_EVENTS, args)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID))
            end
            local page, read_err = as_owner(LIST_EVENTS, { thread_id = id })
            test.is_nil(read_err)
            test.eq(#page.events, 0)
        end)

        test.it("declares the additional subject rules on both append schemas", function()
            local event = { type = "app:threads_test_external" }
            for _, method in ipairs({ APPEND_EVENT, APPEND_EVENTS }) do
                local schema = append_input_schema(method)
                local also = { { subject = string.rep("é", 128), version = 0 } }
                local args = { thread_id = "thread", expect = { subject = "item", version = 0, also = also } }
                if method == APPEND_EVENT then args.event = event else args.events = { event } end
                test.is_true((json.validate_string(schema, assert(json.encode(args)))))
                also[1].subject = "line\nbreak"
                test.is_false((json.validate_string(schema, assert(json.encode(args)))))
                local definition = assert(json.decode(schema))
                test.eq(definition["$defs"].subjectVersion.properties.subject.description,
                    "Exact subject of 1–256 UTF-8 bytes, without ASCII control characters.")
            end
        end)

        test.it("applies the same primary subject byte limit through both append methods", function()
            local event = { type = "app:threads_test_external" }
            local created = assert(as_owner(CREATE, { impl_id = "app:threads_test_event_kind" }))
            for _, method in ipairs({ APPEND_EVENT, APPEND_EVENTS }) do
                local schema = append_input_schema(method)
                local expect = { subject = string.rep("é", 128), version = 0 }
                local args = { thread_id = created.thread_id, expect = expect }
                if method == APPEND_EVENT then args.event = event else args.events = { event } end
                test.is_true((json.validate_string(schema, assert(json.encode(args)))))
                test.eq(assert(as_owner(method, args)).inserted, 1)
                for _, invalid in ipairs({ "", "line\nbreak", "control\127" }) do
                    expect.subject = invalid
                    test.is_false((json.validate_string(schema, assert(json.encode(args)))))
                end
                for _, oversized in ipairs({ string.rep("a", 257), string.rep("é", 129) }) do
                    expect.subject = oversized
                    local result, err = as_owner(method, args)
                    test.is_nil(result)
                    test.is_true(errors.is(err, errors.INVALID))
                end
            end
        end)

        test.it("rejects control characters and enforces the UTF-8 byte limit on additional subjects", function()
            local created, create_err = as_owner(CREATE, { impl_id = "app:threads_test_event_kind" })
            test.is_nil(create_err)
            local event = { type = "app:threads_test_external", subject = "item", body = {} }
            local id = created.thread_id
            for _, method in ipairs({ APPEND_EVENT, APPEND_EVENTS }) do
                local pair = { subject = "", version = 0 }
                local args = { thread_id = id, expect = { subject = "item", version = 0, also = { pair } } }
                if method == APPEND_EVENT then args.event = event else args.events = { event } end
                for _, subject in ipairs({ "line\nbreak", string.rep("é", 129) }) do
                    pair.subject = subject
                    local result, err = as_owner(method, args)
                    test.is_nil(result)
                    test.is_true(errors.is(err, errors.INVALID))
                    test.eq(err:message(), "append event ingest: subject must be a non-empty string of at most 256 bytes without control characters")
                end
            end
            local saved, err = as_owner(APPEND_EVENT, { thread_id = id, event = event,
                expect = { subject = "item", version = 0, also = { { subject = string.rep("é", 128), version = 0 } } } })
            test.is_nil(err)
            test.eq(saved.events[1].seq, 1)
        end)

        test.it("appends an ordered batch only when all subject expectations match", function()
            local created, create_err = as_owner(CREATE, { title = "Compound append", impl_id = "app:threads_test_event_kind" })
            test.is_nil(create_err)
            local id = created.thread_id
            local expect: any = { subject = "item", version = 0, also = {
                { subject = "schema", version = 0 },
                { subject = "zeta", version = 0 },
                { subject = "alpha", version = 0 },
            } }
            local events = {
                { type = "app:threads_test_external", subject = "item", body = {} },
                { type = "app:threads_test_external", subject = "zeta", body = {} },
                { type = "app:threads_test_external", subject = "alpha", body = {} },
            }
            local first, err = as_owner(APPEND_EVENTS, { writes = {
                { thread_id = id, expect = expect, events = events },
            } })
            test.is_nil(err)
            test.eq(first.writes[1].inserted, 3)
            for i, event in ipairs(first.writes[1].events) do
                test.eq(event.seq, i)
                test.eq(event.subject, events[i].subject)
                test.eq(event.subject_version, 1)
            end

            expect.version = 1
            expect.also[3].version = 1
            local refused, stale = as_owner(APPEND_EVENTS, { thread_id = id, expect = expect, events = events })
            test.is_nil(refused)
            test.is_true(errors.is(stale, errors.CONFLICT))
            test.is_false(stale:retryable())
            test.eq(stale:details().reason, "version_mismatch")
            test.eq(stale:details().subject, "zeta")
            test.eq(stale:details().version, 1)
            test.eq(stale:details().expected, 0)
            local found, find_err = as_owner(FIND, { thread_id = id, subject = "item" })
            test.is_nil(find_err)
            test.eq(found.subject_version, 1)
            local page, list_err = as_owner(LIST_EVENTS, { thread_id = id })
            test.is_nil(list_err)
            test.eq(#page.events, 3)

            expect.also[3].version = 0
            local _, two_stale = as_owner(APPEND_EVENT, { thread_id = id, expect = expect, event = events[1] })
            test.is_true(errors.is(two_stale, errors.CONFLICT))
            test.eq(two_stale:details().subject, "zeta")
            expect.also[2].version, expect.also[3].version = 1, 1
            local next, next_err = as_owner(APPEND_EVENT, { thread_id = id, expect = expect,
                type = "app:threads_test_external", subject = "item", body = {} })
            test.is_nil(next_err)
            test.eq(next.events[1].seq, 4)
            test.eq(next.events[1].subject_version, 2)
        end)

        test.it("normalizes subject guards and preserves the order of writes to one thread", function()
            local created = assert(as_owner(CREATE, { impl_id = "app:threads_test_event_kind" }))
            local id = created.thread_id
            local event = { type = "app:threads_test_external", subject = "item", body = {} }
            local writes = {}
            for i = 1, 8 do
                local item = { subject = "item", version = i - 1 }
                local schema = { subject = "schema", version = 0 }
                local expect = { subjects = { item, schema } }
                if i % 2 == 0 then
                    expect = { subject = item.subject, version = item.version, also = i == 2 and schema or { schema } }
                end
                writes[i] = { thread_id = id, expect = expect, events = { event } }
            end
            local result = assert(as_owner(APPEND_EVENTS, { writes = writes }))
            for i, written in ipairs(result.writes) do
                test.eq(written.events[1].seq, i)
                test.eq(written.events[1].subject_version, i)
            end
        end)

        test.it("refuses ambiguous append arguments and bounds the uniform guard", function()
            local created = assert(as_owner(CREATE, { impl_id = "app:threads_test_event_kind" }))
            local id = created.thread_id
            local event = { type = "app:threads_test_external", subject = "item", body = {} }
            local writes = { { thread_id = id, events = { event } } }
            local function invalid(method, args)
                local result, err = as_owner(method, args)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID), tostring(err))
            end
            invalid(APPEND_EVENTS, { writes = writes, thread_id = id })
            invalid(APPEND_EVENTS, { writes = writes, events = { event } })
            invalid(APPEND_EVENT, { thread_id = id, writes = writes, event = event })
            local misplaced = { type = event.type, expect = { head = 0 } }
            invalid(APPEND_EVENT, { thread_id = id, event = misplaced })
            invalid(APPEND_EVENTS, { thread_id = id, events = { misplaced } })
            invalid(APPEND_EVENT, { thread_id = id, event = event,
                expect = { subject = "item", version = 0, subjects = { { subject = "schema", version = 0 } } } })
            invalid(APPEND_EVENT, { thread_id = id, event = event,
                expect = { subjects = { { subject = "item", version = 0 }, { subject = "item", version = 1 } } } })
            local subjects = {}
            for i = 1, 65 do subjects[i] = { subject = "guard:" .. i, version = 0 } end
            local result = assert(as_owner(APPEND_EVENT, { thread_id = id, event = event, expect = { subjects = subjects } }))
            test.eq(result.inserted, 1)
            subjects[66] = { subject = "guard:66", version = 0 }
            invalid(APPEND_EVENT, { thread_id = id, event = event, expect = { subjects = subjects } })
        end)

        test.it("preserves a nested table through an identity-bound contract call", function()
            -- This deliberately uses the production contract path rather than a
            -- stub: contract.get -> with_actor -> with_scope -> open -> method call.
            -- The persisted attrs make the callee's received nested value observable.
            local created, err = run_as(owner, CREATE, {
                thread_class = "nested-contract-" .. suffix,
                attrs = {
                    source = { kind = "binding", id = "binding-" .. suffix },
                    payload = { lead = { email = "round5@example.test" }, tags = { "round5", "boundary" } },
                },
            })
            test.is_nil(err)
            if type(created) ~= "table" or type(created.thread) ~= "table" then
                error("thread create returned no thread payload")
            end
            local attrs = created.thread.attrs
            if type(attrs) ~= "string" then
                error("thread create returned non-string attrs")
            end
            local decoded, decode_err = json.decode(attrs)
            test.is_nil(decode_err)
            test.eq((((decoded :: table).source :: table).kind), "binding")
            test.eq((((((decoded :: table).payload :: table).lead :: table).email)), "round5@example.test")
            test.eq((((((decoded :: table).payload :: table).tags :: { any })[2])), "boundary")
        end)

        test.it("create exposes the declared parent in children and graph reads", function()
            local parent, parent_err = as_owner(CREATE, { title = "Parent" })
            test.is_nil(parent_err)
            local child, child_err = as_owner(CREATE, { title = "Child", parent_id = parent.thread_id })
            test.is_nil(child_err)
            local children, children_err = as_owner(LIST_CHILDREN, { thread_id = parent.thread_id })
            test.is_nil(children_err)
            test.eq(#children.children, 1)
            test.eq(children.children[1].id, child.thread_id)
            local graph, graph_err = as_owner(LIST_EDGES, { thread_id = parent.thread_id })
            test.is_nil(graph_err)
            test.eq(#graph.edges, 1)
            test.eq(graph.edges[1].from_thread_id, child.thread_id)
            test.eq(graph.edges[1].to_thread_id, parent.thread_id)
            test.eq(graph.edges[1].edge_type, "parent")
            local _, denied = run_as(stranger, LIST_CHILDREN, { thread_id = parent.thread_id })
            test.not_nil(denied)
        end)

        test.it("list_children and list_edges return only what the reader may read", function()
            local user_b = "thread-viewer-" .. suffix
            local parent = assert(as_owner(CREATE, { title = "Shared Parent" }))
            local shared_child = assert(as_owner(CREATE, {
                title = "Shared Child",
                parent_id = parent.thread_id,
                attrs = { visibility = "shared" },
            }))
            local private_child = assert(as_owner(CREATE, {
                title = "Private Child",
                parent_id = parent.thread_id,
                attrs = { secret = "top-secret-child-attrs" },
            }))
            -- Move private_child's component out of parent's component subtree before granting READ on parent,
            -- while keeping its active kickside_thread_edge parent edge in the thread graph.
            context.reparent_component_to_root(owner, private_child.component_id)

            local shared_peer = assert(as_owner(CREATE, { title = "Shared Peer" }))
            local private_peer = assert(as_owner(CREATE, {
                title = "Private Peer",
                attrs = { secret = "top-secret-peer" },
            }))
            context.insert_thread_edge(parent.thread_id, shared_peer.thread_id, "reference", { label = "public-out" })
            context.insert_thread_edge(parent.thread_id, private_peer.thread_id, "reference", { secret_edge = "hidden-out" })
            context.insert_thread_edge(private_peer.thread_id, parent.thread_id, "mention", { secret_edge = "hidden-in" })
            context.insert_thread_edge(parent.thread_id, parent.thread_id, "self_loop", { self = true })

            context.grant_component_read(owner, parent.component_id, user_b)
            context.grant_component_read(owner, shared_peer.component_id, user_b)

            -- Owner sees both children and all 6 edges (2 parent + 3 peer + 1 self-loop without UNION ALL duplication).
            local owner_kids = assert(as_owner(LIST_CHILDREN, { thread_id = parent.thread_id }))
            test.eq(#owner_kids.children, 2)
            local owner_edges = assert(as_owner(LIST_EDGES, { thread_id = parent.thread_id }))
            test.eq(#owner_edges.edges, 6)

            -- userB holds READ on parent, shared_child (via parent subtree), and shared_peer,
            -- but NOT on private_child or private_peer.
            local viewer_kids, vk_err = run_as(user_b, LIST_CHILDREN, { thread_id = parent.thread_id, limit = 1 })
            test.is_nil(vk_err)
            test.eq(#viewer_kids.children, 1)
            test.eq(viewer_kids.children[1].id, shared_child.thread_id)

            local viewer_edges, ve_err = run_as(user_b, LIST_EDGES, { thread_id = parent.thread_id })
            test.is_nil(ve_err)
            test.eq(#viewer_edges.edges, 3)
            for _, edge in ipairs(viewer_edges.edges) do
                test.is_nil(edge.peer_component_id)
                test.is_true(edge.from_thread_id ~= private_child.thread_id and edge.to_thread_id ~= private_child.thread_id)
                test.is_true(edge.from_thread_id ~= private_peer.thread_id and edge.to_thread_id ~= private_peer.thread_id)
            end
        end)

        test.it("create registers a thread component owned by the actor", function()
            local res, err = as_owner(CREATE, { thread_class = "ct_create_" .. suffix, title = "Hello" })
            test.is_nil(err)
            test.not_nil(res)
            test.not_nil(res.thread_id)
            test.not_nil(res.component_id)

            local cid = component_id_of(res.thread_id :: string)
            test.eq(cid, res.component_id)

            local row = component_row_exists(res.component_id :: string)
            test.not_nil(row)
            test.eq(row.impl_id, "kickside.core:thread")
        end)

        test.it("list returns the owner's threads and excludes a non-member", function()
            local cls = "ct_list_" .. suffix
            local created, err = as_owner(CREATE, { thread_class = cls })
            test.is_nil(err)
            local thread_id = created.thread_id

            -- Owner sees it.
            local owner_list = as_owner(LIST, { thread_class = cls })
            test.not_nil(owner_list)
            test.is_true(index_of(thread_ids(owner_list), thread_id) ~= nil)

            -- A stranger with no grant does not.
            local stranger_list, slerr = run_as(stranger, LIST, { thread_class = cls })
            test.is_nil(slerr)
            test.is_false(index_of(thread_ids(stranger_list), thread_id) ~= nil)
        end)

        test.it("list_events returns an events array for the owner and denies a non-member", function()
            local created = as_owner(CREATE, { thread_class = "ct_events_" .. suffix })
            local thread_id = created.thread_id

            -- Owner: READ passes, events is an array (empty for a fresh thread).
            local res, err = as_owner(LIST_EVENTS, { thread_id = thread_id })
            test.is_nil(err)
            test.not_nil(res)
            test.eq(type(res.events), "table")

            -- Stranger: READ gate denies.
            local _, serr = run_as(stranger, LIST_EVENTS, { thread_id = thread_id })
            test.not_nil(serr)
        end)

        test.it("a declared event source commits its empty primary thread with its component", function()
            local id = register_bare_component(owner, uuid.v4(),
                "app:threads_empty_source_kind", { title = "Empty source" })
            test.not_nil(component_row_exists(id))
            test.eq(component_id_of(id), id)
            local thread, thread_err = as_owner(FIND, { thread_id = id })
            test.is_nil(thread_err)
            test.eq(thread.thread_class, "test.empty.source")
            test.eq(thread.attrs.owner_principal.kind, "user")
            test.eq(thread.attrs.owner_principal.id, owner)
            test.eq(thread.attrs.user_ids[1], owner)

            local head, head_err = as_owner(LIST_EVENTS, { thread_id = id, limit = 1 })
            test.is_nil(head_err)
            test.eq(#head.events, 0)
            test.eq(head.max_pruned_seq, 0)
            test.eq(head.next_seq, 1)
            test.is_nil(head.source_gap)

            local window, window_err = as_owner(LIST_EVENTS, {
                thread_id = id, from_seq = 7, ascending = true, event_type = "app:threads_test_external",
            })
            test.is_nil(window_err)
            test.eq(#window.events, 0)
            test.eq(window.max_pruned_seq, 0)
            test.eq(window.next_seq, 7)
            test.is_nil(window.source_gap)
            test.eq(component_id_of(id), id)
            test.eq(event_type_count(id, "app:threads_test_external"), 0)

            local emitted, emit_err = publish_as_owner({ operation = "emit", component_id = id,
                type = "app:threads_test_external", body = { first = true } })
            test.is_nil(emit_err)
            test.not_nil(emitted)
            local page, page_err = as_owner(LIST_EVENTS, {
                thread_id = id, from_seq = head.next_seq, ascending = true,
            })
            test.is_nil(page_err)
            test.eq(#page.events, 1)
            test.eq(tonumber(page.events[1].seq), head.next_seq)
            test.eq(page.events[1].type, "app:threads_test_external")
            test.eq(page.next_seq, 2)
            test.eq(component_id_of(id), id)
            local db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if not db then error("retention db unavailable: " .. tostring(db_err)) end
            local policy, policy_err = retention_repo.find_by_thread(db, id)
            test.is_nil(policy_err)
            test.is_nil(policy)
            local inherited, inherited_err = retention_repo.normalize(policy)
            test.is_nil(inherited_err)
            test.eq(inherited.event_hot_retention_days, 7)
            local _, update_err = retention_repo.upsert(db, id, { event_hot_retention_days = 37 })
            db:release()
            test.is_nil(update_err)
            local _, again_err = publish_as_owner({ operation = "emit", component_id = id,
                type = "app:threads_test_external", body = { second = true } })
            test.is_nil(again_err)
            db, db_err = sql.get("app:db")
            if db_err or not db then error("retention db unavailable: " .. tostring(db_err)) end
            policy, policy_err = retention_repo.find_by_thread(db, id)
            db:release()
            test.is_nil(policy_err)
            test.eq(policy.event_hot_retention_days, 37)
        end)

        test.it("a never-emitted declared source accepts its first retention pin", function()
            local id = register_bare_component(owner, uuid.v4(),
                "app:threads_empty_source_kind", { title = "Pinned empty source" })
            local db, db_err = sql.get("app:db")
            test.is_nil(db_err)
            if not db then error("retention db unavailable: " .. tostring(db_err)) end
            local receipt, pin_err = pin.pin_lower(db, { thread_id = id,
                consumer_key = "empty-source-reader", command_id = "subscribe", command_generation = 1,
                target_cursor = 0 })
            db:release()
            test.is_nil(pin_err)
            test.eq(receipt.target_cursor, 0)
            test.eq(receipt.pin_generation, 1)
            test.eq(event_type_count(id, "app:threads_test_external"), 0)
        end)

        test.it("failed first-emission completion preserves the registered primary row and its pin", function()
            local id = register_bare_component(owner, uuid.v4(),
                "app:threads_empty_invalid_projection_kind", { title = "Pinned initialization failure" })
            local db, db_err = sql.get("app:db")
            if db_err or not db then error("test db unavailable: " .. tostring(db_err)) end
            local receipt, pin_err = pin.pin_lower(db, { thread_id = id,
                consumer_key = "initialization-reader", command_id = "subscribe", command_generation = 1,
                target_cursor = 0 })
            db:release()
            test.is_nil(pin_err)
            test.eq(receipt.pin_generation, 1)
            local _, emit_err = publish_as_owner({ operation = "emit", component_id = id,
                type = "app:threads_test_external", body = {} })
            test.not_nil(emit_err)
            db, db_err = sql.get("app:db")
            if db_err or not db then error("test db unavailable: " .. tostring(db_err)) end
            local rows, rows_err = db:query("SELECT event_count, deleting_at FROM kickside_thread WHERE id = $1", { id })
            local held, read_err = pin.read(db, id, "initialization-reader")
            db:release()
            test.is_nil(rows_err)
            test.eq(#rows, 1)
            test.is_nil(rows[1].deleting_at)
            test.eq(tonumber(rows[1].event_count), 0)
            test.is_nil(read_err)
            test.not_nil(held)
            test.eq(held.generation, 1)
            test.eq(held.cursor_seq, 0)
        end)

        test.it("a never-emitted declared source still requires READ access", function()
            local id = register_bare_component(owner, uuid.v4(),
                "app:threads_empty_source_kind", { title = "Hidden empty source" })
            local denied, denied_err = run_as(stranger, LIST_EVENTS, { thread_id = id })
            test.is_nil(denied)
            test.not_nil(denied_err)
            test.eq(denied_err:kind(), errors.PERMISSION_DENIED)
            local missing, missing_err = as_owner(LIST_EVENTS, { thread_id = uuid.v4() })
            test.is_nil(missing)
            test.not_nil(missing_err)
            test.eq(missing_err:kind(), errors.NOT_FOUND)
            test.eq(component_id_of(id), id)
        end)

        test.it("find_event_by_external is exact and READ-gated", function()
            local created = as_owner(CREATE, { thread_class = "ct_external_" .. suffix,
                impl_id = "app:threads_test_event_kind" })
            local thread_id = created.thread_id
            for _, version in ipairs({ 1, 2 }) do
                local appended, append_err = publish_as_owner({ thread_id = thread_id, event = {
                    type = "app:threads_test_external", role = "system", body = { version = version }, external = {
                        external_source = "contract-test", external_id = "item", external_version = "v" .. tostring(version),
                    },
                } })
                test.is_nil(append_err)
                test.eq(appended.inserted, 1)
            end

            local found, found_err = as_owner(FIND_EXTERNAL, {
                thread_id = thread_id, event_type = "app:threads_test_external",
                external_source = "contract-test", external_id = "item", external_version = "v2",
            })
            test.is_nil(found_err)
            test.not_nil(found.event)
            test.eq(found.event.external_version, "v2")
            local body = assert(json.decode(found.event.body))
            test.eq(body.version, 2)

            local missing, missing_err = as_owner(FIND_EXTERNAL, {
                thread_id = thread_id, event_type = "app:threads_test_other",
                external_source = "contract-test", external_id = "item", external_version = "v2",
            })
            test.is_nil(missing_err)
            test.is_nil(missing.event)

            local _, denied_err = run_as(stranger, FIND_EXTERNAL, {
                thread_id = thread_id, event_type = "app:threads_test_external",
                external_source = "contract-test", external_id = "item", external_version = "v2",
            })
            test.not_nil(denied_err)
        end)

        test.it("finds the newest retained revision within the authorized external identity", function()
            local target = as_owner(CREATE, { thread_class = "ct_latest_" .. suffix,
                impl_id = "app:threads_test_event_kind" }).thread_id
            local other = as_owner(CREATE, { thread_class = "ct_latest_peer_" .. suffix,
                impl_id = "app:threads_test_event_kind" }).thread_id
            local function publish(thread_id, source, version, value)
                local receipt, err = publish_as_owner({ thread_id = thread_id, event = {
                    type = "app:threads_test_external", role = "system", body = { value = value },
                    external = { external_source = source, external_id = "shared", external_version = version },
                } })
                test.is_nil(err)
                test.eq(receipt.inserted, 1)
            end
            publish(target, "retained", "v9", "earlier")
            publish(target, "retained", "v1", "latest")
            publish(target, "other-source", "v2", "foreign source")
            publish(other, "retained", "v9", "foreign thread")
            publish(other, "retained", "v1", "foreign thread")
            publish(other, "retained", "v3", "foreign thread")

            local request = { thread_id = target, event_type = "app:threads_test_external",
                external_source = "retained", external_id = "shared" }
            local unversioned, unversioned_err = as_owner(FIND_EXTERNAL, request)
            test.is_nil(unversioned_err)
            test.is_nil(unversioned.event)
            request.latest = true
            local found, found_err = as_owner(FIND_EXTERNAL, request)
            test.is_nil(found_err)
            test.not_nil(found.event)
            test.eq(found.event.thread_id, target)
            test.eq(found.event.external_version, "v1")
            test.eq(assert(json.decode(found.event.body)).value, "latest")
            local _, denied_err = run_as(stranger, FIND_EXTERNAL, request)
            test.eq(denied_err:kind(), errors.PERMISSION_DENIED)
            request.external_id = "missing"
            local missing, missing_err = as_owner(FIND_EXTERNAL, request)
            test.is_nil(missing_err)
            test.is_nil(missing.event)
            request.external_version = "v9"
            local _, mixed_err = as_owner(FIND_EXTERNAL, request)
            test.eq(mixed_err:kind(), errors.INVALID)
        end)

        test.it("append_event stores typed events and wakes through the durable writer", function()
            local created = as_owner(CREATE, { thread_class = "ct_append_" .. suffix,
                impl_id = "app:threads_test_event_kind" })
            local thread_id = created.thread_id

            local appended, aerr = publish_as_owner({
                thread_id = thread_id,
                event = {
                    type = "app:threads_knowledge_created",
                    role = "system",
                    body = { text = "hello", nested = { ok = true } },
                    external = {
                        external_source = "test",
                        external_id = "event-" .. suffix,
                        external_version = "v1",
                    },
                    trace_context = {
                        trace_id = "trace-" .. suffix,
                        run_id = "run-" .. suffix,
                        correlation_key = "kb:test:" .. suffix,
                    },
                },
            })
            test.is_nil(aerr)
            test.not_nil(appended)
            test.eq(appended.inserted, 1)
            test.eq(appended.duplicates, 0)

            local events, lerr = as_owner(LIST_EVENTS, { thread_id = thread_id, ascending = true })
            test.is_nil(lerr)
            test.not_nil(events)
            test.eq(#events.events, 1)
            test.eq(events.events[1].type, "app:threads_knowledge_created")
            test.eq(events.events[1].external_source, "test")
            test.eq(events.events[1].external_id, "event-" .. suffix)
            test.eq(events.events[1].trace_context.trace_id, "trace-" .. suffix)
            test.eq(events.events[1].trace_context.run_id, "run-" .. suffix)
            test.eq(events.events[1].trace_context.correlation_key, "kb:test:" .. suffix)
            test.is_nil(events.events[1].trace_id)

            local _, serr = run_as(stranger, APPEND_EVENTS, {
                thread_id = thread_id,
                events = { { type = "app:threads_knowledge_denied", body = {} } },
            })
            test.not_nil(serr)
        end)

        test.it("emit appends through the component primary-thread seam", function()
            local created = as_owner(CREATE, { thread_class = "ct_emit_" .. suffix,
                impl_id = "app:threads_test_event_kind" })
            local thread_id = created.thread_id

            local emitted, emit_err = publish_as_owner({
                operation = "emit",
                component_id = thread_id,
                type = "app:threads_knowledge_emitted",
                body = { ok = true },
                external = {
                    external_source = "test",
                    external_id = "emit-" .. suffix,
                    external_version = "v1",
                },
            })
            test.is_nil(emit_err)
            test.not_nil(emitted)
            test.eq(emitted.inserted, 1)

            local duplicate, dup_err = publish_as_owner({
                operation = "emit",
                component_id = thread_id,
                type = "app:threads_knowledge_emitted",
                body = { ok = true },
                external = {
                    external_source = "test",
                    external_id = "emit-" .. suffix,
                    external_version = "v1",
                },
            })
            test.is_nil(dup_err)
            test.not_nil(duplicate)
            test.eq(duplicate.inserted, 0)
            test.eq(duplicate.duplicates, 1)

            local events, lerr = as_owner(LIST_EVENTS, { thread_id = thread_id, ascending = true })
            test.is_nil(lerr)
            test.eq(#events.events, 1)
            test.eq(events.events[1].type, "app:threads_knowledge_emitted")
        end)

    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(o) return run_cases(o) end }
