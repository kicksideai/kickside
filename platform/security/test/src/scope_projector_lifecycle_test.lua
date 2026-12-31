local source_scope = require("source_scope")
-- The scope projector is a long-lived service: a caller that leaves before its
-- reply never stops it, requests queued behind a projection pass share the next
-- pass instead of one pass each, and a failed pass returns its error while the
-- projector keeps serving under its registered name.

local test = require("test")
local registry = require("registry")
local registry_fixture = require("registry_fixture")
local security = require("security")
local channel = require("channel")
local time = require("time")
local funcs = require("funcs")
local sql = require("sql")
local storage = require("store")
local scope_store = require("scope_store")
local projection = require("scope_projection")
local consts = require("security_consts")

local PROJECTOR = "kickside.security.service:scope_projection_proc"
local PRODUCT_SERVICE = "kickside.security.service:scope_projection.service"
local execution_identity = require("execution_identity")
local GROUPS = { "app:lifecycle_alpha", "app:lifecycle_beta" }
local QUEUED_GROUPS = { "app:lifecycle_g1", "app:lifecycle_g2", "app:lifecycle_g3",
    "app:lifecycle_g4", "app:lifecycle_g5", "app:lifecycle_g6" }
local REPLY_TIMEOUT = "5s"

local reply_serial = 0

local function send_request(pid: string, payload: { [string]: any }): (any?, string?)
    reply_serial = reply_serial + 1
    local topic = "test.scope_lifecycle.reply:" .. tostring(process.pid()) .. ":" .. tostring(reply_serial)
    local replies = process.listen(topic)
    payload.reply_pid = tostring(process.pid())
    payload.reply_topic = topic
    local ok, send_err = process.send(pid, "reconcile", payload)
    if not ok then process.unlisten(replies); return nil, tostring(send_err) end
    return replies, nil
end

local function await_reply(replies: any): (any?, string?)
    local received = channel.select({ replies:case_receive(), time.after(REPLY_TIMEOUT):case_receive() })
    process.unlisten(replies)
    if received.channel ~= replies then return nil, "scope projector reply times out" end
    return received.value, nil
end

local function request(pid: string, groups: { string }?): (any?, string?)
    local replies, send_err = send_request(pid, { groups = groups })
    if not replies then return nil, send_err end
    return await_reply(replies)
end

local function exit_of(events: any, pid: string, wait: string): any?
    local timer = time.after(wait)
    while true do
        local selected = channel.select({ events:case_receive(), timer:case_receive() })
        if selected.channel == timer then return nil end
        local event = selected.value
        if event.kind == process.event.EXIT and tostring(event.from) == pid then return event end
    end
end

-- The supervised start is asynchronous; wait for the registered owner bounded by
-- a deadline, returning the first pid that differs from `previous`.
local function registered_owner(previous: string?, wait_ms: integer): string?
    local deadline = time.now():add(wait_ms * time.MILLISECOND)
    while time.now():before(deadline) do
        local pid = process.registry.lookup(consts.SCOPE_PROJECTION_TOPIC)
        if pid and tostring(pid) ~= previous then return tostring(pid) end
        time.sleep("50ms")
    end
    return nil
end

local spawned: { string } = {}

