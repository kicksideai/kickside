local test = require("test")
local source_scope = require("source_scope")
local registry = require("registry")
local channel = require("channel")
local time = require("time")
local sql = require("sql")
local store = require("scope_store")
local consts = require("security_consts")
local trigger = require("trigger_reconcile")
local security = require("security")
local projection = require("scope_projection")
local uuid = require("uuid")
local canonical_json = require("canonical_json")
local funcs = require("funcs")

type Map = { [string]: any }
local PROJECTOR = "kickside.security.service:scope_projection_proc"
local REPLY_TIMEOUT = "5s"

local function request(pid: string, extra: Map?): (any?, string?)
    local topic = "test.scope_handoff.reply:" .. tostring(process.pid())
    local replies = process.listen(topic)
    local payload: Map = extra or {}
    payload.reply_pid = tostring(process.pid())
    payload.reply_topic = topic
    local ok, send_err = process.send(pid, "reconcile", payload)
    if not ok then process.unlisten(replies); return nil, tostring(send_err) end
    local tick = time.after(REPLY_TIMEOUT)
    local received = channel.select({ replies:case_receive(), tick:case_receive() })
    process.unlisten(replies)
    if received.channel == tick then return nil, "scope handoff reply times out" end
    return received.value, nil
end

local spawned: { any } = {}

