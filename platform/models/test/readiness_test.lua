-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local readiness = require("readiness")

local PROFILE = {id = "p1", provider_id = "openai", enabled = true, status = "healthy"}
local CARD = {name = "m1", title = "Model one", provider_id = "openai", provider_profile_id = "p1",
    source = "discovered", enabled = true, capabilities = {"generate"}}

local function copy(row, changes)
    local out = {}
    for key, value in pairs(row) do out[key] = value end
    for key, value in pairs(changes or {}) do out[key] = value end
    return out
end

local function define_tests()
    test.describe("fast model readiness", function()
        test.it("names the fast model when its profile is enabled and healthy", function()
            local fast = readiness.fast_model({PROFILE}, {CARD}, "m1")
            test.eq(fast.class, "fast")
            test.eq(fast.model, "m1")
            test.eq(fast.title, "Model one")
            test.eq(fast.provider_id, "openai")
        end)

        test.it("is not ready without a resolved fast model", function()
            test.is_nil(readiness.fast_model({PROFILE}, {CARD}, nil))
            test.is_nil(readiness.fast_model({PROFILE}, {CARD}, "missing"))
        end)

        test.it("is not ready without an enabled healthy profile", function()
            test.is_nil(readiness.fast_model({}, {CARD}, "m1"))
            test.is_nil(readiness.fast_model({copy(PROFILE, {enabled = false})}, {CARD}, "m1"))
            test.is_nil(readiness.fast_model({copy(PROFILE, {status = "unhealthy"})}, {CARD}, "m1"))
        end)

        test.it("is not ready for a disabled or embedding-only model", function()
            test.is_nil(readiness.fast_model({PROFILE}, {copy(CARD, {enabled = false})}, "m1"))
            test.is_nil(readiness.fast_model({PROFILE}, {copy(CARD, {capabilities = {"embedding"}})}, "m1"))
        end)

        test.it("accepts a manual card without capabilities and a discovered tool-use model", function()
            test.not_nil(readiness.fast_model({PROFILE}, {copy(CARD, {source = "manual", capabilities = {}})}, "m1"))
            test.not_nil(readiness.fast_model({PROFILE}, {copy(CARD, {capabilities = {"tool_use"}})}, "m1"))
        end)

        test.it("refuses a stale cross-provider binding", function()
            test.is_nil(readiness.fast_model({PROFILE}, {copy(CARD, {provider_id = "anthropic"})}, "m1"))
        end)

        test.it("matches a card without a profile id by provider", function()
            test.not_nil(readiness.fast_model({PROFILE}, {copy(CARD, {provider_profile_id = false})}, "m1"))
        end)

        test.it("reads the current catalog: an empty install is not ready", function()
            local fast, err = readiness.read()
            test.is_nil(err)
            test.is_nil(fast)
        end)
    end)
end

return {run = test.run_cases(define_tests)}
