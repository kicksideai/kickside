-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local security = require("security")
local registry = require("registry")
local funcs = require("funcs")

local TRAIT = "kickside.self_reflection.traits:self_reflection"
local TOOL = "kickside.self_reflection.traits:self_reflection_tool"

local function executor(group: string): any
    local scope, err = security.named_scope(group)
    test.is_nil(err)
    test.not_nil(scope)
    return funcs.new():with_actor(security.new_actor(group, {})):with_scope(scope)
end

return { run = test.run_cases(function()
    test.describe("Self Reflection administrator access", function()
        test.it("uses the native administrator group for discovery and execution", function()
            local declaration, err = registry.get("kickside.self_reflection.security:module_management")
            test.is_nil(err)
            test.eq(declaration.meta.intent, "module_management")
            test.eq(declaration.meta.assignable, false)
            test.is_nil(declaration.meta.legacy_forbid_scope)
            test.eq(declaration.data.groups[1], "app:discovery_admin")

            local exec = executor("app:discovery_admin")
            local catalog, catalog_err = exec:call("app:discovery_probe", { trait = TRAIT, tool = TOOL })
            test.is_nil(catalog_err)
            test.is_true(catalog.has_trait)
            test.is_true(catalog.has_tool)
            test.is_false(catalog.trait_denied)
            test.is_false(catalog.tool_denied)

            local result, call_err = exec:call(TOOL, { action = "overview" })
            test.is_nil(call_err)
            test.is_true(result.success)
        end)

        test.it("hides trait and tool registry entries and refuses direct member calls", function()
            local exec = executor("app:restricted")
            local catalog, catalog_err = exec:call("app:discovery_probe", { trait = TRAIT, tool = TOOL })
            test.is_nil(catalog_err)
            test.is_false(catalog.has_trait)
            test.is_false(catalog.has_tool)
            test.is_true(catalog.trait_denied)
            test.is_true(catalog.tool_denied)
            local result, call_err = exec:call(TOOL, { action = "overview" })
            test.is_nil(result)
            test.is_true(errors.is(call_err, errors.PERMISSION_DENIED))

            -- Previously selected policy IDs no longer contribute to custom roles.
            local legacy = registry.find({ [".ns"] = "kickside.self_reflection.security", ["meta.intent"] = "tool_access" })
            test.eq(#legacy, 0)
        end)
    end)
end) }
