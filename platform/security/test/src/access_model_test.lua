-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Role-based access as people hold it: built-in roles, composed roles, custom
-- roles and permissions added to a built-in role resolve to recorded grants.
local test = require("test")
local registry = require("registry")
local funcs = require("funcs")
local security = require("security")
local store = require("scope_store")
local execution = require("execution_identity")
local sweep = require("sweep")
local storage = require("store")

local RESOURCES = {"a", "b", "c", "d", "e", "f", "g", "leak"}
local CUSTOM = "kickside.security.scopes:am_custom"

local function policy(id, letter, groups, includes)
    return {id = id, kind = "security.policy", meta = {includes = includes},
        data = {groups = groups, policy = {actions = "read", resources = "app:am_" .. letter, effect = "allow"}}}
end

local function fixtures(changes)
    changes:create(policy("app:am_native_a", "a", {"app:am_builtin"}))
    changes:create(policy("app:am_extra_b", "b"))
    changes:create(policy("app:am_composed_c", "c"))
    changes:create(policy("app:am_added_d", "d", nil, {"app:am_included_e"}))
    changes:create(policy("app:am_included_e", "e"))
    changes:create(policy("app:am_authored_f", "f"))
    changes:create(policy("app:am_native_g", "g", {"app:am_native_only"}))
    changes:create({id = "app:am_composition", kind = "registry.entry",
        meta = {type = "kickside.security.group_composition"},
        data = {group_id = "app:am_composed", groups = {"app:am_builtin"}, policies = {"app:am_composed_c"}}})
    changes:create({id = "app:am_authored", kind = "security.scope",
        data = {policies = {"app:am_authored_f"}, groups = {"app:am_composed"}}})
end

local function resolve(groups)
    return funcs.call("kickside.security.runtime:resolve_groups", {groups = groups})
end

