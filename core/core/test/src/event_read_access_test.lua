-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local lifecycle_log = require("lifecycle_log")
local uuid = require("uuid")
local sql = require("sql")
local security = require("security")
local contract = require("contract")
local funcs = require("funcs")
local http_client = require("http_client")
local system = require("system")
local json = require("json")
local process = require("process")
local channel = require("channel")
local time = require("time")
local registry = require("registry")
local notify = require("notify")
local provision = require("provision")
local autoinit = require("autoinit")
local crud = require("crud")
local deletion_worker = require("deletion_worker")
local claim = require("claim")
local invoke = require("invoke")
local event_access = require("event_access")
local projection_reader = require("projection_reader")

local OWNER = "event-read-admin"
local READER = "event-read-reader"
local WRITER = "event-read-writer"
local ADMIN = "event-read-only-admin"
local ids: { string } = {}

local function scope()
    return assert(security.named_scope("wippy.security:process"))
end
local function actor(id: string)
    return security.new_actor(id, {security_groups = {}})
end
local function service(name: string, id: string)
    return assert(assert(contract.get(name)):with_actor(actor(id)):with_scope(scope()):open())
end
local function threads(id: string)
    return service("kickside.core:threads", id)
end
local function call(id: string, target: string, args: table)
    return funcs.new():with_actor(actor(id)):with_scope(scope()):call(target, args)
