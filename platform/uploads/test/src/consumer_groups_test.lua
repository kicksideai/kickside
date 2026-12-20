-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local security = require("security")
local funcs = require("funcs")
local catalog = require("scope_catalog")

local GROUPS = {
    {
        id = "kickside.core.jobs.security:consumer",
        members = {"kickside.core.jobs.security:jobs_endpoint_access", "kickside.core.jobs.security:module_runtime"},
        runtime = "kickside.core.jobs.security:module_runtime",
        probe = "kickside.core.jobs:nudge_workers",
    },
    {
        id = "kickside.core.security:consumer",
        members = {"kickside.core.security:core_endpoint_access", "kickside.core.security:module_runtime"},
        runtime = "kickside.core.security:module_runtime",
        probe = "kickside.core.threads:provision",
    },
    {
        id = "kickside.contract.security:consumer",
        members = {"kickside.contract.security:module_runtime"},
        runtime = "kickside.contract.security:module_runtime",
        probe = "kickside.contract:canonical_json",
    },
    {
        id = "kickside.component.security:consumer",
        members = {"kickside.component.security:component_endpoint_access", "kickside.component.security:module_runtime"},
        runtime = "kickside.component.security:module_runtime",
        probe = "kickside.component:component",
    },
    {
        id = "kickside.uploads.security:consumer",
        members = {"kickside.uploads.security:module_runtime", "kickside.uploads.security:uploads_endpoint_access",
            "kickside.uploads.security:uploads_resource_access"},
        runtime = "kickside.uploads.security:module_runtime",
        probe = "kickside.uploads:uploads",
    },
}

local STORAGE_TARGETS = {
    "kickside.uploads.binding:get_content_func",
    "kickside.uploads:adopt_component_upload",
    "kickside.uploads:reap_component_upload",
}

local function sorted(list)
    local out = {}
    for i, id in ipairs(list) do out[i] = id end
    table.sort(out)
    return out
end

local function carriers(group)
    local found = {}
    for _, entry in ipairs(assert(registry.find({[".kind"] = "security.policy"}))) do
        for _, id in ipairs(entry.data.groups or {}) do
            if id == group then found[#found + 1] = tostring(entry.id) end
        end
    end
    return sorted(found)
end

local function declared_policies(id)
    local entry = assert(registry.get(id), id)
    return (entry.data.security or {}).policies or {}
end

local function define_tests()
    test.describe("Consumer groups published by the owning modules", function()
        for _, group in ipairs(GROUPS) do
            test.it(group.id .. " is an internal scope carried by exactly the owner's runtime policies", function()
                local entry = assert(registry.get(group.id))
                test.eq(entry.kind, "security.scope")
                test.eq(entry.meta.internal, true)
                test.is_nil(entry.meta.private)
                test.is_nil(entry.meta.service_only)
                local expected = sorted(group.members)
                local actual = carriers(group.id)
                test.eq(#actual, #expected, table.concat(actual, ","))
                for i, id in ipairs(expected) do test.eq(actual[i], id) end
            end)

            test.it(group.id .. " resolves natively for an entry that declares only the group", function()
                local scope = assert(security.named_scope(group.id))
                local actor = security.new_actor("consumer-probe", {})
                test.eq(scope:evaluate(actor, "funcs.call", group.probe, nil), "allow")
                test.eq(scope:evaluate(actor, "funcs.call", "kickside.users:users", nil), "undefined")
                test.eq(scope:evaluate(actor, "db.get", "app:db", nil), "undefined")
            end)

            test.it(group.id .. " cannot be assigned to a person and is absent from the catalogs", function()
                local result, err = funcs.call("kickside.security.binding:classify_membership_effect",
                    {before_groups = {}, after_groups = {group.id}})
                test.is_nil(result)
                test.not_nil(err)
                test.eq(err:kind(), errors.PERMISSION_DENIED)
                test.eq(err:details().code, "scope_not_assignable")
                for _, permissions_only in ipairs({false, true}) do
                    local scopes, scopes_err = catalog.scopes({permissions_only = permissions_only})
                    test.is_nil(scopes_err, tostring(scopes_err))
                    test.is_true(#scopes > 0)
                    for _, scope in ipairs(scopes) do test.neq(scope.id, group.id) end
                end
            end)
        end

        test.it("holds the installation's storage policy in the Uploads functions a consumer reaches", function()
            local bound = declared_policies("kickside.uploads:retention")
            local storage
            for _, id in ipairs(bound) do
                if id:match("storage") then storage = id end
            end
            test.not_nil(storage, "retention carries the bound storage policy")
            local consumer = assert(security.named_scope("kickside.uploads.security:consumer"))
            local actor = security.new_actor("consumer-probe", {})
            test.neq(consumer:evaluate(actor, "registry.get", storage, nil), "allow", "the consumer group names no storage policy")
            for _, target in ipairs(STORAGE_TARGETS) do
                local declared = declared_policies(target)
                local held = false
                local scope = consumer
                for _, id in ipairs(declared) do
                    if id == storage then held = true end
                    scope = scope:with(assert(security.policy(id)))
                end
                test.is_true(held, target)
                test.eq(scope:evaluate(actor, "registry.get", storage, nil), "allow", target)
            end
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return {run = function(options) return run_cases(options) end}