-- granted(groups) -> the resources a holder of groups may read, as letters.
local function granted(groups)
    local resolved, err = resolve(groups)
    if err then return nil, err end
    local scope = assert(execution.scope_from_groups(resolved.groups, resolved.policy_ids))
    local actor = assert(security.new_actor("access-model-member"))
    local out = {}
    for _, letter in ipairs(RESOURCES) do
        if scope:evaluate(actor, "read", "app:am_" .. letter) == "allow" then out[#out + 1] = letter end
    end
    return table.concat(out, ","), nil
end

local function classify(before, after)
    return funcs.call("kickside.security.binding:classify_membership_effect",
        {before_groups = before, after_groups = after})
end

local function run()
    test.describe("role-based access model", function()
        local original
        test.before_all(function()
            original = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            fixtures(changes)
            assert(changes:apply())
            assert(store.upsert({slug = "am_custom", policies = {"app:am_extra_b"}}))
            assert(store.upsert({slug = "am_overlay", target = "app:am_builtin", policies = {"app:am_added_d"}}))
            assert(store.upsert({slug = "am_internal", internal = true, policies = {"app:am_extra_b"}}))
        end)
        test.after_all(function()
            for _, slug in ipairs({"am_custom", "am_overlay", "am_internal"}) do assert(store.delete(slug)) end
            assert(registry.apply_version(original))
        end)

        test.it("resolves each person's roles to the recorded grants", function()
            local people = {
                {groups = {"app:am_builtin"}, grants = "a,d,e"},
                {groups = {"app:am_native_only"}, grants = "g"},
                {groups = {"app:am_composed"}, grants = "a,c,d,e"},
                {groups = {CUSTOM}, grants = "b"},
                {groups = {"app:am_authored", CUSTOM}, grants = "a,b,c,d,e,f"},
                {groups = {"app:am_native_only", "app:am_composed"}, grants = "a,c,d,e,g"},
            }
            for _, person in ipairs(people) do
                local grants, err = granted(person.groups)
                test.is_nil(err, tostring(err))
                test.eq(grants, person.grants, table.concat(person.groups, "+"))
            end
            local _, unknown = resolve({"app:am_unknown"})
            test.is_true(errors.is(unknown, errors.NOT_FOUND), tostring(unknown))
        end)

        test.it("applies a permission removed from or added to a role on the next request", function()
            local version = assert(registry.current_version()):id()
            assert(store.upsert({slug = "am_overlay", target = "app:am_builtin", policies = {}}))
            test.eq(granted({"app:am_composed"}), "a,c")
            assert(store.upsert({slug = "am_overlay", target = "app:am_builtin", policies = {"app:am_extra_b"}}))
            test.eq(granted({"app:am_builtin"}), "a,b")
            assert(store.upsert({slug = "am_overlay", target = "app:am_builtin", policies = {"app:am_added_d"}}))
            test.eq(granted({"app:am_builtin"}), "a,d,e")
            assert(store.upsert({slug = "am_transient", policies = {"app:am_extra_b"}}))
            test.eq(granted({"kickside.security.scopes:am_transient"}), "b")
            test.is_true(assert(store.delete("am_transient")))
            test.eq(assert(registry.current_version()):id(), version, "a scope write performs no registry write")
        end)

        test.it("grants nothing from generated entries an older version left", function()
            local changes = assert(registry.snapshot()):changes()
            changes:create({id = "kickside.security.scopes.bindings:am_leftover", kind = "security.policy",
                meta = {private = true, managed_by = "kickside.security.scopes", scope_projection_policy = "app:am_extra_b"},
                data = {groups = {"app:am_native_only", "kickside.security.scopes:am_gone"},
                    policy = {actions = "read", resources = "app:am_leak", effect = "allow"}}})
            changes:create({id = "kickside.security.scopes.metadata:am_leftover", kind = "security.policy",
                meta = {private = true, managed_by = "kickside.security.scopes", scope_metadata = true},
                data = {groups = {"app:am_native_only"},
                    policy = {actions = "read", resources = "app:am_leak", effect = "allow"}}})
            assert(changes:apply())
            local ok, failure = pcall(function()
                test.eq(granted({"app:am_native_only"}), "g")
                local _, gone = resolve({"kickside.security.scopes:am_gone"})
                test.is_true(errors.is(gone, errors.NOT_FOUND), tostring(gone))
            end)
            changes = assert(registry.snapshot()):changes()
            changes:delete("kickside.security.scopes.bindings:am_leftover")
            changes:delete("kickside.security.scopes.metadata:am_leftover")
            assert(changes:apply())
            if not ok then error(failure) end
        end)

        test.it("sweeps every generated entry an older version left in one changeset", function()
            local generated = {
                {id = "kickside.security.scopes.bindings:am_sweep", kind = "security.policy",
                    meta = {private = true, managed_by = "kickside.security.scopes", scope_projection_policy = "app:am_extra_b"},
                    data = {groups = {"app:am_native_only"}, policy = {actions = "read", resources = "app:am_leak", effect = "allow"}}},
                {id = "kickside.security.scopes.metadata:am_sweep", kind = "security.policy",
                    meta = {private = true, managed_by = "kickside.security.scopes", scope_metadata = true},
                    data = {groups = {CUSTOM}, policy = {actions = "registry.get", resources = CUSTOM, effect = "allow"}}},
                {id = "kickside.security.projection:scope_am_sweep", kind = "registry.entry",
                    meta = {type = "kickside.security.scope_projection", managed_by = "kickside.security.scopes", target = CUSTOM},
                    data = {groups = {}, scope_sources = {{slug = "am_custom", group_id = CUSTOM}}}},
                {id = CUSTOM, kind = "security.scope",
                    meta = {managed_by = "kickside.security.scopes", target = ""}, data = {policies = {"app:am_extra_b"}}},
            }
            local foreign = {
                {id = "app:am_sweep_delegation", kind = "security.policy",
                    meta = {managed_by = "kickside.security", intent = "execution_delegation"},
                    data = {groups = {"app:am_native_only"}, policy = {actions = "security.actor.delegate", resources = "*", effect = "allow"}}},
                {id = "app:am_sweep_route", kind = "registry.entry",
                    meta = {type = "kickside.security.scope_projection", managed_by = "app.other"}, data = {}},
                {id = "app:am_sweep_scope", kind = "security.scope", meta = {managed_by = "app.other"}, data = {policies = {}}},
            }
            local people = {{"app:am_builtin"}, {"app:am_composed"}, {CUSTOM}, {"app:am_authored", CUSTOM}, {"app:am_native_only"}}
            local changes = assert(registry.snapshot()):changes()
            for _, entry in ipairs(generated) do changes:create(entry) end
            for _, entry in ipairs(foreign) do changes:create(entry) end
            assert(changes:apply())
            local before = {}
            for i, groups in ipairs(people) do before[i] = assert(resolve(groups)).policy_ids end
            local ok, failure = pcall(function()
                local version = assert(registry.current_version()):id()
                test.eq(assert(sweep.sweep()), #generated)
                for _, entry in ipairs(generated) do test.is_nil((registry.get(entry.id)), entry.id) end
                for _, entry in ipairs(foreign) do test.not_nil((registry.get(entry.id)), entry.id) end
                local swept = assert(registry.current_version()):id()
                test.eq(tonumber(swept), (tonumber(version) or 0) + 1, "one changeset")
                test.eq(assert(sweep.sweep()), 0)
                test.eq(assert(registry.current_version()):id(), swept, "a second sweep writes nothing")
                for i, groups in ipairs(people) do
                    test.eq(table.concat(assert(resolve(groups)).policy_ids, ","), table.concat(before[i], ","))
                end
            end)
            changes = assert(registry.snapshot()):changes()
            for _, list in ipairs({generated, foreign}) do
                for _, entry in ipairs(list) do
                    if registry.get(entry.id) then changes:delete(entry.id) end
                end
            end
            assert(changes:apply())
            if not ok then error(failure) end
        end)

        test.it("keeps every published policy id an installation may hold in a stored role", function()
            for _, id in ipairs({"projection_transport", "reconcile_request_access", "scope_projection_trust",
                "group_set_registry_read", "group_set_db"}) do
                test.eq(assert(registry.get("kickside.security.service:" .. id)).kind, "security.policy", id)
            end
        end)

        test.it("removes a deleted custom role's assignments, also on a repeated delete", function()
            local records = assert(storage.get("app:invalidation_records"))
            records:set("calls", {})
            for _, key in ipairs({"fail_at", "delay", "record_delay"}) do records:delete(key) end
            records:release()
            local function cleared()
                local read = assert(storage.get("app:invalidation_records"))
                local out = {}
                for _, call in ipairs(read:get("calls") or {}) do
                    if call.deleted_group_ids then out[#out + 1] = call.deleted_group_ids[1] end
                end
                read:release()
                return table.concat(out, ",")
            end
            local clear = "kickside.security.service:clear_deleted_scope"
            local member = assert(security.new_scope({assert(security.policy("kickside.security.security:module_access"))}))
            local _, refused = funcs.new():with_actor(assert(security.new_actor("member"))):with_scope(member)
                :call("app:call_probe", {target = clear, arg = "am_deleted"})
            test.is_true(errors.is(refused, errors.PERMISSION_DENIED), tostring(refused))
            test.eq(cleared(), "")
            local _, exists = funcs.call(clear, "am_custom")
            test.is_true(errors.is(exists, errors.CONFLICT), tostring(exists))
            local _, invalid = funcs.call(clear, "bad slug")
            test.is_true(errors.is(invalid, errors.INVALID), tostring(invalid))
            test.eq(cleared(), "")
            assert(store.upsert({slug = "am_deleted", policies = {"app:am_extra_b"}}))
            test.is_true(assert(store.delete("am_deleted")))
            assert(funcs.call(clear, "am_deleted"))
            assert(funcs.call(clear, "am_deleted"))
            test.eq(cleared(), "kickside.security.scopes:am_deleted,kickside.security.scopes:am_deleted")
        end)

        test.it("classifies a membership change as a removal or an addition", function()
            local removal = assert(classify({"app:am_builtin", CUSTOM}, {CUSTOM}))
            test.eq(removal.effect, "reduction")
            local addition = assert(classify({CUSTOM}, {CUSTOM, "app:am_composed"}))
            test.eq(addition.effect, "unchanged")
            local unchanged = assert(classify({CUSTOM}, {CUSTOM}))
            test.eq(unchanged.effect, "unchanged")
        end)

        test.it("refuses an internal or unknown group added to a person, also with a removal", function()
            local cases = {
                {before = {}, after = {"app.security:ingress"}, kind = errors.PERMISSION_DENIED},
                {before = {}, after = {"kickside.security.scopes:am_internal"}, kind = errors.PERMISSION_DENIED},
                {before = {"app:am_builtin"}, after = {"app.security:ingress"}, kind = errors.PERMISSION_DENIED},
                {before = {}, after = {"app:am_unknown"}, kind = errors.NOT_FOUND},
                {before = {"app:am_builtin"}, after = {"app:am_unknown"}, kind = errors.NOT_FOUND},
            }
            for _, case in ipairs(cases) do
                local result, err = classify(case.before, case.after)
                test.is_nil(result, case.after[1])
                test.is_true(errors.is(err, case.kind), tostring(err))
                if case.kind == errors.NOT_FOUND then
                    test.contains(tostring(err), "role app:am_unknown does not exist")
                    test.contains(tostring(err), "choose a role listed in System, Security")
                end
            end
        end)
    end)
end

return {run = test.run_cases(run)}
