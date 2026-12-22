-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Published modules read roles through the runtime's policy group index: Mail
-- up to 0.1.9 declares composed groups on its functions, Work up to 0.1.73
-- opens named scopes, Users 0.2.8 registers a group set, saved dataflow runs
-- name binding ids. Each case reads the way one of them does.
local test = require("test")
local registry = require("registry")
local funcs = require("funcs")
local security = require("security")
local time = require("time")
local process = require("process")
local channel = require("channel")
local consts = require("security_consts")
local scope_loop = require("scope_loop")
local store = require("scope_store")
local role_entries = require("role_entries")
local writer = require("registry_fixture")
local trigger_reconcile = require("trigger_reconcile")
local execution = require("execution_identity")

local NS = "kickside.security.scopes"
local LETTERS = {"a", "b", "c", "d"}

local function hex(id)
    return (id:gsub(".", function(c) return string.format("%02x", string.byte(c)) end))
end
local function binding(id) return NS .. ".bindings:" .. hex(id) end

local function apply(build)
    local _, err = writer.apply(function(changes, snapshot) build(changes, snapshot) end, time.now():add(5 * time.SECOND))
    test.is_nil(err)
end

local function policy(letter, groups)
    return {id = "app:re_" .. letter, kind = "security.policy", data = {groups = groups,
        policy = {actions = "read", resources = "app:re_item_" .. letter, effect = "allow"}}}
end

