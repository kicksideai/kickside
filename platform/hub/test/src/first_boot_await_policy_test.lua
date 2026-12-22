-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")

local function define_tests()
    test.describe("first boot await policy test", function()
        test.it("attaches the migration module's caller policy and step runner policy", function()
            local entry, err = registry.get("kickside.hub.first_boot:service")
            test.is_nil(err)
            local policies: { [string]: boolean } = {}
            for _, policy_id in ipairs(entry.data.lifecycle.security.policies or {}) do
                policies[policy_id] = true
            end
            test.is_true(policies["wippy.migration:await_caller"])
            test.is_true(policies["kickside.hub.first_boot:step_call"])
        end)
    end)
end

return { run = test.run_cases(define_tests) }
