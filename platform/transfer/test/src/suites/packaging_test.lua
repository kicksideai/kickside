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
            local policy_data = (policy_entry :: PolicyEntry).data or (policy_entry :: PolicyData)
            local rule = policy_data and policy_data.policy or nil
            test.not_nil(rule)
            local has_storage = false
            for _, res in ipairs((rule and rule.resources) or {}) do
                if res == storage_id then has_storage = true end
            end
            test.is_true(has_storage, "scratch_storage_access must include bound scratch storage id")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