local function spawn_projector(): string
    local pid, spawn_err = process.spawn_monitored(PROJECTOR, "app:processes", {})
    if spawn_err or not pid then error("scope lifecycle spawn: " .. tostring(spawn_err)) end
    spawned[#spawned + 1] = tostring(pid)
    local ready, ready_err = request(tostring(pid))
    test.is_nil(ready_err, "scope lifecycle readiness: " .. tostring(ready_err))
    test.is_true(ready and ready.success, tostring(ready and ready.error))
    return tostring(pid)
end

-- Stops every projector a case spawned that is still running, so a failed case
-- never leaves a registered projector behind for the next one.
local function stop_spawned(): ()
    for _, pid in ipairs(spawned) do
        local cancelled = process.cancel(pid)
        if cancelled then exit_of(process.events(), pid, REPLY_TIMEOUT) end
    end
    spawned = {}
end

local function execute(statement: string): ()
    local db, open_err = sql.get("app:db")
    if open_err or not db then error("scope lifecycle fixture database: " .. tostring(open_err)) end
    local _, err = db:execute(statement)
    db:release()
    if err then error("scope lifecycle fixture schema: " .. tostring(err)) end
end

local function projected_replacement(group: string, old_resource: string, new_resource: string): any
    local deadline = time.now():add(5 * time.SECOND)
    local scope
    while time.now():before(deadline) do
        scope = assert(security.named_scope(group))
        if scope:evaluate(security.new_actor("member"), "access", old_resource) == "undefined"
            and scope:evaluate(security.new_actor("member"), "access", new_resource) == "allow" then break end
        time.sleep("25ms")
    end
    return scope
end

local function commit(build: (any) -> ()): ()
    local _, apply_err = registry_fixture.apply(function(changes) build(changes) end, time.now():add(5 * time.SECOND))
    test.is_nil(apply_err, "scope lifecycle registry commit: " .. tostring(apply_err))
end

local function await(condition: () -> boolean, wait_ms: integer): boolean
    local deadline = time.now():add(wait_ms * time.MILLISECOND)
    while time.now():before(deadline) do
        if condition() then return true end
        time.sleep("25ms")
    end
    return condition()
end

local function recorded_calls(): { any }
    local records = assert(storage.get("app:invalidation_records"))
    local calls = records:get("calls") or {}
    records:release()
    return calls
end

-- A request that names a role without a stored row ends its pass with the host
-- membership clean-up. The clean-up records its call before it waits, so a
-- recorded call names a pass that is held until the configured delay elapses.
local HELD_SLUG = "lifecycle_deleted_role"
local HELD_ROLE = consts.CUSTOM_SCOPE_NS .. ":" .. HELD_SLUG

local function hold_cleanup(delay: string): ()
    local records = assert(storage.get("app:invalidation_records"))
    records:set("calls", {})
    records:set("delay", delay)
    records:release()
end

local function cleanup_pending(): boolean
    for _, call in ipairs(recorded_calls()) do
        for _, id in ipairs(call.deleted or {}) do
            if id == HELD_ROLE then return true end
        end
    end
    return false
end

-- The decision of the materialized scope that unions the groups.
local function set_decision(groups: { string }, resource: string): string
    local set, set_err = projection.group_set(groups)
    if not set then error("group set unavailable: " .. tostring(set_err)) end
    return assert(security.named_scope(set.scope_name)):evaluate(security.new_actor("member"), "access", resource)
end

local function is_current(groups: { string }): boolean
    local set, set_err = projection.group_set(groups)
    test.is_nil(set_err)
    return set ~= nil and set.current == true
end

local function materialize_through(projector: string, groups: { string }): ()
    local reply, reply_err = request(projector, groups)
    test.is_nil(reply_err)
    test.is_true(reply and reply.success, tostring(reply and reply.error))
    test.is_true(is_current(groups), "the group set is current after its projection pass")
end

local function extra_policy_id(group: string): string
    return group .. "_extra_policy"
end

local function add_extra_policy(group: string): ()
    commit(function(changes)
        changes:create({ id = extra_policy_id(group), kind = "security.policy", data = {
            groups = { group }, policy = { actions = "access", resources = group .. "_extra_resource", effect = "allow" } } })
    end)
end

local function remove_extra_policy(group: string): ()
    commit(function(changes) changes:delete(extra_policy_id(group)) end)
end

local function define_tests()
    test.describe("scope projector lifecycle", function()
        local original

        test.before_each(function()
            original = assert(registry.current_version())
            local _, apply_err = registry_fixture.apply(function(changes)
                changes:create({ id = "app:lifecycle_alpha_policy", kind = "security.policy", data = {
                    groups = { "app:lifecycle_alpha" }, policy = { actions = "access", resources = "app:alpha", effect = "allow" } } })
                changes:create({ id = "app:lifecycle_beta_policy", kind = "security.policy", data = {
                    groups = { "app:lifecycle_beta" }, policy = { actions = "access", resources = "app:beta", effect = "allow" } } })
                for _, group in ipairs(QUEUED_GROUPS) do
                    changes:create({ id = group .. "_policy", kind = "security.policy", data = {
                        groups = { group }, policy = { actions = "access", resources = group .. "_resource", effect = "allow" } } })
                end
            end, time.now():add(5 * time.SECOND))
            if apply_err then error("scope lifecycle fixture policies: " .. tostring(apply_err)) end
        end)

        test.after_each(function()
            stop_spawned()
            local records = assert(storage.get("app:invalidation_records"))
            records:delete("delay")
            records:delete("fail_at")
            records:release()
            local restored, restore_err = registry.apply_version(original)
            test.is_nil(restore_err)
            test.is_true(restored)
        end)

        test.it("uses a nonblocking default while a projection queue is empty", function()
            local queue = channel.new(1)
            local selected = channel.select({ queue:case_receive(), default = true })
            test.is_true(selected.default)
        end)

        test.it("keeps serving after a caller leaves before its reply", function()
            local projector = spawn_projector()
            local ready, ready_err = request(projector)
            test.is_nil(ready_err)
            test.is_true(ready.success)

            local sent, call_err = funcs.call("app:scope_request_and_leave", { pid = projector, groups = GROUPS })
            test.is_nil(call_err)
            test.is_true(sent)
            local after, after_err = request(projector)
            local exited = exit_of(process.events(), projector, "200ms")

            test.is_nil(exited, "the projector exits after a caller leaves")
            test.is_nil(after_err)
            test.is_true(after and after.success)
        end)

        test.it("answers requests queued behind a projection pass in one shared pass", function()
            local projector = spawn_projector()
            local ready, ready_err = request(projector)
            test.is_nil(ready_err)
            test.is_true(ready.success)

            -- A one second membership clean-up holds the next pass, so the
            -- requests below queue behind it. Each pass that
            -- composes new group sets applies one registry version; a pass per
            -- request would apply one version per queued request.
            local records = assert(storage.get("app:invalidation_records"))
            records:set("delay", "1s")
            records:release()
            local before = assert(registry.current_version()):id()
            local held = process.send(projector, "reconcile", { slug = HELD_SLUG,
                reply_pid = tostring(process.pid()), reply_topic = "test.scope_lifecycle.held:" .. tostring(process.pid()) })
            test.is_true(held)
            local topic = "test.scope_lifecycle.queued:" .. tostring(process.pid())
            local replies = process.listen(topic)
            local sent = 0
            for first = 1, #QUEUED_GROUPS do
                for second = first + 1, #QUEUED_GROUPS do
                    local ok = process.send(projector, "reconcile", { groups = { QUEUED_GROUPS[first], QUEUED_GROUPS[second] },
                        reply_pid = tostring(process.pid()), reply_topic = topic })
                    test.is_true(ok)
                    sent = sent + 1
                end
            end
            local deadline = time.after("20s")
            local names: { [string]: boolean } = {}
            local answered, failures = 0, {}
            while answered < sent do
                local selected = channel.select({ replies:case_receive(), deadline:case_receive() })
                if selected.channel ~= replies then break end
                answered = answered + 1
                local reply = selected.value
                if reply.success then names[reply.scope_name] = true else failures[#failures + 1] = tostring(reply.error) end
            end
            process.unlisten(replies)
            local passes = assert(registry.current_version()):id() - before
            local distinct = 0
            for _ in pairs(names) do distinct = distinct + 1 end

            test.eq(answered, sent, "queued requests passed their deadline unanswered")
            test.eq(#failures, 0, table.concat(failures, "; "))
            test.eq(distinct, sent)
            test.is_true(passes <= 1, "queued requests took " .. tostring(passes) .. " projection passes")
        end)

        test.it("reuses a group set current with the registry without the projector", function()
            local projector = spawn_projector()
            local ready, ready_err = request(projector)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local first, first_err = funcs.call("kickside.security.binding:materialize_group_set", { groups = GROUPS })
            test.is_nil(first_err)
            stop_spawned()
            local again, again_err = funcs.call("kickside.security.binding:materialize_group_set", { groups = GROUPS })
            test.is_nil(again_err, "a login with a current group set waits for the projector")
            test.eq(again.scope_name, first.scope_name)
        end)

        test.it("keeps a current group set current while the membership clean-up of a deleted role is pending", function()
            local projector = spawn_projector()
            local groups = { QUEUED_GROUPS[1] }
            materialize_through(projector, groups)
            local version = assert(registry.current_version()):id()

            hold_cleanup("1s")
            local replies = assert(send_request(projector, { slug = HELD_SLUG }))
            test.is_true(await(cleanup_pending, 3000), "the clean-up never started")

            test.is_true(is_current(groups), "a pending clean-up makes the group set stale")
            test.eq(assert(registry.current_version()):id(), version, "a pending clean-up changes the registry")
            local reply, reply_err = await_reply(replies)
            test.is_nil(reply_err)
            test.is_true(reply.success, tostring(reply.error))
        end)

        test.it("narrows a group set in the pass that follows a policy removal without a host call", function()
            local projector = spawn_projector()
            local group = QUEUED_GROUPS[1]
            local groups = { group }
            add_extra_policy(group)
            materialize_through(projector, groups)

            test.eq(set_decision(groups, group .. "_extra_resource"), "allow")
            hold_cleanup("1s")
            remove_extra_policy(group)
            test.is_true(await(function() return is_current(groups) end, 8000),
                "the group set is never current after the policy removal")
            test.eq(set_decision(groups, group .. "_extra_resource"), "undefined")
            test.eq(set_decision(groups, group .. "_resource"), "allow")
            test.eq(#recorded_calls(), 0)
        end)

        test.it("materializes a group set whose group lost a policy without a host call", function()
            local group = QUEUED_GROUPS[2]
            local groups = { group }
            add_extra_policy(group)
            local first, first_err = projection.materialize(groups)
            test.is_nil(first_err)
            test.not_nil(first)
            test.is_true(is_current(groups))

            remove_extra_policy(group)
            local records = assert(storage.get("app:invalidation_records"))
            records:set("calls", {})
            records:set("fail_at", 1)
            records:release()
            local result, err = projection.materialize(groups)

            test.is_nil(err, tostring(err))
            test.eq(result.scope_name, first.scope_name)
            test.is_true(is_current(groups))
            test.eq(set_decision(groups, group .. "_extra_resource"), "undefined")
            test.eq(set_decision(groups, group .. "_resource"), "allow")
            test.eq(#recorded_calls(), 0)
        end)

        test.it("narrows a composed group set after its source group loses a policy without a host call", function()
            local projector = spawn_projector()
            local source = QUEUED_GROUPS[3]
            local composed = "app:lifecycle_composed"
            local groups = { composed }
            commit(function(changes)
                changes:create({ id = "app:lifecycle_composed_composition", kind = "registry.entry",
                    meta = { type = "kickside.security.group_composition" },
                    data = { group_id = composed, groups = { source } } })
            end)
            add_extra_policy(source)
            materialize_through(projector, groups)

            test.eq(set_decision(groups, source .. "_extra_resource"), "allow")
            hold_cleanup("1s")
            remove_extra_policy(source)
            test.is_true(await(function() return is_current(groups) end, 8000),
                "the composed group set is never current after its source loses a policy")
            test.eq(set_decision(groups, source .. "_extra_resource"), "undefined")
            test.eq(set_decision(groups, source .. "_resource"), "allow")
            test.eq(#recorded_calls(), 0)
        end)

        test.it("composes source policy scopes without the projector", function()
            local projector = spawn_projector()
            local ready, ready_err = request(projector)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local first = assert(execution_identity.scope_from_groups(GROUPS))
            stop_spawned()
            local again = assert(execution_identity.scope_from_groups(GROUPS))
            test.eq(#again:policies(), #first:policies())
            local actor = assert(security.new_actor("member"))
            test.eq(again:evaluate(actor, "access", "app:alpha"), "allow")
            test.eq(again:evaluate(actor, "access", "app:beta"), "allow")
        end)

        test.it("reconciles a renamed module policy into the live members group after its registry commit", function()
            local projector = spawn_projector()
            local ready, ready_err = request(projector)
            test.is_nil(ready_err)
            test.is_true(ready.success)

            local old_id = "app:hub_policy_before"
            local new_id = "app:hub_policy_after"
            local old_resource = "app:hub.before.endpoint"
            local new_resource = "app:hub.after.endpoint"
            local _, fixture_err = registry_fixture.apply(function(changes)
                changes:create({ id = old_id, kind = "security.policy", meta = { intent = "module_access" }, data = {
                    policy = { actions = "access", resources = old_resource, effect = "allow" } } })
            end, time.now():add(5 * time.SECOND))
            test.is_nil(fixture_err)

            local deadline = time.now():add(5 * time.SECOND)
            local old_scope
            while time.now():before(deadline) do
                old_scope = assert(security.named_scope("kickside.security.groups:members"))
                if old_scope:evaluate(security.new_actor("member"), "access", old_resource) == "allow" then break end
                time.sleep("25ms")
            end
            test.eq(old_scope:evaluate(security.new_actor("member"), "access", old_resource), "allow",
                "the members group never projects the installed policy")

            local records = assert(storage.get("app:invalidation_records"))
            records:set("calls", {})
            records:release()
            local _, fixture_err = registry_fixture.apply(function(changes)
                changes:delete(old_id)
                changes:create({ id = new_id, kind = "security.policy", meta = { intent = "module_access" }, data = {
                    policy = { actions = "access", resources = new_resource, effect = "allow" } } })
            end, time.now():add(5 * time.SECOND))
            test.is_nil(fixture_err)

            local updated_scope = projected_replacement("kickside.security.groups:members", old_resource, new_resource)
            test.eq(updated_scope:evaluate(security.new_actor("member"), "access", old_resource), "undefined",
                "the members group retains a removed policy")
            test.eq(updated_scope:evaluate(security.new_actor("member"), "access", new_resource), "allow",
                "the members group never receives a replacement policy")
            test.is_true(assert(request(projector)).success)
            test.eq(#recorded_calls(), 0, "a replaced policy reaches holders through live resolution")
        end)

        test.it("removes a missing composition source from a live direct member group after its registry commit", function()
            local projector = spawn_projector()
            local ready, ready_err = request(projector)
            test.is_nil(ready_err)
            test.is_true(ready.success)

            local group = "app:hub_direct_members"
            local old_id = "app:hub_direct_policy_before"
            local new_id = "app:hub_direct_policy_after"
            local old_resource = "app:hub.direct.before.endpoint"
            local new_resource = "app:hub.direct.after.endpoint"
            local _, fixture_err = registry_fixture.apply(function(changes)
                changes:create({ id = "app:hub_direct_members_composition", kind = "registry.entry",
                    meta = { type = "kickside.security.group_composition" }, data = { group_id = group, policies = { old_id } } })
                changes:create({ id = old_id, kind = "security.policy", data = {
                    groups = { group }, policy = { actions = "access", resources = old_resource, effect = "allow" } } })
            end, time.now():add(5 * time.SECOND))
            test.is_nil(fixture_err)

            local deadline = time.now():add(5 * time.SECOND)
            local old_scope
            while time.now():before(deadline) do
                old_scope = assert(source_scope.resolve(group))
                if old_scope:evaluate(security.new_actor("member"), "access", old_resource) == "allow" then break end
                time.sleep("25ms")
            end
            test.eq(old_scope:evaluate(security.new_actor("member"), "access", old_resource), "allow",
                "the direct member group never projects its initial policy")

            local generated
            deadline = time.now():add(5 * time.SECOND)
            while time.now():before(deadline) do
                generated = assert(registry.find({ [".kind"] = "security.policy",
                    ["meta.scope_projection_policy"] = old_id }))
                if #generated == 1 then break end
                time.sleep("25ms")
            end
            test.eq(#generated, 1, "the original policy was never materialized for the composed group")

            local records = assert(storage.get("app:invalidation_records"))
            records:set("calls", {})
            records:release()
            local _, fixture_err = registry_fixture.apply(function(changes)
                changes:delete(old_id)
                changes:create({ id = new_id, kind = "security.policy", data = {
                    groups = { group }, policy = { actions = "access", resources = new_resource, effect = "allow" } } })
            end, time.now():add(5 * time.SECOND))
            test.is_nil(fixture_err)

            local updated_scope = projected_replacement(group, old_resource, new_resource)
            test.eq(updated_scope:evaluate(security.new_actor("member"), "access", old_resource), "undefined",
                "the direct member group retains a removed composition policy")
            test.eq(updated_scope:evaluate(security.new_actor("member"), "access", new_resource), "allow",
                "the direct member group never receives a replacement policy")
            test.is_true(assert(request(projector)).success)
            test.eq(#recorded_calls(), 0, "a replaced source policy reaches holders through live resolution")
        end)

        -- A scope saved during a pass references a policy the pass's snapshot
        -- predates; the pass answers from the registry the scope was saved against.
        test.it("answers a pass whose snapshot predates a scope saved during it", function()
            local projector = spawn_projector()
            local ready, ready_err = request(projector)
            test.is_nil(ready_err)
            test.is_true(ready.success)
            local records = assert(storage.get("app:invalidation_records"))
            records:set("delay", "1s")
            records:release()
            local topic = "test.scope_lifecycle.stale:" .. tostring(process.pid())
            local replies = process.listen(topic)
            local sent = process.send(projector, "reconcile", { slug = HELD_SLUG,
                reply_pid = tostring(process.pid()), reply_topic = topic })
            test.is_true(sent, "stale pass request")
            time.sleep("200ms")
            local _, policy_err = registry_fixture.apply(function(changes)
                changes:create({ id = "app:lifecycle_late_policy", kind = "security.policy", data = {
                    policy = { actions = "access", resources = "app:late", effect = "allow" } } })
            end, time.now():add(5 * time.SECOND))
            test.is_nil(policy_err)
            local slug = "lifecycle_late_" .. tostring(math.floor(time.now():unix_nano() % 1000000))
            local row, row_err = scope_store.upsert({ slug = slug, policies = { "app:lifecycle_late_policy" }, enabled = true }, "test-actor")
            test.is_nil(row_err)
            test.not_nil(row)
            local selected = channel.select({ replies:case_receive(), time.after("15s"):case_receive() })
            process.unlisten(replies)
            test.eq(selected.channel, replies, "the stale pass never answered")
            test.is_true(selected.value.success, tostring(selected.value.error))
            local settled, settled_err = request(projector)
            test.is_nil(settled_err)
            test.is_true(settled.success, tostring(settled.error))
            test.not_nil((registry.get(consts.CUSTOM_SCOPE_NS .. ":" .. slug)), "the saved scope was never projected")
            test.is_true((scope_store.delete(slug)))
        end)

        test.it("keeps answering requests after the membership clean-up of a deleted role fails", function()
            local projector = spawn_projector()
            local slug, policy = "lifecycle_fence_failure", "app:lifecycle_fence_failure_policy"
            local _, policy_err = registry_fixture.apply(function(changes)
                changes:create({ id = policy, kind = "security.policy", data = {
                    policy = { actions = "access", resources = "app:fence_failure_before", effect = "allow" } } })
            end, time.now():add(5 * time.SECOND))
            test.is_nil(policy_err)
            test.not_nil((scope_store.upsert({ slug = slug, policies = { policy } }, "test-actor")))
            local ready, ready_err = request(projector)
            test.is_nil(ready_err)
            test.is_true(ready.success, tostring(ready.error))
            local records = assert(storage.get("app:invalidation_records"))
            records:set("calls", {})
            records:set("delay", "1s")
            records:set("fail_at", 1)
            records:release()
            local row, write_err = scope_store.upsert({slug = slug, policies = {}}, "test-actor")
            test.is_nil(write_err)
            test.eq(#row.policies, 0)
            test.eq(#recorded_calls(), 0, "a source selection write needs no host call")
            test.is_true((scope_store.delete(slug)))
            local failed = assert(await_reply(assert(send_request(projector, { slug = slug }))))
            test.is_false(failed.success)
            local reply, reply_err = request(projector)
            records = assert(storage.get("app:invalidation_records"))
            records:delete("fail_at")
            records:release()
            test.is_nil(reply_err, "a request after a failed clean-up is never answered")
            test.is_true(reply.success, tostring(reply.error))
            local cleaned = assert(await_reply(assert(send_request(projector, { slug = slug }))))
            test.is_true(cleaned.success, tostring(cleaned.error))
            local calls = recorded_calls()
            test.eq(#calls, 2)
            test.eq(calls[2].deleted[1], consts.CUSTOM_SCOPE_NS .. ":" .. slug)
        end)

        test.it("keeps serving under its registered name after a failed registry reconcile", function()
            local product = assert(registry.get(PRODUCT_SERVICE))
            local lifecycle = {}
            for key, value in pairs(product.data.lifecycle) do lifecycle[key] = value end
            lifecycle.auto_start = true
            local _, apply_err = registry_fixture.apply(function(changes)
                changes:create({ id = "app:scope_projection_supervised", kind = "process.service",
                    data = { process = product.data.process, host = product.data.host, lifecycle = lifecycle } })
            end, time.now():add(5 * time.SECOND))
            test.is_nil(apply_err)

            local first = registered_owner(nil, 10000)
            test.not_nil(first, "the supervised projector never registered")
            local settled, settled_err = request(first :: string)
            test.is_nil(settled_err)
            test.is_true(settled.success)

            execute("ALTER TABLE kickside_security_scopes RENAME COLUMN target TO lifecycle_target")
            local _, commit_err = registry_fixture.apply(function(commit)
                commit:create({ id = "app:scope_lifecycle_commit", kind = "registry.entry", data = {} })
            end, time.now():add(5 * time.SECOND))
            local failed, failed_err = request(first :: string)
            execute("ALTER TABLE kickside_security_scopes RENAME COLUMN lifecycle_target TO target")
            test.is_nil(commit_err)
            test.is_nil(failed_err, "a failed registry reconcile leaves the request unanswered")
            test.is_false(failed.success)
            test.contains(tostring(failed.error), "target")

            test.eq(tostring(process.registry.lookup(consts.SCOPE_PROJECTION_TOPIC)), first)
            local scope, scope_err = execution_identity.scope_from_groups(GROUPS)
            test.is_nil(scope_err)
            test.eq(scope:evaluate(security.new_actor("lifecycle_member"), "access", "app:alpha"), "allow")
            test.eq(scope:evaluate(security.new_actor("lifecycle_member"), "access", "app:beta"), "allow")

            -- Removing the supervised service stops it; the next case starts
            -- only once its registered name is released.
            local restored, restore_err = registry.apply_version(original)
            test.is_nil(restore_err)
            test.is_true(restored)
            local monitored = process.monitor(first :: string)
            test.is_true(monitored)
            test.not_nil(exit_of(process.events(), first :: string, "10s"), "the removed service kept running")
        end)
    end)
end

return test.run_cases(define_tests)
