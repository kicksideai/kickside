-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local security = require("security")
local store = require("scope_store")
local projection = require("scope_projection")
local source_scope = require("source_scope")
local scope_writer = require("scope_writer")
local trigger_reconcile = require("trigger_reconcile")
local consts = require("security_consts")

local MEMBERS = "kickside.security.groups:members"

local function apply_changes(mutate: (any) -> ())
    local snap, snap_err = registry.snapshot()
    test.is_nil(snap_err, tostring(snap_err))
    local changes = assert(snap):changes()
    mutate(changes)
    local _, apply_err = changes:apply()
    test.is_nil(apply_err, tostring(apply_err))
end

local function define_tests()
    test.describe("scope composition respects security.scope requirements", function()
        local projector: any = nil
        local original_version: any = nil
        local created_slugs: { string } = {}

        test.before_all(function()
            projector = scope_writer.start_projector()
        end)

        test.after_all(function()
            scope_writer.stop_projector(projector)
        end)

        local function create_entries(entries: { any })
            apply_changes(function(changes)
                for _, entry in ipairs(entries) do
                    changes:create(entry)
                end
            end)
        end

        test.before_each(function()
            original_version = assert(registry.current_version())
        end)

        test.after_each(function()
            for _, slug in ipairs(created_slugs) do
                store.delete(slug)
            end
            created_slugs = {}
            if original_version ~= nil then
                test.is_true(assert(registry.apply_version(original_version)))
                original_version = nil
                test.not_nil((trigger_reconcile.trigger()))
            end
        end)

        test.it("excludes module_access and its includes from members when user_security_scope targets a restricted group", function()
            local restricted = "app:req_self_restricted"
            create_entries({
                {
                    id = "app:req_self_module_access",
                    kind = "security.policy",
                    meta = { intent = "module_access", includes = { "app:req_self_runtime", "app:req_self_endpoint_access" } },
                    data = {
                        groups = { restricted },
                        policy = { actions = "registry.get", resources = "req.self:meta", effect = "allow" },
                    },
                },
                {
                    id = "app:req_self_runtime",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { restricted },
                        policy = { actions = "funcs.call", resources = "req.self:fn", effect = "allow" },
                    },
                },
                {
                    id = "app:req_self_endpoint_access",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { restricted },
                        policy = { actions = "access", resources = "req.self:item.endpoint", effect = "allow" },
                    },
                },
                {
                    id = "app:req_self_user_security_scope",
                    kind = "ns.requirement",
                    meta = { value_kind = "security.scope" },
                    data = {
                        default = MEMBERS,
                        targets = {
                            { entry = "app:req_self_module_access", path = ".groups +=" },
                            { entry = "app:req_self_runtime", path = ".groups +=" },
                            { entry = "app:req_self_endpoint_access", path = ".groups +=" },
                        },
                    },
                },
            })

            local stats, rec_err = trigger_reconcile.trigger()
            test.is_nil(rec_err, tostring(rec_err))
            test.not_nil(stats)

            local actor = assert(security.new_actor("member-self", {}))
            local members_scope = assert(source_scope.resolve(MEMBERS))
            test.eq(members_scope:evaluate(actor, "registry.get", "req.self:meta"), "undefined")
            test.eq(members_scope:evaluate(actor, "funcs.call", "req.self:fn"), "undefined")
            test.eq(members_scope:evaluate(actor, "access", "req.self:item.endpoint"), "undefined")

            local projected_members = assert(security.named_scope(MEMBERS))
            test.eq(projected_members:evaluate(actor, "access", "req.self:item.endpoint"), "undefined")

            local restricted_scope = assert(source_scope.resolve(restricted))
            test.eq(restricted_scope:evaluate(actor, "registry.get", "req.self:meta"), "allow")
            test.eq(restricted_scope:evaluate(actor, "funcs.call", "req.self:fn"), "allow")
            test.eq(restricted_scope:evaluate(actor, "access", "req.self:item.endpoint"), "allow")
        end)

        test.it("excludes restricted included endpoint policies on every walk depth while keeping untargeted siblings", function()
            local restricted = "app:req_inc_restricted"
            create_entries({
                {
                    id = "app:req_inc_module_access",
                    kind = "security.policy",
                    meta = {
                        intent = "module_access",
                        includes = { "app:req_inc_runtime", "app:req_inc_endpoint_access", "app:req_inc_helper" },
                    },
                    data = {
                        policy = { actions = "registry.get", resources = "req.inc:meta", effect = "allow" },
                    },
                },
                {
                    id = "app:req_inc_runtime",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        policy = { actions = "funcs.call", resources = "req.inc:fn", effect = "allow" },
                    },
                },
                {
                    id = "app:req_inc_endpoint_access",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { restricted },
                        policy = { actions = "access", resources = "req.inc:write.endpoint", effect = "allow" },
                    },
                },
                {
                    id = "app:req_inc_helper",
                    kind = "security.policy",
                    meta = { private = true, includes = { "app:req_inc_nested_endpoint" } },
                    data = {
                        policy = { actions = "registry.find", resources = "req.inc:helper", effect = "allow" },
                    },
                },
                {
                    id = "app:req_inc_nested_endpoint",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { restricted },
                        policy = { actions = "access", resources = "req.inc:nested.endpoint", effect = "allow" },
                    },
                },
                {
                    id = "app:req_inc_user_security_scope",
                    kind = "ns.requirement",
                    meta = { value_kind = "security.scope" },
                    data = {
                        default = MEMBERS,
                        targets = {
                            { entry = "app:req_inc_endpoint_access", path = ".groups +=" },
                            { entry = "app:req_inc_nested_endpoint", path = ".groups +=" },
                        },
                    },
                },
            })

            local stats, rec_err = trigger_reconcile.trigger()
            test.is_nil(rec_err, tostring(rec_err))
            test.not_nil(stats)

            local actor = assert(security.new_actor("member-inc", {}))
            local members_scope = assert(source_scope.resolve(MEMBERS))
            test.eq(members_scope:evaluate(actor, "registry.get", "req.inc:meta"), "allow")
            test.eq(members_scope:evaluate(actor, "funcs.call", "req.inc:fn"), "allow")
            test.eq(members_scope:evaluate(actor, "registry.find", "req.inc:helper"), "allow")
            test.eq(members_scope:evaluate(actor, "access", "req.inc:write.endpoint"), "undefined")
            test.eq(members_scope:evaluate(actor, "access", "req.inc:nested.endpoint"), "undefined")

            local projected_members = assert(security.named_scope(MEMBERS))
            test.eq(projected_members:evaluate(actor, "access", "req.inc:write.endpoint"), "undefined")
            test.eq(projected_members:evaluate(actor, "access", "req.inc:nested.endpoint"), "undefined")

            local restricted_scope = assert(source_scope.resolve(restricted))
            test.eq(restricted_scope:evaluate(actor, "access", "req.inc:write.endpoint"), "allow")
            test.eq(restricted_scope:evaluate(actor, "access", "req.inc:nested.endpoint"), "allow")
        end)

        test.it("plans restricted module installs without binding restricted endpoints into members", function()
            local restricted = "app:req_plan_restricted"
            local planned_entries = {
                {
                    id = "app:req_plan_module_access",
                    kind = "security.policy",
                    meta = { intent = "module_access", includes = { "app:req_plan_endpoint_access" } },
                    data = {
                        policy = { actions = "registry.get", resources = "req.plan:meta", effect = "allow" },
                    },
                },
                {
                    id = "app:req_plan_endpoint_access",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { restricted },
                        policy = { actions = "access", resources = "req.plan:item.endpoint", effect = "allow" },
                    },
                },
                {
                    id = "app:req_plan_user_security_scope",
                    kind = "ns.requirement",
                    meta = { value_kind = "security.scope" },
                    data = {
                        default = MEMBERS,
                        targets = {
                            { entry = "app:req_plan_endpoint_access", path = ".groups +=" },
                        },
                    },
                },
            }
            local ops = {}
            for _, entry in ipairs(planned_entries) do
                ops[#ops + 1] = { op = "create", entry = entry }
            end
            local planned, plan_err = projection.plan(ops)
            test.is_nil(plan_err)
            test.not_nil(planned)
            for _, op in ipairs(planned.ops or {}) do
                local entry = op.entry
                if type(entry) == "table" and type(entry.meta) == "table"
                    and entry.meta.scope_projection_policy == "app:req_plan_endpoint_access" then
                    for _, group in ipairs((entry.data or {}).groups or {}) do
                        test.neq(group, MEMBERS, "planned binding must not grant restricted endpoint to members")
                    end
                end
            end
        end)

        test.it("still grants members when user_security_scope targets an inherited base group or members itself", function()
            local inherited = "app:req_inherited_base"
            create_entries({
                {
                    id = "app:req_inherited_composition",
                    kind = "registry.entry",
                    meta = { type = "kickside.security.group_composition" },
                    data = { group_id = MEMBERS, groups = { inherited } },
                },
                {
                    id = "app:req_inherited_module_access",
                    kind = "security.policy",
                    meta = { intent = "module_access", includes = { "app:req_inherited_endpoint" } },
                    data = {
                        groups = { inherited },
                        policy = { actions = "registry.get", resources = "req.inherited:meta", effect = "allow" },
                    },
                },
                {
                    id = "app:req_inherited_endpoint",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { inherited },
                        policy = { actions = "access", resources = "req.inherited:item.endpoint", effect = "allow" },
                    },
                },
                {
                    id = "app:req_inherited_scope_req",
                    kind = "ns.requirement",
                    meta = { value_kind = "security.scope" },
                    data = {
                        default = MEMBERS,
                        targets = {
                            { entry = "app:req_inherited_module_access", path = ".groups +=" },
                            { entry = "app:req_inherited_endpoint", path = ".groups +=" },
                        },
                    },
                },
                {
                    id = "app:req_default_module_access",
                    kind = "security.policy",
                    meta = { intent = "module_access", includes = { "app:req_default_endpoint" } },
                    data = {
                        policy = { actions = "registry.get", resources = "req.default:meta", effect = "allow" },
                    },
                },
                {
                    id = "app:req_default_endpoint",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { MEMBERS },
                        policy = { actions = "access", resources = "req.default:item.endpoint", effect = "allow" },
                    },
                },
                {
                    id = "app:req_default_scope_req",
                    kind = "ns.requirement",
                    meta = { value_kind = "security.scope" },
                    data = {
                        default = MEMBERS,
                        targets = {
                            { entry = "req_default_endpoint", path = ".groups +=" },
                        },
                    },
                },
            })

            local stats, rec_err = trigger_reconcile.trigger()
            test.is_nil(rec_err, tostring(rec_err))
            test.not_nil(stats)
            local actor = assert(security.new_actor("member-inherited", {}))
            local members_scope = assert(source_scope.resolve(MEMBERS))
            test.eq(members_scope:evaluate(actor, "registry.get", "req.inherited:meta"), "allow")
            test.eq(members_scope:evaluate(actor, "access", "req.inherited:item.endpoint"), "allow")
            test.eq(members_scope:evaluate(actor, "access", "req.default:item.endpoint"), "allow")

            local projected_members = assert(security.named_scope(MEMBERS))
            test.eq(projected_members:evaluate(actor, "registry.get", "req.inherited:meta"), "allow")
            test.eq(projected_members:evaluate(actor, "access", "req.inherited:item.endpoint"), "allow")
            test.eq(projected_members:evaluate(actor, "access", "req.default:item.endpoint"), "allow")
        end)

        test.it("preserves explicit custom roles, explicit group compositions, and untargeted static-group policies", function()
            local restricted = "app:req_explicit_restricted"
            local explicit_group = "app:req_explicit_bot"
            local custom_slug = "req_explicit_custom_role"
            create_entries({
                {
                    id = "app:req_explicit_module_access",
                    kind = "security.policy",
                    meta = { intent = "module_access", includes = { "app:req_explicit_endpoint" } },
                    data = {
                        groups = { restricted },
                        policy = { actions = "registry.get", resources = "req.explicit:meta", effect = "allow" },
                    },
                },
                {
                    id = "app:req_explicit_endpoint",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { restricted },
                        policy = { actions = "access", resources = "req.explicit:item.endpoint", effect = "allow" },
                    },
                },
                {
                    id = "app:req_explicit_scope_req",
                    kind = "ns.requirement",
                    meta = { value_kind = "security.scope" },
                    data = {
                        default = MEMBERS,
                        targets = {
                            { entry = "app:req_explicit_module_access", path = ".groups +=" },
                            { entry = "app:req_explicit_endpoint", path = ".groups +=" },
                        },
                    },
                },
                {
                    id = "app:req_explicit_composition",
                    kind = "registry.entry",
                    meta = { type = "kickside.security.group_composition" },
                    data = { group_id = explicit_group, policies = { "app:req_explicit_module_access" } },
                },
                {
                    id = "app:req_static_module_access",
                    kind = "security.policy",
                    meta = { intent = "module_access", includes = { "app:req_static_runtime" } },
                    data = {
                        policy = { actions = "registry.get", resources = "req.static:meta", effect = "allow" },
                    },
                },
                {
                    id = "app:req_static_runtime",
                    kind = "security.policy",
                    meta = { private = true },
                    data = {
                        groups = { "app:req_static_consumer" },
                        policy = { actions = "funcs.call", resources = "req.static:fn", effect = "allow" },
                    },
                },
            })

            local row, upsert_err = store.upsert({
                slug = custom_slug,
                label = "Explicit custom role",
                policies = { "app:req_explicit_module_access" },
            }, "tester")
            test.is_nil(upsert_err)
            test.not_nil(row)
            created_slugs[#created_slugs + 1] = custom_slug

            local stats, rec_err = trigger_reconcile.trigger()
            test.is_nil(rec_err, tostring(rec_err))
            test.not_nil(stats)
            local actor = assert(security.new_actor("explicit-actor", {}))

            -- Dynamic members_composition excludes the restricted policy, but keeps untargeted static-group runtime.
            local members_scope = assert(source_scope.resolve(MEMBERS))
            test.eq(members_scope:evaluate(actor, "access", "req.explicit:item.endpoint"), "undefined")
            test.eq(members_scope:evaluate(actor, "funcs.call", "req.static:fn"), "allow")

            -- Explicit custom DB role still expands meta.includes.
            local custom_scope = assert(source_scope.resolve(consts.CUSTOM_SCOPE_NS .. ":" .. custom_slug))
            test.eq(custom_scope:evaluate(actor, "registry.get", "req.explicit:meta"), "allow")
            test.eq(custom_scope:evaluate(actor, "access", "req.explicit:item.endpoint"), "allow")

            -- Explicit group_composition.policies still expands meta.includes.
            local bot_scope = assert(source_scope.resolve(explicit_group))
            test.eq(bot_scope:evaluate(actor, "registry.get", "req.explicit:meta"), "allow")
            test.eq(bot_scope:evaluate(actor, "access", "req.explicit:item.endpoint"), "allow")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
