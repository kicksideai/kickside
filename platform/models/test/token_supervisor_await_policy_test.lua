-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")

local function define_tests()
    test.describe("token supervisor await policy test", function()
        test.it("attaches the migration module's caller policy", function()
            local entry, err = registry.get("kickside.models.providers.google_vertex:vertex_token_supervisor")
            test.is_nil(err)
            local attached = false
            for _, policy_id in ipairs(entry.data.security.policies or {}) do
                if policy_id == "wippy.migration:await_caller" then attached = true end
            end
            test.is_true(attached)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
