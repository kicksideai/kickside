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
            test.eq(#trait.tool_names, 1)
            test.eq(trait.tool_names[1], "dummy")
        end)

        test.it("supports opt-in fields on list/find while preserving compact defaults", function()
            local tools_res, tools_err = meta_tools.handle("list_tools", {
                available = true,
                fields = { "description", "active", "trait_ids" },
            }, principal, nil)
            test.is_nil(tools_err)
            local by_name: { [string]: any } = {}
            for _, row in ipairs(tools_res.tools) do by_name[row.name] = row end
            test.not_nil(by_name.dummy)
            test.is_true(by_name.dummy.active)
            test.eq(by_name.dummy.trait_ids[1], "app:trait_dummy")
            test.contains(by_name.dummy.description, "Echoes its arguments")
            test.is_nil(by_name.dummy.inputSchema)

            test.not_nil(by_name.schema_probe)
            test.is_true(by_name.schema_probe.active)
            test.eq(#by_name.schema_probe.trait_ids, 0)

            test.not_nil(by_name.wild_echo)
            test.is_false(by_name.wild_echo.active)
            test.eq(by_name.wild_echo.trait_ids[1], "app:trait_wildcard")
            test.contains(by_name.wild_echo.description, "wildcard")

            local traits_res, traits_err = meta_tools.handle("list_traits", {
                fields = { "description" },
            }, principal, nil)
            test.is_nil(traits_err)
            test.eq(#traits_res.traits, 2)
            for _, row in ipairs(traits_res.traits) do
                test.is_true(type(row.description) == "string" and #row.description > 0)
            end

            local found_traits, found_traits_err = meta_tools.handle("find_traits", {
                query = "wild_echo",
                fields = { "description" },
            }, principal, nil)
            test.is_nil(found_traits_err)
            test.eq(#found_traits.traits, 1)
            test.eq(found_traits.traits[1].id, "app:trait_wildcard")
            test.contains(found_traits.traits[1].description, "app.wildcard")

            local restricted_principal = {
                active_trait_ids = {},
                allowed_tool_ids = {},
                allowed_trait_ids = { ["app:trait_dummy"] = true },
                restrict_traits = true,
            }
            local hidden_traits, hidden_err = meta_tools.handle("find_traits", { query = "wild_echo" }, restricted_principal, nil)
            test.is_nil(hidden_err)
            test.eq(#hidden_traits.traits, 0)

            local _, bad_tool_fields_err = meta_tools.handle("list_tools", { fields = { "unknown_field" } }, principal, nil)
            test.is_true(errors.is(bad_tool_fields_err, errors.INVALID))
            local _, bad_trait_fields_err = meta_tools.handle("list_traits", { fields = { "prompt" } }, principal, nil)
            test.is_true(errors.is(bad_trait_fields_err, errors.INVALID))
        end)

        test.it("matches multi-token AND queries in find_tools and resolves single/batch describe_tool", function()
            local multi, multi_err = meta_tools.handle("find_tools", {
                query = "wildcard echo",
                available = true,
                fields = { "active", "trait_ids" },
            }, principal, nil)
            test.is_nil(multi_err)
            test.eq(#multi.tools, 2)
            test.eq(multi.tools[1].name, "wild_count")
            test.eq(multi.tools[2].name, "wild_echo")
            test.is_false(multi.tools[2].active)
            test.eq(multi.tools[2].trait_ids[1], "app:trait_wildcard")

            local narrow, narrow_err = meta_tools.handle("find_tools", {
                query = "reached wild_echo",
                available = true,
            }, principal, nil)
            test.is_nil(narrow_err)
            test.eq(#narrow.tools, 1)
            test.eq(narrow.tools[1].name, "wild_echo")

            local miss, miss_err = meta_tools.handle("find_tools", {
                query = "wildcard nonexistent_token",
                available = true,
            }, principal, nil)
            test.is_nil(miss_err)
            test.eq(#miss.tools, 0)

            local single, single_err = meta_tools.handle("describe_tool", { id = "wild_echo", available = true }, principal, nil)
            test.is_nil(single_err)
            test.eq(single.tool.name, "wild_echo")
            test.is_false(single.active)
            test.eq(#single.trait_ids, 1)
            test.eq(single.trait_ids[1], "app:trait_wildcard")

            local _, hidden_single_err = meta_tools.handle("describe_tool", { id = "wild_echo" }, principal, nil)
            test.is_true(errors.is(hidden_single_err, errors.PERMISSION_DENIED))

            local batch, batch_err = meta_tools.handle("describe_tool", {
                ids = { "dummy", "wild_echo", "not_a_tool", "dummy" },
                available = true,
            }, principal, nil)
            test.is_nil(batch_err)
            test.eq(#batch.tools, 2)
            test.eq(batch.tools[1].tool.name, "dummy")
            test.is_true(batch.tools[1].active)
            test.eq(batch.tools[1].trait_ids[1], "app:trait_dummy")
            test.eq(batch.tools[2].tool.name, "wild_echo")
            test.is_false(batch.tools[2].active)
            test.eq(batch.tools[2].trait_ids[1], "app:trait_wildcard")

            local restricted = {
                active_trait_ids = {},
                allowed_tool_ids = { ["app:dummy_tool"] = true },
                allowed_trait_ids = { ["app:trait_dummy"] = true },
                restrict_traits = true,
            }
            local restricted_batch, restricted_batch_err = meta_tools.handle("describe_tool", {
                ids = { "dummy", "wild_echo", "totally_unknown" },
                available = true,
            }, restricted, nil)
            test.is_nil(restricted_batch_err)
            test.eq(#restricted_batch.tools, 1)
            test.eq(restricted_batch.tools[1].tool.name, "dummy")

            local _, both_err = meta_tools.handle("describe_tool", { id = "dummy", ids = { "dummy" } }, principal, nil)
            test.is_true(errors.is(both_err, errors.INVALID))
            local _, empty_err = meta_tools.handle("describe_tool", { ids = {} }, principal, nil)
            test.is_true(errors.is(empty_err, errors.INVALID))
        end)
    end)
end

return {
    run = test.run_cases(define_tests),
    reflection_probe = reflection_probe,
}
