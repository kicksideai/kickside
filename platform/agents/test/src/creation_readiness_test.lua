-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")
local readiness = require("readiness")

local function check(model: string, restriction: string?): any
    local policies = { assert(security.policy("app.creation_readiness:allow_all")) }
    if restriction then policies[#policies + 1] = assert(security.policy(restriction)) end
    local answer, err = funcs.new():with_actor(security.new_actor("readiness-person", {}))
        :with_scope(security.new_scope(policies)):call("app.creation_readiness:probe", model)
    test.is_nil(err, tostring(err))
    return answer
end

local function define_tests()
    test.describe("agent creation readiness", function()
        test.it("answers yes when the person may create agents and the model resolves to an available card", function()
            local answer = check("class:checkpoint-small")
            test.is_true(answer.can_create)
            test.is_nil(answer.reason)
        end)
        test.it("answers that a model is required when the model resolves to no card", function()
            local answer = check("class:no-model-fixture")
            test.is_false(answer.can_create)
            test.eq(answer.reason, readiness.REASON.MODEL_REQUIRED)
        end)
        test.it("answers that creation is not permitted to a person without access to agent creation", function()
            for _, model in ipairs({"class:checkpoint-small", "class:no-model-fixture"}) do
                local answer = check(model, "app.creation_readiness:no_agent_creation")
                test.is_false(answer.can_create)
                test.eq(answer.reason, readiness.REASON.NOT_PERMITTED)
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
