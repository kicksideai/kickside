-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local readiness = require("readiness")
local model_catalog = require("model_catalog")
local registry_models = require("registry_models")
local models_repo = require("models_repo")

-- with_cards runs fn against a catalog holding exactly cards.
local function with_cards(cards, fn)
    local registry_get, snapshot_get = registry_models.get_all, models_repo.snapshot
    registry_models.get_all = function() return {} end
    models_repo.snapshot = function() return {cards = cards} end
    local ok, err = pcall(fn)
    registry_models.get_all, models_repo.snapshot = registry_get, snapshot_get
    if not ok then error(err, 0) end
end

local function define_tests()
    test.describe("fast model readiness", function()
        test.it("names the model class:fast resolves to", function()
            with_cards({
                {name = "low", title = "Low", class = {"fast"}, priority = 10, provider_id = "openai"},
                {name = "high", title = "High", class = {"fast"}, priority = 90, provider_id = "openai"},
            }, function()
                local fast, err = readiness.read()
                test.is_nil(err)
                test.eq(fast.class, "fast")
                test.eq(fast.model, "high")
                test.eq(fast.title, "High")
                test.eq(fast.model, model_catalog.resolve("class:fast").name)
            end)
        end)

        test.it("is not ready when class:fast has no enabled member", function()
            with_cards({
                {name = "off", class = {"fast"}, priority = 90, enabled = false},
                {name = "other", class = {"balanced"}, priority = 90},
            }, function()
                local fast, err = readiness.read()
                test.is_nil(err)
                test.is_nil(fast)
            end)
        end)

        test.it("is not ready on an empty install", function()
            local fast, err = readiness.read()
            test.is_nil(err)
            test.is_nil(fast)
        end)
    end)
end

return {run = test.run_cases(define_tests)}
