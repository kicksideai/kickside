-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Roles resolve at request time from registry declarations and stored rows:
-- each case asserts the live decision of the resolved scope.
local execution_identity = require("execution_identity")
local source_scope = require("source_scope")
local test = require("test")
local registry = require("registry")
local store = require("scope_store")
local consts = require("security_consts")
local time = require("time")
local security = require("security")

local function apply(build)
    local changes = assert(registry.snapshot()):changes()
    build(changes)
    test.is_nil(select(2, changes:apply()))
end

local function remove(ids)
    apply(function(changes)
        for _, id in ipairs(ids) do
            if registry.get(id) then changes:delete(id) end
        end
    end)
end

local function define_tests()
    test.describe("role resolution", function()
        local actor = security.new_actor("role-member", {})

        test.it("combines host access and module selection declarations for one Member role", function()
            local ids = {"app:test_multi_core", "app:test_multi_module", "app:test_multi_a_host", "app:test_multi_z_modules"}
            apply(function(changes)
                changes:create({id = ids[1], kind = "security.policy", data = {
                    groups = {"app:test_multi_core_group"},
                    policy = {actions = "access", resources = "app:multi_shell", effect = "allow"}}})
                changes:create({id = ids[2], kind = "security.policy", meta = {intent = "test_multi_module"}, data = {
                    policy = {actions = "access", resources = "app:multi_module", effect = "allow"}}})
                changes:create({id = ids[3], kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
                    data = {group_id = "app:test_multi_member", groups = {"app:test_multi_core_group"}}})
                changes:create({id = ids[4], kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
                    data = {group_id = "app:test_multi_member", select = {["meta.intent"] = "test_multi_module"}}})
            end)
            local ok, failure = pcall(function()
                local scope = assert(source_scope.resolve("app:test_multi_member"))
                test.eq(scope:evaluate(actor, "access", "app:multi_shell"), "allow")
                test.eq(scope:evaluate(actor, "access", "app:multi_module"), "allow")
                test.eq(scope:evaluate(actor, "access", "app:unrelated_multi"), "undefined")
            end)
            remove(ids)
            if not ok then error(failure) end
        end)

        test.it("composes an application-declared group from selectable module policies", function()
            local scope = assert(source_scope.resolve("app:declared_members"))
            test.eq(scope:evaluate(actor, "access", "app:module.endpoint"), "allow")
            test.eq(scope:evaluate(actor, "registry.get", "app:module_view"), "allow")
            test.eq(scope:evaluate(actor, "access", "unrelated:module.endpoint"), "undefined")
        end)

        test.it("returns a typed not-found error for an unknown group", function()
            local result, err = source_scope.resolve("app:unknown_hot_group")
            test.is_nil(result)
            test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))
            test.eq(err:retryable(), false)
        end)

        test.it("drops an unavailable composition contributor on the next request", function()
            local group = "app:missing_contributor_group"
            local old_id, new_id = "app:missing_contributor_before", "app:missing_contributor_after"
            local composition_id = "app:missing_contributor_composition"
            local ok, failure = pcall(function()
                apply(function(changes)
                    changes:create({id = composition_id, kind = "registry.entry", meta = {
                        type = "kickside.security.group_composition"}, data = {group_id = group, policies = {old_id}}})
                    changes:create({id = old_id, kind = "security.policy", data = {groups = {group},
                        policy = {actions = "access", resources = "app:contributor.before", effect = "allow"}}})
                end)
                test.eq(assert(source_scope.resolve(group)):evaluate(actor, "access", "app:contributor.before"), "allow")
                apply(function(changes)
                    changes:delete(old_id)
                    changes:create({id = new_id, kind = "security.policy", data = {groups = {group},
                        policy = {actions = "access", resources = "app:contributor.after", effect = "allow"}}})
                end)
                local scope = assert(source_scope.resolve(group))
                test.eq(scope:evaluate(actor, "access", "app:contributor.before"), "undefined")
                test.eq(scope:evaluate(actor, "access", "app:contributor.after"), "allow")
            end)
            remove({composition_id, old_id, new_id})
            if not ok then error(failure) end
        end)

        test.it("keeps a stored role whose selected policy an update retired", function()
            local slug = "retired_selection_group"
            local retired_id, kept_id = "app:retired_selection_before", "app:retired_selection_kept"
            local ok, failure = pcall(function()
                apply(function(changes)
                    changes:create({id = retired_id, kind = "security.policy",
                        data = {policy = {actions = "access", resources = "app:retired.before", effect = "allow"}}})
                    changes:create({id = kept_id, kind = "security.policy",
                        data = {policy = {actions = "access", resources = "app:retired.kept", effect = "allow"}}})
                end)
                assert(store.upsert({slug = slug, policies = {retired_id, kept_id}}, "tester"))
                remove({retired_id})
                local scope = assert(source_scope.resolve(consts.CUSTOM_SCOPE_NS .. ":" .. slug))
                test.eq(scope:evaluate(actor, "access", "app:retired.before"), "undefined")
                test.eq(scope:evaluate(actor, "access", "app:retired.kept"), "allow")
                test.eq(table.concat(assert(store.get(slug)).policies, ","), retired_id .. "," .. kept_id)
            end)
            store.delete(slug)
            remove({retired_id, kept_id})
            if not ok then error(failure) end
        end)

        test.it("grants a selected module policy with its declared companion grants", function()
            local slug = "projection_module_access"
            assert(store.upsert({slug = slug, policies = {"app:module_access"}}, "tester"))
            local ok, failure = pcall(function()
                local scope = assert(source_scope.resolve(consts.CUSTOM_SCOPE_NS .. ":" .. slug))
                test.eq(scope:evaluate(actor, "access", "app:module.endpoint"), "allow")
                test.eq(scope:evaluate(actor, "registry.get", "app:module_view"), "allow")
            end)
            assert(store.delete(slug))
            if not ok then error(failure) end
        end)

        test.it("keeps an empty role executable without granting module access", function()
            local slug = "empty_module_group"
            local sid = consts.CUSTOM_SCOPE_NS .. ":" .. slug
            assert(store.upsert({slug = slug, policies = {}}, "tester"))
            local scope = assert(source_scope.resolve(sid))
            test.eq(scope:evaluate(actor, "registry.get", sid), "undefined")
            test.eq(scope:evaluate(actor, "access", "app:module.endpoint"), "undefined")
            test.eq(assert(store.delete(slug)), true)
            local removed, removed_err = source_scope.resolve(sid)
            test.is_nil(removed)
            test.is_true(errors.is(removed_err, errors.NOT_FOUND))
        end)

        test.it("grants a managed delegation attached to an otherwise empty custom role", function()
            local slug = "managed_delegation_group"
            local group = consts.CUSTOM_SCOPE_NS .. ":" .. slug
            local resource = execution_identity.delegation_bytes("user", "bot-account", "automation-root")
            local original = assert(registry.current_version())
            local ok, failure = pcall(function()
                assert(store.upsert({slug = slug, policies = {}}, "tester"))
                test.eq(assert(source_scope.resolve(group)):evaluate(actor, "security.actor.delegate", resource), "undefined")
                local declaration = {id = "app:projection_managed_delegation", kind = "security.policy", meta = {
                    managed_by = "kickside.security", intent = "execution_delegation", active = true},
                    data = {groups = {group}, policy = {actions = "security.actor.delegate", resources = "*",
                        effect = "allow", conditions = {{field = "resource", operator = "eq", value = resource}}}}}
                apply(function(changes) changes:create(declaration) end)
                local scope = assert(source_scope.resolve(group))
                test.eq(scope:evaluate(actor, "security.actor.delegate", resource), "allow")
                test.eq(scope:evaluate(actor, "security.actor.delegate", "another-root"), "undefined")
                test.eq(scope:evaluate(actor, "access", "app:module.endpoint"), "undefined")
                declaration.meta.active = false
                declaration.data.policy.conditions[#declaration.data.policy.conditions + 1] = {
                    field = "resource", operator = "eq", value = ""}
                apply(function(changes) changes:update(declaration) end)
                test.eq(assert(source_scope.resolve(group)):evaluate(actor, "security.actor.delegate", resource), "undefined")
            end)
            test.is_true((store.delete(slug)))
            test.is_true((registry.apply_version(original)))
            if not ok then error(failure) end
        end)

        test.it("adds and removes permissions on an authored role without changing its descriptor", function()
            local original = assert(registry.current_version())
            local group, base_group = "app:authored_scope", "app:authored_scope_base"
            local slug = "authored_scope_overlay"
            apply(function(changes)
                changes:create({id = group, kind = "security.scope", meta = {label = "Authored scope"},
                    data = {policies = {}, groups = {base_group}, marker = "authored"}})
                changes:create({id = "app:authored_scope_native", kind = "security.policy", data = {groups = {base_group},
                    policy = {actions = "read", resources = "app:authored_native", effect = "allow"}}})
            end)
            local before = registry.current_version()
            local ok, failure = pcall(function()
                assert(store.upsert({slug = slug, target = group, policies = {"app:module_access"}}))
                local scope = assert(source_scope.resolve(group))
                test.eq(scope:evaluate(actor, "access", "app:module.endpoint"), "allow")
                test.eq(scope:evaluate(actor, "read", "app:authored_native"), "allow")
                assert(store.delete(slug))
                scope = assert(source_scope.resolve(group))
                test.eq(scope:evaluate(actor, "read", "app:authored_native"), "allow")
                test.eq(scope:evaluate(actor, "access", "app:module.endpoint"), "undefined")
                test.eq(assert(registry.current_version()):id(), assert(before):id())
                test.eq(assert(registry.get(group)).data.marker, "authored")
            end)
            store.delete(slug)
            test.is_true(assert(registry.apply_version(original)))
            if not ok then error(failure) end
        end)

        test.it("store upsert + get round-trips a custom scope with RFC3339 UTC timestamps", function()
            local slug = "tstest_scope"
            assert(store.upsert({slug = slug, label = "TS", policies = {"app.security:user.app_shell_access"}, enabled = true}, "tester"))
            local got = assert(store.get(slug))
            test.eq(got.slug, slug)
            test.is_true(got.enabled)
            for _, col in ipairs({"created_at", "updated_at"}) do
                local raw = tostring((got :: any)[col])
                test.eq(raw:sub(-1), "Z")
                local parsed, perr = time.parse(time.RFC3339, raw)
                test.is_nil(perr)
                test.not_nil(parsed)
            end
            assert(store.delete(slug))
        end)
    end)
end

return test.run_cases(define_tests)
