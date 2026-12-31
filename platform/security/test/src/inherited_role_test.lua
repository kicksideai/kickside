-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local security = require("security")
local funcs = require("funcs")
local writer = require("scope_writer")
local trigger = require("trigger_reconcile")
local store = require("scope_store")
local group_sets = require("group_sets")
local execution = require("execution_identity")

local SLUG = "inherited_role"
local ROLE = "kickside.security.scopes:" .. SLUG
local INHERITING, OTHER = "app:inheriting_role", "app:inheriting_other_role"
local INTENT = "inherited_role_access"
local ROOT = "inherited-role-root"

local CHECKS = {
    {name = "own", action = "read", resource = "app:inherited_role_record"},
    {name = "stored", action = "access", resource = "inherited.role:stored.endpoint"},
    {name = "module", action = "access", resource = "inherited.role:module.endpoint"},
    {name = "delegation", action = "security.actor.delegate", resource = ROOT},
}

local function rights(scope): string
    local actor = assert(security.new_actor("inherited-role-member", {}))
    local held = {}
    for _, check in ipairs(CHECKS) do
        if scope:evaluate(actor, check.action, check.resource) == "allow" then held[#held + 1] = check.name end
    end
    return table.concat(held, ",")
end

local function resolved(request): string
    local selected, err = funcs.call("kickside.security.runtime:resolve_groups", request)
    if err then return tostring(err) end
    return rights(assert(execution.scope_from_groups(selected.groups, selected.policy_ids)))
end

local function commit(change)
    local changes = assert(registry.snapshot()):changes()
    change(changes)
    test.is_nil(select(2, changes:apply()))
end

local function save(enabled: boolean)
    test.is_nil(select(2, store.upsert({slug = SLUG, policies = {"app:inherited_role_stored"}, enabled = enabled}, "tester")))
end

local END_ROLE = {
    disabled = function() save(false) end,
    deleted = function() test.is_nil(select(2, store.delete(SLUG))) end,
}
local ALL = "own,stored,module,delegation"

local function run()
    test.describe("Role that other roles and group sets name", function()
        local projector, original, set
        test.before_all(function() projector = writer.start_projector() end)
        test.after_all(function() writer.stop_projector(projector) end)
        test.before_each(function()
            original = assert(registry.current_version())
            commit(function(changes)
                changes:create({id = "app:inherited_role_own", kind = "security.policy", data = {
                    groups = {INHERITING, OTHER},
                    policy = {actions = "read", resources = "app:inherited_role_record", effect = "allow"}}})
                changes:create({id = "app:inherited_role_stored", kind = "security.policy", data = {
                    policy = {actions = "access", resources = "inherited.role:stored.endpoint", effect = "allow"}}})
                changes:create({id = "app:inherited_role_module", kind = "security.policy", meta = {intent = INTENT}, data = {
                    groups = {ROLE},
                    policy = {actions = "access", resources = "inherited.role:module.endpoint", effect = "allow"}}})
                changes:create({id = "app:inherited_role_requirement", kind = "ns.requirement",
                    meta = {value_kind = "security.scope"},
                    data = {default = ROLE, targets = {{entry = "app:inherited_role_module", path = ".groups +="}}}})
                changes:create({id = "app:inherited_role_delegation", kind = "security.policy",
                    meta = {managed_by = "kickside.security", intent = "execution_delegation", active = true},
                    data = {groups = {ROLE}, policy = {actions = "security.actor.delegate", resources = "*", effect = "allow",
                        conditions = {{field = "resource", operator = "eq", value = ROOT}}}}})
                changes:create({id = "app:inherited_role_composition", kind = "registry.entry",
                    meta = {type = "kickside.security.group_composition"},
                    data = {group_id = INHERITING, groups = {ROLE}, select = {["meta.intent"] = INTENT}}})
            end)
            save(true)
            set = assert(group_sets.save({OTHER, ROLE}))
            test.is_nil(select(2, trigger.trigger()))
        end)
        test.after_each(function()
            test.is_nil(select(2, store.delete(SLUG)))
            test.is_nil(select(2, registry.apply_version(original)))
            test.is_nil(select(2, trigger.trigger()))
        end)

        for _, state in ipairs({"disabled", "deleted"}) do
            for _, assigned in ipairs({true, false}) do
                local kind = assigned and "an assigned" or "a required"
                test.it("keeps " .. kind .. " role without the rights of a " .. state .. " role it inherits", function()
                    local request = {groups = {INHERITING}, assigned = assigned and {INHERITING} or {}}
                    test.eq(resolved(request), ALL, "while the inherited role is enabled")
                    END_ROLE[state]()
                    test.eq(resolved(request), "own", "after the inherited role is " .. state)
                    save(true)
                    test.eq(resolved(request), ALL, "after the inherited role is enabled again")
                end)
            end

            test.it("names only the assigned role that is " .. state, function()
                END_ROLE[state]()
                local selected = assert(funcs.call("kickside.security.runtime:resolve_groups",
                    {groups = {INHERITING, ROLE}, assigned = {ROLE}}))
                test.eq(table.concat(selected.unavailable, ","), ROLE)
                test.eq(table.concat(selected.policy_ids, ","), "app:inherited_role_own")
            end)

            test.it("refuses to assign a role that is " .. state, function()
                local change = {before_groups = {INHERITING}, after_groups = {INHERITING, ROLE}}
                local classify = "kickside.security.binding:classify_membership_effect"
                test.eq(assert(funcs.call(classify, change)).effect, "unchanged")
                END_ROLE[state]()
                local result, err = funcs.call(classify, change)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))
                test.eq(err:details().group_id, ROLE)
                test.eq(assert(funcs.call(classify, {before_groups = {INHERITING, ROLE}, after_groups = {ROLE}})).effect,
                    "reduction")
            end)

            test.it("projects groups and registered group sets without the rights of a " .. state .. " role", function()
                local function projected(expected, step)
                    test.is_nil(select(2, trigger.trigger()))
                    local inheriting = rights(assert(security.named_scope(INHERITING)))
                    local registered = rights(assert(security.named_scope(set)))
                    test.eq("role: " .. inheriting .. "; set: " .. registered,
                        "role: " .. expected .. "; set: " .. expected, step)
                end
                projected(ALL, "while the role is enabled")
                END_ROLE[state]()
                projected("own", "after the role is " .. state)
                save(true)
                projected(ALL, "after the role is enabled again")
            end)
        end
    end)
end
return {run = test.run_cases(run)}
