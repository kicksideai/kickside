local test = require("test")
local readiness = require("readiness")

local function define_tests()
    test.describe("agent creation readiness", function()
        test.it("answers yes when the model resolves to an available card", function()
            local answer, err = readiness.check("class:checkpoint-small")
            test.is_nil(err)
            test.is_true(answer.can_create)
            test.is_nil(answer.reason)
        end)
        test.it("answers that a model is required when the model resolves to no card", function()
            local answer, err = readiness.check("class:no-model-fixture")
            test.is_nil(err)
            test.is_false(answer.can_create)
            test.eq(answer.reason, readiness.MODEL_REQUIRED)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
