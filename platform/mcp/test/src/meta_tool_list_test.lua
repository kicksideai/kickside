-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local meta_tools = require("meta_tools")
local surface = require("surface")
local funcs = require("funcs")
local security = require("security")

local REFLECTION_TRAIT = "kickside.self_reflection.traits:self_reflection"
local REFLECTION_TOOL = "kickside.self_reflection.traits:self_reflection_tool"

local function reflection_probe(): (any?, any?)
    -- Simulate a credential that saved both IDs before the upgrade.
    local principal = {
        active_trait_ids = { REFLECTION_TRAIT },
        allowed_trait_ids = { [REFLECTION_TRAIT] = true },
        allowed_tool_ids = { [REFLECTION_TOOL] = true },
        restrict_traits = true,
    }
    local listing, list_err = meta_tools.handle("list_traits", {}, principal, nil)
    if list_err then return nil, list_err end
    local _, names, surface_err = surface.build(principal)
    if surface_err then return nil, surface_err end
    local info, info_err = meta_tools.handle("session_info", {}, principal, nil)
    if info_err then return nil, info_err end
    return {
        trait_count = #listing.traits,
        active_count = #info.active_traits,
        tool_id = names.SelfReflection,
    }, nil
end

local function define_tests()
    local function reflection_catalog(group: string): any
        local scope = assert(security.named_scope(group))
        local exec = funcs.new():with_actor(security.new_actor(group, {})):with_scope(scope)
        local result, err = exec:call("app:reflection_mcp_probe")
        test.is_nil(err)
        return result
    end

    test.describe("MCP meta-tool lists", function()
        test.it("filters existing Self Reflection selections through the current role", function()
            local member = reflection_catalog("app:limited_owner")
            test.eq(member.trait_count, 0)
            test.eq(member.active_count, 0)
            test.is_nil(member.tool_id)

            local admin = reflection_catalog("app.security:admin")
            test.eq(admin.trait_count, 1)
            test.eq(admin.active_count, 1)
            test.eq(admin.tool_id, REFLECTION_TOOL)
        end)
        local principal = {
            active_trait_ids = {},
            allowed_tool_ids = { ["app:dummy_tool"] = true, ["app:schema_tool"] = true },
            allowed_trait_ids = { ["app:trait_dummy"] = true, ["app:trait_wildcard"] = true },
            restrict_traits = true,
        }

        test.it("returns paged summaries and resolves whole tool and trait details", function()
            local protocol_tools, _names, protocol_err = surface.build(principal)
            test.is_nil(protocol_err)
            for _, descriptor in ipairs(protocol_tools) do
                if descriptor.name == "dummy" then test.eq(descriptor.inputSchema.type, "object") end
            end

            local first, first_err = meta_tools.handle("list_tools", { limit = 1 }, principal, nil)
            test.is_nil(first_err)
            test.eq(#first.tools, 1)
            test.not_nil(first.next_cursor)
            test.is_nil(first.tools[1].description)
            test.is_nil(first.tools[1].inputSchema)
            test.is_nil(first.tools[1].outputSchema)

            local second, second_err = meta_tools.handle("list_tools", { limit = 1, cursor = first.next_cursor }, principal, nil)
            test.is_nil(second_err)
            test.eq(#second.tools, 1)
            test.is_true(second.tools[1].name > first.tools[1].name)

            local tool, tool_err = meta_tools.handle("describe_tool", { id = "dummy" }, principal, nil)
            test.is_nil(tool_err)
            test.eq(tool.tool.name, "dummy")
            test.not_nil(tool.tool.description)
            test.eq(tool.tool.inputSchema.type, "object")

            local traits, traits_err = meta_tools.handle("list_traits", { limit = 1 }, principal, nil)
            test.is_nil(traits_err)
            test.eq(#traits.traits, 1)
            test.not_nil(traits.next_cursor)
            test.is_nil(traits.traits[1].description)
            test.not_nil(traits.traits[1].tool_count)

            local found, found_err = meta_tools.handle("find_traits", { limit = 1 }, principal, nil)
            test.is_nil(found_err)
            test.eq(#found.traits, 1)
            test.is_nil(found.traits[1].tool_ids)
            test.not_nil(found.next_cursor)

            local following, following_err = meta_tools.handle("find_traits", { limit = 1, cursor = found.next_cursor }, principal, nil)
            test.is_nil(following_err)
            test.eq(#following.traits, 1)
            test.is_true(following.traits[1].id > found.traits[1].id)

            local trait, trait_err = meta_tools.handle("describe_trait", { id = "app:trait_dummy" }, principal, nil)
            test.is_nil(trait_err)
            test.not_nil(trait.description)
            test.eq(trait.tool_ids[1], "app:dummy_tool")
        end)
    end)
end

return {
    run = test.run_cases(define_tests),
    reflection_probe = reflection_probe,
}
