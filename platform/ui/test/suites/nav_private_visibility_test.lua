-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local provider = require("provider")
local stub = require("stub")

local function define_tests()
    test.describe("registry_nav_provider visibility gating", function()
        test.it("skips visible_when_any discovery for private entries and caches across items and categories", function()
            stub.reset()
            local result, err = provider.list({})
            test.is_nil(err)
            test.not_nil(result)
            test.eq(#result.items, 1)
            test.eq(result.items[1].id, "fixture:public")
            test.eq(#result.categories, 1)
            test.eq(result.categories[1].key, "shared")
            local shared_calls = 0
            for _, called in ipairs(stub.calls) do
                test.neq(called, "ui.private_target")
                if called == "ui.shared_target" then shared_calls = shared_calls + 1 end
            end
            test.eq(shared_calls, 1)
        end)
    end)
end

return {run = test.run_cases(define_tests)}