end
local function fixture(kind: string, thread_class: string?): string
    local created, err = threads(OWNER):create({id = uuid.v4(), impl_id = kind, thread_class = thread_class})
    test.is_nil(err)
    local id = created.thread_id
    ids[#ids + 1] = id
    for _, grant in ipairs({{id = READER, mask = 1}, {id = WRITER, mask = 3}, {id = ADMIN, mask = 8}}) do
        local _, grant_err = service("kickside.component:component_service", OWNER):grant_subtree({
            root_component_id = id, subject = {subject_type = "user", subject_id = grant.id}, access_mask = grant.mask,
        })
        test.is_nil(grant_err)
    end
    local _, append_err = threads(OWNER):append_event({thread_id = id, event = {
        type = "kickside.threads:message.created", body = {text = "authoritative"},
        external = {external_source = "actor:" .. OWNER, external_id = "source"},
    }})
    test.is_nil(append_err)
    return id
end
local function position_scope()
    return assert(security.new_scope({assert(security.policy("app:test_constrained_writer_policy"))}))
end
local function position_client(id: string)
    return assert(assert(contract.get("kickside.core:threads")):with_actor(actor(id))
        :with_scope(position_scope()):open())
end
local function position_fixture(): string
    return fixture("event.read.test:admin_kind")
end
local function position_projection(id: string, at_head: boolean?)
    return assert(threads(OWNER):register_projection({thread_id = id, kind = "count",
        worker_ref = "func://app:test_count_worker", start_at_head = at_head})).projection
end
local function slot_state(id: string): table
    local db = assert(sql.get("app:db"))
    local rows = assert(db:query([[SELECT scheduled_at, dispatch_requested_at, wake_enabled, attempts
        FROM kickside_job WHERE id=$1]], {id}))
    assert(db:release())
    return assert(rows[1])
end
local function http(id: string, user: string, path: string?, method: string?, body: table?)
    local gateway = assert(system.supervisor.state("app:gateway"))
    local port = assert(gateway.details:match(":(%d+)$"))
    local response, err = http_client.request(method or "GET", "http://127.0.0.1:" .. port
        .. "/api/event-read/" .. user .. "/" .. id .. (path or "/events"), {
            headers = {["Content-Type"] = "application/json"}, body = body and assert(json.encode(body)) or nil,
        })
    test.is_nil(err)
    local raw_body = assert(response.body)
    local decoded, decode_err = json.decode(raw_body)
    test.is_nil(decode_err, tostring(response.status_code) .. ": " .. response.body)
    return response.status_code, decoded
end
local function denied(value: table?, err: error?)
    test.is_nil(value)
    test.not_nil(err)
    test.is_true(errors.is(err, errors.PERMISSION_DENIED))
end
local routes = {
    {name = "contract", read = function(id: string, user: string)
        return threads(user):list_events({thread_id = id})
    end},
    {name = "external identity", read = function(id: string, user: string)
        return threads(user):find_event_by_external({thread_id = id, event_type = "kickside.threads:message.created",
            external_source = "actor:" .. OWNER, external_id = "source"})
    end},
    {name = "pullable", read = function(id: string, user: string)
        return call(user, "kickside.core.threads:events_pullable", {config = {thread_id = id}, cursor = 0, limit = 10, idempotency_key = "read"})
    end},
}
local function execute(query: string, args: table)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(query, args)
    db:release()
    test.is_nil(err)
end
local function claim_projection(registration: table): table
    local db = assert(sql.get("app:db"))
    local dialect = assert(db:type())
    local tx = assert(db:begin())
    local token = uuid.v4()
    local now = time.now():utc()
    local lease = assert(claim.lease_row(tx, dialect, registration.job_id, token,
        now:add("45s"):format_rfc3339(), now:format_rfc3339()))
    assert(tx:commit())
    assert(db:release())
    return {
        job = {id = registration.job_id, lease_token = token, execution_seq = tonumber(lease.execution_seq)},
        payload = {cursor_id = registration.cursor_id},
    }
end
local function run_projection(registration: table): (table?, error?)
    return invoke.run(claim_projection(registration))
end
local function park_projection(selected: table)
    execute("UPDATE kickside_job SET dispatch_requested_at=NULL,wake_enabled=FALSE,scheduled_at='2099-01-01' WHERE id=$1",
        {selected.job_id})
end
local function wait_until_blocked(blocker_pid: integer): boolean
    local db = assert(sql.get("app:db"))
    local finish = time.now():add("2s")
    repeat
        local rows = assert(db:query([[SELECT EXISTS (SELECT 1 FROM pg_stat_activity
            WHERE datname=current_database() AND CAST($1 AS INTEGER)=ANY(pg_blocking_pids(pid))) AS waiting]],
            {blocker_pid}))
        if rows[1].waiting then
            assert(db:release())
            return true
        end
        time.sleep("5ms")
    until not time.now():before(finish)
    assert(db:release())
    return false
end
local function catch_up_result(future: any): (any?, error?)
    assert(select(2, future:response():receive()))
    local payload, err = future:result()
    if err then return nil, err end
    return payload:data()
end
local function intercepted_wake_query(db: sql.DB, after_query: (any, string, any) -> ()): any
    return {
        type = function(): (any?, error?) return db:type() end,
        begin = function(): (any?, error?)
            local tx = assert(db:begin())
            return {
                db_type = function(): (any?, error?) return tx:db_type() end,
                query = function(_self: any, statement: string, args: table): (any?, error?)
                    local rows, err = tx:query(statement, args)
                    if not err then after_query(tx, statement, rows) end
                    return rows, err
                end,
                execute = function(_self: any, statement: string, args: table): (any?, error?)
                    return tx:execute(statement, args)
                end,
                commit = function(): (any?, error?) return tx:commit() end,
                rollback = function(): (any?, error?) return tx:rollback() end,
            }, nil
        end,
    }
end
local function grant_reader(id: string)
    local _, err = service("kickside.component:component_service", OWNER):grant_subtree({
        root_component_id = id, subject = {subject_type = "user", subject_id = READER}, access_mask = 1,
    })
    test.is_nil(err)
end
local function assert_read_policy(id: string, restricted: boolean)
    local page, err = threads(READER):list_events({thread_id = id})
    if restricted then denied(page, err)
    else test.is_nil(err); test.not_nil(page) end
end
local function realtime_binding(id: string): table
    local db = assert(sql.get("app:db"))
    local query = assert(event_access.binding_query(db, id, sql.builder.select()))
    local rows = assert(query:run_with(db):query())
    assert(db:release())
    return assert(rows[1])
end
local function realtime(id: string, binding: table?): (table?, error?, table?)
    local topic = "event-read-" .. uuid.v4()
    local mailbox = assert(process.listen(topic))
    local hub = "user." .. OWNER
    local _, register_err = process.registry.register(hub)
    test.is_nil(register_err)
    local result, err = call(OWNER, "kickside.core.threads:emit_update", {
        thread_id = id, topic = topic, event = {body = {secret = true}},
        data = {secret = true}, thread = {secret = true}, binding = binding,
    })
    local selected = channel.select({mailbox:case_receive(), time.after("1s"):case_receive()})
    process.registry.unregister(hub)
    process.unlisten(mailbox)
    return result, err, selected.channel == mailbox and selected.value or nil
end
local M = {}
local TOKEN_LIBRARY = "kickside.core.threads:freshness_token"
local BROKER_ENTRY = "kickside.core.threads:cursor_waiter"
local BROKER_NAME = "kickside.core.threads.cursor_waiter_broker"

local function changed_source(changes: any, id: string, change: (table) -> ()): ()
    local entry = assert(registry.get(id))
    local data = {}
    for key, value in pairs(entry.data) do data[key] = value end
    change(data)
    changes:update({id = entry.id, kind = entry.kind, meta = entry.meta, data = data})
end

local function probe_broker_activation(data: table, topic: string): ()
    local signal = string.format('process.send(%q, %q, tostring(process.pid()))',
        tostring(process.pid()), topic)
    local count
    data.source, count = data.source:gsub('    local timer: any = nil', '    ' .. signal
        .. "\n    local timer: any = nil", 1)
    test.eq(count, 1)
end

local function receive_notice(inbox: any, message: string?): any
    local selected = channel.select({inbox:case_receive(), time.after("5s"):case_receive()})
    test.eq(selected.channel, inbox, message)
    return selected.value
end

local function clear_fixtures(): ()
    for _, id in ipairs(ids) do
        local deleted, err = threads(OWNER):delete({thread_id = id})
        test.is_nil(err)
        if deleted.in_progress then
            local finished, finish_err = deletion_worker.run(deleted.component_id)
            test.is_nil(finish_err)
            test.is_true(finished.deleted)
        end
        execute("DELETE FROM kickside_thread WHERE id=$1", {lifecycle_log.thread_id(deleted.component_id)})
    end
    ids = {}
end

M.run = test.run_cases(function()
    test.describe("Thread event read access", function()
        local original_version
        local terminal_probe
        test.after_each(function()
            if terminal_probe then
                process.unlisten(terminal_probe)
                terminal_probe = nil
            end
            if original_version then
                assert(registry.apply_version(original_version))
                original_version = nil
            end
        end)
        test.after_all(clear_fixtures)
        test.it("preserves the prune-boundary results used by retention callers", function()
            local id = position_fixture()
            local client = position_client(WRITER)
            local missing, missing_err = client:prune_boundary({thread_id = uuid.v4()})
            local denied_result, denied_err = client:prune_boundary({thread_id = id})
            test.is_nil(missing)
            test.is_true(errors.is(missing_err, errors.NOT_FOUND))
            denied(denied_result, denied_err)
        end)

        test.it("preserves the released HTTP write and registration responses in a narrow scope", function()
            local id = fixture("event.read.test:public_kind")
            for _, route in ipairs({
                {path = "/messages", body = {text = "message"}, status = 201},
                {path = "/events", body = {type = "kickside.threads:message.created"}, status = 201},
                {path = "/events/batch", body = {events = {{type = "kickside.threads:message.created"}}}, status = 200},
                {path = "/projections", body = {kind = "count", worker_ref = "func://app:test_count_worker"}, status = 201},
            }) do
                local status, body = http(id, "narrow", route.path, "POST", route.body)
                test.eq(status, route.status, assert(json.encode(body)))
                test.is_true(body.success)
                test.is_nil(body.token)
            end
            test.eq(#assert(threads(OWNER):list_events({thread_id = id})).events, 4)
        end)

        test.it("withholds a token when any inserted event backfills a passed position", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local high = assert(owner:append_event({thread_id = id, seq = 100,
                type = "kickside.threads:message.created", body = {text = "high"}}))
            test.eq(type(high.token), "string")
            position_projection(id, true)
            local mixed = assert(owner:append_events({thread_id = id, events = {
                {seq = 90, type = "kickside.threads:message.created", body = {text = "backfill"}},
                {type = "kickside.threads:message.created", body = {text = "new head"}},
            }}))
            test.eq(mixed.inserted, 2)
            test.is_nil(mixed.token)
        end)

        test.it("uses an immutable component identity for tokens issued before credential setup", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            execute("UPDATE kickside_components SET secrets_incarnation=NULL WHERE component_id=$1", {id})
            local registration = position_projection(id, true)
            local write = assert(owner:append_event({thread_id = id,
                type = "kickside.threads:message.created", body = {text = "before credentials"}}))
            execute("UPDATE kickside_components SET secrets_incarnation=$1 WHERE component_id=$2", {uuid.v4(), id})
            assert(run_projection(registration))
            test.is_true(assert(owner:await_projection({thread_id = id, kind = "count", token = write.token})).covered)
        end)

        test.it("keeps a write token when a new connection formats timestamps differently", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"}))
            assert(run_projection(registration))
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, "app:db", function(data: table)
                local options = {}
                for key, value in pairs(data.options or {}) do options[key] = value end
                options.timezone = "Pacific/Auckland"
                data.options = options
            end)
            assert(changes:apply())
            local db = assert(sql.get("app:db"))
            if assert(db:type()) == sql.type.POSTGRES then
                test.eq(assert(db:query("SELECT current_setting('TimeZone') AS zone"))[1].zone, "Pacific/Auckland")
            end
            assert(db:release())
            test.is_true(assert(owner:await_projection({thread_id = id, kind = "count", token = write.token})).covered)
        end)

        test.it("fails before committing if the freshness key store is unavailable", function()
            local id = position_fixture()
            local public = fixture("event.read.test:public_kind")
            local owner = threads(OWNER)
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, TOKEN_LIBRARY, function(data: table)
                local count
                data.source, count = data.source:gsub("(local function read_key[^\n]+)", [[%1
    if create then return nil, errors.new({kind = errors.UNAVAILABLE, message = "key store unavailable"}) end]], 1)
                test.eq(count, 1)
            end)
            assert(changes:apply())
            local event = {type = "kickside.threads:message.created",
                external = {external_source = "actor:" .. OWNER, external_id = "key-error"}}
            local value, err = owner:append_event({thread_id = id, event = event})
            test.is_nil(value)
            test.is_true(errors.is(err, errors.UNAVAILABLE))
            local receipt = assert(owner:find_event_by_external({thread_id = id, event_type = event.type,
                external_source = event.external.external_source, external_id = event.external.external_id}))
            test.is_nil(receipt.event)
            for _, route in ipairs({
                {path = "/messages", body = {text = "message"}, status = 201},
                {path = "/events", body = {type = event.type}, status = 201},
                {path = "/events/batch", body = {events = {{type = event.type}}}, status = 200},
            }) do
                local status, body = http(public, "narrow", route.path, "POST", route.body)
                test.eq(status, route.status, assert(json.encode(body)))
                test.is_true(body.success)
                test.is_nil(body.token)
            end
        end)

        test.it("returns a committed receipt if sealing fails", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, TOKEN_LIBRARY, function(data: table)
                local count
                data.source, count = data.source:gsub("(function M.seal[^\n]+)", [[%1
    if claim.seq > 0 then return nil, errors.new({kind = errors.INTERNAL, message = "seal failed"}) end]], 1)
                test.eq(count, 1)
            end)
            assert(changes:apply())
            local result, err = owner:append_event({thread_id = id, type = "kickside.threads:message.created"})
            test.is_nil(err)
            test.eq(result.inserted, 1)
            test.eq(result.max_seq, 2)
            test.is_nil(result.token)
        end)

        test.it("normalizes UUID spelling for observation and write tokens", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local observe = assert(owner:observe_projection({thread_id = id:upper(), kind = "count"}))
            local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"}))
            assert(run_projection(registration))
            for _, token in ipairs({observe.token, write.token}) do
                test.is_true(assert(owner:await_projection({thread_id = id:upper(), kind = "count", token = token})).covered)
            end
        end)

        test.it("returns retryable UNAVAILABLE if READ fails on an inactive cursor", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            position_projection(id, true)
            local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"}))
            assert(owner:pause_projection({thread_id = id, kind = "count"}))
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, "kickside.core.threads:component", function(data: table)
                local count
                data.source, count = data.source:gsub("(function component.has_access[^\n]+)", [[%1
    if required_mask == 1 then
        return false, errors.new({kind = errors.INTERNAL, retryable = false, message = "service unavailable"})
    end]], 1)
                test.eq(count, 1)
            end)
            assert(changes:apply())
            local result, err = owner:await_projection({thread_id = id, kind = "count", token = write.token})
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE))
            test.is_true(err:retryable())
        end)

        test.it("validates internal projection wake arguments", function()
            local target = "kickside.core.projections.persist:wake_freshness"
            for _, args in ipairs({{"bad cursor", 1, 0}, {{}, 1, 0}, {{}, "bad target", 0}, {{}, 1, "bad deadline"}}) do
                local value, err = funcs.call(target, table.unpack(args))
                test.is_nil(value)
                test.is_true(errors.is(err, errors.INVALID))
            end
        end)

        test.it("keeps token lengths fixed and conceals inactive projections from write bearers", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            position_projection(id, true)
            local first = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"}))
            local next = assert(owner:append_event({thread_id = id, seq = 100, type = "kickside.threads:message.created"}))
            test.eq(#first.token, #next.token)
            local _, address_err = owner:observe_projection({thread_id = id, kind = " "})
            test.is_true(errors.is(address_err, errors.INVALID))
            test.eq(address_err:message(), "kind is required")
            local observation = assert(owner:observe_projection({thread_id = id, kind = "count"}))
            test.eq(#observation.token, #first.token)
            assert(owner:pause_projection({thread_id = id, kind = "count"}))
            observation = assert(owner:observe_projection({thread_id = id, kind = "count"}))
            for _, kind in ipairs({"count", "absent"}) do
                local result, err = position_client("no-component-access"):await_projection({
                    thread_id = id, kind = kind, token = next.token})
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID))
                test.eq(err:message(), "invalid projection token")
            end
            local _, inactive = owner:await_projection({thread_id = id, token = observation.token})
            test.is_true(errors.is(inactive, errors.CONFLICT))
            test.eq(inactive:details().reason, "cursor_inactive")
        end)

        for _, change in ipairs({"covered", "cursor_changed"}) do
            test.it("checks committed " .. change .. " when the broker loses its terminal reply", function()
                local id = position_fixture()
                local owner = threads(OWNER)
                local registration = position_projection(id, true)
                local observed = assert(owner:observe_projection({thread_id = id, kind = "count"}))
                original_version = assert(registry.current_version())
                local changes = assert(registry.snapshot()):changes()
                local topic = "test.freshness.terminal." .. uuid.v7()
                local inbox = assert(process.listen(topic))
                terminal_probe = inbox
                changed_source(changes, BROKER_ENTRY, function(data: table)
                    probe_broker_activation(data, topic)
                    local count
                    local pid = tostring(process.pid())
                    local probe = string.format([[
    if waiter.cursor_id == %q then
        if body.kind == "registered" then process.send(%q, %q, "registered") end
        if body.terminal then
            process.send(%q, %q, body.kind)
            return true
        end
    end
]], registration.cursor_id, pid, topic, pid, topic)
                    data.source, count = data.source:gsub("(local function reply[^\n]+)", "%1\n" .. probe, 1)
                    test.eq(count, 1)
                end)
                assert(changes:apply())
                -- The previous broker can still register calls before it processes the upgrade.
                test.eq(receive_notice(inbox, "patched broker activation"),
                    tostring(assert(process.registry.lookup(BROKER_NAME, process.registry.CONSISTENT))))
                local future = assert(funcs.new():with_actor(actor(READER)):with_scope(position_scope()):async(
                    "kickside.core.threads:await_projection_method", {thread_id = id, token = observed.token,
                        deadline = time.now():add("4s"):format_rfc3339()}))
                test.eq(receive_notice(inbox, "waiter registration"), "registered")
                if change == "covered" then
                    execute("UPDATE kickside_projection_cursor SET last_seq=last_seq+1 WHERE id=$1", {registration.cursor_id})
                    test.eq(receive_notice(inbox, "suppressed terminal reply"), change)
                    test.is_true(assert(catch_up_result(future)).covered)
                else
                    execute("UPDATE kickside_projection_cursor SET generation=generation+1 WHERE id=$1", {registration.cursor_id})
                    test.eq(receive_notice(inbox, "suppressed terminal reply"), change)
                    local result, err = catch_up_result(future)
                    test.is_nil(result)
                    test.is_true(errors.is(err, errors.CONFLICT))
                    test.eq(err:details().reason, "cursor_changed")
                end
            end)
        end

        test.it("lets a write-only member await its own append on a restricted thread", function()
            local id = position_fixture()
            local write_only = "event-read-freshness-writer"
            assert(service("kickside.component:component_service", OWNER):grant_subtree({
                root_component_id = id, subject = {subject_type = "user", subject_id = write_only}, access_mask = 2,
            }))
            local writer = position_client(write_only)
            local registration = position_projection(id, true)
            local event = {type = "kickside.threads:message.created", body = {text = "published"},
                external = {external_source = "actor:" .. write_only, external_id = "freshness"}}
            local write = assert(writer:append_event({thread_id = id, event = event}))
            test.eq(type(write.token), "string")
            denied(writer:observe_projection({thread_id = id, kind = "count"}))

            local duplicate = assert(writer:append_event({thread_id = id, event = event}))
            test.eq(duplicate.inserted, 0)
            test.eq(duplicate.duplicates, 1)
            test.is_nil(duplicate.token)
            local _, conflict = writer:append_event({thread_id = id, type = event.type,
                body = {text = "stale"}, expect = {head = 0}})
            test.is_true(errors.is(conflict, errors.CONFLICT))
            test.eq(type(conflict:details().token), "string")
            test.is_nil(conflict:details().head)

            assert(run_projection(registration))
            for _, token in ipairs({write.token, conflict:details().token}) do
                local result = assert(writer:await_projection({thread_id = id, token = token, kind = "count"}))
                test.eq(result.covered, true)
                for key in pairs(result) do test.eq(key, "covered") end
            end

            local contract_only = assert(security.new_scope({assert(security.policy("event.read.test:token_contract"))}))
            local bearer = assert(assert(contract.get("kickside.core:threads")):with_actor(actor("no-component-access"))
                :with_scope(contract_only):open())
            test.is_true(assert(bearer:await_projection({thread_id = id, token = write.token, kind = "count"})).covered)
            local raw, codec_err = funcs.new():with_actor(actor(write_only)):with_scope(position_scope()):call(
                "kickside.core.threads:freshness_codec", "open", write.token)
            test.is_nil(raw)
            test.not_nil(codec_err)

            local other = position_fixture()
            position_projection(other, true)
            local _, foreign = writer:await_projection({thread_id = other, token = write.token, kind = "count"})
            local _, tampered = writer:await_projection({
                thread_id = id, token = write.token .. "!", kind = "count",
            })
            test.is_true(errors.is(foreign, errors.INVALID))
            test.is_true(errors.is(tampered, errors.INVALID))
            test.eq(foreign:message(), tampered:message())
        end)

        test.it("observes under live component READ and detects a projection reset", function()
            local id = position_fixture()
            local registration = position_projection(id, true)
            local reader = position_client(READER)
            local address = {thread_id = id, kind = "count"}
            local observed = assert(reader:observe_projection(address))
            test.eq(type(observed.token), "string")
            for key in pairs(observed) do test.eq(key, "token") end
            local deadline = time.now():format(time.RFC3339)
            test.eq(assert(reader:await_projection({thread_id = id, token = observed.token, deadline = deadline})).covered,
                false)

            assert(threads(OWNER):register_projection({thread_id = id, kind = "count", reset = true,
                worker_ref = "func://app:test_count_worker"}))
            local _, changed = reader:await_projection({thread_id = id, token = observed.token, deadline = deadline})
            test.is_true(errors.is(changed, errors.CONFLICT))
            test.is_true(changed:retryable())
            test.eq(changed:details().reason, "cursor_changed")

            observed = assert(reader:observe_projection(address))
            assert(service("kickside.component:component_service", OWNER):revoke_subtree({
                root_component_id = id, subject = {subject_type = "user", subject_id = READER}, access_mask = 1,
            }))
            denied(reader:await_projection({thread_id = id, token = observed.token, deadline = deadline}))
            local _, unauthorized = reader:observe_projection(address)
            local _, missing = reader:observe_projection({thread_id = uuid.v4(), kind = "count"})
            test.is_true(errors.is(unauthorized, errors.PERMISSION_DENIED))
            test.is_true(errors.is(missing, errors.PERMISSION_DENIED))
            test.eq(unauthorized:message(), missing:message())
            test.not_nil(registration.cursor_id)
        end)

        test.it("covers the sealed head at equality even when newer events are pending", function()
            local id = position_fixture()
            local owner, reader = threads(OWNER), position_client(READER)
            local registration = position_projection(id, true)
            local address = {thread_id = id, kind = "count", through = "head"}
            local first = assert(reader:observe_projection(address))
            for key in pairs(first) do test.eq(key, "token") end
            assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created", body = {}}))
            local next_head = assert(reader:observe_projection(address))
            assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created", body = {}}))
            park_projection(registration)

            local function check(token: string, deadline: string): boolean
                local result = assert(reader:await_projection({thread_id = id, token = token, deadline = deadline}))
                for key in pairs(result) do test.eq(key, "covered") end
                return result.covered
            end
            local immediate = time.now():format_rfc3339()
            test.is_true(check(first.token, immediate))
            test.is_false(check(next_head.token, immediate))
            local finish = time.now():add("80ms")
            test.is_false(check(next_head.token, finish:utc():format("2006-01-02T15:04:05.999999999Z07:00")))
            test.is_false(time.now():before(finish))

            execute("UPDATE kickside_projection_cursor SET last_seq=2,status='paused' WHERE id=$1", {registration.cursor_id})
            test.is_true(check(next_head.token, immediate))
            local behind = assert(reader:observe_projection(address))
            local _, inactive = reader:await_projection({thread_id = id, token = behind.token, deadline = immediate})
            test.is_true(errors.is(inactive, errors.CONFLICT))
            test.is_true(inactive:retryable())
            test.eq(inactive:details().reason, "cursor_inactive")

            assert(owner:register_projection({thread_id = id, kind = "count", reset = true,
                worker_ref = "func://app:test_count_worker"}))
            local _, changed = reader:await_projection({thread_id = id, token = first.token, deadline = immediate})
            test.is_true(errors.is(changed, errors.CONFLICT))
            test.is_true(changed:retryable())
            test.eq(changed:details().reason, "cursor_changed")

            local _, wrong_address = reader:await_projection({thread_id = id, kind = "other", token = behind.token})
            test.is_true(errors.is(wrong_address, errors.INVALID))
            local _, wrong_mode = reader:observe_projection({thread_id = id, kind = "count", through = "latest"})
            test.is_true(errors.is(wrong_mode, errors.INVALID))
        end)

        test.it("covers empty heads and checks READ before revealing cursor absence", function()
            local id = position_fixture()
            local owner, reader = threads(OWNER), position_client(READER)
            assert(owner:purge({thread_id = id}))
            assert(owner:ensure_thread({component_id = id}))
            local address = {thread_id = id, kind = "count", through = "head"}
            local _, absent = reader:observe_projection(address)
            test.is_true(errors.is(absent, errors.NOT_FOUND))
            position_projection(id, true)
            local head = assert(reader:observe_projection(address))
            local wait = {thread_id = id, token = head.token, deadline = time.now():format_rfc3339()}
            test.is_true(assert(reader:await_projection(wait)).covered)
            assert(service("kickside.component:component_service", OWNER):revoke_subtree({
                root_component_id = id, subject = {subject_type = "user", subject_id = READER}, access_mask = 1,
            }))
            denied(reader:await_projection(wait))
            assert(owner:remove_projection(address))
            denied(reader:observe_projection(address))
            denied(reader:observe_projection({thread_id = uuid.v4(), kind = "count", through = "head"}))
        end)

        test.it("does not include the fresh token in unrestricted append notifications", function()
            local id = fixture("event.read.test:public_kind")
            local mailbox = assert(process.listen("kickside.thread." .. id))
            local hub = "user." .. OWNER
            assert(process.registry.register(hub))
            local write, err = threads(OWNER):append_event({thread_id = id,
                type = "kickside.threads:message.created", body = {text = "realtime"}})
            local selected = channel.select({mailbox:case_receive(), time.after("1s"):case_receive()})
            process.registry.unregister(hub)
            process.unlisten(mailbox)
            test.is_nil(err)
            test.eq(type(write.token), "string")
            test.eq(selected.channel, mailbox)
            test.eq(selected.value.event_type, "events.appended")
            test.eq(selected.value.data.inserted, 1)
            test.is_nil(selected.value.data.token)
            test.is_nil(selected.value.token)
        end)

        test.it("uses one INVALID for expired, foreign and recreated-thread tokens", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            position_projection(id, true)
            local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created",
                body = {text = "token lifetime"}}))
            local db = assert(sql.get("app:db"))
            local key = assert(db:query("SELECT key_id, key_material FROM kickside_thread_freshness_key"))[1]
            assert(db:release())
            local cipher = require("secret_cipher")
            local base64 = require("base64")
            local domain = "kickside.core.threads.freshness:v2:"
            local body = assert(cipher.open(write.token:sub(#key.key_id + 2), assert(base64.decode(key.key_material)),
                domain .. key.key_id))
            local claim = assert(json.decode(body))
            claim.exp = time.now():unix() - 1
            local function payload(): string
                local encoded = assert(json.encode(claim))
                return encoded .. string.rep(" ", #body - #encoded)
            end
            local expired = key.key_id .. ":" .. assert(cipher.seal(payload(),
                assert(base64.decode(key.key_material)), domain .. key.key_id))
            local foreign_id = uuid.v4()
            claim.kid, claim.exp = foreign_id, time.now():unix() + 86400
            local foreign = foreign_id .. ":" .. assert(cipher.seal(payload(),
                string.rep("x", 32), domain .. foreign_id))
            local function rejected(token: string): error
                local result, err = owner:await_projection({thread_id = id, kind = "count", token = token})
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID))
                return assert(err)
            end
            local invalid = rejected("malformed")
            test.eq(rejected(expired):message(), invalid:message())
            test.eq(rejected(foreign):message(), invalid:message())
            execute("UPDATE kickside_components SET deleting_at=$1 WHERE component_id=$2",
                {time.now():format_rfc3339(), id})
            test.eq(rejected(write.token):message(), invalid:message())
            execute("UPDATE kickside_components SET deleting_at=NULL WHERE component_id=$1", {id})
            assert(owner:purge({thread_id = id}))
            test.eq(rejected(write.token):message(), invalid:message())
            assert(owner:ensure_thread({component_id = id}))
            position_projection(id, true)
            test.eq(rejected(write.token):message(), invalid:message())
        end)

        test.it("advances a wait when a filtered projection skips the worker", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local reader = position_client(READER)
            local addr = {thread_id = id, kind = "filtered-count"}
            local spec = {thread_id = id, kind = addr.kind, worker_ref = "func://app:test_count_worker",
                start_at_head = true, worker_input_mode = "prefetch_events",
                events = {input = {{type = "app:threads_note"}}}}
            local registration = assert(owner:register_projection(spec)).projection
            local observation = assert(reader:observe_projection(addr))
            local deadline = time.now():add("5s"):format_rfc3339()
            local future = assert(funcs.new():with_actor(actor(READER)):with_scope(position_scope()):async(
                "kickside.core.threads:await_projection_method", {thread_id = id, token = observation.token,
                    deadline = deadline}))
            assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created", body = {text = "skip"}}))
            local head = assert(reader:observe_projection({thread_id = id, kind = addr.kind, through = "head"}))
            assert(run_projection(registration))
            test.is_true(assert(reader:await_projection({thread_id = id, token = head.token, deadline = deadline})).covered)
            test.eq(assert(catch_up_result(future)).covered, true)
            local cursor = assert(owner:get_projection_cursor(addr))
            test.eq(cursor.cursor.last_seq, 2)
            test.is_nil(json.decode(cursor.projection.body).stats)
            observation = assert(reader:observe_projection(addr))
            local waiting = assert(reader:await_projection({thread_id = id, token = observation.token,
                deadline = time.now():add("30ms"):format_rfc3339()}))
            test.is_false(waiting.covered)
        end)

        test.it("sees a committed cursor advance without a notice before the deadline", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local observed = assert(owner:observe_projection({thread_id = id, kind = "count"}))
            local finish = time.now():add("5s")
            local future = assert(funcs.new():with_actor(actor(READER)):with_scope(position_scope()):async(
                "kickside.core.threads:await_projection_method", {thread_id = id, token = observed.token,
                    deadline = finish:format_rfc3339()}))

            time.sleep("100ms")
            local db = assert(sql.get("app:db"))
            local tx = assert(db:begin())
            assert(tx:execute("UPDATE kickside_projection_cursor SET last_seq=last_seq+1 WHERE id=$1",
                {registration.cursor_id}))
            assert(tx:commit())
            assert(db:release())

            test.is_true(assert(catch_up_result(future)).covered)
            test.is_true(time.now():before(finish), "the shared recheck resolves before the caller deadline")
        end)

        test.it("finishes a live observation after its broker is terminated", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local address = {thread_id = id, kind = "count"}
            local observation = assert(owner:observe_projection(address))
            local name = "kickside.core.threads.cursor_waiter_broker"
            local broker = tostring(assert(process.registry.lookup(name, process.registry.CONSISTENT)))
            local finish = time.now():add("12s")
            local future = assert(funcs.new():with_actor(actor(READER)):with_scope(position_scope()):async(
                "kickside.core.threads:await_projection_method", {thread_id = id, token = observation.token,
                    deadline = finish:format_rfc3339()}))

            time.sleep("150ms")
            assert(process.terminate(broker))
            assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created",
                body = {text = "committed during restart"}}))
            assert(run_projection(registration))
            test.is_true(assert(catch_up_result(future)).covered)
            test.is_true(time.now():before(finish), "the replacement broker resolves the original call")
            test.is_true(tostring(assert(process.registry.lookup(name, process.registry.CONSISTENT))) ~= broker)
        end)

        for _, control in ipairs({"reset", "reregister", "remove", "revoke"}) do
            test.it("ends a parked observation on " .. control, function()
                local id = position_fixture()
                local owner = threads(OWNER)
                local registration = position_projection(id, true)
                local address = {thread_id = id, kind = "count"}
                local observed = assert(owner:observe_projection(address))
                local finish = time.now():add("5s")
                local future = assert(funcs.new():with_actor(actor(READER)):with_scope(position_scope()):async(
                    "kickside.core.threads:await_projection_method", {thread_id = id, token = observed.token,
                        deadline = finish:format_rfc3339()}))
                time.sleep("150ms")
                if control == "reset" or control == "reregister" then
                    assert(owner:register_projection({thread_id = id, kind = "count", reset = control == "reset",
                        worker_ref = "func://app:test_count_worker"}))
                elseif control == "remove" then
                    assert(owner:remove_projection(address))
                else
                    assert(service("kickside.component:component_service", OWNER):revoke_subtree({
                        root_component_id = id, subject = {subject_type = "user", subject_id = READER}, access_mask = 1,
                    }))
                    assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created",
                        body = {text = "advance after revocation"}}))
                    assert(run_projection(registration))
                end
                local result, err = catch_up_result(future)
                if control == "revoke" then
                    denied(result, err)
                else
                    test.is_nil(result)
                    test.is_true(errors.is(err, errors.CONFLICT))
                    test.eq(err:details().reason, "cursor_changed")
                end
                test.is_true(time.now():before(finish), "the observation ends before the caller deadline")
            end)
        end

        test.it("reloads the shared key row once for an unfamiliar key id", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local topic = "test.freshness.key_read." .. uuid.v7()
            local inbox = assert(process.listen(topic))
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, TOKEN_LIBRARY, function(data: table)
                local modules = {}
                for index, name in ipairs(data.modules) do modules[index] = name end
                modules[#modules + 1] = "process"
                data.modules = modules
                local signal = string.format('require("process").send(%q, %q, true)', tostring(process.pid()), topic)
                local count
                data.source, count = data.source:gsub('(local function read_key[^\n]+)', '%1\n    ' .. signal, 1)
                test.eq(count, 1)
            end)
            assert(changes:apply())
            local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created",
                body = {text = "key cache"}}))
            test.is_true(receive_notice(inbox))
            assert(run_projection(registration))
            local address = {thread_id = id, kind = "count", token = write.token}
            test.is_true(assert(owner:await_projection(address)).covered)
            test.is_true(receive_notice(inbox))
            test.is_true(assert(owner:await_projection(address)).covered)
            local cached = time.after("30ms")
            test.eq(channel.select({inbox:case_receive(), cached:case_receive()}).channel, cached)

            local foreign = uuid.v4() .. write.token:sub(37)
            local _, err = owner:await_projection({thread_id = id, kind = "count", token = foreign})
            test.is_true(errors.is(err, errors.INVALID))
            test.is_true(receive_notice(inbox))
            local repeated = time.after("30ms")
            test.eq(channel.select({inbox:case_receive(), repeated:case_receive()}).channel, repeated)
            process.unlisten(inbox)
        end)

        test.it("keeps tokens and parked observations valid across a live upgrade", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local address = {thread_id = id, kind = "count"}
            local observation = assert(owner:observe_projection(address))
            local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created",
                body = {text = "before upgrade"}}))
            local finish = time.now():add("8s")
            local future = assert(funcs.new():with_actor(actor(READER)):with_scope(position_scope()):async(
                "kickside.core.threads:await_projection_method", {thread_id = id, token = observation.token,
                    deadline = finish:format_rfc3339()}))
            time.sleep("150ms")

            original_version = assert(registry.current_version())
            local topic = "test.freshness.upgrade." .. uuid.v7()
            local inbox = assert(process.listen(topic))
            local before = assert(process.registry.lookup(BROKER_NAME, process.registry.CONSISTENT))
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, BROKER_ENTRY, function(data: table)
                probe_broker_activation(data, topic)
            end)
            changed_source(changes, TOKEN_LIBRARY, function(data: table)
                data.source = data.source .. "\n-- Fresh codec cache.\n"
            end)
            assert(changes:apply())
            test.eq(receive_notice(inbox), before)
            process.unlisten(inbox)

            assert(run_projection(registration))
            test.is_true(assert(catch_up_result(future)).covered)
            test.is_true(assert(owner:await_projection({thread_id = id, kind = "count", token = write.token})).covered)
        end)

        test.it("seals once for a batch append and never seals while folding it", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local topic = "test.freshness.seal." .. uuid.v7()
            local inbox = assert(process.listen(topic))
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, TOKEN_LIBRARY, function(data: table)
                local modules = {}
                for index, name in ipairs(data.modules) do modules[index] = name end
                modules[#modules + 1] = "process"
                data.modules = modules
                local signal = string.format('require("process").send(%q, %q, time.now():unix_nano() - started)',
                    tostring(process.pid()), topic)
                local count
                data.source, count = data.source:gsub('(    local sealed, seal_err = cipher.seal[^\n]+)',
                    '    local started = time.now():unix_nano()\n%1\n    ' .. signal, 1)
                test.eq(count, 1)
            end)
            assert(changes:apply())
            local events = {}
            for n = 1, 32 do
                events[n] = {type = "kickside.threads:message.created", body = {number = n}}
            end
            local result = assert(owner:append_events({thread_id = id, events = events}))
            test.eq(result.inserted, 32)
            test.eq(type(result.token), "string")
            local duration_ns = receive_notice(inbox)
            test.is_true(type(duration_ns) == "number" and duration_ns >= 0)
            while assert(run_projection(registration)).last_seq < 33 do end
            local timer = time.after("30ms")
            local selected = channel.select({inbox:case_receive(), timer:case_receive()})
            test.eq(selected.channel, timer)
            process.unlisten(inbox)
            local storage = assert(require("fs").get("app:uploads"))
            assert(storage:writefile("freshness-seal.json", assert(json.encode({events = 32, seal_ns = duration_ns}))))
        end)

        test.it("covers the highest inserted sequence only after an early fold catches up", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local address = {thread_id = id, kind = "one-event"}
            local registration = assert(owner:register_projection({thread_id = id, kind = address.kind,
                worker_ref = "func://event.read.test:one_event_fold", start_at_head = true,
                worker_input_mode = "prefetch_events"})).projection
            local write = assert(owner:append_events({thread_id = id, events = {
                {type = "kickside.threads:message.created", body = {part = 1}},
                {type = "kickside.threads:message.created", body = {part = 2}},
            }}))
            local function covered(): boolean
                return assert(owner:await_projection({thread_id = id, kind = address.kind, token = write.token,
                    deadline = time.now():format(time.RFC3339)})).covered
            end
            assert(run_projection(registration))
            test.eq(assert(owner:get_projection_cursor(address)).cursor.last_seq, 2)
            test.is_false(covered())
            assert(run_projection(registration))
            test.eq(assert(owner:get_projection_cursor(address)).cursor.last_seq, 3)
            assert(owner:pause_projection(address))
            test.is_true(covered())
        end)

        test.it("lets a write-only bearer expedite one delayed slot without a class grant", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local write_only = "event-read-expedite-writer"
            assert(service("kickside.component:component_service", OWNER):grant_subtree({
                root_component_id = id, subject = {subject_type = "user", subject_id = write_only}, access_mask = 2,
            }))
            local writer = position_client(write_only)
            local registered = assert(owner:register_projection({thread_id = id, kind = "delayed",
                worker_ref = "func://app:test_count_worker", start_at_head = true})).projection
            local write = assert(writer:append_event({thread_id = id, type = "kickside.threads:message.created",
                body = {text = "expedite"}}))
            execute("UPDATE kickside_job SET scheduled_at=$1 WHERE id=$2",
                {time.now():add("10m"):format_rfc3339(), registered.job_id})
            test.is_nil(slot_state(registered.job_id).dispatch_requested_at)
            local until_at = time.now():add("5s")
            local future = assert(funcs.new():with_actor(actor(write_only)):with_scope(position_scope()):async(
                "kickside.core.threads:await_projection_method", {thread_id = id, kind = "delayed",
                    token = write.token, deadline = until_at:format_rfc3339()}))
            local requested
            repeat
                requested = slot_state(registered.job_id).dispatch_requested_at
                if not requested then time.sleep("5ms") end
            until requested or not time.now():before(until_at)
            test.not_nil(requested)
            test.eq(assert(run_projection(registered)).last_seq, 2)
            test.is_true(assert(catch_up_result(future)).covered)
        end)

        test.it("keeps the pending Jobs schedule once dispatch is requested", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"}))
            local now = time.now()
            execute("UPDATE kickside_job SET scheduled_at=$1, dispatch_requested_at=$2 WHERE id=$3",
                {now:add("10m"):format_rfc3339(), now:format_rfc3339(), registration.job_id})
            local requested = slot_state(registration.job_id)
            local result = assert(owner:await_projection({thread_id = id, kind = "count", token = write.token,
                deadline = now:add("2s"):format_rfc3339()}))
            test.is_false(result.covered)
            local pending = slot_state(registration.job_id)
            test.eq(pending.scheduled_at, requested.scheduled_at)
            test.eq(pending.dispatch_requested_at, requested.dispatch_requested_at)
        end)

        test.it("lets one admitted leader finish a delayed wake transaction", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local tokens = {}
            for n = 1, 2 do
                tokens[n] = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"})).token
            end
            execute("UPDATE kickside_job SET scheduled_at=$1 WHERE id=$2",
                {time.now():add("10m"):format_rfc3339(), registration.job_id})
            local topic = "test.freshness.wake_transaction." .. uuid.v7()
            local inbox = assert(process.listen(topic))
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, "kickside.core.projections.persist:writer", function(data: table)
                local modules = {}
                for n, name in ipairs(data.modules) do modules[n] = name end
                modules[#modules + 1] = "process"
                data.modules = modules
                local probe = string.format([[
                    require("process").send(%q, %q, target)
                    if target == 2 then require("time").sleep("2500ms") end
                ]], tostring(process.pid()), topic)
                local start = assert(data.source:find("function M.wake_freshness", 1, true))
                local locked = assert(data.source:find("        local timeout_err = set_lock_timeout", start, true))
                data.source = data.source:sub(1, locked - 1) .. probe .. data.source:sub(locked)
            end)
            assert(changes:apply())
            local caller = funcs.new():with_actor(actor(WRITER)):with_scope(position_scope())
            local wait = "kickside.core.threads:await_projection_method"
            local first = assert(caller:async(wait, {thread_id = id, kind = "count", token = tokens[1]}))
            test.eq(receive_notice(inbox), 2)
            local second = assert(caller:async(wait, {thread_id = id, kind = "count", token = tokens[2]}))
            local until_at = time.now():add("6s")
            local requested
            repeat
                requested = slot_state(registration.job_id).dispatch_requested_at
                if not requested then time.sleep("25ms") end
            until requested or not time.now():before(until_at)
            test.not_nil(requested)
            test.eq(assert(run_projection(registration)).last_seq, 3)
            test.is_true(assert(catch_up_result(first)).covered)
            test.is_true(assert(catch_up_result(second)).covered)
            local quiet = channel.select({inbox:case_receive(), default = true})
            test.is_true(quiet.default, "one leader opens the wake transaction")
            process.unlisten(inbox)
        end)

        test.it("expires a stalled leader before the next waiter wakes the delayed job", function()
            local id = position_fixture()
            local owner = threads(OWNER)
            local registered = position_projection(id, true)
            local tokens = {}
            for n = 1, 2 do
                tokens[n] = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"})).token
            end
            execute("UPDATE kickside_job SET scheduled_at=$1 WHERE id=$2",
                {time.now():add("10m"):format_rfc3339(), registered.job_id})
            local topic = "test.freshness.wake_lease." .. uuid.v7()
            local inbox = assert(process.listen(topic))
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, "kickside.core.threads:freshness_wait", function(data: table)
                local probe = string.format([[
                    if target == 2 then
                        process.send(%q, %q, "stalled")
                        time.sleep("4500ms")
                    end
                ]], tostring(process.pid()), topic)
                local anchor = 'if message.kind == "wake" then'
                local _, last = data.source:find(anchor, 1, true)
                assert(last)
                data.source = data.source:sub(1, last) .. "\n" .. probe .. data.source:sub(last + 1)
            end)
            changed_source(changes, "kickside.core.projections.persist:writer", function(data: table)
                local modules = {}
                for n, name in ipairs(data.modules) do modules[n] = name end
                modules[#modules + 1] = "process"
                data.modules = modules
                local probe = string.format('    require("process").send(%q, %q, target)\n',
                    tostring(process.pid()), topic)
                local count
                data.source, count = data.source:gsub("(function M.wake_freshness[^\n]+\n)", "%1" .. probe, 1)
                test.eq(count, 1)
            end)
            assert(changes:apply())
            local caller = funcs.new():with_actor(actor(WRITER)):with_scope(position_scope())
            local wait = "kickside.core.threads:await_projection_method"
            local first = assert(caller:async(wait, {thread_id = id, kind = "count", token = tokens[1]}))
            test.eq(receive_notice(inbox), "stalled")
            local second = assert(caller:async(wait, {thread_id = id, kind = "count", token = tokens[2]}))
            test.eq(receive_notice(inbox), 3)
            test.eq(assert(run_projection(registered)).last_seq, 3)
            test.is_true(assert(catch_up_result(first)).covered)
            test.is_true(assert(catch_up_result(second)).covered)
            local bound = time.after("100ms")
            test.eq(channel.select({inbox:case_receive(), bound:case_receive()}).channel, bound)
            process.unlisten(inbox)
        end)

        local function delayed_projection_writes(count: number): (string, table, {string})
            local id = position_fixture()
            local owner = threads(OWNER)
            local registration = position_projection(id, true)
            local tokens: {string} = {}
            for index = 1, count do
                local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"}))
                tokens[index] = assert(write.token)
            end
            execute("UPDATE kickside_job SET scheduled_at=$1 WHERE id=$2",
                {time.now():add("10m"):format_rfc3339(), registration.job_id})
            return id, registration, tokens
        end

        for _, lock in ipairs({
            {name = "cursor", table_name = "kickside_projection_cursor", key = "cursor_id"},
            {name = "Jobs slot", table_name = "kickside_job", key = "job_id"},
        }) do
            test.it("keeps awaiting after the PostgreSQL " .. lock.name .. " wake times out", function()
                local db = assert(sql.get("app:db"))
                local dialect = assert(db:type())
                assert(db:release())
                if dialect ~= sql.type.POSTGRES then return end

                local id, registration, tokens = delayed_projection_writes(2)
                local topic = "test.freshness.wake_lock_timeout." .. uuid.v7()
                local inbox = assert(process.listen(topic))
                original_version = assert(registry.current_version())
                local changes = assert(registry.snapshot()):changes()
                changed_source(changes, "kickside.core.projections.persist:writer", function(data: table)
                    local modules = {}
                    for n, name in ipairs(data.modules) do modules[n] = name end
                    modules[#modules + 1] = "process"
                    data.modules = modules
                    local probe = string.format([[
                        if selected.cursor_id == %q then
                            local details = err and err:details()
                            require("process").send(%q, %q, {
                                target = target, sqlstate = details and details.sqlstate, woken = result and result.woken,
                            })
                        end
                    ]], registration.cursor_id, tostring(process.pid()), topic)
                    local start = assert(data.source:find("function M.wake_freshness", 1, true))
                    local transaction = assert(data.source:find("local result, err = in_tx(", start, true))
                    local _, completed = data.source:find("\n    end)\n", transaction, true)
                    assert(completed, "wake transaction boundary")
                    data.source = data.source:sub(1, completed) .. probe .. data.source:sub(completed + 1)
                end)
                assert(changes:apply())

                db = assert(sql.get("app:db"))
                local blocker = assert(db:begin())
                local pid = assert(blocker:query("SELECT pg_backend_pid() AS pid"))[1].pid
                assert(blocker:query("SELECT id FROM " .. lock.table_name .. " WHERE id=$1 FOR UPDATE",
                    {registration[lock.key]}))
                local caller = funcs.new():with_actor(actor(WRITER)):with_scope(position_scope())
                local method = "kickside.core.threads:await_projection_method"
                local deadline = time.now():add("15s"):format_rfc3339()
                local first = assert(caller:async(method,
                    {thread_id = id, kind = "count", token = tokens[1], deadline = deadline}))
                local waiting = wait_until_blocked(pid)
                local second = assert(caller:async(method,
                    {thread_id = id, kind = "count", token = tokens[2], deadline = deadline}))
                -- Keep the row locked until the first wake has rolled back.
                local timeout = channel.select({inbox:case_receive(), time.after("6s"):case_receive()})
                local requested_while_locked = slot_state(registration.job_id).dispatch_requested_at
                assert(blocker:rollback())
                assert(db:release())

                test.is_true(waiting, "the first wake is blocked on the PostgreSQL row")
                test.eq(timeout.channel, inbox, "the first wake completes while the row is locked")
                test.eq(timeout.value.target, 2)
                test.eq(timeout.value.sqlstate, "55P03")
                test.is_nil(requested_while_locked)
                local successor = receive_notice(inbox)
                process.unlisten(inbox)
                test.eq(successor.target, 3)
                test.is_true(successor.woken)
                test.not_nil(slot_state(registration.job_id).dispatch_requested_at)
                test.eq(assert(run_projection(registration)).last_seq, 3)
                local first_result, first_err = catch_up_result(first)
                test.is_nil(first_err, "the first caller continues awaiting after the lock timeout")
                test.is_true(assert(first_result).covered)
                test.is_true(assert(catch_up_result(second)).covered)
            end)
        end

        for _, failure in ipairs({
            {message = "serialization conflict", fixture = "event.read.test:freshness_wake_conflict", committed = false},
            {message = "post-commit conflict", fixture = "event.read.test:freshness_nudge_conflict", committed = true},
        }) do
            test.it("propagates a wake " .. failure.message, function()
                local id, registration, tokens = delayed_projection_writes(1)
                original_version = assert(registry.current_version())
                local changes = assert(registry.snapshot()):changes()
                local writer = assert(registry.get("kickside.core.projections.persist:writer"))
                local data, imports = {}, {}
                for key, value in pairs(writer.data) do data[key] = value end
                for key, value in pairs(data.imports) do imports[key] = value end
                imports.jobs_wake = failure.fixture
                data.imports = imports
                changes:update({id = writer.id, kind = writer.kind, meta = writer.meta, data = data})
                assert(changes:apply())
                local result, err = position_client(WRITER):await_projection({
                    thread_id = id, kind = "count", token = tokens[1], deadline = time.now():add("5s"):format_rfc3339(),
                })
                test.is_nil(result)
                local wake_err = assert(err)
                test.eq(wake_err:kind(), errors.CONFLICT)
                test.eq(wake_err:message(), failure.message)
                test.eq(slot_state(registration.job_id).dispatch_requested_at ~= nil, failure.committed)
            end)
        end

        test.it("propagates PostgreSQL 55P03 raised during wake commit", function()
            local db = assert(sql.get("app:db"))
            local dialect = assert(db:type())
            assert(db:release())
            if dialect ~= sql.type.POSTGRES then return end

            local id, registration, tokens = delayed_projection_writes(1)
            local fixture = "test_wake_commit_" .. uuid.v4():gsub("-", "")
            execute("CREATE FUNCTION " .. fixture .. "() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN "
                .. "RAISE EXCEPTION 'deferred wake commit fixture' USING ERRCODE = '55P03'; END; $$", {})
            execute("CREATE CONSTRAINT TRIGGER " .. fixture .. " AFTER UPDATE ON kickside_job "
                .. "DEFERRABLE INITIALLY DEFERRED FOR EACH ROW WHEN (NEW.id = '" .. registration.job_id
                .. "' AND NEW.dispatch_requested_at IS NOT NULL) EXECUTE FUNCTION " .. fixture .. "()", {})
            local result, err = position_client(WRITER):await_projection({
                thread_id = id, kind = "count", token = tokens[1], deadline = time.now():add("5s"):format_rfc3339(),
            })
            execute("DROP TRIGGER " .. fixture .. " ON kickside_job", {})
            execute("DROP FUNCTION " .. fixture .. "()", {})
            test.is_nil(result)
            local commit_err = assert(err)
            test.eq(commit_err:details().sqlstate, "55P03")
            test.is_false(commit_err:retryable())
            test.is_nil(slot_state(registration.job_id).dispatch_requested_at)
        end)

        test.it("ends at the caller's deadline if the projection stays behind", function()
            local id, _, tokens = delayed_projection_writes(1)
            local deadline = time.now():add("500ms")
            local result = assert(position_client(WRITER):await_projection({
                thread_id = id, kind = "count", token = tokens[1],
                deadline = deadline:utc():format("2006-01-02T15:04:05.999999999Z07:00"),
            }))
            test.is_false(result.covered)
            test.is_false(time.now():before(deadline))
        end)

        test.it("publishes token freshness methods and keeps the waiter library private", function()
            local entry = assert(registry.get("kickside.core:threads"))
            local methods: {string} = {}
            for _, method in ipairs(entry.data.methods) do
                if method.name:find("projection", 1, true) or method.name:find("subject", 1, true) then
                    methods[#methods + 1] = method.name
                end
            end
            table.sort(methods)
            test.eq(table.concat(methods, ","), table.concat({
                "await_projection", "catch_up_projection", "get_projection_cursor", "list_projections",
                "observe_projection", "pause_projection", "register_projection", "remove_projection",
                "resume_projection", "retire_subjects",
            }, ","))
            test.is_true(assert(registry.get("kickside.core.threads:cursor_waiters")).meta.private)
        end)
        for _, route in ipairs(routes) do
            test.it(route.name .. " denies READ and permits ADMIN on declared kinds", function()
                local id = fixture("event.read.test:admin_kind")
                local value, err = route.read(id, READER)
                if route.name == "pullable" then
                    test.is_nil(err)
                    test.is_false(value.success)
                    test.eq(value.error.kind, errors.PERMISSION_DENIED)
                else denied(value, err) end
                for _, user in ipairs({OWNER, ADMIN}) do
                    value, err = route.read(id, user)
                    test.is_nil(err)
                    test.not_nil(value)
                    if route.name == "pullable" then test.is_true(value.success); test.eq(value.items[1].payload.text, "authoritative")
                    elseif route.name == "contract" then test.eq(#value.events, 1)
                    else test.eq(json.decode(value.event.body).text, "authoritative") end
                end
            end)
            for _, kind in ipairs({"event.read.test:public_kind", "kickside.core:thread"}) do
                test.it(route.name .. " keeps READ for " .. kind, function()
                    local id = fixture(kind)
                    local value, err = route.read(id, READER)
                    test.is_nil(err)
                    test.not_nil(value)
                    if route.name == "pullable" then test.is_true(value.success) end
                    value, err = route.read(id, ADMIN)
                    if route.name == "pullable" then
                        test.is_nil(err); test.is_false(value.success); test.eq(value.error.kind, errors.PERMISSION_DENIED)
                    else denied(value, err) end
                end)
            end
        end
        test.it("unregistered stored kinds keep READ across every event and projection reader", function()
            local id = fixture("event.read.test:public_kind")
            local _, register_err = threads(OWNER):register_projection({thread_id = id, kind = "count",
                worker_ref = "func://app:test_count_worker", debounce_idle_ms = 600000, debounce_max_ms = 600000})
            test.is_nil(register_err)
            execute("UPDATE kickside_components SET impl_id=$1 WHERE component_id=$2", {"event.read.test:retired_kind", id})
            for _, route in ipairs(routes) do
                local value, err = route.read(id, READER)
                test.is_nil(err); test.not_nil(value)
                if route.name == "pullable" then
                    test.is_true(value.success); test.eq(value.items[1].payload.text, "authoritative")
                elseif route.name == "contract" then test.eq(json.decode(value.events[1].body).text, "authoritative")
                else test.eq(json.decode(value.event.body).text, "authoritative") end
            end
            local status, body = http(id, "reader")
            test.eq(status, 200); test.eq(json.decode(body.events[1].body).text, "authoritative")
            local value, err = threads(READER):list_projections({thread_id = id})
            test.is_nil(err); test.eq(#value.projections, 1)
            value, err = threads(READER):get_projection_cursor({thread_id = id, kind = "count"})
            test.is_nil(err); test.not_nil(value.projection.body)
            value, err = service("kickside.core:read_models", READER):get({owner_id = id, kind = "count"})
            test.is_nil(err); test.not_nil(value.body)
            status, body = http(id, "reader", "/projections")
            test.eq(status, 200); test.eq(#body.projections, 1)
            value, err = threads(OWNER):append_event({thread_id = id,
                event = {type = "kickside.threads:message.created", body = {text = "refused"}}})
            test.is_nil(value); test.is_true(errors.is(err, errors.INVALID))
            test.eq(err:details().code, "thread_event_invalid")
            local page, read_err = threads(READER):list_events({thread_id = id})
            test.is_nil(read_err); test.eq(#page.events, 1)
        end)
        test.it("unregistered stored kinds need a matching publisher binding for realtime bodies", function()
            local id = fixture("event.read.test:public_kind")
            local old_binding = realtime_binding(id)
            execute("UPDATE kickside_components SET impl_id=$1 WHERE component_id=$2", {"event.read.test:retired_kind", id})
            local result, err, message = realtime(id, old_binding)
            test.is_nil(err); test.not_nil(result); test.not_nil(message)
            test.is_nil(message.event); test.is_nil(message.data); test.is_nil(message.thread)
            result, err, message = realtime(id, realtime_binding(id))
            test.is_nil(err); test.not_nil(result); test.not_nil(message)
            test.is_true(message.event.body.secret)
        end)
        for _, component_id in ipairs({"", uuid.v4(), "legacy-text-component"}) do
            test.it("realtime retains bodies only for explicitly unbound legacy threads/" .. (component_id == "" and "empty"
                or (component_id == "legacy-text-component" and "legacy text" or "absent UUID")), function()
                local id = uuid.v4()
                execute("INSERT INTO kickside_thread(id,component_id,attrs) VALUES($1,$2,$3)",
                    {id, component_id, assert(json.encode({user_ids = {OWNER}}))})
                local result, err, message = realtime(id)
                execute("DELETE FROM kickside_thread WHERE id=$1", {id})
                test.is_nil(err); test.not_nil(result); test.not_nil(message)
                if component_id == "" then
                    test.is_true(message.event.body.secret); test.is_true(message.data.secret); test.is_true(message.thread.secret)
                else
                    test.is_nil(message.event); test.is_nil(message.data); test.is_nil(message.thread)
                end
            end)
        end
        test.it("realtime strips bodies when thread and component ids differ", function()
            local id = fixture("event.read.test:public_kind")
            local component_id = fixture("event.read.test:admin_kind")
            -- This fixture constructs a thread whose component id differs from its id.
            execute("UPDATE kickside_thread SET component_id=$1 WHERE id=$2", {component_id, id})
            local result, err, message = realtime(id)
            execute("UPDATE kickside_thread SET component_id=$1 WHERE id=$1", {id})
            test.is_nil(err); test.not_nil(result); test.not_nil(message)
            test.is_nil(message.event); test.is_nil(message.data); test.is_nil(message.thread)
        end)
        test.it("realtime resolves the thread kind once across recipients and topics", function()
            local reads, sends = 0, 0
            local binding = {component_id = uuid.v4(), component_impl_id = "event.read.test:public_kind",
                component_incarnation = uuid.v4(), thread_incarnation = "created-at"}
            local instance = notify.new({
                load_thread = function(_thread_id: string): (table?, error?)
                    reads = reads + 1
                    local row = {}
                    for key, value in pairs(binding) do row[key] = value end
                    row.attrs = {user_ids = {OWNER, READER}}
                    return row, nil
                end,
                lookup = function(name: string): (any?, error?) return name, nil end,
                send = function(_pid: any, _topic: string, message: any): (any?, error?)
                    sends = sends + 1
                    test.eq(message.event.body.text, "authoritative")
                    return true, nil
                end,
            })
            local result, err = instance.emit_thread_update({
                thread_id = uuid.v4(), event = {body = {text = "authoritative"}}, binding = binding})
            test.is_nil(err); test.eq(reads, 1)
            test.eq(result.recipients, 2); test.eq(sends, result.topic_count * 2)
        end)
        test.it("HTTP GET events enforces the current declaration", function()
            local id = fixture("event.read.test:admin_kind")
            local status, body = http(id, "reader")
            test.eq(status, 403); test.is_false(body.success); test.is_nil(body.events)
            status, body = http(id, "admin")
            test.eq(status, 200); test.eq(#body.events, 1)
            id = fixture("event.read.test:public_kind")
            status, body = http(id, "reader")
            test.eq(status, 200); test.eq(#body.events, 1)
        end)
        test.it("message response listing enforces event access after the write", function()
            local id = fixture("event.read.test:admin_kind")
            local status, body = http(id, "writer", "/messages", "POST", {text = "appended"})
            test.eq(status, 403); test.is_nil(body.event)
            test.is_false(body.retryable)
            local page, err = threads(OWNER):list_events({thread_id = id})
            test.is_nil(err); test.eq(#page.events, 2)
        end)
        test.it("metadata reads stay available to READ holders", function()
            local id = fixture("event.read.test:admin_kind")
            for _, method in ipairs({"find", "list_children", "list_edges"}) do
                local value, err = threads(READER)[method](threads(READER), {thread_id = id})
                test.is_nil(err); test.not_nil(value); test.is_nil(value.events); test.is_nil(value.body)
            end
            local value, err = threads(READER):list({})
            test.is_nil(err); test.not_nil(value)
        end)
        test.it("thread responses keep policy lookup fields internal", function()
            local id = fixture("event.read.test:admin_kind")
            local value, err = threads(READER):find({thread_id = id})
            test.is_nil(err); test.is_nil(value.event_read)
            value, err = threads(READER):list({})
            test.is_nil(err)
            for _, row in ipairs(value.threads) do test.is_nil(row.event_read) end
            value, err = threads(OWNER):update({thread_id = id, state = "open"})
            test.is_nil(err); test.is_nil(value.thread.event_read)
            grant_reader(id)
            assert_read_policy(id, true)
        end)
        test.it("projection body reads honour event access", function()
            local id = fixture("event.read.test:admin_kind")
            local _, err = threads(OWNER):register_projection({thread_id = id, kind = "count",
                worker_ref = "func://app:test_count_worker", debounce_idle_ms = 600000, debounce_max_ms = 600000})
            test.is_nil(err)
            local value, read_err = threads(READER):list_projections({thread_id = id})
            denied(value, read_err)
            value, read_err = threads(READER):get_projection_cursor({thread_id = id, kind = "count"})
            denied(value, read_err)
            value, read_err = service("kickside.core:read_models", READER):get({owner_id = id, kind = "count"})
            denied(value, read_err)
            value, read_err = service("kickside.core:read_models", OWNER):get({owner_id = id, kind = "count"})
            test.is_nil(read_err); test.not_nil(value.body)
            value, read_err = service("kickside.core:read_models", ADMIN):get({owner_id = id, kind = "count"})
            test.is_nil(read_err); test.not_nil(value.body)
            for _, user in ipairs({OWNER, ADMIN}) do
                value, read_err = threads(user):list_projections({thread_id = id})
                test.is_nil(read_err); test.eq(#value.projections, 1)
                value, read_err = threads(user):get_projection_cursor({thread_id = id, kind = "count"})
                test.is_nil(read_err); test.not_nil(value.projection.body)
            end
            local status, body = http(id, "reader", "/projections")
            test.eq(status, 403); test.is_nil(body.projections)
            status, body = http(id, "admin", "/projections")
            test.eq(status, 200); test.eq(#body.projections, 1)
        end)
        test.it("realtime keeps restricted event bodies behind refetch", function()
            for _, kind in ipairs({"admin_kind", "public_kind"}) do
                local id = fixture("event.read.test:" .. kind)
                local topic = "event-read-" .. uuid.v4()
                local mailbox = assert(process.listen(topic))
                local hub = "user." .. OWNER
                local _, register_err = process.registry.register(hub)
                test.is_nil(register_err)
                local result, err = call(OWNER, "kickside.core.threads:emit_update", {
                    thread_id = id, topic = topic, event = {body = {secret = true}},
                    data = {secret = true}, thread = {secret = true}, binding = realtime_binding(id),
                })
                local selected = channel.select({mailbox:case_receive(), time.after("1s"):case_receive()})
                process.registry.unregister(hub)
                process.unlisten(mailbox)
                test.is_nil(err); test.not_nil(result)
                test.eq(selected.channel, mailbox)
                if kind == "admin_kind" then
                    test.is_nil(selected.value.event); test.is_nil(selected.value.data); test.is_nil(selected.value.thread)
                else test.is_true(selected.value.event.body.secret); test.is_true(selected.value.data.secret) end
            end
        end)
        test.it("realtime creation forwards unrestricted thread records and invalidates restricted threads", function()
            local mailbox = assert(process.listen("kickside.thread.update"))
            local hub = "user." .. OWNER
            assert(process.registry.register(hub))
            local client = threads(OWNER)
            local creates = {
                function() return client:create({id = uuid.v4(), impl_id = "event.read.test:public_kind"}) end,
                function()
                    local id = uuid.v4()
                    assert(service("kickside.component:component_service", OWNER):register({
                        component_id = id, impl_id = "event.read.test:public_kind"}))
                    return client:ensure_thread({component_id = id, impl_id = "event.read.test:public_kind"})
                end,
                function() return client:upsert({thread_class = "conversation", external_ref = uuid.v4()}) end,
                function() return client:create({id = uuid.v4(), impl_id = "event.read.test:admin_kind"}) end,
            }
            local results = {}
            for index, create in ipairs(creates) do
                local value, err = create()
                if value then ids[#ids + 1] = value.thread_id end
                local timeout = time.after("1s")
                local message: table? = nil
                while not message do
                    local selected = channel.select({mailbox:case_receive(), timeout:case_receive()})
                    if selected.channel ~= mailbox then break end
                    if selected.value.event_type == "kickside.threads:thread.created" then message = selected.value end
                end
                results[index] = {value = value, err = err, message = message}
            end
            process.registry.unregister(hub)
            process.unlisten(mailbox)
            for index, result in ipairs(results) do
                test.is_nil(result.err)
                test.not_nil(result.message)
                test.eq(result.message.event_type, "kickside.threads:thread.created")
                test.eq(result.message.thread_id, result.value.thread_id)
                if index == #results then test.is_nil(result.message.thread)
                else test.eq(result.message.thread.id, result.value.thread_id) end
            end
        end)
        test.it("drop notifications contain subscriber declarations and follow the target read policy", function()
            for _, kind in ipairs({"public_kind", "admin_kind"}) do
                local source = fixture("event.read.test:admin_kind")
                local target = fixture("event.read.test:" .. kind)
                local _, register_err = threads(OWNER):register_projection({thread_id = source, kind = "count",
                    worker_ref = "func://app:test_count_worker",
                    drop_notify = {thread_id = target, type = "kickside.threads:message.created", body = {reason = "dropped"}}})
                test.is_nil(register_err)
                local deleted, delete_err = threads(OWNER):delete({thread_id = source})
                test.is_nil(delete_err)
                local finished, finish_err = deletion_worker.run(deleted.component_id)
                test.is_nil(finish_err); test.is_true(finished.deleted)
                for index, id in ipairs(ids) do if id == source then table.remove(ids, index); break end end
                local value, err = threads(READER):list_events({thread_id = target})
                if kind == "admin_kind" then denied(value, err)
                else
                    test.is_nil(err)
                    local body = assert(json.decode(value.events[1].body))
                    test.eq(body.reason, "dropped"); test.eq(body.source_thread_id, source); test.is_nil(body.text)
                end
            end
        end)
        test.it("binding an unregistered kind keeps READ", function()
            local value, err = threads(OWNER):create({id = uuid.v4(), impl_id = "event.read.test:missing_kind"})
            test.is_nil(err); test.not_nil(value)
            ids[#ids + 1] = value.thread_id
            grant_reader(value.thread_id)
            assert_read_policy(value.thread_id, false)
            test.is_nil(value.thread.event_read)
        end)
        test.it("a binding with an absent event block keeps READ", function()
            local created, create_err = threads(OWNER):create({id = uuid.v4(), impl_id = "event.read.test:empty_kind"})
            test.is_nil(create_err)
            local id = created.thread_id
            ids[#ids + 1] = id
            local _, grant_err = service("kickside.component:component_service", OWNER):grant_subtree({
                root_component_id = id, subject = {subject_type = "user", subject_id = READER}, access_mask = 1})
            test.is_nil(grant_err)
            local value, err = threads(READER):list_events({thread_id = id})
            test.is_nil(err); test.eq(#value.events, 0)
        end)
        test.it("implementation entries with an absent declaration keep READ", function()
            local id = uuid.v4()
            local _, register_err = service("kickside.component:component_service", OWNER):register({
                component_id = id, impl_id = "event.read.test:legacy_impl"})
            test.is_nil(register_err)
            local _, ensure_err = threads(OWNER):ensure_thread({component_id = id, impl_id = "event.read.test:empty_kind"})
            test.is_nil(ensure_err)
            ids[#ids + 1] = id
            local _, grant_err = service("kickside.component:component_service", OWNER):grant_subtree({
                root_component_id = id, subject = {subject_type = "user", subject_id = READER}, access_mask = 1})
            test.is_nil(grant_err)
            local page, err = threads(READER):list_events({thread_id = id})
            test.is_nil(err); test.eq(#page.events, 0)
        end)
        test.it("an unrestricted kind honors a READ grant without registry access to the kind", function()
            local id = fixture("event.read.test:public_kind")
            local restricted = assert(security.new_scope({assert(security.policy("event.read.test:reader_scope")),
                assert(security.policy("event.read.test:reader_config")),
                assert(security.policy("event.read.test:reader_deny_policy_function"))}))
            test.is_true(restricted:evaluate(actor(READER), "registry.get", "event.read.test:public_kind") ~= "allow")
            local executor = funcs.new():with_actor(actor(READER)):with_scope(restricted)
            local base, base_err = executor:call("event.read.test:component_read_access", {component_id = id})
            test.is_nil(base_err); test.is_false(base.success)
            test.eq(base.kind, errors.PERMISSION_DENIED)
            local value, err = assert(assert(contract.get("kickside.core:threads"))
                :with_actor(actor(READER)):with_scope(restricted):open()):list_events({thread_id = id})
            test.is_nil(err); test.eq(#value.events, 1)
            local ungranted = assert(assert(contract.get("kickside.core:threads"))
                :with_actor(actor("event-read-ungranted")):with_scope(restricted):open())
            denied(ungranted:list_events({thread_id = id}))
        end)
        for _, kind in ipairs({"invalid_kind", "false_kind", "number_kind"}) do
            test.it("binding refuses an invalid read declaration/" .. kind, function()
                local id = uuid.v4()
                local value, err = threads(OWNER):create({id = id, impl_id = "event.read.test:" .. kind})
                test.is_nil(value); test.is_true(errors.is(err, errors.INVALID))
                test.eq(err:details().code, "thread_event_invalid")
                local db = assert(sql.get("app:db"))
                local rows = assert(db:query("SELECT id FROM kickside_thread WHERE id=$1", {id}))
                db:release()
                test.eq(#rows, 0)
            end)
        end
        test.it("read models authorize the stored component when a restricted owner differs", function()
            local id = fixture("event.read.test:public_kind")
            local target = fixture("event.read.test:admin_kind")
            local _, grant_err = service("kickside.component:component_service", OWNER):grant_subtree({
                root_component_id = target, subject = {subject_type = "user", subject_id = WRITER}, access_mask = 9})
            test.is_nil(grant_err)
            local _, projection_err = threads(OWNER):register_projection({thread_id = id, kind = "count",
                worker_ref = "func://app:test_count_worker", debounce_idle_ms = 600000, debounce_max_ms = 600000})
            test.is_nil(projection_err)
            -- This fixture constructs a thread whose component id differs from its id.
            execute("UPDATE kickside_thread SET component_id=$1 WHERE id=$2", {target, id})
            local value, err = service("kickside.core:read_models", WRITER):get({owner_id = id, kind = "count"})
            test.is_nil(err); test.not_nil(value.body)
            value, err = service("kickside.core:read_models", READER):get({owner_id = id, kind = "count"})
            denied(value, err)
            execute("UPDATE kickside_thread SET component_id=$1 WHERE id=$1", {id})
        end)
        test.it("existing thread access follows its current kind in both directions", function()
            local id = fixture("event.read.test:public_kind")
            local function assert_policy(kind: string, restricted: boolean)
                execute("UPDATE kickside_components SET impl_id=$1 WHERE component_id=$2", {"event.read.test:" .. kind, id})
                for _, route in ipairs(routes) do
                    local value, err = route.read(id, READER)
                    if route.name == "pullable" then
                        test.is_nil(err); test.eq(value.success, not restricted)
                    elseif restricted then denied(value, err)
                    else test.is_nil(err); test.not_nil(value) end
                end
                local status, body = http(id, "reader")
                test.eq(status, restricted and 403 or 200)
                if restricted then test.is_nil(body.events) else test.eq(#body.events, 1) end
                local result, err, message = realtime(id, realtime_binding(id))
                test.is_nil(err); test.not_nil(result)
                if restricted then test.is_nil(message.event)
                else test.is_true(message.event.body.secret) end
            end
            assert_policy("admin_kind", true)
            assert_policy("public_kind", false)
        end)
        test.it("existing-component attach uses the stored kind instead of supplied attrs or kind", function()
            local id = uuid.v4()
            local value, err = service("kickside.component:component_service", OWNER):register({
                component_id = id, impl_id = "event.read.test:admin_kind"})
            test.is_nil(err); test.is_true(value.success)
            value, err = threads(OWNER):ensure_thread({component_id = id, impl_id = "event.read.test:public_kind",
                event_read = "", attrs = {event_read = ""}})
            test.is_nil(err); test.not_nil(value)
            ids[#ids + 1] = id
            grant_reader(id)
            assert_read_policy(id, true)
        end)
        test.it("public component-first attachment keeps the component's declared access", function()
            local id = uuid.v4()
            local component = service("kickside.component:component_service", OWNER)
            local registered, register_err = component:register({component_id = id, impl_id = "event.read.test:admin_kind"})
            test.is_nil(register_err); test.is_true(registered.success)
            ids[#ids + 1] = id
            local _, grant_err = component:grant_subtree({
                root_component_id = id, subject = {subject_type = "user", subject_id = READER}, access_mask = 1,
            })
            test.is_nil(grant_err)
            local attached, attach_err = threads(OWNER):ensure_thread({
                component_id = id, impl_id = "event.read.test:public_kind", trusted_audit = true,
            })
            test.is_nil(attach_err); test.eq(attached.thread_id, id)
            denied(threads(READER):list_events({thread_id = id}))
        end)
        test.it("restricts caller-selected projection workers to writers with ADMIN", function()
            local id = fixture("event.read.test:admin_kind")
            local spec = {thread_id = id, kind = "count", worker_ref = "func://app:test_count_worker",
                worker_input_mode = "prefetch_events", start_at_head = true}
            denied(threads(WRITER):register_projection(spec))
            denied(threads(ADMIN):register_projection(spec))
            local registered, err = threads(OWNER):register_projection(spec)
            test.is_nil(err); test.not_nil(registered.projection_id)
            spec.worker_input_mode = "cursor_only"
            denied(threads(WRITER):register_projection(spec))
            local selected, read_err = threads(ADMIN):get_projection_cursor({thread_id = id, kind = "count"})
            test.is_nil(read_err)
            test.eq(json.decode(selected.projection.body).meta.worker_input_mode, "prefetch_events")
        end)
        test.it("restricted convergence only applies the component's own declaration", function()
            local id = fixture("event.read.test:admin_kind")
            local attached, err = threads(WRITER):ensure_thread({component_id = id, impl_id = "app:provision_test_decl"})
            test.is_nil(err); test.eq(attached.thread_id, id)
            local page, read_err = threads(ADMIN):list_projections({thread_id = id})
            test.is_nil(read_err); test.eq(#page.projections, 0)
        end)
        test.it("restricted convergence requires ADMIN to register the kind's worker", function()
            local kind = "event.read.test:admin_kind"
            local id = fixture(kind)
            local original = assert(registry.get(kind))
            local change = assert(registry.snapshot()):changes()
            change:update({id = kind, kind = original.kind, data = original.data, meta = {
                events = original.meta.events,
                projections = {{kind = "count", worker_ref = "func://app:test_count_worker",
                    input_mode = "prefetch_events"}},
            }})
            assert(change:apply())
            local refused, refuse_err = threads(WRITER):ensure_thread({component_id = id, impl_id = kind})
            local existing = assert(threads(ADMIN):list_projections({thread_id = id}))
            local registered, register_err = threads(OWNER):ensure_thread({component_id = id, impl_id = kind})
            local configured = assert(threads(ADMIN):list_projections({thread_id = id}))
            local restore = assert(registry.snapshot()):changes()
            restore:update(original)
            assert(restore:apply())
            denied(refused, refuse_err)
            test.eq(#existing.projections, 0)
            test.is_nil(register_err)
            test.eq(registered.thread_id, id)
            test.eq(#configured.projections, 1)
        end)
        test.it("applies the policy of the component joined to existing payloads", function()
            local id = fixture("event.read.test:public_kind")
            local _, register_err = threads(OWNER):register_projection({
                thread_id = id, kind = "count", worker_ref = "func://app:test_count_worker",
            })
            test.is_nil(register_err)
            execute("UPDATE kickside_components SET impl_id=$1 WHERE component_id=$2", {"event.read.test:admin_kind", id})
            local client = threads(READER)
            denied(client:list_events({thread_id = id}))
            local lookup = {thread_id = id, event_type = "kickside.threads:message.created",
                external_source = "actor:" .. OWNER, external_id = "source"}
            denied(client:find_event_by_external(lookup))
            lookup.latest = true
            denied(client:find_event_by_external(lookup))
            denied(client:list_projections({thread_id = id}))
            denied(client:get_projection_cursor({thread_id = id, kind = "count"}))
        end)
        for _, repair in ipairs({"restore grant", "relax policy"}) do
            test.it("re-registers a denied projection from its saved position/" .. repair, function()
                local kind = "event.read.test:live_kind"
                local id = fixture(kind)
                local spec = {thread_id = id, kind = "count", worker_ref = "func://app:test_count_worker",
                    worker_input_mode = "prefetch_events"}
                local initial = assert(threads(WRITER):register_projection(spec)).projection
                local first = assert(run_projection(initial))
                test.eq(tonumber(first.last_seq), 1)
                local grants = service("kickside.component:component_service", ADMIN)
                local grant = {root_component_id = id, subject = {subject_type = "user", subject_id = OWNER}, access_mask = 7}
                test.is_true(assert(grants:grant_subtree(grant)).success)
                grant.access_mask = 15
                local original = assert(registry.get(kind))
                local function replace(entry: table)
                    local changes = assert(registry.snapshot()):changes()
                    changes:update(entry)
                    assert(changes:apply())
                end
                replace({id = kind, kind = original.kind, data = original.data,
                    meta = {events = {read = "admin", input = original.meta.events.input}}})
                local _, append_err = threads(OWNER):append_event({thread_id = id,
                    event = {type = "kickside.threads:message.created", body = {text = "after opt-in"}}})
                local held, hold_err = run_projection(initial)
                local saved = assert(threads(ADMIN):get_projection_cursor({thread_id = id, kind = "count"}))
                if repair == "restore grant" then
                    test.is_true(assert(grants:grant_subtree(grant)).success)
                else
                    replace(original)
                end
                local registered, register_err = threads(OWNER):register_projection(spec)
                local folded, fold_err
                if registered then folded, fold_err = run_projection(registered.projection) end
                if repair == "restore grant" then replace(original)
                else test.is_true(assert(grants:grant_subtree(grant)).success) end
                test.is_nil(append_err)
                test.is_nil(hold_err)
                test.is_true(held.invalid)
                test.eq(saved.cursor.status, "invalid")
                test.contains(saved.cursor.last_error, "thread_event_read_denied")
                test.eq(tonumber(saved.cursor.last_seq), 1)
                test.is_nil(register_err)
                test.eq(registered.projection.cursor_id, initial.cursor_id)
                test.is_nil(fold_err)
                test.eq(tonumber(folded.last_seq), 2)
            end)
        end
        test.it("reserves component identities while their primary thread is pending reap", function()
            local id = uuid.v4()
            execute("INSERT INTO kickside_component_thread_reap(component_id,created_at) VALUES ($1,$2)",
                {id, time.now():utc():format_rfc3339()})
            local client = service("kickside.component:component_service", OWNER)
            local value, err = client:register({component_id = id, impl_id = "event.read.test:public_kind"})
            execute("DELETE FROM kickside_component_thread_reap WHERE component_id=$1", {id})
            -- The component-only fixture has no primary thread for suite cleanup.
            if value and value.success then assert(client:delete({component_id = id})) end
            test.is_nil(err)
            test.is_false(value.success)
            test.eq(value.kind, errors.CONFLICT)
            test.is_true(value.retryable)
            assert(client:register({component_id = id, impl_id = "event.read.test:public_kind"}))
            local deleted = assert(client:delete({component_id = id}))
            if deleted.in_progress then assert(deletion_worker.run(id)) end
        end)
        test.it("an allowed run-as identity keeps its cursor through a policy opt-in", function()
            local kind = "event.read.test:live_kind"
            local id = fixture(kind)
            local projection = assert(threads(WRITER):register_projection({thread_id = id, kind = "count",
                worker_ref = "func://app:test_count_worker", worker_input_mode = "prefetch_events"})).projection
            local original = assert(registry.get(kind))
            local change = assert(registry.snapshot()):changes()
            change:update({id = kind, kind = original.kind, data = original.data,
                meta = {events = {read = "admin", input = original.meta.events.input}}})
            assert(change:apply())
            local advanced, advance_err = run_projection(projection)
            local restore = assert(registry.snapshot()):changes()
            restore:update(original)
            assert(restore:apply())
            test.is_nil(advance_err)
            test.eq(tonumber(advanced.last_seq), 1)
        end)
        test.it("an actorless cursor on a member projection cannot inherit framework read access", function()
            local id = fixture("event.read.test:public_kind")
            local projection = assert(threads(OWNER):register_projection({thread_id = id, kind = "lifecycle.reap",
                worker_ref = "func://app:test_count_worker", worker_input_mode = "prefetch_events"})).projection
            execute("UPDATE kickside_projection_cursor SET actor_id=NULL, execution_identity_json=NULL WHERE id=$1",
                {projection.cursor_id})
            local held, err = run_projection(projection)
            test.is_nil(err)
            test.is_true(held.invalid)
            local saved = assert(threads(OWNER):get_projection_cursor({thread_id = id, kind = "lifecycle.reap"}))
            test.eq(tonumber(saved.cursor.last_seq), 0)
            test.contains(saved.cursor.last_error, "thread_event_read_denied")
        end)
        local maintenance = "system:core.owned.fixture"

        local function owned_fixture(kind: string): (string, any)
            local service = threads(maintenance)
            local created = assert(service:create({id = uuid.v4(), impl_id = kind}))
            local id = created.thread_id
            assert(service:append_event({thread_id = id,
                event = {type = "kickside.threads:message.created", body = {text = "owned input"}}}))
            local cursor = assert(service:get_projection_cursor({thread_id = id, kind = "owned.fixture"})).cursor
            return id, {cursor_id = cursor.id, job_id = cursor.job_id}
        end

        test.it("dispatches an installed component fold without the Jobs actor or authority", function()
            local id, registration = owned_fixture("core.owned.fixture:kind")
            local value, err = funcs.call("kickside.core.projections:advance", claim_projection(registration))
            test.is_nil(err, tostring(err))
            test.eq(value and tonumber(value.last_seq), 1)
            local slot = assert(threads(maintenance):get_projection_cursor({thread_id = id, kind = "owned.fixture"}))
            local body = assert(json.decode(slot.projection.body))
            test.eq(tonumber(slot.cursor.last_seq), 1)
            test.eq(body.count, 1)
            test.eq(body.effect, "fixture effect ran")
            test.eq(body.ambient_permission, false)
            test.eq(body.actor, "kickside.core:component_projection")
        end)

        test.it("rejects returned event writes in the component fold", function()
            local id, registration = owned_fixture("core.owned.fixture:returning_kind")
            local result, err = funcs.call("kickside.core.projections:advance", claim_projection(registration))
            test.is_nil(err, tostring(err))
            test.is_true(result and result.invalid)
            local slot = assert(threads(maintenance):get_projection_cursor({thread_id = id, kind = "owned.fixture"}))
            test.eq(tonumber(slot.cursor.last_seq), 0)
            test.contains(slot.cursor.last_error, "component-owned projection cannot return append_events")
        end)

        for _, kind in ipairs({"unmarked_kind", "wrong_mode_kind"}) do
            test.it("refuses invalid component fold provisioning/" .. kind, function()
                local id = uuid.v4()
                local created, err = threads(maintenance):create({id = id, impl_id = "core.owned.fixture:" .. kind})
                test.is_nil(created)
                test.is_true(errors.is(err, errors.INVALID), tostring(err))
                test.eq(err:details().code, "thread_declaration_owned_worker_required")
                local db = assert(sql.get("app:db"))
                local rows = assert(db:query("SELECT id FROM kickside_projection_cursor WHERE thread_id=$1", {id}))
                assert(db:release())
                test.eq(#rows, 0)
            end)
        end

        test.it("refuses a member-selected private fold on another primary thread", function()
            local id = fixture("event.read.test:public_kind")
            denied(threads(OWNER):register_projection({thread_id = id, kind = "not_the_installed_fold",
                worker_ref = "func://core.owned.fixture:fold", worker_input_mode = "prefetch_events"}))
        end)

        for _, scenario in ipairs({
            {name = "revoked run-as access", delivered = false},
            {name = "an unrelated registry edit", edit = "event.read.test:invalid_kind", delivered = true},
            {name = "a changed source declaration", edit = "event.read.test:admin_kind", delivered = false},
        }) do
            test.it("post-commit callback delivery after " .. scenario.name, function()
                local id = fixture("event.read.test:admin_kind")
                local grants = service("kickside.component:component_service", ADMIN)
                local grant = {root_component_id = id, subject = {subject_type = "user", subject_id = OWNER},
                    access_mask = 7}
                local topic = "post-commit-" .. uuid.v4()
                local folding = assert(process.listen(topic .. ":fold"))
                local mailbox = assert(process.listen(topic))
                local original = scenario.edit and assert(registry.get(scenario.edit))
                local projection = assert(threads(OWNER):register_projection({thread_id = id, kind = "count",
                    worker_ref = "func://event.read.test:callback_fold", worker_input_mode = "prefetch_events",
                    worker_config = {receiver = tostring(process.pid()), topic = topic}})).projection
                local future = assert(funcs.new():async("kickside.core.projections:advance", claim_projection(projection)))
                local started = channel.select({folding:case_receive(), future:response():case_receive(),
                    time.after("5s"):case_receive()})
                process.unlisten(folding)
                test.eq(started.channel, folding, "the fold starts with access to the prefetched event")
                if original then
                    local snapshot = assert(registry.snapshot())
                    local changed = assert(snapshot:get(scenario.edit))
                    changed.meta.comment = "changed during the fold"
                    local change = snapshot:changes()
                    change:update(changed)
                    assert(change:apply())
                else
                    test.is_true(assert(grants:grant_subtree(grant)).success)
                end
                assert(process.send(started.value, topic .. ":resume", true))
                assert(select(2, future:response():receive()))
                local payload, err = future:result()
                local selected = channel.select({mailbox:case_receive(), time.after("250ms"):case_receive()})
                process.unlisten(mailbox)
                if original then
                    local restore = assert(registry.snapshot()):changes()
                    restore:update(original)
                    assert(restore:apply())
                else
                    local page, read_err = threads(OWNER):list_events({thread_id = id})
                    grant.access_mask = 15
                    test.is_true(assert(grants:grant_subtree(grant)).success)
                    denied(page, read_err)
                end
                test.is_nil(err, tostring(err))
                local advanced = assert(payload:data())
                test.eq(tonumber(advanced.last_seq), 1)
                test.eq(selected.channel == mailbox, scenario.delivered)
                if scenario.delivered then test.eq(selected.value, "authoritative") end
            end)
        end
        test.it("first credential encryption preserves restricted projection access", function()
            local kind = "event.read.test:admin_kind"
            local id = fixture(kind)
            -- Published rows can predate the secrets incarnation column.
            execute("UPDATE kickside_components SET secrets_incarnation=NULL WHERE component_id=$1", {id})
            local function secrets_incarnation(): string?
                local db = assert(sql.get("app:db"))
                local rows = assert(db:query("SELECT secrets_incarnation FROM kickside_components WHERE component_id=$1", {id}))
                assert(db:release())
                return rows[1].secrets_incarnation
            end
            test.is_nil(secrets_incarnation())
            local projection = assert(threads(OWNER):register_projection({thread_id = id, kind = "count",
                worker_ref = "func://app:test_count_worker", worker_input_mode = "prefetch_events"})).projection
            local original = assert(registry.get(kind))
            local change = assert(registry.snapshot()):changes()
            change:update({id = kind, kind = original.kind, data = original.data,
                meta = {events = original.meta.events, secret_fields = {{path = {"api_key"}, type = "string"}}}})
            assert(change:apply())
            local encrypted, encrypt_err = service("kickside.component:component_service", OWNER):update({
                component_id = id, commands = {{type = "SET_CONTEXT", payload = {private_context = {api_key = "fixture"}}}},
            })
            local reader_result, reader_err = threads(READER):list_events({thread_id = id})
            local advanced, advance_err = run_projection(projection)
            local restore = assert(registry.snapshot()):changes()
            restore:update(original)
            assert(restore:apply())
            test.is_nil(encrypt_err)
            test.is_true(encrypted.success)
            denied(reader_result, reader_err)
            test.is_nil(advance_err)
            test.eq(tonumber(advanced.last_seq), 1)
            test.not_nil(secrets_incarnation())
        end)
        test.it("an existing thread follows an update to its registry declaration", function()
            local kind = "event.read.test:live_kind"
            local id = fixture(kind)
            local arguments = {thread_id = id}
            local original = assert(registry.get(kind))
            local function replace(entry: table)
                local changes = assert(registry.snapshot()):changes()
                changes:update(entry)
                assert(changes:apply())
            end
            local first, first_err = threads(READER):list_events(arguments)
            test.is_nil(first_err); test.eq(#first.events, 1)
            replace({id = kind, kind = original.kind, data = original.data,
                meta = {events = {read = "admin", input = original.meta.events.input}}})
            local reader_page, reader_err = threads(READER):list_events(arguments)
            local admin_page, admin_err = threads(ADMIN):list_events(arguments)
            replace(original)
            denied(reader_page, reader_err)
            test.is_nil(admin_err); test.eq(admin_page.events[1].id, first.events[1].id)
            local restored, restore_err = threads(READER):list_events(arguments)
            test.is_nil(restore_err); test.eq(restored.events[1].body, first.events[1].body)
        end)
        test.it("authorizes an empty read model before revealing availability", function()
            local id = fixture("event.read.test:admin_kind")
            denied(service("kickside.core:read_models", READER):get({owner_id = id, kind = "count"}))
            local model, err = service("kickside.core:read_models", ADMIN):get({owner_id = id, kind = "count"})
            test.is_nil(err); test.eq(next(model.body), nil)
        end)
        test.it("catch_up_projection expedites and returns the released receipt under scoped grants", function()
            local id = fixture("event.read.test:public_kind")
            local selected = position_projection(id)
            execute("UPDATE kickside_job SET scheduled_at=$1,dispatch_requested_at=NULL,wake_enabled=FALSE WHERE id=$2",
                {time.now():add("10m"):format_rfc3339(), selected.job_id})
            local scoped = assert(security.new_scope({
                assert(security.policy("event.read.test:catch_up_calls")),
                assert(security.policy("event.read.test:catch_up_database")),
            }))
            local caller = actor(WRITER)
            for _, private in ipairs({"kickside.core.threads:cursor_committed", "kickside.core.jobs.persist:pool_nudge"}) do
                test.is_false(scoped:evaluate(caller, "funcs.call", private) == "allow")
            end
            local future = assert(funcs.new():with_actor(caller):with_scope(scoped):async(
                "kickside.core.threads:catch_up_projection_method",
                {thread_id = id, kind = "count", max_ticks = 3, deadline = "9999-12-31T23:59:59Z"}))
            local until_at = time.now():add("2s")
            local requested
            repeat
                requested = slot_state(selected.job_id).dispatch_requested_at
                if not requested then time.sleep("10ms") end
            until requested or not time.now():before(until_at)
            test.not_nil(requested)
            test.eq(assert(run_projection(selected)).last_seq, 1)
            local result, err = catch_up_result(future)
            test.is_nil(err)
            local fields = {thread_id = id, projection_id = selected.projection_id, cursor_id = selected.cursor_id,
                last_seq = 1, event_count = 1, status = "active", ticks = 1, max_ticks = 3, processed = 1, done = true}
            for key, value in pairs(fields) do test.eq(result[key], value) end
            for key in pairs(result) do test.not_nil(fields[key]) end
        end)
        test.it("catch_up_projection keeps deadlines and tick budgets beyond 30 seconds", function()
            local id = fixture("event.read.test:public_kind")
            local selected = position_projection(id)
            park_projection(selected)
            local topic = "test.catch_up.wake_budget." .. uuid.v7()
            local inbox = assert(process.listen(topic))
            original_version = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changed_source(changes, "kickside.core.projections.persist:wake_freshness", function(data: table)
                local modules = {}
                for index, name in ipairs(data.modules) do modules[index] = name end
                modules[#modules + 1] = "process"
                data.modules = modules
                local probe = string.format('    if cursor.id == %q then require("process").send(%q, %q, deadline_ns) end\n',
                    id, tostring(process.pid()), topic)
                local count
                data.source, count = data.source:gsub("(local function run[^\n]+\n)", "%1" .. probe, 1)
                test.eq(count, 1)
            end)
            assert(changes:apply())
            local start = time.now()
            local caller = funcs.new():with_actor(actor(OWNER)):with_scope(scope())
            local timed = assert(caller:async("kickside.core.threads:catch_up_projection_method", {
                thread_id = id, kind = "count", max_ticks = 1000, deadline = start:add("36s"):format_rfc3339(),
            }))
            local untimed = assert(caller:async("kickside.core.threads:catch_up_projection_method",
                {thread_id = id, kind = "count", max_ticks = 1000}))
            local first, second = receive_notice(inbox), receive_notice(inbox)
            test.is_true(math.min(first, second) >= start:add("35s"):unix_nano())
            test.is_true(math.max(first, second) >= start:add("1499s"):unix_nano())
            process.unlisten(inbox)
            time.sleep("31s")
            execute("UPDATE kickside_job SET scheduled_at=$1 WHERE id=$2",
                {time.now():format_rfc3339(), selected.job_id})
            test.eq(assert(run_projection(selected)).last_seq, 1)
            for _, future in ipairs({timed, untimed}) do
                local receipt = assert(catch_up_result(future))
                test.eq(receipt.max_ticks, 1000)
                test.eq(receipt.last_seq, 1)
                test.eq(receipt.processed, 1)
                test.eq(receipt.ticks, 1)
            end
        end)
        test.it("catch_up_projection keeps the released inactive cursor and expiry errors", function()
            local id = fixture("event.read.test:public_kind")
            local owner = threads(OWNER)
            local selected = position_projection(id, true)
            local address = {thread_id = id, kind = "count"}
            assert(owner:pause_projection(address))
            for _, status in ipairs({"paused", "invalid"}) do
                execute("UPDATE kickside_projection_cursor SET status=$1 WHERE id=$2", {status, selected.cursor_id})
                local result, err = owner:catch_up_projection(address)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.CONFLICT))
                test.eq(err:message(), "projection cursor is not active")
                test.is_nil(err:retryable())
                test.is_nil(err:details())
            end
            execute("UPDATE kickside_projection_cursor SET status='active',last_seq=0 WHERE id=$1", {selected.cursor_id})
            park_projection(selected)
            address.max_ticks = 1
            local result, err = owner:catch_up_projection(address)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.INTERNAL))
            test.is_true(err:retryable())
            test.eq(err:message(), "projection cursor did not reach the thread head within the wait bound")

            address.deadline = time.now():add("200ms"):format_rfc3339()
            result, err = owner:catch_up_projection(address)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE))
            test.is_true(err:retryable())
            test.eq(err:message(), "projection catch-up reached the caller's deadline before the cursor reached the thread head")
        end)
        test.it("catch_up_projection counts each observed cursor change toward max_ticks", function()
            local id = fixture("event.read.test:public_kind")
            local owner = threads(OWNER)
            assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created"}))
            local selected = position_projection(id)
            park_projection(selected)
            local caller = funcs.new():with_actor(actor(OWNER)):with_scope(scope())
            local future = assert(caller:async("kickside.core.threads:catch_up_projection_method",
                {thread_id = id, kind = "count", max_ticks = 1}))
            local until_at = time.now():add("1s")
            local requested
            repeat
                requested = slot_state(selected.job_id).dispatch_requested_at
                if not requested then time.sleep("10ms") end
            until requested or not time.now():before(until_at)
            test.not_nil(requested)
            execute("UPDATE kickside_projection_cursor SET last_seq=1 WHERE id=$1", {selected.cursor_id})
            assert(funcs.call("kickside.core.threads:cursor_committed",
                {cursor_id = selected.cursor_id, last_seq = 1, status = "active"}))
            local result, err = catch_up_result(future)
            test.is_nil(result)
            test.is_true(errors.is(err, errors.INTERNAL))
            test.is_true(err:retryable())
            test.eq(err:message(), "projection cursor did not reach the thread head within the observation bound")
        end)

        test.it("gates catch-up progress on the same policy as cursor reads", function()
            local id = fixture("event.read.test:admin_kind")
            local _, register_err = threads(OWNER):register_projection({
                thread_id = id, kind = "count", worker_ref = "func://app:test_count_worker", start_at_head = true,
            })
            test.is_nil(register_err)
            denied(threads(READER):catch_up_projection({thread_id = id, kind = "count"}))
            denied(threads(READER):catch_up_projection({thread_id = id, kind = "count", target_seq = 1000}))
            local progress, err = threads(ADMIN):catch_up_projection({thread_id = id, kind = "count"})
            test.is_nil(err); test.is_true(progress.done)
        end)
        test.it("catch-up progress rechecks grants and the captured source binding", function()
            local id = fixture("event.read.test:admin_kind")
            assert(threads(OWNER):register_projection({thread_id = id, kind = "count",
                worker_ref = "func://app:test_count_worker", start_at_head = true}))
            local caller = assert(security.actor()):id()
            local client = service("kickside.component:component_service", OWNER)
            local subject = {subject_type = "user", subject_id = caller}
            assert(client:grant_subtree({root_component_id = id, subject = subject, access_mask = 8}))
            local db = assert(sql.get("app:db"))
            local request = {}
            local selected = assert(projection_reader.select_projection_cursor(db, id, {kind = "count"}, request))
            assert(db:release())
            assert(client:revoke_subtree({root_component_id = id, subject = subject, access_mask = 8}))
            db = assert(sql.get("app:db"))
            local progress, err = projection_reader.catch_up_progress(db, id, selected, request)
            assert(db:release())
            denied(progress, err)
            assert(client:grant_subtree({root_component_id = id, subject = subject, access_mask = 8}))
            execute("UPDATE kickside_projection_cursor SET generation=generation+1 WHERE id=$1", {selected.id})
            db = assert(sql.get("app:db"))
            progress, err = projection_reader.catch_up_progress(db, id, selected, request)
            assert(db:release())
            test.is_nil(progress)
            test.is_true(errors.is(err, errors.CONFLICT))
            test.is_true(err:retryable())
        end)
        test.it("catch-up progress rechecks the read policy after selection", function()
            local kind = "event.read.test:live_kind"
            local id = fixture(kind)
            assert(threads(OWNER):register_projection({thread_id = id, kind = "count",
                worker_ref = "func://app:test_count_worker"}))
            local client = service("kickside.component:component_service", OWNER)
            local subject = {subject_type = "user", subject_id = assert(security.actor()):id()}
            test.is_true(assert(client:grant_subtree({root_component_id = id, subject = subject, access_mask = 1})).success)
            local request = {}
            local db = assert(sql.get("app:db"))
            local selected = assert(projection_reader.select_projection_cursor(db, id, {kind = "count"}, request))
            assert(db:release())

            local original = assert(registry.get(kind))
            local change = assert(registry.snapshot()):changes()
            change:update({id = kind, kind = original.kind, data = original.data,
                meta = {events = {read = "admin", input = original.meta.events.input}}})
            assert(change:apply())
            db = assert(sql.get("app:db"))
            local progress, err = projection_reader.catch_up_progress(db, id, selected, request)
            assert(db:release())
            local restore = assert(registry.snapshot()):changes()
            restore:update(original)
            assert(restore:apply())
            denied(progress, err)
        end)
        test.it("publishes ensure as an optional registration flag", function()
            local entry = assert(registry.get("kickside.core:threads"))
            for _, method in ipairs(entry.data.methods) do
                if method.name == "register_projection" then
                    local schema = assert(json.decode(method.input_schemas[1].definition))
                    test.eq(schema.properties.ensure.type, "boolean")
                    test.eq(schema.properties.ensure.default, false)
                    for _, field in ipairs(schema.required) do test.is_true(field ~= "ensure") end
                    return
                end
            end
            error("missing register_projection contract method")
        end)

        test.it("refreshes a paused selector and folds the new input after the owner resumes", function()
            local id = fixture("event.read.test:public_kind")
            local owner = threads(OWNER)
            local address = { thread_id = id, kind = "count" }
            local spec = { thread_id = id, kind = "count", worker_ref = "func://app:test_count_worker", start_at_head = true,
                events = { input = {{ type = "event.read.test:unmatched", via = "thread" }} } }
            local original = assert(owner:register_projection(spec)).projection
            assert(owner:pause_projection(address))

            local function cursor()
                local db = assert(sql.get("app:db"))
                local rows, err = db:query([[SELECT status, last_seq, generation, execution_identity_json
                    FROM kickside_projection_cursor WHERE id=$1]], {original.cursor_id})
                db:release()
                assert(rows, tostring(err))
                return assert(rows[1])
            end
            local paused = cursor()
            test.eq(paused.status, "paused")
            test.eq(assert(json.decode(paused.execution_identity_json)).principal.id, OWNER)
            test.eq(paused.last_seq, 1)
            spec.start_at_head = nil
            spec.ensure = true
            spec.events.input[2] = { type = "kickside.threads:message.created", via = "thread" }
            denied(threads(READER):register_projection(spec))
            test.eq(cursor().generation, paused.generation)

            local updated = assert(owner:register_projection(spec)).projection
            test.eq(updated.cursor_id, original.cursor_id)
            test.eq(updated.job_id, original.job_id)
            test.eq(updated.projection_id, original.projection_id)
            local held = cursor()
            test.eq(held.status, "paused")
            test.eq(held.last_seq, paused.last_seq)
            test.eq(held.execution_identity_json, paused.execution_identity_json)
            test.eq(held.generation, paused.generation + 1)
            assert(owner:register_projection(spec))
            test.eq(cursor().generation, held.generation)

            assert(owner:append_event({ thread_id = id,
                event = { type = "kickside.threads:message.created", role = "user", body = {} } }))
            test.eq(cursor().last_seq, paused.last_seq)
            assert(owner:resume_projection(address))
            assert(run_projection(updated))
            local caught = assert(owner:catch_up_projection(address))
            test.is_true(caught.done)
            local final = assert(owner:get_projection_cursor(address))
            test.eq(assert(json.decode(final.projection.body)).stats.count, 1)
            assert(owner:remove_projection(address))
        end)

        test.it("requires ADMIN before exposing or waking a restricted cursor through controls", function()
            local id = fixture("event.read.test:admin_kind")
            assert(threads(OWNER):register_projection({thread_id = id, kind = "count",
                worker_ref = "func://app:test_count_worker", start_at_head = true}))
            local args = {thread_id = id, kind = "count"}
            denied(threads(WRITER):pause_projection(args))
            denied(threads(WRITER):resume_projection(args))
            test.eq(assert(threads(OWNER):pause_projection(args)).status, "paused")
            test.eq(assert(threads(OWNER):resume_projection(args)).status, "active")
        end)
        test.it("preserves retry outcomes while withholding restricted event receipts", function()
            local id = fixture("event.read.test:admin_kind")
            local function append(client: any, thread_id: string, event: table, expect: table?): (any?, error?)
                return client:append_event({thread_id = thread_id, event = event, expect = expect})
            end
            local event = {type = "kickside.threads:message.created", id = uuid.v4(), subject = "saved", body = {}}
            assert(append(threads(OWNER), id, event))
            local reader = assert(append(threads(WRITER), id, event))
            test.eq(reader.duplicates, 1)
            test.is_nil(reader.events[1].event_id); test.is_nil(reader.events[1].seq)
            test.is_nil(reader.events[1].subject); test.is_nil(reader.events[1].subject_version)
            test.eq(assert(append(threads(OWNER), id, event)).events[1].event_id, event.id)
            event.subject = "requested"
            local outcome, err = append(threads(WRITER), id, event, {head = 0})
            test.is_nil(outcome); test.is_true(errors.is(err, errors.CONFLICT))
            test.is_nil(err:details().stored_subject); test.is_nil(err:details().event_id)
            local other = fixture("event.read.test:public_kind")
            outcome, err = append(threads(OWNER), other, event)
            test.is_nil(outcome); test.is_true(errors.is(err, errors.CONFLICT))
        end)
        test.it("a denied event page reaches Core without any payload rows or bytes", function()
            local id = fixture("event.read.test:admin_kind")
            local db = assert(sql.get("app:db"))
            local request = {}
            local page = sql.builder.select("body"):from("kickside_event")
                :where("thread_id = ?", id):order_by("seq")
            local query = assert(event_access.authorized_query(db, id, page, sql.builder.select(), request, 1000))
            local rows, err = event_access.execute(db, id, query, request)
            assert(db:release())
            test.is_nil(err)
            test.eq(#rows, 1)
            test.eq(rows[1].payload_allowed, 0)
            test.is_nil(rows[1].body)
        end)
        test.it("keeps event policy out of published storage", function()
            local id = fixture("event.read.test:admin_kind")
            local db = assert(sql.get("app:db"))
            local rows, err = db:query("SELECT * FROM kickside_thread WHERE id=$1", {id})
            db:release()
            test.is_nil(err); test.eq(#rows, 1); test.is_nil(rows[1].event_read)
        end)
        for _, mode in ipairs({"maintenance", "trusted_audit"}) do
            for _, stored in ipairs({"admin_kind", "missing_kind"}) do
                test.it(mode .. " attachment reads its component declaration/" .. stored, function()
                    local supplied = stored == "admin_kind" and "missing_kind" or "admin_kind"
                    local id = uuid.v4()
                    local value, err = service("kickside.component:component_service", OWNER):register({
                        component_id = id, impl_id = "event.read.test:" .. stored})
                    test.is_nil(err); test.is_true(value.success)
                    ids[#ids + 1] = id
                    local db = assert(sql.get("app:db"))
                    local attach = mode == "trusted_audit" and crud.create_audit or crud.create
                    value, err = attach(db, {component_id = id, impl_id = "event.read.test:" .. supplied},
                        OWNER, {system = true}, nil, mode == "maintenance")
                    test.is_nil(select(2, db:release()))
                    test.is_nil(err); test.eq(value.thread.id, id)
                    grant_reader(id)
                    assert_read_policy(id, stored == "admin_kind")
                end)
            end
        end
        for _, natural in ipairs({false, true}) do
            test.it("upsert binds the declared level/" .. tostring(natural), function()
                local args = {impl_id = "event.read.test:admin_kind", thread_id = uuid.v4()}
                if natural then
                    args = {impl_id = "event.read.test:admin_kind", thread_class = "event-read-natural", external_ref = uuid.v4()}
                end
                local value, err = threads(OWNER):upsert(args)
                test.is_nil(err); test.not_nil(value)
                ids[#ids + 1] = value.thread_id
                grant_reader(value.thread_id)
                assert_read_policy(value.thread_id, true)
                local repeated, repeat_err = threads(OWNER):upsert(args)
                test.is_nil(repeat_err); test.eq(repeated.thread_id, value.thread_id)
                assert_read_policy(value.thread_id, true)
            end)
        end
        test.it("provisioned threads use the declared admin level", function()
            local provisioned, err = provision.ensure_user(actor(OWNER), scope(), OWNER)
            test.is_nil(err)
            local expected = autoinit.component_id(OWNER, "event_read_provision")
            local found = false
            for _, id in ipairs(provisioned) do
                ids[#ids + 1] = id
                if id == expected then found = true end
            end
            test.is_true(found)
            grant_reader(expected)
            assert_read_policy(expected, true)
            local repeated, repeat_err = provision.ensure_user(actor(OWNER), scope(), OWNER)
            test.is_nil(repeat_err); test.eq(#repeated, #provisioned)
            assert_read_policy(expected, true)
        end)
        test.it("PATCH and update leave the declaration authoritative", function()
            for _, kind in ipairs({"public_kind", "admin_kind"}) do
                local id = fixture("event.read.test:" .. kind)
                local expected = kind == "admin_kind" and "admin" or ""
                local attempted = expected == "" and "admin" or ""
                local value, err = threads(OWNER):update({thread_id = id, state = "open", event_read = attempted,
                    attrs = {event_read = attempted, user_ids = {OWNER}}})
                test.is_nil(err); test.not_nil(value)
                assert_read_policy(id, expected == "admin")
                local status = http(id, "admin", "", "PATCH", {event_read = attempted, state = "open", attrs = {event_read = attempted}})
                test.eq(status, 200); assert_read_policy(id, expected == "admin")
            end
        end)
    end)
end)

-- Instrument the broker and fold commit in the harness registry. Both engines
-- run the production await implementation with independent caller coroutines.
local function instrument_load(cursor_id: string, topic: string, fold_topic: string, wake_topic: string): ()
    local changes = assert(registry.snapshot()):changes()
    changed_source(changes, BROKER_ENTRY, function(data: table)
        local function insert(at: string, code: string): ()
            local start, finish = data.source:find(at, 1, true)
            assert(start and finish, "broker probe site is present")
            data.source = data.source:sub(1, finish) .. "\n" .. code .. "\n" .. data.source:sub(finish + 1)
        end
        local diagnostic = string.format([[
        local watch_cursor, diagnostic_topic, observer = %q, %q, %q
        local reads, wakes = 0, 0
        local function report(phase, seq)
            process.send(observer, diagnostic_topic, {
                phase = phase, reads = reads, wakes = wakes, waiters = #deadlines.entries,
                cursors = #checks.entries, seq = seq, pid = tostring(process.pid()),
                at = time.now():unix_nano(),
                empty = next(waiters) == nil and next(freshness) == nil,
            })
        end
        report("start")
    ]], cursor_id, topic, tostring(process.pid()))
        insert('    local checks = index("check_at")', diagnostic)
        insert('        local current, err = read_progress(cursor)',
            '        if cursor.id == watch_cursor then reads = reads + 1 end')
        insert('                    cohort.wake_leader, cohort.wake_until = writer.request_id, deadline',
            '                    wakes = wakes + 1; report("wake")')
        insert('        add(request, now)', [[
            if #deadlines.entries == 10000 then
                report("admitted")
            elseif #deadlines.entries == 5000 or #deadlines.entries == 9900 then
                report("admission_percentile", #deadlines.entries)
            elseif #deadlines.entries % 1000 == 0 then
                report("admission_progress", #deadlines.entries)
            end
        ]])
        local settle = '        if not first then return end'
        data.source = data.source:gsub(settle, [[
            if cursor.id == watch_cursor then
                report(first and "checked" or "drained", current and current.last_seq)
            end
    ]] .. settle, 1)
    end)
    changed_source(changes, "kickside.core.projections.persist:writer", function(data: table)
        local modules = {}
        for index, name in ipairs(data.modules) do modules[index] = name end
        modules[#modules + 1] = "process"
        data.modules = modules
        local probe = string.format([[
            if selected.cursor_id == %q then require("process").send(%q, %q, true) end
        ]], cursor_id, tostring(process.pid()), wake_topic)
        local start = assert(data.source:find("function M.wake_freshness", 1, true))
        local transaction = assert(data.source:find("local result, err = in_tx(", start, true))
        local _, completed = data.source:find("\n    end)\n", transaction, true)
        assert(completed, "wake transaction boundary")
        data.source = data.source:sub(1, completed) .. probe .. data.source:sub(completed + 1)
    end)
    changed_source(changes, "kickside.core.projections:apply", function(data: table)
        local modules = {}
        for index, name in ipairs(data.modules) do modules[index] = name end
        modules[#modules + 1], modules[#modules + 2] = "process", "time"
        data.modules = modules
        local probe = string.format([[
            if snapshot.id == %q then
                local committed_at = require("time").now():unix_nano()
                require("process").send(%q, %q, {seq = last, committed_at = committed_at})
            end
        ]], cursor_id, tostring(process.pid()), fold_topic)
        local check = '    if commit_err then return nil, errors.wrap(commit_err, "projection apply commit failed") end'
        local first, last = data.source:find(check, 1, true)
        test.not_nil(first)
        data.source = data.source:sub(1, last) .. "\n" .. probe .. "\n" .. data.source:sub(last + 1)
    end)
    assert(changes:apply())
end

function M.load_fold(registration: table): (table?, error?)
    return run_projection(registration)
end

local function broker_sample(inbox: any, phase: string, bound: string, seq: number?, previous_pid: string?,
    clients: table?): table
    local timer = time.after(bound)
    local events = clients and process.events() or nil
    local cases = {inbox:case_receive(), timer:case_receive()}
    if events then cases[#cases + 1] = events:case_receive() end
    local last: table? = nil
    while true do
        local selected = channel.select(cases)
        if selected.channel == inbox then
            last = selected.value
            if last.phase == phase and (seq == nil or last.seq == seq) and last.pid ~= previous_pid then
                return last
            end
        elseif selected.channel == timer then
            error("broker does not report " .. phase .. " within " .. bound .. ". Last sample " .. assert(json.encode(last)))
        else
            local event = selected.value
            if clients and event.kind == process.event.EXIT and clients[tostring(event.from)] then
                test.is_nil(event.result.error)
                test.is_true(event.result.value == nil, "client group exits before the fold")
            end
        end
    end
end

M.run_load = test.run_cases(function()
    test.describe("Projection freshness load", function()
        local version, inbox, folds, wake_transactions
        local started = {}
        local memory_limit, gc_percent, postgres
        local audit = "load_dispatch_" .. uuid.v4():gsub("-", "")
        test.before_all(function()
            -- Public dispatch holds a Lua worker per caller for this load test.
            memory_limit = assert(system.memory.get_limit())
            local load_limit = 4 * 1024 * 1024 * 1024
            if memory_limit >= 0 and memory_limit < load_limit then
                assert(system.memory.set_limit(load_limit))
            end
            gc_percent = assert(system.gc.set_percent(200))
            local db = assert(sql.get("app:db"))
            postgres = assert(db:type()) == sql.type.POSTGRES
            assert(db:release())
            execute("CREATE TABLE " .. audit .. " (job_id TEXT NOT NULL)", {})
            local record = "INSERT INTO " .. audit .. " (job_id) VALUES (CAST(NEW.id AS TEXT));"
            if postgres then
                execute("CREATE FUNCTION " .. audit .. "() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN "
                    .. record .. " RETURN NEW; END; $$", {})
            end
            -- Claims and completions change status. An addressed wake publishes dispatch on the pending slot.
            execute("CREATE TRIGGER " .. audit .. " AFTER UPDATE OF dispatch_requested_at ON kickside_job"
                .. " FOR EACH ROW WHEN (OLD.status='pending' AND NEW.status='pending' AND NEW.dispatch_requested_at IS NOT NULL)"
                .. (postgres and " EXECUTE FUNCTION " .. audit .. "()" or " BEGIN " .. record .. " END"), {})
        end)
        test.after_all(function()
            assert(system.gc.set_percent(gc_percent))
            assert(system.memory.set_limit(memory_limit))
            execute("DROP TRIGGER IF EXISTS " .. audit .. (postgres and " ON kickside_job" or ""), {})
            if postgres then execute("DROP FUNCTION IF EXISTS " .. audit .. "()", {}) end
            execute("DROP TABLE IF EXISTS " .. audit, {})
        end)
        test.after_each(function()
            for pid in pairs(started) do process.terminate(pid) end
            started = {}
            if inbox then process.unlisten(inbox); inbox = nil end
            if folds then process.unlisten(folds); folds = nil end
            if wake_transactions then process.unlisten(wake_transactions); wake_transactions = nil end
            if version then assert(registry.apply_version(version)); version = nil end
            clear_fixtures()
        end)
        for _, mode in ipairs({"write", "restart", "head"}) do
            local restart, head = mode == "restart", mode == "head"
            local name = head and "covers 10000 concurrent head observations"
                or restart and "recovers 10000 callers after broker termination" or "covers 10000 concurrent callers"
            test.it(name, function()
                local id = position_fixture()
                local owner = threads(OWNER)
                local registration = assert(owner:register_projection({thread_id = id, kind = "load",
                    worker_ref = "func://event.read.test:one_event_fold", start_at_head = true,
                    worker_input_mode = "prefetch_events"})).projection
                local tokens, commits = {}, {}
                for slot = 1, 4 do
                    local write = assert(owner:append_event({thread_id = id, type = "kickside.threads:message.created",
                        body = {batch = slot}}))
                    tokens[slot] = head and assert(owner:observe_projection({
                        thread_id = id, kind = "load", through = "head",
                    })).token or write.token
                end
                execute("UPDATE kickside_job SET scheduled_at=$1 WHERE id=$2",
                    {time.now():add("10m"):format_rfc3339(), registration.job_id})
                local topic = "test.freshness.load." .. uuid.v7()
                inbox = assert(process.listen(topic))
                local fold_topic = topic .. ".fold"
                folds = assert(process.listen(fold_topic))
                local wake_topic = topic .. ".wake"
                wake_transactions = assert(process.listen(wake_topic))
                version = assert(registry.current_version())
                local previous = assert(process.registry.lookup(BROKER_NAME, process.registry.CONSISTENT))
                instrument_load(registration.cursor_id, topic, fold_topic, wake_topic)
                local _, terminate_err = process.terminate(previous)
                if terminate_err and not errors.is(terminate_err, errors.NOT_FOUND) then error(terminate_err) end
                local before = broker_sample(inbox, "start", "12s", nil, previous)
                test.eq(before.waiters, 0)
                test.eq(before.cursors, 0)
                test.is_true(before.empty)

                local memory_before = assert(system.memory.stats()).heap_alloc
                local launched_at = time.now():unix_nano()
                local outcomes = process.events()
                for group = 1, 50 do
                    local pid = assert(process.spawn_monitored("event.read.test:freshness_load_clients", "app:processes",
                        {thread_id = id, tokens = tokens, reader = head and READER or nil}))
                    started[tostring(pid)] = true
                    time.sleep("20ms")
                end
                local admission_p50 = broker_sample(inbox, "admission_percentile", "25s", 5000, nil, started)
                local admission_p99 = broker_sample(inbox, "admission_percentile", "25s", 9900, nil, started)
                local admitted = broker_sample(inbox, "admitted", "25s", nil, nil, started)
                test.eq(admitted.waiters, 10000)
                local memory_parked = assert(system.memory.stats()).heap_alloc
                local requested = slot_state(registration.job_id).dispatch_requested_at
                local wake_deadline = time.now():add("2s")
                while not head and not requested and time.now():before(wake_deadline) do
                    time.sleep("5ms")
                    requested = slot_state(registration.job_id).dispatch_requested_at
                end
                if head then test.is_nil(requested) else test.not_nil(requested) end
                local current_broker = assert(process.registry.lookup(BROKER_NAME, process.registry.CONSISTENT))
                local first_session = {reads = 0, wakes = 0}
                local per_fold, checked = {}, admitted.reads
                for slot = 1, 4 do
                    if slot == 2 and restart then assert(process.terminate(current_broker)) end
                    local run = assert(funcs.call("event.read.test:freshness_load_fold", registration))
                    local committed = receive_notice(folds)
                    test.eq(committed.seq, slot + 1)
                    commits[slot] = committed.committed_at
                    test.eq(run.last_seq, slot + 1)
                    if slot < 4 and (not restart or slot == 1) then
                        local sample = broker_sample(inbox, "checked", "8s", slot + 1)
                        local fold_reads = sample.reads - checked
                        test.is_true(fold_reads <= 16)
                        per_fold[slot] = fold_reads
                        checked = sample.reads
                        if restart then first_session = sample end
                    end
                end

                local samples = {}
                local timer = time.after("30s")
                while next(started) do
                    local selected = channel.select({outcomes:case_receive(), timer:case_receive()})
                    test.eq(selected.channel, outcomes, "the callers finish")
                    local event = selected.value :: process.Event
                    local pid = tostring(event.from)
                    if event.kind == process.event.EXIT and started[pid] then
                        started[pid] = nil
                        test.is_nil(event.result.error)
                        for n, result in ipairs(event.result.value) do
                            test.is_true(result.covered)
                            samples[#samples + 1] = math.max(0,
                                (result.returned_at - commits[(n - 1) % 4 + 1]) / 1000000)
                        end
                    end
                end
                test.eq(#samples, 10000)
                table.sort(samples)
                local after = broker_sample(inbox, "drained", "3s")
                test.eq(after.waiters, 0)
                test.eq(after.cursors, 0)
                test.is_true(after.empty)
                local wake_count = 0
                assert(process.send(tostring(process.pid()), wake_topic, "drained"))
                while receive_notice(wake_transactions) ~= "drained" do
                    wake_count = wake_count + 1
                end
                local wake_offers = after.wakes + first_session.wakes
                if head then
                    test.eq(wake_count, 0)
                    test.eq(wake_offers, 0)
                else
                    test.is_true(wake_count >= 1 and wake_count <= wake_offers, "writers require a broker offer")
                end
                local db = assert(sql.get("app:db"))
                local publications = assert(db:query("SELECT COUNT(*) AS total FROM " .. audit .. " WHERE job_id=$1",
                    {registration.job_id}))
                local engine = assert(db:type())
                assert(db:release())
                local committed_wakes = tonumber(publications[1].total)
                test.eq(committed_wakes, head and 0 or 1, "only the write cohort publishes a durable dispatch request")
                test.is_true(after.reads + first_session.reads < 120)
                if not restart then per_fold[4] = after.reads - checked end
                local metrics = assert(json.encode({waiters = #samples, restart = restart, broker_before = before,
                    broker_after = after, broker_before_restart = first_session, folds = #commits,
                    reads_between_folds = per_fold, p50_ms = samples[5000], p99_ms = samples[9900],
                    wake_transactions = wake_count, wake_offers = wake_offers, committed_wakes = committed_wakes,
                    admission_p50_ms = (admission_p50.at - launched_at) / 1000000,
                    admission_p99_ms = (admission_p99.at - launched_at) / 1000000,
                    admission_all_ms = (admitted.at - launched_at) / 1000000,
                    runtime_heap_before = memory_before, runtime_heap_parked = memory_parked,
                    runtime_heap_after = assert(system.memory.stats()).heap_alloc}))
                local storage = assert(require("fs").get("app:uploads"))
                local suffix = head and "head" or tostring(restart)
                assert(storage:writefile("freshness-load-" .. engine .. "-" .. suffix .. ".json", metrics))
                if head then
                    print(string.format("Head coverage %s, 10000 callers, p50 %.1f ms, p99 %.1f ms",
                        engine, samples[5000], samples[9900]))
                end
            end)
        end
    end)
end)

return M
