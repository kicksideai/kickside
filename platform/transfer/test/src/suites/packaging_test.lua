local test = require("test")
local registry = require("registry")
local consts = require("consts")

type RequirementTarget = { entry: string?, path: string? }
type Requirement = { targets: { RequirementTarget }? }
type RequirementEntry = { data: Requirement? }
type StorageConfig = { storage_id: string? }
type StorageConfigEntry = { data: StorageConfig? }
type PolicyRule = { resources: { string }?, actions: { string }? }
type PolicyData = { policy: PolicyRule? }
type PolicyEntry = { data: PolicyData? }

local SCRATCH_POLICY = "kickside.transfer.security:scratch_storage_access"

local function define_tests()
    test.describe("transfer packaging", function()
        test.it("routes scratch storage through the module config and scratch storage policy", function()
            local requirement = registry.get("kickside.transfer:scratch_storage")
            test.not_nil(requirement)
            local requirement_data = (requirement :: RequirementEntry).data or (requirement :: Requirement)
            local targets = requirement_data.targets or {}
            test.eq(#targets, 2)
            local by_entry: { [string]: string } = {}
            for _, target in ipairs(targets) do
                test.not_nil(target.entry)
                test.not_nil(target.path)
                if target.entry and target.path then
                    by_entry[target.entry] = target.path
                end
            end
            test.eq(by_entry[consts.STORAGE_CONFIG], ".storage_id")
            test.eq(by_entry[SCRATCH_POLICY], ".policy.resources +=")

            local config = registry.get(consts.STORAGE_CONFIG)
            test.not_nil(config)
            local config_data = (config :: StorageConfigEntry).data or (config :: StorageConfig)
            local storage_id = config_data.storage_id
            test.is_true(type(storage_id) == "string" and storage_id ~= "")
            test.not_nil((registry.get(storage_id)))

            test.eq(consts.scratch_storage(), storage_id)

            local policy_entry = registry.get(SCRATCH_POLICY)
            test.not_nil(policy_entry)
            local policy_meta = (policy_entry :: any).meta or {}
            test.is_true(policy_meta.private == true, "scratch_storage_access must be private")
            test.is_true(policy_meta.service_only == true, "scratch_storage_access must be service_only")
            local policy_data = (policy_entry :: PolicyEntry).data or (policy_entry :: PolicyData)
            local groups = (policy_data :: any).groups
            test.is_true(groups == nil or #groups == 0, "scratch_storage_access must not belong to any user group")
            local rule = policy_data and policy_data.policy or nil
            test.not_nil(rule)
            local has_storage = false
            for _, res in ipairs((rule and rule.resources) or {}) do
                if res == storage_id then has_storage = true end
            end
            test.is_true(has_storage, "scratch_storage_access must include bound scratch storage id")

            -- user_security_scope must NOT bind scratch_storage_access to member groups.
            local user_scope_req = registry.get("kickside.transfer.security:user_security_scope")
            test.not_nil(user_scope_req)
            local user_scope_data = (user_scope_req :: RequirementEntry).data or (user_scope_req :: Requirement)
            for _, target in ipairs(user_scope_data.targets or {}) do
                test.is_true(target.entry ~= SCRATCH_POLICY, "user_security_scope must not target service_only scratch_storage_access")
            end

            -- ONLY export/import HTTP handlers may attach scratch_storage_access (without overriding
            -- the caller actor); list_exportable and upload_import_stage MUST NOT attach it.
            local function has_policy(entry_id: string, policy_id: string): (boolean, any)
                local entry = registry.get(entry_id)
                test.not_nil(entry, entry_id)
                local data = (entry :: any).data or entry
                local sec = data.security or {}
                for _, p in ipairs(sec.policies or {}) do
                    if p == policy_id then return true, sec.actor end
                end
                return false, sec.actor
            end
            for _, id in ipairs({
                "kickside.transfer.api:export",
                "kickside.transfer.api:import",
            }) do
                local attached, actor_override = has_policy(id, SCRATCH_POLICY)
                test.is_true(attached, id .. " must attach " .. SCRATCH_POLICY)
                test.is_nil(actor_override, id .. " must preserve caller actor")
            end
            for _, id in ipairs({
                "kickside.transfer.api:list_exportable",
                "kickside.transfer:upload_import_stage",
            }) do
                local attached = has_policy(id, SCRATCH_POLICY)
                test.is_false(attached, id .. " must not attach scratch_storage_access")
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
