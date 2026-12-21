-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local security = require("security")
local funcs = require("funcs")
local registry = require("registry")
local admin = require("policy_settings_fixture")

return {run = test.run_cases(function()
    test.describe("Jobs Settings binding authority", function()
        test.it("reads through the declared default binding without caller Settings authority", function()
            local binding = assert(registry.get("kickside.settings:settings_binding"))
            test.eq(binding.kind, "contract.binding")
            test.eq(binding.data.contracts[1].contract, "kickside.settings:settings")
            test.is_true(binding.data.contracts[1].default)
            test.eq(binding.data.contracts[1].methods.get_namespace, "kickside.settings:get_namespace")
            test.is_nil(admin.set({["worker.count_postgres"] = 37}))
            local actor = security.new_actor("jobs-policy-reader", {})
            local scope = security.new_scope({assert(security.policy("app:policy_settings_scope"))})
            for _, resource in ipairs({"kickside.settings:settings", "kickside.settings:settings_binding"}) do
                for _, action in ipairs({"registry.get", "contract.get", "contract.open"}) do
                    test.eq(scope:evaluate(actor, action, resource), "undefined")
                end
            end
            test.eq(scope:evaluate(actor, "contract.call", "get_namespace"), "undefined")
            local values, err = funcs.new():with_actor(actor):with_scope(scope)
                :call("kickside.core.jobs.policy:settings_overrides")
            admin.reset({"worker.count_postgres"})
            test.is_nil(err, tostring(err))
            test.eq(values["worker.count_postgres"], 37)
        end)
    end)
end)}
