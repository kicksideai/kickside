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

            -- Canonical registry ID works identically to alias for describe_tool (active and available) and call_tool
            local by_rid, by_rid_err = meta_tools.handle("describe_tool", { id = "app:dummy_tool" }, principal, nil)
            test.is_nil(by_rid_err)
            test.eq(by_rid.tool.name, "dummy")

            -- Inactive tool from allowed trait is rejected without available=true and resolves by canonical ID with available=true
            local inactive_denied, inactive_err = meta_tools.handle("describe_tool", { id = "app.wildcard:echo" }, principal, nil)
            test.is_nil(inactive_denied)
            test.not_nil(inactive_err)
            test.eq(inactive_err:kind(), errors.PERMISSION_DENIED)

            local avail_by_rid, avail_by_rid_err = meta_tools.handle("describe_tool", { id = "app.wildcard:echo", available = true }, principal, nil)
            test.is_nil(avail_by_rid_err)
            test.eq(avail_by_rid.tool.name, "wild_echo")

            local invoked: { string } = {}
            local function invoker(tid: string, _args: any, _path: any): (any, any, boolean)
                invoked[#invoked + 1] = tid
                return { called = tid }, nil, false
            end
            local r_alias, err_alias = meta_tools.handle("call_tool", { id = "dummy", arguments = {} }, principal, invoker)
            test.is_nil(err_alias)
            test.eq(r_alias.called, "app:dummy_tool")

            local r_rid, err_rid = meta_tools.handle("call_tool", { id = "app:dummy_tool", arguments = {} }, principal, invoker)
            test.is_nil(err_rid)
            test.eq(r_rid.called, "app:dummy_tool")
            test.eq(#invoked, 2)

            -- Existing registered tool outside the principal's active catalog must be denied without invoking
            for _, ungranted_id in ipairs({ "app:probe_tool", "probe_component" }) do
                local r_ungranted, err_ungranted = meta_tools.handle("call_tool", { id = ungranted_id, arguments = {} }, principal, invoker)
                test.is_nil(r_ungranted)
                test.not_nil(err_ungranted)
                test.eq(err_ungranted:kind(), errors.PERMISSION_DENIED)
            end
            test.eq(#invoked, 2)

            -- Unknown nonexistent tool ID must also be denied without invoking
            local r_missing, err_missing = meta_tools.handle("call_tool", { id = "app:not_granted_tool", arguments = {} }, principal, invoker)
            test.is_nil(r_missing)
            test.not_nil(err_missing)
            test.eq(err_missing:kind(), errors.PERMISSION_DENIED)
            test.eq(#invoked, 2)

            -- Available-catalog alias collision returns deterministic CONFLICT, canonical ID disambiguates,
            -- and list_tools/find_tools paginate deterministically without skipping entries.
            local dup_principal = {
                active_trait_ids = {},
                allowed_tool_ids = { ["app:dup_tool_a"] = true, ["app:dup_tool_b"] = true, ["app:dummy_tool"] = true },
                allowed_trait_ids = {},
                restrict_traits = true,
            }
            local dup_res, dup_err = meta_tools.handle("describe_tool", { id = "dup_alias", available = true }, dup_principal, nil)
            test.is_nil(dup_res)
            test.not_nil(dup_err)
            test.eq(dup_err:kind(), errors.CONFLICT)
            test.eq(dup_err:details().code, "TOOL_NAME_COLLISION")
            test.eq(dup_err:details().name, "dup_alias")
            test.eq(dup_err:details().tool_ids[1], "app:dup_tool_a")
            test.eq(dup_err:details().tool_ids[2], "app:dup_tool_b")

            local dup_by_id, dup_by_id_err = meta_tools.handle("describe_tool", { id = "app:dup_tool_a", available = true }, dup_principal, nil)
            test.is_nil(dup_by_id_err)
            test.eq(dup_by_id.tool.name, "dup_alias")
            test.contains(dup_by_id.tool.description, "First fixture")

            local p1, p1_err = meta_tools.handle("list_tools", { available = true, limit = 1 }, dup_principal, nil)
            test.is_nil(p1_err)
            test.eq(#p1.tools, 1)
            test.eq(p1.tools[1].name, "dummy")
            test.eq(p1.next_cursor, "dummy")
            local p2, p2_err = meta_tools.handle("list_tools", { available = true, limit = 1, cursor = p1.next_cursor }, dup_principal, nil)
            test.is_nil(p2_err)
            test.eq(#p2.tools, 1)
            test.eq(p2.tools[1].name, "dup_alias")
            test.is_nil(p2.next_cursor)

            -- find_tools matches second colliding fixture's description and deduplicates cleanly
            local f_second, f_second_err = meta_tools.handle("find_tools", { available = true, query = "Second fixture" }, dup_principal, nil)
            test.is_nil(f_second_err)
            test.eq(#f_second.tools, 1)
            test.eq(f_second.tools[1].name, "dup_alias")

            -- Canonical registry ID takes precedence over another tool's alias in both describe_tool and call_tool
            local shadow_principal = {
                active_trait_ids = {},
                allowed_tool_ids = { ["app:dummy_tool"] = true, ["app:shadow_alias_tool"] = true },
                allowed_trait_ids = {},
                restrict_traits = true,
            }
            local shadow_desc, shadow_desc_err = meta_tools.handle("describe_tool", { id = "app:dummy_tool" }, shadow_principal, nil)
            test.is_nil(shadow_desc_err)
            test.eq(shadow_desc.tool.name, "dummy")
            local shadow_called: { string } = {}
            local shadow_res, shadow_call_err = meta_tools.handle("call_tool", { id = "app:dummy_tool", arguments = {} }, shadow_principal,
                function(tid: string): (any, any, boolean)
                    shadow_called[#shadow_called + 1] = tid
                    return { called = tid }, nil, false
                end)
            test.is_nil(shadow_call_err)
            test.eq(shadow_res.called, "app:dummy_tool")
            test.eq(shadow_called[1], "app:dummy_tool")
        end)
    end)
end

return {
    run = test.run_cases(define_tests),
    reflection_probe = reflection_probe,
}