local function spawn(): string
    local pid, err = process.spawn_monitored(PROJECTOR, "app:processes", {})
    if err or not pid then error("scope test spawn: " .. tostring(err)) end
    spawned[#spawned + 1] = pid
    return tostring(pid)
end

local function stop_spawned(): ()
    if #spawned == 0 then return end
    local events = process.events()
    local waiting = {}
    local failures = {}
    for _, pid in ipairs(spawned) do
        waiting[tostring(pid)] = true
        local cancelled, cancel_err = process.cancel(pid)
        if cancel_err or not cancelled then
            failures[#failures + 1] = "scope projector cancel " .. tostring(pid) .. ": " .. tostring(cancel_err or "not cancelled")
        end
    end
    -- Even an unsuccessful cancel may mean the monitored process exited
    -- before cleanup. Keep all exits, including those arriving out of order.
    local timer = time.after(REPLY_TIMEOUT)
    while next(waiting) do
        local selected = channel.select({ events:case_receive(), timer:case_receive() })
        if selected.channel == timer then break end
        local event = selected.value
        local key = tostring(event.from)
        if event.kind == process.event.EXIT and waiting[key] then
            waiting[key] = nil
            if not event.result then
                failures[#failures + 1] = "scope projector exit has no result: " .. key
            elseif event.result.error then
                failures[#failures + 1] = "scope projector exited with error " .. key .. ": " .. tostring(event.result.error)
            end
        end
    end
    local pending = {}
    for _, pid in ipairs(spawned) do
        if waiting[tostring(pid)] then
            pending[#pending + 1] = pid
            failures[#failures + 1] = "scope projector exit not observed: " .. tostring(pid)
        end
    end
    spawned = pending
    if #failures > 0 then error(table.concat(failures, "; ")) end
end

-- A registry snapshot must never be restored while a projector can still
-- write. Keep an unconfirmed writer and its original failure for after_each
-- to retry, rather than hiding the failure behind a second cancellation.
local pending_restore: any = nil

local function finish_registry_case(): ()
    local stopped, stop_err = pcall(stop_spawned)
    local cleanup_error = nil
    if pending_restore.cleanup then
        local cleaned, cleanup_err = pcall(pending_restore.cleanup)
        if cleaned then
            pending_restore.cleanup = nil
        else
            cleanup_error = tostring(cleanup_err)
        end
    end
    local restore_error = nil
    if #spawned == 0 and not cleanup_error then
        local applied, restored, restore_err = pcall(registry.apply_version, pending_restore.original)
        if not applied or not restored or restore_err then
            restore_error = tostring(applied and (restore_err or "registry restore returned false") or restored)
        elseif pending_restore.verify then
            local verified, verify_err = pcall(pending_restore.verify)
            if not verified then restore_error = "restored fixture verification: " .. tostring(verify_err) end
        end
    elseif #spawned > 0 then
        restore_error = "registry restore deferred: projector exit not observed"
    else
        restore_error = "registry restore deferred: fixture cleanup failed"
    end
    local failures = {}
    if not pending_restore.ok then failures[#failures + 1] = "case failed: " .. tostring(pending_restore.failure) end
    if not stopped then failures[#failures + 1] = "projector cleanup failed: " .. tostring(stop_err) end
    if cleanup_error then failures[#failures + 1] = "fixture cleanup failed: " .. cleanup_error end
    if restore_error then failures[#failures + 1] = "restore failed: " .. restore_error end
    if not restore_error then pending_restore = nil end
    if #failures > 0 then error(table.concat(failures, "; ")) end
end

local function after_each(): ()
    if pending_restore then
        finish_registry_case()
    else
        stop_spawned()
    end
end

local function execute(db: any, statement: string): ()
    local _, err = db:execute(statement)
    if err then error("scope test schema fixture: " .. tostring(err)) end
end

local function define_tests()
    test.describe("scope reconcile handoff", function()
        test.after_each(after_each)
        test.it("declares scope projector startup after the migration boot chain", function()
            local entry, err = registry.get("kickside.security.service:scope_projection.service")
            test.is_nil(err)
            test.eq(entry.data.lifecycle.depends_on[1], "wippy.bootloader:bootloader.service")
            test.is_true(entry.data.lifecycle.auto_start == false)
        end)

        test.it("returns the registered destination when the projector is unavailable", function()
            test.is_nil((process.registry.lookup(consts.SCOPE_PROJECTION_TOPIC)))
            local stats, err = trigger.trigger({ slug = "missing-projector" })
            test.is_nil(stats)
            test.contains(tostring(err), consts.SCOPE_PROJECTION_TOPIC)
        end)

        test.it("the shared client returns acknowledged projection statistics", function()
            local pid = spawn()
            local ready, ready_err = request(pid)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local stats, err = trigger.trigger({ slug = "client-roundtrip" })
            test.is_nil(err)
            test.is_true(stats.success)
            test.eq(stats.created, 0)
            test.eq(stats.updated, 0)
            test.eq(stats.deleted, 0)
        end)

        test.it("acknowledges a reconcile requested without caller process messaging authority", function()
            local pid = spawn()
            local ready, ready_err = request(pid)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local policy = assert(security.policy("app:reconcile_constrained"))
            local stats, err = funcs.new():with_actor(security.new_actor("principal:group:reconcile", {}))
                :with_scope(security.new_scope({ policy })):call("app:reconcile_probe", { slug = "constrained-request" })
            test.is_nil(err, tostring(err))
            test.is_true(stats and stats.success)
        end)

        test.it("declares the scope projection wait as a registry observer", function()
            local entry, err = registry.get("kickside.security.binding:registry_observer")
            test.is_nil(err)
            test.not_nil(entry)
            test.eq(entry.meta.type, "registry.observer")
            test.not_nil(entry.meta.priority)
        end)

        test.it("the registry observer returns after the projection applies", function()
            local pid = spawn()
            local ready, ready_err = request(pid)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local slug = "observer_projection"
            local row, write_err = store.upsert({ slug = slug, policies = {}, enabled = true }, "test-actor")
            test.is_nil(write_err)
            test.not_nil(row)
            local stats, err = funcs.call("kickside.security.binding:registry_observer",
                { changeset = {}, request_id = "observer-test" })
            test.is_nil(err, tostring(err))
            test.is_true(stats and stats.success)
            test.not_nil((registry.get(consts.CUSTOM_SCOPE_NS .. ":" .. slug)))
            local ok, delete_err = store.delete(slug)
            test.is_nil(delete_err)
            test.is_true(ok)
            stats, err = funcs.call("kickside.security.binding:registry_observer", { changeset = {}, request_id = "observer-test" })
            test.is_nil(err, tostring(err))
            test.is_nil((registry.get(consts.CUSTOM_SCOPE_NS .. ":" .. slug)))
        end)

        test.it("the registry observer reports when the projection does not finish", function()
            test.is_nil((process.registry.lookup(consts.SCOPE_PROJECTION_TOPIC)))
            local stats, err = funcs.call("kickside.security.binding:registry_observer", { changeset = {}, request_id = "observer-missing" })
            test.is_nil(stats)
            test.contains(tostring(err), "scope projection did not finish after registry changeset observer-missing")
        end)

        test.it("acknowledges admin writes only after their registry projection", function()
            local pid = spawn()
            local ready, ready_err = request(pid)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local slug = "handoff_projection"
            local row, write_err = store.upsert({ slug = slug, policies = {}, enabled = true }, "test-actor")
            test.is_nil(write_err)
            test.not_nil(row)
            -- A receipt from any source other than the two internal
            -- registry-only callers never suppresses a DB-backed pass.
            local version = assert(registry.current_version()):id()
            local reply, err = request(pid, {source = "untrusted.fixture",
                observed_registry_version = tostring(version)})
            test.is_nil(err)
            test.is_true(reply.success)
            local entry, read_err = registry.get(consts.CUSTOM_SCOPE_NS .. ":" .. slug)
            test.is_nil(read_err)
            test.not_nil(entry)
            local ok, delete_err = store.delete(slug)
            test.is_nil(delete_err)
            test.is_true(ok)
            reply, err = request(pid)
            test.is_nil(err)
            test.is_true(reply.success)
            test.is_nil((registry.get(consts.CUSTOM_SCOPE_NS .. ":" .. slug)))
        end)

        test.it("acknowledges a covered registry observer without rereading the DB projection", function()
            local pid = spawn()
            local ready, ready_err = request(pid)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local version = assert(registry.current_version()):id()
            local db = assert(sql.get("app:db"))
            execute(db, "ALTER TABLE kickside_security_scopes RENAME COLUMN target TO fixture_target")
            local ok, failure = pcall(function()
                local stats, observer_err = funcs.call("kickside.security.binding:registry_observer", {
                    request_id = "covered-observer", result = {success = true, version = tostring(version)}})
                test.is_nil(observer_err, tostring(observer_err))
                test.is_true(stats and stats.success)
                test.eq(stats.created + stats.updated + stats.deleted, 0)
            end)
            execute(db, "ALTER TABLE kickside_security_scopes RENAME COLUMN fixture_target TO target")
            db:release()
            if not ok then error(failure) end
        end)

        test.it("acknowledges a committed registry observer after its event-driven projection", function()
            local original = assert(registry.current_version())
            pending_restore = {original = original, ok = true, verify = function()
                local policies, find_err = registry.find({[".kind"] = "security.policy"})
                if find_err then error(find_err) end
                for _, policy in ipairs(policies) do
                    if tostring(policy.id):match("^app:observer_barrier_%d+$") then
                        error("observer fixture policy survived restoration: " .. tostring(policy.id))
                    end
                end
            end}
            local ok, failure = pcall(function()
                local pid = spawn()
                local ready, ready_err = request(pid)
                test.is_nil(ready_err)
                test.is_true(ready.success)
                local changes = assert(registry.snapshot()):changes()
                for index = 1, 12000 do
                    changes:create({id = "app:observer_barrier_" .. index, kind = "security.policy",
                        meta = {intent = "module_access"}, data = {
                            groups = {"app:observer_barrier_group_" .. (index % 12)}, policy = {
                                actions = {"access", "registry.get"},
                                resources = {"app:observer_barrier_endpoint_" .. index,
                                    "app:observer_barrier_view_" .. index}, effect = "allow"}}})
                end
                test.is_nil(select(2, changes:apply()))
                -- Live authority reads the source policies before their catalog
                -- projection commits. Wait for the projector's own catalog entry.
                local deadline = time.now():add(30 * time.SECOND)
                local projected = false
                while time.now():before(deadline) do
                    local entries = assert(registry.find({[".kind"] = "registry.entry",
                        ["meta.type"] = "kickside.security.scope_projection",
                        ["meta.target"] = "app:declared_members"}))
                    for _, entry in ipairs(entries) do
                        for _, policy in ipairs(entry.data.policies or {}) do
                            if policy == "app:observer_barrier_12000" then projected = true; break end
                        end
                    end
                    if projected then break end
                    time.sleep("25ms")
                end
                test.is_true(projected, "the registry event did not project the committed policy")
                local scope = assert(source_scope.resolve("app:declared_members"))
                test.eq(scope:evaluate(security.new_actor("member"), "access",
                    "app:observer_barrier_endpoint_12000"), "allow")
                local version = assert(registry.current_version()):id()
                local stats, observer_err = funcs.call("kickside.security.binding:registry_observer", {
                    request_id = "observer-barrier", result = {success = true, version = tostring(version)}})
                test.is_nil(observer_err, tostring(observer_err))
                test.is_true(stats and stats.success)
                test.eq(stats.created + stats.updated + stats.deleted, 0)
            end)
            -- Stop the registry writer before restoring the fixture version.
            -- Otherwise it can react to the restore and start another pass.
            pending_restore.ok, pending_restore.failure = ok, failure
            finish_registry_case()
        end)

        test.it("plans a large module changeset before the install reply budget expires", function()
            local pid = spawn()
            local ready, ready_err = request(pid)
            test.is_nil(ready_err)
            test.is_true(ready.success)

            -- This is deliberately a plan, not an apply: the install path must
            -- budget for a full incoming module changeset without retaining
            -- any fixture data or adding database rows.  The same cardinality
            -- has historically crossed the ordinary 15-second reply budget on
            -- a one-CPU preview environment.
            local planned = {}
            for index = 1, 12000 do
                planned[#planned + 1] = {
                    op = "create",
                    entry = {
                        id = "app:before_apply_barrier_" .. index,
                        kind = "security.policy",
                        meta = {intent = "module_access"},
                        data = {
                            groups = {"app:before_apply_barrier_group_" .. (index % 12)},
                            policy = {
                                actions = {"access", "registry.get"},
                                resources = {"app:before_apply_barrier_endpoint_" .. index,
                                    "app:before_apply_barrier_view_" .. index},
                                effect = "allow",
                            },
                        },
                    },
                }
            end
            local result, plan_err = funcs.call("kickside.security.binding:registry_before_apply", {
                phase = "before_apply", request_id = "large-before-apply", planned = planned,
            })
            test.is_nil(plan_err, tostring(plan_err))
            test.not_nil(result)
            test.is_false(result.deferred == true)
            test.is_true(type(result.ops) == "table")
        end)

        test.it("propagates a delegation fence failure from a covered registry receipt", function()
            local original = assert(registry.current_version())
            pending_restore = {original = original, ok = true}
            local ok, failure = pcall(function()
                local pid = spawn()
                local ready, ready_err = request(pid)
                test.is_nil(ready_err)
                test.is_true(ready.success)
                local config = assert(registry.get("kickside.security:composition_config"))
                local meta = {}
                for key, value in pairs(config.meta or {}) do meta[key] = value end
                meta.delegation_fencer = ""
                local changes = assert(registry.snapshot()):changes()
                changes:update({id = tostring(config.id), kind = config.kind, meta = meta, data = config.data})
                changes:create({id = "app:delegation_fence_barrier", kind = "security.policy",
                    meta = {intent = "module_access"}, data = {
                        policy = {actions = "access", resources = "app:delegation_fence_barrier", effect = "allow"}}})
                test.is_nil(select(2, changes:apply()))
                local deadline = time.now():add(5 * time.SECOND)
                local projected = false
                while time.now():before(deadline) do
                    local scope = source_scope.resolve("app:declared_members")
                    if scope and scope:evaluate(security.new_actor("member"), "access",
                        "app:delegation_fence_barrier") == "allow" then
                        projected = true
                        break
                    end
                    time.sleep("25ms")
                end
                test.is_true(projected, "the registry event did not establish the delegation barrier")
                local version = assert(registry.current_version()):id()
                local reply, reply_err = request(pid, {source = "security.delegation",
                    observed_registry_version = tostring(version), fence_groups = {"app:delegation_fence_barrier"}})
                test.is_nil(reply_err)
                test.is_false(reply.success)
                test.contains(tostring(reply.error), "host delegation fencer is unconfigured")
            end)
            pending_restore.ok, pending_restore.failure = ok, failure
            finish_registry_case()
        end)

        for _, fixture in ipairs({
            {policies = "{", kind = errors.INTERNAL, code = "persisted_data"},
            {policies = '["app:producer_capability"]', kind = errors.PERMISSION_DENIED, code = "policy_service_only"},
        }) do
            for _, boundary in ipairs({"process reply", "shared client"}) do
                test.it("preserves native projection failure through " .. boundary .. ": " .. fixture.code, function()
                    local pid = spawn()
                    local ready, ready_err = request(pid)
                    test.is_nil(ready_err)
                    test.is_true(ready.success)
                    local db = assert(sql.get("app:db"))
                    local slug = "native_reply_" .. uuid.v7():gsub("-", "")
                    local _, seed_err = db:execute([[INSERT INTO kickside_security_scopes
                        (slug,label,description,policies,target,internal,enabled,created_at,updated_at)
                        VALUES ($1,'','',$2,'','0','1','before','before')]], {slug, fixture.policies})
                    test.is_nil(seed_err)
                    local ok, check_err = pcall(function()
                        local direct, direct_err = projection.reconcile()
                        test.is_nil(direct)
                        test.is_true(errors.is(direct_err, fixture.kind))
                        test.eq(direct_err:retryable(), false)
                        test.eq(direct_err:details().code, fixture.code)
                        if boundary == "process reply" then
                            local reply, reply_err = request(pid)
                            test.is_nil(reply_err)
                            test.is_false(reply.success)
                            test.eq(type(reply.error), "string")
                            test.eq(type(reply.error_native), "table")
                            test.eq(reply.error_native.kind, direct_err:kind())
                            test.eq(reply.error_native.message, direct_err:message())
                            test.eq(reply.error_native.retryable, direct_err:retryable())
                            test.eq(assert(canonical_json.encode(reply.error_native.details)), assert(canonical_json.encode(direct_err:details())))
                        else
                            local stats, err = trigger.trigger({slug = slug})
                            test.is_nil(stats)
                            test.is_true(errors.is(err, fixture.kind))
                            test.eq(err:retryable(), direct_err:retryable())
                            test.eq(assert(canonical_json.encode(err:details())), assert(canonical_json.encode(direct_err:details())))
                        end
                    end)
                    local _, delete_err = db:execute("DELETE FROM kickside_security_scopes WHERE slug=$1", {slug})
                    test.is_nil(delete_err)
                    db:release()
                    local cleared, clear_err = request(pid)
                    test.is_nil(clear_err)
                    test.is_true(cleared.success)
                    if not ok then error(check_err) end
                end)
            end
        end

        test.it("preserves a rejected group-set validation error in the reply", function()
            local pid = spawn()
            local ready, ready_err = request(pid)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local _, direct_err = projection.group_set({})
            test.is_true(errors.is(direct_err, errors.INVALID))
            local reply, reply_err = request(pid, {groups = {}})
            test.is_nil(reply_err)
            test.is_false(reply.success)
            test.eq(type(reply.error), "string")
            test.eq(type(reply.error_native), "table")
            test.eq(reply.error_native.kind, direct_err:kind())
            test.eq(reply.error_native.retryable, false)
            local result, err = trigger.trigger({groups = {}})
            test.is_nil(result)
            test.is_true(errors.is(err, errors.INVALID))
            test.eq(err:retryable(), false)
        end)

        test.it("returns a failed boot pass error to the next request and keeps serving", function()
            local db = assert(sql.get("app:db"))
            local slug = "native_boot_" .. uuid.v7():gsub("-", "")
            local _, seed_err = db:execute([[INSERT INTO kickside_security_scopes
                (slug,label,description,policies,target,internal,enabled,created_at,updated_at)
                VALUES ($1,'','','{','','0','1','before','before')]], {slug})
            test.is_nil(seed_err)
            local ok, check_err = pcall(function()
                local _, direct_err = projection.reconcile()
                test.is_true(errors.is(direct_err, errors.INTERNAL))
                test.eq(direct_err:details().code, "persisted_data")
                local pid = spawn()
                local reply, reply_err = request(pid)
                test.is_nil(reply_err)
                test.is_false(reply.success)
                test.eq(reply.error_native.kind, direct_err:kind())
                test.eq(reply.error_native.message, direct_err:message())
                test.eq(assert(canonical_json.encode(reply.error_native.details)), assert(canonical_json.encode(direct_err:details())))
            end)
            local _, delete_err = db:execute("DELETE FROM kickside_security_scopes WHERE slug=$1", {slug})
            test.is_nil(delete_err)
            db:release()
            if not ok then error(check_err) end
            local settled, settled_err = request(spawned[#spawned])
            test.is_nil(settled_err)
            test.is_true(settled.success, tostring(settled.error))
        end)

        test.it("retains native reconciliation causes through a source scope request", function()
            local original = assert(registry.current_version())
            pending_restore = {original = original, ok = true}
            local ok, failure = pcall(function()
                local suffix = uuid.v7():gsub("-", "")
                local group = "app:native_materialize_" .. suffix
                local changes = assert(registry.snapshot()):changes()
                changes:create({id = group .. "_policy", kind = "security.policy", data = {
                    groups = {group}, policy = {actions = "access", resources = group, effect = "allow"}}})
                test.is_nil(select(2, changes:apply()))
                local pid = spawn()
                local ready, ready_err = request(pid)
                test.is_nil(ready_err, "materialization setup: " .. tostring(ready_err))
                test.is_true(ready.success)
                assert(trigger.trigger({groups = {group}}))
                local checked, check_err = projection.group_set({group})
                test.is_nil(check_err)
                test.is_true(checked.current)
                local slug = "native_materialize_" .. suffix
                local db = assert(sql.get("app:db"))
                -- Register cleanup before inserting: even an ambiguous insert
                -- failure may have left the exact row behind.
                pending_restore.cleanup = function()
                    if not db then db = assert(sql.get("app:db")) end
                    local deleted, _, delete_err = pcall(function()
                        return db:execute("DELETE FROM kickside_security_scopes WHERE slug=$1", {slug})
                    end)
                    local released, released_ok, release_err = pcall(function() return db:release() end)
                    if released and released_ok and not release_err then db = nil end
                    local failures = {}
                    if not deleted or delete_err then
                        failures[#failures + 1] = "delete " .. slug .. ": " .. tostring(deleted and delete_err or _)
                    end
                    if not released or not released_ok or release_err then
                        failures[#failures + 1] = "database release: " .. tostring(released and (release_err or "returned false") or released_ok)
                    end
                    if #failures > 0 then error(table.concat(failures, "; ")) end
                end
                local _, seed_err = db:execute([[INSERT INTO kickside_security_scopes
                    (slug,label,description,policies,target,internal,enabled,created_at,updated_at)
                    VALUES ($1,'','','{','','0','1','before','before')]], {slug})
                test.is_nil(seed_err)
                local _, direct_err = trigger.trigger({groups = {group}})
                test.is_true(errors.is(direct_err, errors.INTERNAL))
                test.eq(direct_err:retryable(), false)
                test.eq(direct_err:details().code, "persisted_data")
                local result, err = trigger.trigger({slug = slug})
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INTERNAL))
                test.eq(err:retryable(), direct_err:retryable())
                test.eq(assert(canonical_json.encode(err:details())), assert(canonical_json.encode(direct_err:details())))
                pending_restore.cleanup()
                pending_restore.cleanup = nil
                local cleared, clear_err = request(pid)
                test.is_nil(clear_err, "materialization cleanup: " .. tostring(clear_err))
                test.is_true(cleared.success)
            end)
            pending_restore.ok, pending_restore.failure = ok, failure
            finish_registry_case()
        end)

        test.it("returns schema reconciliation errors to the request caller", function()
            local pid = spawn()
            local ready, ready_err = request(pid)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local db, open_err = sql.get("app:db")
            test.is_nil(open_err)
            execute(db, "ALTER TABLE kickside_security_scopes RENAME COLUMN target TO fixture_target")
            local reply, err = request(pid)
            -- The failed same-version pass must clear the successful
            -- watermark: a covered observer receipt has to retry it, not
            -- acknowledge stale success.
            local version = assert(registry.current_version()):id()
            local barrier, barrier_err = request(pid, {source = "registry.observer",
                observed_registry_version = tostring(version)})
            execute(db, "ALTER TABLE kickside_security_scopes RENAME COLUMN fixture_target TO target")
            db:release()
            test.is_nil(err)
            test.is_false(reply.success)
            test.contains(tostring(reply.error), "target")
            test.is_nil(barrier_err)
            test.is_false(barrier.success)
            test.contains(tostring(barrier.error), "target")
        end)
    end)
end

return test.run_cases(define_tests)
