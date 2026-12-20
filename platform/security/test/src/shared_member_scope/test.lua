local test = require("test")
local registry = require("registry")
local security = require("security")
local source_scope = require("source_scope")
local fixture = require("registry_fixture")
local time = require("time")

local function define_tests()
    test.describe("Shared member scope contributions", function()
        test.it("binds opted module policies to the supplied scope without broadening Contract", function()
            local actor = assert(security.new_actor("shared-member", {}))
            local scope = assert(source_scope.resolve("app:unassigned_endpoints"))
            test.eq(scope:evaluate(actor, "access", "shared.module:list.endpoint"), "allow")
            test.eq(scope:evaluate(actor, "funcs.call", "shared.module:view"), "allow")
            test.eq(scope:evaluate(actor, "access", "shared.module:list.admin.endpoint"), "undefined")
            test.eq(scope:evaluate(actor, "access", "independent.module:list.endpoint"), "undefined")
            local unrelated = assert(source_scope.resolve("app:declared_members"))
            test.eq(unrelated:evaluate(actor, "access", "shared.module:list.endpoint"), "undefined")
            local baseline = assert(security.policy("kickside.contract.http:user_endpoint_access"))
            test.eq(baseline:evaluate(actor, "access", "shared.module:list.endpoint"), "undefined")
            local declaration, read_err = registry.get("kickside.contract.http:member_scope_composition")
            test.is_nil(read_err)
            test.not_nil(declaration)
            test.eq(#declaration.data.group_ids, 1)
            test.eq(declaration.data.group_ids[1], "app:unassigned_endpoints")
            test.eq(declaration.data.select["meta.member_scope"], "kickside.contract.http:user_security_scope")
        end)
        test.it("composes array bindings and accepts an explicitly empty group list", function()
            local id = "app:shared_scope_array_fixture"
            local actor = assert(security.new_actor("shared-member", {}))
            local applied, apply_err = fixture.apply(function(changes)
                changes:create({id = id, kind = "registry.entry",
                    meta = {type = "kickside.security.group_composition"},
                    data = {group_ids = {"app:shared_scope_left", "app:shared_scope_right"},
                        policies = {"app:shared_member_contributor"}}})
            end, time.now():add(time.SECOND * 5))
            test.is_nil(apply_err)
            test.not_nil(applied)
            local decisions = {}
            for _, group in ipairs({"app:shared_scope_left", "app:shared_scope_right"}) do
                local scope, scope_err = source_scope.resolve(group)
                decisions[#decisions + 1] = scope and scope:evaluate(actor, "access", "shared.module:list.endpoint")
                    or tostring(scope_err)
            end
            local changed, change_err = fixture.apply(function(changes)
                changes:update({id = id, kind = "registry.entry",
                    meta = {type = "kickside.security.group_composition"},
                    data = {group_ids = {}, policies = {"app:shared_member_contributor"}}})
            end, time.now():add(time.SECOND * 5))
            local _, empty_err = source_scope.resolve("app:shared_scope_left")
            local removed, remove_err = fixture.apply(function(changes) changes:delete(id) end,
                time.now():add(time.SECOND * 5))
            test.is_nil(remove_err)
            test.not_nil(removed)
            test.is_nil(change_err)
            test.not_nil(changed)
            test.eq(decisions[1], "allow")
            test.eq(decisions[2], "allow")
            test.is_true(errors.is(empty_err, errors.NOT_FOUND), tostring(empty_err))
        end)
        test.it("grants a member policy on the request after the changeset that installs it", function()
            local id = "app:installed_member_contributor"
            local actor = assert(security.new_actor("installed-member", {}))
            local applied, apply_err = fixture.apply(function(changes)
                changes:create({id = id, kind = "security.policy",
                    meta = {member_scope = "kickside.contract.http:user_security_scope"},
                    data = {policy = {actions = "access", resources = {"installed.module:list.endpoint"}, effect = "allow"}}})
            end, time.now():add(time.SECOND * 5))
            local granted = applied and assert(source_scope.resolve("app:unassigned_endpoints")):evaluate(actor,
                "access", "installed.module:list.endpoint")
            local removed, remove_err = fixture.apply(function(changes) changes:delete(id) end,
                time.now():add(time.SECOND * 5))
            local revoked = removed and assert(source_scope.resolve("app:unassigned_endpoints")):evaluate(actor,
                "access", "installed.module:list.endpoint")
            test.is_nil(apply_err)
            test.is_nil(remove_err)
            test.eq(granted, "allow")
            test.eq(revoked, "undefined")
        end)
        test.it("retains the existing member default when the host omits the binding", function()
            local requirement = assert(registry.get("kickside.contract.http:user_security_scope"))
            test.eq(requirement.data.default, "kickside.security.groups:members")
        end)
    end)
end

local cases = test.run_cases(define_tests)
return {run = function(options) return cases(options) end}
