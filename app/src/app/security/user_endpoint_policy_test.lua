local test = require("test")
local registry = require("registry")
local security = require("security")
local execution = require("execution_identity")
local projection = require("scope_projection")

local function decision(group, action, id)
    if group == "app.security:stranger" then
        return security.new_scope({}):evaluate(security.new_actor("stranger", {}), action, id, nil)
    end
    local scope, err
    if group == "app.security:members" then
        scope, err = execution.scope_from_groups({"app.security:user", group})
    else
        scope, err = security.named_scope(group)
    end
    test.is_nil(err, group)
    return scope:evaluate(security.new_actor("endpoint-policy-test", {}), action, id, nil)
end
local function has(list, name)
    for _, value in ipairs(list or {}) do
        if value == name then return true end
    end
    return false
end

local function list(value)
    if type(value) == "string" then return {value} end
    return value or {}
end
local function declaration(id)
    local entry, err = registry.get(id)
    test.is_nil(err, id)
    test.not_nil(entry, id)
    return entry, (entry.data or entry).policy, entry.meta or {}
end
local function with_included(id, into, seen)
    if seen[id] then return into end
    seen[id] = true
    into[#into + 1] = id
    local _, _, meta = declaration(id)
    for _, child in ipairs(meta.includes or {}) do with_included(child, into, seen) end
    return into
end
local function same_value(left, right)
    if type(left) ~= type(right) then return false end
    if type(left) ~= "table" then return left == right end
    for key, value in pairs(left) do
        if not same_value(value, right[key]) then return false end
    end
    for key in pairs(right) do
        if left[key] == nil then return false end
    end
    return true
end
-- The endpoints the policies name (including trailing '*' prefixes), against every endpoint the scope of those policies admits.
local function compare_admission(label, ids, scope, endpoints)
    local named = {}
    local prefixes = {}
    for _, id in ipairs(ids) do
        local _, policy = declaration(id)
        if policy.effect == "allow" and has(list(policy.actions), "access") then
            for _, resource in ipairs(list(policy.resources)) do
                local prefix = type(resource) == "string" and resource:match("^(.+)%*$") or nil
                if prefix then
                    prefixes[#prefixes + 1] = prefix
                else
                    named[resource] = true
                end
            end
        end
    end
    local function covers(id)
        if named[id] == true then return true end
        for _, prefix in ipairs(prefixes) do
            if id:sub(1, #prefix) == prefix then return true end
        end
        return false
    end
    local actor = security.new_actor("endpoint-policy-test", {})
    local differences = {}
    for _, endpoint in ipairs(endpoints) do
        local id = tostring(endpoint.id)
        local admitted = scope:evaluate(actor, "access", id, nil) == "allow"
        if admitted ~= covers(id) then
            differences[#differences + 1] = (admitted and "admits unnamed " or "refuses named ") .. id
        end
    end
    test.eq(table.concat(differences, "; "), "", label)
end
local function module_policies()
    local policies, err = registry.find({[".kind"] = "security.policy"})
    test.is_nil(err)
    local ids = {}
    for _, entry in ipairs(policies) do
        if (entry.meta or {}).intent == "module_access" then ids[#ids + 1] = tostring(entry.id) end
    end
    test.is_true(#ids > 0, "the composition declares module access policies")
    return ids
end
local function all_endpoints()
    local endpoints, err = registry.find({[".kind"] = "http.endpoint"})
    test.is_nil(err)
    test.is_true(#endpoints > 0, "the composition declares endpoints")
    return endpoints
end

local function define_tests()
    test.describe("Composed member HTTP endpoints", function()
        test.before_all(function() test.not_nil((projection.reconcile())) end)
        test.it("allows the canonical usage tracker without registry mutation or unrelated functions", function()
            for _, id in ipairs({"wippy.usage:usage_tracker_binding", "wippy.usage:usage_tracker",
                "wippy.usage:token_usage_repo", "wippy.usage:target_db"}) do
                test.eq(decision("app.security:user", "registry.get", id), "allow", id)
                test.eq(decision("app.security:user", "registry.update", id), "undefined", id)
                test.eq(decision("app.security:stranger", "registry.get", id), "undefined", id)
            end
            for _, id in ipairs({"wippy.usage:usage_tracker_binding", "wippy.usage:usage_tracker"}) do
                test.eq(decision("app.security:user", "contract.open", id), "allow", id)
            end
            test.eq(decision("app.security:user", "funcs.call", "wippy.usage:usage_tracker"), "allow")
            test.eq(decision("app.security:user", "funcs.call", "wippy.usage:unrelated"), "undefined")
        end)
        test.it("requires listed module authority and retains the Core baseline and retains the Core baseline", function()
            test.eq(decision("app.security:members", "access", "unrelated.catalog:list.endpoint"), "undefined")
            test.eq(decision("app.security:user", "access", "unrelated.catalog:list.endpoint"), "undefined")
            test.eq(decision("app.security:stranger", "access", "unrelated.catalog:list.endpoint"), "undefined")
            -- sol-lanes/identity-guard/answer-decision.md item B: the shared policy
            -- retains its identity and admits only Core member endpoints.
            local baseline = security.new_scope({assert(security.policy("kickside.contract.http:user_endpoint_access"))})
            local actor = security.new_actor("baseline-member", {})
            for _, id in ipairs({"kickside.core.threads.api:list_threads.endpoint", "kickside.core.retention.api:get_thread_retention.endpoint"}) do
                test.eq(baseline:evaluate(actor, "access", id), "allow", id)
            end
            for _, id in ipairs({"unrelated.catalog:list.endpoint", "kickside.core.jobs.api:list.endpoint", "kickside.agents.api:list.endpoint"}) do
                test.eq(baseline:evaluate(actor, "access", id), "undefined", id)
            end
        end)
        test.it("evaluates every composed declaration as member, admin, and stranger", function()
            local member_endpoints = {}
            local policies, policy_err = registry.find({[".kind"] = "security.policy"})
            test.is_nil(policy_err)
            local included = {}
            local function include(id)
                if included[id] then return end
                included[id] = true
                local declaration, err = registry.get(id)
                test.is_nil(err, id)
                local policy = (declaration.data or declaration).policy
                local actions = type(policy.actions) == "string" and {policy.actions} or policy.actions
                if policy.effect == "allow" and has(actions, "access") then
                    local resources = type(policy.resources) == "string" and {policy.resources} or policy.resources
                    for _, resource in ipairs(resources) do member_endpoints[resource] = true end
                end
                for _, child in ipairs((declaration.meta or {}).includes or {}) do include(child) end
            end
            for _, declaration in ipairs(policies) do
                local data = declaration.data or declaration
                if (declaration.meta or {}).intent == "module_access" or has(data.groups, "app.security:user") then
                    include(tostring(declaration.id))
                end
            end
            local entries, err = registry.find({[".kind"] = "http.endpoint"})
            test.is_nil(err)
            local count = 0
            local routes = {}
            for _, entry in ipairs(entries) do
                local id = tostring(entry.id)
                local data = entry.data or entry
                local meta = entry.meta or data.meta or {}
                local product = id:match("^kickside%.") or id:match("^chestor%.") or id:match("^app%.")
                local listed = member_endpoints[id] == true
                local router_data = {}
                if product or listed then
                    -- a router without a namespace is one of the endpoint's own namespace
                    local router_id = meta.router:find(":", 1, true) and meta.router or (id:match("^[^:]+:") .. meta.router)
                    local router, router_err = registry.get(router_id)
                    test.is_nil(router_err, id)
                    test.not_nil(router, id)
                    router_data = router and (router.data or router) or {}
                end
                local authenticated = has(router_data.middleware, "token_auth")
                local member = listed and authenticated
                local firewall = has(router_data.post_middleware, "endpoint_firewall")
                if product then
                    test.eq(firewall, authenticated, "authenticated route without endpoint firewall " .. id)
                    if authenticated and not member then
                        test.eq(decision("app.security:members", "access", id), "undefined", id)
                        test.eq(decision("app.security:admin", "access", id), "allow", id)
                        test.eq(decision("app.security:stranger", "access", id), "undefined", id)
                    end
                end
                if member then
                    count = count + 1
                    test.is_true(firewall, id)
                    test.is_true(authenticated, id)
                    local handler_id = tostring(data.func)
                    if not handler_id:find(":", 1, true) then
                        handler_id = id:match("^(.-):") .. ":" .. handler_id
                    end
                    local handler, handler_err = registry.get(handler_id)
                    test.is_nil(handler_err, id)
                    test.not_nil(handler, id)
                    test.eq(handler.kind, "function.lua", id)
                    local key = tostring(meta.router) .. " " .. data.method .. " " .. data.path
                    test.is_nil(routes[key], key)
                    routes[key] = id
                    test.eq(decision("app.security:members", "access", id), "allow", id)
                    test.eq(decision("app.security:admin", "access", id), "allow", id)
                    test.eq(decision("app.security:stranger", "access", id), "undefined", id)
                end
            end
            local contract, contract_err = registry.get("kickside.contract.http:user_endpoint_access")
            test.is_nil(contract_err)
            test.not_nil(contract)
        end)
        test.it("admits a member to exactly the endpoints the member policies name", function()
            local member, err = execution.scope_from_groups({"app.security:user", "app.security:members"})
            test.is_nil(err)
            local ids = {}
            local seen = {}
            for _, policy in ipairs(member:policies()) do with_included(tostring(policy:id()), ids, seen) end
            test.is_true(#ids > 0, "members hold policies")
            compare_admission("composed member scope", ids, member, all_endpoints())
        end)
        test.it("grants by each module access policy exactly the endpoints it names", function()
            local endpoints = all_endpoints()
            for _, root in ipairs(module_policies()) do
                local ids = with_included(root, {}, {})
                local policies = {}
                for _, id in ipairs(ids) do
                    local policy, err = security.policy(id)
                    test.is_nil(err, id)
                    policies[#policies + 1] = policy
                end
                compare_admission(root, ids, security.new_scope(policies), endpoints)
            end
        end)
        test.it("gives a member of a module without member endpoints no more than its runtime grant", function()
            local http = {}
            for _, endpoint in ipairs(all_endpoints()) do http[tostring(endpoint.id)] = true end
            local checked = 0
            for _, root in ipairs(module_policies()) do
                local runtime_id = root:match("^(.-):") .. ":module_runtime"
                local ids = with_included(root, {}, {})
                local endpoint_free = true
                for _, id in ipairs(ids) do
                    local _, policy = declaration(id)
                    for _, resource in ipairs(list(policy.resources)) do
                        if http[resource] then endpoint_free = false end
                    end
                end
                if endpoint_free and has(ids, runtime_id) then
                    checked = checked + 1
                    local _, own = declaration(root)
                    local _, runtime = declaration(runtime_id)
                    local reads_only = true
                    for _, action in ipairs(list(own.actions)) do
                        if action ~= "registry.get" and action ~= "registry.find" then reads_only = false end
                    end
                    if reads_only then
                        for _, resource in ipairs(list(own.resources)) do
                            test.is_true(has(list(runtime.resources), resource), root .. " " .. resource)
                        end
                    else
                        test.is_true(same_value(own, runtime), root)
                    end
                end
            end
            test.is_true(checked > 0, "a composed module has no member endpoints")
        end)
        test.it("gives members no surface in realtime dispatch", function()
            local entries, err = registry.find({[".ns"] = "kickside.realtime.dispatch"})
            test.is_nil(err)
            test.is_true(#entries > 0, "realtime dispatch is composed")
            for _, entry in ipairs(entries) do
                local id = tostring(entry.id)
                local data = entry.data or entry
                test.is_false(entry.kind == "http.endpoint", id)
                test.is_false((entry.meta or {}).intent == "module_access", id)
                test.is_false(entry.kind == "ns.requirement" and data.default == "kickside.security.groups:members", id)
            end
        end)
        test.it("shows System navigation to signed-in callers through its declared settings capability", function()
            local system = assert(registry.get("app.ui:system"))
            local gate = (system.data or system).access
            test.eq(gate, "kickside.ui.api:list_settings_tabs.endpoint")
            for _, group in ipairs({"app.security:user", "app.security:members", "app.security:admin"}) do
                test.eq(decision(group, "registry.get", "app.ui:system"), "allow", group)
                test.eq(decision(group, "access", gate), "allow", group)
            end
            test.eq(decision("app.security:stranger", "registry.get", "app.ui:system"), "undefined")
            test.eq(decision("app.security:stranger", "access", gate), "undefined")
            test.eq(decision("app.security:user", "access", "kickside.users.api:list_users.endpoint"), "undefined")
        end)
        test.it("lets account creators discover the declared new-account memberships", function()
            for _, id in ipairs({"app.composition:default_member_enrollment", "app.composition:core_member_enrollment"}) do
                test.eq(decision("app.security:user", "registry.get", id), "allow", id)
            end
            test.eq(decision("app.security:user", "registry.get", "app.composition:core_access"), "undefined")
        end)
        test.it("keeps host administration outside member admission", function()
            for _, id in ipairs({"kickside.ui.api:set_config.endpoint", "kickside.users.api:list_users.endpoint", "kickside.core.projections.api:register_projection.endpoint", "kickside.security.api:list_roles.endpoint", "kickside.settings.api:list_settings.endpoint", "kickside.hub.instruments:requirement_resolution.endpoint", "kickside.sso.api:list_admin_providers.endpoint", "kickside.crm.api:create.endpoint", "kickside.crm.api:schema.apply.endpoint"}) do
                test.eq(decision("app.security:members", "access", id), "undefined", id)
                test.eq(decision("app.security:admin", "access", id), "allow", id)
                test.eq(decision("app.security:stranger", "access", id), "undefined", id)
            end
        end)
        test.it("binds every product user_security_scope requirement to a non-empty members default", function()
            local entries, err = registry.find({[".kind"] = "ns.requirement"})
            test.is_nil(err)
            local checked = 0
            for _, entry in ipairs(entries or {}) do
                local id = tostring(entry.id)
                local product = id:match("^kickside%.") or id:match("^chestor%.") or id:match("^app%.")
                if product and id:match(":user_security_scope$") then
                    checked = checked + 1
                    local data = entry.data or entry
                    local meta = entry.meta or data.meta or {}
                    test.eq(meta.value_kind, "security.scope", id)
                    test.eq(data.default, "kickside.security.groups:members", id)
                    local group_targets = 0
                    for _, target in ipairs(data.targets or {}) do
                        if tostring(target.path or ""):match("%.groups%s*%+=$") then
                            group_targets = group_targets + 1
                            local target_entry, target_err = registry.get(target.entry)
                            test.is_nil(target_err, id .. " -> " .. tostring(target.entry))
                            test.not_nil(target_entry, id .. " -> " .. tostring(target.entry))
                            local groups = (target_entry.data or {}).groups
                            test.is_true(type(groups) == "table" and #groups > 0,
                                id .. " -> " .. tostring(target.entry) .. " has empty groups")
                        end
                    end
                    test.is_true(group_targets > 0, id .. " declares no .groups += target")
                end
            end
            test.is_true(checked > 0, "expected at least one product user_security_scope requirement")
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return {run = function(options) return run_cases(options) end}
