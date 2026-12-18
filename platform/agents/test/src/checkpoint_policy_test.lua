local test = require("test")
local policy = require("policy")
local curator = require("curator")
local json = require("json")
local function define_tests()
    test.describe("model window checkpoint policy", function()
        test.it("reserves the completed and next outputs plus a safety margin", function()
            local spec, err = policy.apply({model = "checkpoint-small-model", max_tokens = 8000})
            test.is_nil(err)
            test.eq(spec.agent_options.checkpoint.token_threshold, 15091)
        end)
        test.it("retains the requested budget and reserves the model's effective output", function()
            local spec, err = policy.apply({model = "checkpoint-small-model", max_tokens = 100000})
            test.is_nil(err)
            test.eq(spec.max_tokens, 100000)
            test.eq(spec.agent_options.checkpoint.token_threshold, 15091)
        end)
        test.it("retains the published session checkpoint cap", function()
            local spec, err = policy.apply({model = "checkpoint-policy-model", max_tokens = 8000})
            test.is_nil(err)
            test.eq(spec.agent_options.checkpoint.token_threshold, 50000,
                "the model ceiling must not raise the harness's declared session cap")
        end)
        -- threshold = (window - 2 * output) minus a 10 percent margin, for a 512-token output
        local windows = {
            {window = 8192, derived = 6451},
            {window = 32768, derived = 28569},
            {window = 131072, derived = 117043},
            {window = 262144, derived = 235008},
        }
        for _, row in ipairs(windows) do
            test.it("derives the checkpoint threshold for a " .. row.window .. "-token window", function()
                local model = "checkpoint-window-" .. row.window
                local spec, err = policy.apply({model = model, max_tokens = 512})
                test.is_nil(err)
                test.eq(spec.agent_options.checkpoint.token_threshold, math.min(row.derived, 50000),
                    "the derived threshold is capped by the published session cap")
                local lowered = policy.apply({model = model, max_tokens = 512, agent_options = {checkpoint = {token_threshold = 2000}}})
                test.eq(lowered.agent_options.checkpoint.token_threshold, 2000, "a lower configured threshold is retained")
                local trait = policy.apply({model = model, max_tokens = 512, agent_options = {checkpoint = {token_threshold = 64000}}})
                test.eq(trait.agent_options.checkpoint.token_threshold, math.min(row.derived, 64000),
                    "the model window bounds a larger configured threshold")
            end)
        end
        test.it("keeps master context depth stable across repeated seeding", function()
            local traits = {{id = "kickside.agents.traits:trait_master", context = {namespaces = {"test"}}}}
            traits = curator.seed(traits, "agent:test")
            local baseline = #json.encode(traits)
            for _ = 1, 10 do traits = curator.seed(traits, "agent:test") end
            test.eq(#json.encode(traits), baseline)
            test.eq(traits[1].context.trait_contexts[traits[1].id].base_traits, nil)
        end)
        test.it("surfaces model selection errors without deriving a constant threshold", function()
            local spec, err = policy.apply({model = "unregistered-checkpoint-policy-model"})
            test.is_nil(spec)
            test.not_nil(err)
            test.is_true(errors.is(err, errors.NOT_FOUND))
            test.contains(tostring(err), "unregistered-checkpoint-policy-model")
        end)
        test.it("reports a class without a model with its code, class and next step", function()
            local spec, err = policy.apply({model = "class:checkpoint-empty-class"})
            test.is_nil(spec)
            test.not_nil(err)
            test.is_true(errors.is(err, errors.NOT_FOUND))
            test.eq(err:details().code, "model_class_empty")
            test.eq(err:details().class, "checkpoint-empty-class")
            test.contains(err:message(), 'No model is set up for the "checkpoint-empty-class" class. Add a model provider in System > Models.')
        end)
    end)
end
local cases = test.run_cases(define_tests)
return {run = function(options) return cases(options) end}
