local test = require("test")
local registry = require("registry")
local security = require("security")
local capabilities = require("drive_capabilities")
local function define_tests()
    test.describe("Module access composition", function()
        test.it("requires the selected engine's path display and compatible dependencies", function()
            local missing = ""
            local registry_stub = {get = function(id) return id ~= missing and {} or nil end}
            local components = {ACCESS = {WRITE = 2}, get_context_snapshot = function() end}
            local kb_type = "wiki"
            local binding = "fixture:shared_binding"
            local deps = {
                get_kb = function(id, mask)
                    test.eq(id, "kb")
                    test.eq(mask, 2)
                    return {impl_id = binding, meta = {kb_type = kb_type}}
                end,
                resolve_engine = function(kind)
                    return {impl_id = binding, displays_relative_paths = kind == "wiki"}
                end,
                engine_by_impl = function()
                    return nil
                end,
            }
            test.is_true(capabilities.recursive(registry_stub, components, "kb", deps))
            for _, id in ipairs({"kickside.uploads:attachment_relative_path_capability",
                "kickside.automation:config_revision_capability", "kickside.sync:confirm_subfolder_removal_capability"}) do
                missing = id
                test.is_false(capabilities.recursive(registry_stub, components, "kb", deps))
            end
            missing = ""
            kb_type = "document"
            test.is_false(capabilities.recursive(registry_stub, components, "kb", deps))
            kb_type = "wiki"
            components.get_context_snapshot = nil
            test.is_false(capabilities.recursive(registry_stub, components, "kb", deps))
        end)
        test.it("permits the Drive availability check to read only its capability markers", function()
            local policy, err = security.policy("kickside.knowledge.api:drive_folder_access")
            test.is_nil(err); test.not_nil(policy)
            local actor = security.new_actor("drive-capability-check", {})
            for _, id in ipairs({"kickside.uploads:attachment_relative_path_capability",
                "kickside.automation:config_revision_capability", "kickside.sync:confirm_subfolder_removal_capability"}) do
                test.eq(policy:evaluate(actor, "registry.get", id), "allow", id)
                test.eq(policy:evaluate(actor, "registry.get", id .. ".other"), "undefined", id)
            end
        end)
        test.it("admits exactly the listed endpoint identities", function()
            local policy_id = "kickside.knowledge.security:module_access"
            local declaration, declaration_err = registry.get(policy_id)
            test.is_nil(declaration_err)
            test.not_nil(declaration)
            test.is_nil(declaration.data.policy.conditions)
            local expected = {
                ["kickside.knowledge.api:ask.endpoint"] = true,
                ["kickside.knowledge.api:browse_drive_folders.endpoint"] = true,
                ["kickside.knowledge.api:resolve_drive_item.endpoint"] = true,
                ["kickside.knowledge.api:create_kb.endpoint"] = true,
                ["kickside.knowledge.api:delete_content.endpoint"] = true,
                ["kickside.knowledge.api:delete_kb.endpoint"] = true,
                ["kickside.knowledge.api:drive_folder_availability.endpoint"] = true,
                ["kickside.knowledge.api:get_kb.endpoint"] = true,
                ["kickside.knowledge.api:ingest_content.endpoint"] = true,
                ["kickside.knowledge.api:ingest_existing_upload.endpoint"] = true,
                ["kickside.knowledge.api:list_embedding_models.endpoint"] = true,
                ["kickside.knowledge.api:list_engines.endpoint"] = true,
                ["kickside.knowledge.api:list_kb.endpoint"] = true,
                ["kickside.knowledge.api:organize.endpoint"] = true,
                ["kickside.knowledge.api:retry_source.endpoint"] = true,
                ["kickside.knowledge.api:search.endpoint"] = true,
                ["kickside.knowledge.api:update_kb.endpoint"] = true,
                ["kickside.knowledge.api:upload_token.endpoint"] = true,
            }
            local listed = {}
            for _, id in ipairs(declaration.data.policy.resources) do
                test.is_true(expected[id] == true, id)
                test.is_nil(listed[id], id)
                listed[id] = true
                local entry, err = registry.get(id)
                test.is_nil(err, id)
                test.not_nil(entry, id)
                test.eq(entry.kind, "http.endpoint", id)
            end
            for id in pairs(expected) do test.is_true(listed[id] == true, id) end
            local policy, policy_err = security.policy(policy_id)
            test.is_nil(policy_err)
            local actor = security.new_actor("listed-endpoint-member", {})
            local endpoints, find_err = registry.find({[".kind"] = "http.endpoint"})
            test.is_nil(find_err)
            for _, entry in ipairs(endpoints) do
                local id = tostring(entry.id)
                test.eq(policy:evaluate(actor, "access", id), expected[id] and "allow" or "undefined", id)
            end
            for id in pairs(expected) do
                test.eq(policy:evaluate(actor, "access", id .. ".unlisted"), "undefined", id)
            end
        end)
        test.it("declares a compatible platform Members default for every member requirement", function()
            for _, id in ipairs({"kickside.knowledge.security:user_security_scope"}) do
                local requirement, err = registry.get(id)
                test.is_nil(err, id)
                test.not_nil(requirement, id)
                test.eq(requirement.meta.value_kind, "security.scope", id)
                test.eq(requirement.data.default, "kickside.security.groups:members", id)
            end
        end)
        test.it("admits owned member endpoints and rejects other modules", function()
            local policy, err = security.policy("kickside.knowledge.security:module_access")
            test.is_nil(err)
            test.not_nil(policy)
            local actor = security.new_actor("module-member", {})
            for _, id in ipairs({
                "kickside.knowledge.api:list_kb.endpoint",
                "kickside.knowledge.api:list_engines.endpoint",
                "kickside.knowledge.api:create_kb.endpoint",
                "kickside.knowledge.api:get_kb.endpoint",
                "kickside.knowledge.api:drive_folder_availability.endpoint",
                "kickside.knowledge.api:browse_drive_folders.endpoint",
                "kickside.knowledge.api:resolve_drive_item.endpoint",
                "kickside.knowledge.api:delete_kb.endpoint",
                "kickside.knowledge.api:update_kb.endpoint",
                "kickside.knowledge.api:upload_token.endpoint",
                "kickside.knowledge.api:ingest_content.endpoint",
                "kickside.knowledge.api:delete_content.endpoint",
                "kickside.knowledge.api:ingest_existing_upload.endpoint",
                "kickside.knowledge.api:retry_source.endpoint",
                "kickside.knowledge.api:search.endpoint",
                "kickside.knowledge.api:ask.endpoint",
                "kickside.knowledge.api:list_embedding_models.endpoint",
                "kickside.knowledge.api:organize.endpoint",
            }) do
                test.not_nil(registry.get(id), id)
                test.eq(policy:evaluate(actor, "access", id), "allow", id)
                test.eq(policy:evaluate(actor, "access", (id .. ".unlisted")), "undefined", id)
                test.eq(policy:evaluate(actor, "funcs.call", id), "undefined", id)
            end
            for _, id in ipairs({ "unrelated.module:list.endpoint", "kickside.knowledge_extension:list.endpoint" }) do
                test.eq(policy:evaluate(actor, "access", id), "undefined", id)
            end
        end)
        test.it("includes module discovery without an application blanket grant", function()
            local policies, seen = {}, {}
            local function include(id)
                if seen[id] then return end
                seen[id] = true
                local entry, entry_err = registry.get(id)
                test.is_nil(entry_err, id)
                test.not_nil(entry, id)
                local policy, policy_err = security.policy(id)
                test.is_nil(policy_err, id)
                policies[#policies + 1] = policy
                for _, child in ipairs(entry.meta.includes or {}) do include(child) end
            end
            include("kickside.knowledge.security:module_access")
            local declaration = registry.get("kickside.knowledge.security:module_access")
            test.is_true(type(declaration.meta.title) == "string" and declaration.meta.title ~= "")
            test.eq(declaration.meta.intent, "module_access")
            test.eq(declaration.meta.surface, "kickside.knowledge")
            test.is_true(declaration.meta.private ~= true)
            local scope, scope_err = security.new_scope(policies)
            test.is_nil(scope_err)
            local actor = security.new_actor("module-member", {})
            test.eq(scope:evaluate(actor, "registry.get", "kickside.knowledge:knowledge_view"), "allow")
            for _, action in ipairs({ "access", "registry.get", "funcs.call" }) do
                test.eq(scope:evaluate(actor, action, "unrelated.module:list.endpoint"), "undefined", action)
            end
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