local function allowed(scope)
    local actor, out = assert(security.new_actor("published-reader")), {}
    for _, letter in ipairs(LETTERS) do
        if scope:evaluate(actor, "read", "app:re_item_" .. letter) == "allow" then out[#out + 1] = letter end
    end
    return table.concat(out, ",")
end

-- named(group) and resolved(group) -> what a published and a current reader may read.
local function named(group)
    local scope, err = security.named_scope(group)
    if not scope then return nil, err end
    return allowed(scope), nil
end
local function resolved(group)
    local result = assert(funcs.call("kickside.security.runtime:resolve_groups", {groups = {group}}))
    return allowed(assert(execution.scope_from_groups(result.groups, result.policy_ids)))
end

local function save(slug, policies, target)
    assert(store.upsert({slug = slug, policies = policies, target = target}))
    test.is_true(assert(trigger_reconcile.trigger()))
end

-- The case takes the place of the scope service and receives its messages.
local function as_service(): any
    assert(process.registry.register(consts.ROLE_ENTRIES_SERVICE, nil, process.registry.LOCAL))
    return assert(process.listen(consts.PASS_FAILED))
end

local function leave_service(messages: any): ()
    process.unlisten(messages)
    process.registry.unregister(consts.ROLE_ENTRIES_SERVICE, process.registry.LOCAL)
end

local function run()
    test.describe("role entries for published readers", function()
        local original, service
        test.before_each(function()
            original = assert(registry.current_version())
            apply(function(changes)
                changes:create(policy("a", {"app:re_builtin"}))
                for _, letter in ipairs({"b", "c", "d"}) do changes:create(policy(letter)) end
                changes:create({id = "app:re_composition", kind = "registry.entry",
                    meta = {type = "kickside.security.group_composition"},
                    data = {group_id = "app:re_composed", groups = {"app:re_builtin", NS .. ":re_custom"}, policies = {"app:re_c"}}})
                changes:create({id = "app:re_old_reader", kind = "registry.entry",
                    meta = {type = "kickside.security.group_composition"},
                    data = {group_id = "app:re_consumer", policies = {"app:re_c"}}})
            end)
            assert(trigger_reconcile.trigger())
        end)
        test.after_each(function()
            for _, slug in ipairs({"re_custom", "re_empty", "re_added"}) do store.delete(slug) end
            if service then writer.stop_projector(service) end
            service = nil
            assert(registry.apply_version(original))
        end)

        test.it("opens a named scope with exactly the access the resolver gives", function()
            save("re_custom", {"app:re_b"})
            save("re_empty", {})
            save("re_added", {"app:re_d"}, "app:re_builtin")
            for group, want in pairs({["app:re_builtin"] = "a,d", ["app:re_composed"] = "a,b,c,d",
                [NS .. ":re_custom"] = "b", [NS .. ":re_empty"] = ""}) do
                test.eq((named(group)), want, group)
                test.eq(resolved(group), want, group)
            end
        end)

        test.it("runs a function that declares only a composed group", function()
            local got, err = funcs.call("app:re_consumer_probe")
            test.is_nil(err, tostring(err))
            test.eq(got, "allow")
        end)

        test.it("shows a saved, changed and deleted role as soon as the write has answered", function()
            local group = NS .. ":re_custom"
            save("re_custom", {"app:re_b"})
            test.eq((named(group)), "b")
            test.eq((named("app:re_composed")), "a,b,c", "a composing role follows")
            save("re_custom", {"app:re_d"})
            test.eq((named(group)), "d")
            test.eq((named("app:re_composed")), "a,c,d")
            assert(store.delete("re_custom"))
            assert(trigger_reconcile.trigger())
            local gone, err = named(group)
            test.is_nil(gone)
            test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))
            test.eq((named("app:re_composed")), "a,c")
            test.not_nil((security.policy(binding("app:re_b"))), "a saved run still finds its binding")
        end)

        test.it("removes permissions added to a built-in role with their row", function()
            save("re_added", {"app:re_d"}, "app:re_builtin")
            test.eq((named("app:re_builtin")), "a,d")
            assert(store.delete("re_added"))
            assert(trigger_reconcile.trigger())
            test.eq((named("app:re_composed")), "a,c")
        end)

        test.it("follows a registry change without a request", function()
            service = writer.start_projector()
            apply(function(changes)
                changes:create({id = "app:re_late", kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
                    data = {group_id = "app:re_late_group", policies = {"app:re_d"}}})
            end)
            local deadline, got = time.now():add(5 * time.SECOND), nil
            while not got and time.now():before(deadline) do
                got = named("app:re_late_group")
                if not got then time.sleep("20ms") end
            end
            test.eq(got, "d")
        end)

        test.it("plans the entries of a module into the registry version that installs it", function()
            local planned = {id = "app:re_module", kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
                data = {group_id = "app:re_module_group", policies = {"app:re_b", "app:re_module_policy"}}}
            local shipped = {id = "app:re_module_policy", kind = "security.policy", data = {policy = {
                actions = "read", resources = "app:re_item_d", effect = "allow"}}}
            local result = assert(funcs.call("kickside.security.binding:registry_before_apply", {phase = "before_apply",
                planned = {{op = "create", entry = planned}, {op = "create", entry = shipped}}}))
            local version = assert(registry.current_version()):id()
            apply(function(changes)
                changes:create(planned)
                changes:create(shipped)
                for _, op in ipairs(result.ops) do
                    if op.kind == "entry.create" then changes:create(op.entry)
                    elseif op.kind == "entry.update" then changes:update(op.entry)
                    else changes:delete(op.entry.id) end
                end
            end)
            test.eq((named("app:re_module_group")), "b,d")
            test.eq(tonumber(assert(registry.current_version()):id()), (tonumber(version) or 0) + 1)
            assert(trigger_reconcile.trigger())
            test.eq(tonumber(assert(registry.current_version()):id()), (tonumber(version) or 0) + 1, "nothing is left to write")
        end)

        test.it("answers Keeper after the entries follow its change", function()
            apply(function(changes) changes:delete(binding("app:re_c")) end)
            assert(funcs.call("kickside.security.binding:registry_observer", {}))
            test.eq((named("app:re_consumer")), "c")
        end)

        test.it("signs a person of Users 0.2.8 in with the union of the groups", function()
            save("re_custom", {"app:re_b"})
            local groups = {"app:re_consumer", NS .. ":re_custom"}
            local set = assert(funcs.call("kickside.security.binding:materialize_group_set", {groups = groups}))
            test.eq((named(set.scope_name)), "b,c")
            save("re_custom", {"app:re_d"})
            local again = assert(funcs.call("kickside.security.binding:materialize_group_set", {groups = groups}))
            test.eq(again.scope_name, set.scope_name)
            test.eq((named(set.scope_name)), "c,d")
            local none, err = funcs.call("kickside.security.binding:materialize_group_set", {groups = {"app:re_nowhere"}})
            test.is_nil(none)
            test.eq(err:details().cause.details.group_id, "app:re_nowhere")
        end)

        test.it("replaces the entries of an older version by the same ids and drops only what has no reader", function()
            local kept = binding("app:re_c")
            local routes = {"kickside.security.projection:scope_re", NS .. ":re_descriptor"}
            apply(function(changes, snapshot)
                local entry = assert(snapshot:get(kept))
                entry.meta.comment = nil
                changes:update(entry)
                changes:create({id = routes[1], kind = "registry.entry", data = {groups = {}},
                    meta = {type = "kickside.security.scope_projection", managed_by = NS, target = "app:re_builtin"}})
                changes:create({id = routes[2], kind = "security.scope", meta = {managed_by = NS}, data = {policies = {}}})
                changes:create({id = "app:re_foreign", kind = "security.scope", meta = {managed_by = "app.other"}, data = {policies = {}}})
            end)
            local before = {}
            for _, entry in ipairs(assert(registry.find({[".kind"] = "security.policy", ["meta.managed_by"] = NS}))) do
                before[tostring(entry.id)] = true
            end
            local version = assert(registry.current_version()):id()
            service = writer.start_projector()
            for id in pairs(before) do test.not_nil((registry.get(id)), id) end
            for _, id in ipairs(routes) do test.is_nil((registry.get(id)), id) end
            test.not_nil((registry.get("app:re_foreign")))
            test.contains(tostring(assert(registry.get(kept)).meta.comment), "Mail up to 0.1.9")
            test.eq(tonumber(assert(registry.current_version()):id()), (tonumber(version) or 0) + 1, "one registry version")
            assert(trigger_reconcile.trigger())
            test.eq(tonumber(assert(registry.current_version()):id()), (tonumber(version) or 0) + 1, "a second pass writes nothing")
        end)

        test.it("keeps the shape of a policy with an unbound resource and still updates the others", function()
            apply(function(changes)
                changes:create({id = "app:re_unbound", kind = "security.policy",
                    data = {policy = {actions = "read", resources = {""}, effect = "allow"}}})
            end)
            save("re_custom", {"app:re_unbound", "app:re_b"})
            test.eq((named(NS .. ":re_custom")), "b")
        end)

        test.it("returns a failed pass, keeps current access right and recovers with the next change", function()
            save("re_custom", {"app:re_b"})
            apply(function(changes)
                changes:create({id = "app:re_cycle", kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
                    data = {group_id = "app:re_builtin", groups = {"app:re_composed"}}})
            end)
            assert(store.upsert({slug = "re_custom", policies = {"app:re_d"}}))
            local repeats = as_service()
            local ready, err = trigger_reconcile.trigger()
            local told = channel.select({repeats:case_receive(), time.after("5s"):case_receive()})
            leave_service(repeats)
            test.is_true(told.channel == repeats, "the service is told to repeat the pass")
            test.is_nil(ready)
            test.contains(tostring(err), "group composition cycle")
            test.eq(resolved(NS .. ":re_custom"), "d")
            apply(function(changes) changes:delete("app:re_cycle") end)
            assert(trigger_reconcile.trigger())
            test.eq((named(NS .. ":re_custom")), "d")
        end)

        test.it("tells the service about every failed pass", function()
            save("re_custom", {"app:re_b"})
            apply(function(changes)
                changes:create({id = "app:re_cycle", kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
                    data = {group_id = "app:re_builtin", groups = {"app:re_composed"}}})
            end)
            local repeats = as_service()
            local failed, told = 0, 0
            for _ = 1, 40 do
                local _, err = trigger_reconcile.trigger()
                if err then failed = failed + 1 end
            end
            local quiet = time.after("3s")
            while true do
                local got = channel.select({repeats:case_receive(), quiet:case_receive()})
                if got.channel == quiet then break end
                told = told + 1
            end
            leave_service(repeats)
            apply(function(changes) changes:delete("app:re_cycle") end)
            assert(trigger_reconcile.trigger())
            test.eq(failed, 40)
            test.eq(told, 40)
        end)

        test.it("includes a change whose pass failed while the service was away in the pass of its next start", function()
            save("re_custom", {"app:re_b"})
            apply(function(changes)
                changes:create({id = "app:re_cycle", kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
                    data = {group_id = "app:re_builtin", groups = {"app:re_composed"}}})
            end)
            assert(store.upsert({slug = "re_custom", policies = {"app:re_d"}}))
            test.is_nil((process.registry.lookup(consts.ROLE_ENTRIES_SERVICE, process.registry.LOCAL)))
            local ready, err = trigger_reconcile.trigger()
            test.is_nil(ready)
            test.contains(tostring(err), "group composition cycle")
            apply(function(changes) changes:delete("app:re_cycle") end)
            test.eq((named(NS .. ":re_custom")), "b")
            local stop = channel.new(1)
            stop:send({kind = process.event.CANCEL})
            local _, run_err = scope_loop.run({migrations_ready = function() return true, nil end,
                process = {event = process.event, registry = process.registry, listen = process.listen, unlisten = process.unlisten,
                    set_options = function() return true, nil end, events = function() return stop end}})
            process.registry.unregister(consts.ROLE_ENTRIES_SERVICE, process.registry.LOCAL)
            test.is_nil(run_err)
            test.eq((named(NS .. ":re_custom")), "d")
        end)

        test.it("serves a caller whose own scope refuses registry writes", function()
            assert(store.upsert({slug = "re_custom", policies = {"app:re_b"}}))
            local refusing = assert(security.new_scope({assert(security.policy("app:re_caller")),
                assert(security.policy("app:re_no_registry_write"))}))
            local ready, err = funcs.new():with_actor(assert(security.new_actor("restricted-administrator")))
                :with_scope(refusing):call("kickside.security.service:reconcile_request")
            test.is_nil(err, tostring(err))
            test.eq(ready, true)
            test.eq((named(NS .. ":re_custom")), "b")
        end)

        test.it("writes nothing for a caller that starts the pass without Security's scope", function()
            assert(store.upsert({slug = "re_custom", policies = {"app:re_b"}}))
            local version = assert(registry.current_version()):id()
            local member = assert(security.new_scope({assert(security.policy("kickside.security.security:module_access"))}))
            local ready, err = funcs.new():with_actor(assert(security.new_actor("member")))
                :with_scope(member):call("app:call_probe", {target = "kickside.security.service:role_entries_pass"})
            test.is_nil(ready)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            test.eq(assert(registry.current_version()):id(), version)
        end)

        test.it("answers done for a stored change when another registry commit comes first", function()
            local ready, err = funcs.call("app:re_conflict_probe")
            test.is_nil(err, tostring(err))
            test.eq(ready, true)
        end)

        test.it("changes nothing when the entries already match", function()
            test.eq(#assert(role_entries.plan(assert(registry.snapshot()))), 0)
        end)
    end)
end

return {run = test.run_cases(run)}
