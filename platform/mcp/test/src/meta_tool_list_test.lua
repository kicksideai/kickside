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

            -- Canonical registry ID works identically to alias for describe_tool (active and available) and call_tool
            local by_rid, by_rid_err = meta_tools.handle("describe_tool", { id = "app:dummy_tool" }, principal, nil)
            test.is_nil(by_rid_err)
            test.eq(by_rid.tool.name, "dummy")
            test.is_true(by_rid.active)
            test.eq(by_rid.trait_ids[1], "app:trait_dummy")

            -- Inactive tool from allowed trait is rejected without available=true and resolves by canonical ID with available=true
            local inactive_denied, inactive_err = meta_tools.handle("describe_tool", { id = "app.wildcard:echo" }, principal, nil)
            test.is_nil(inactive_denied)
            test.not_nil(inactive_err)
            test.eq(inactive_err:kind(), errors.PERMISSION_DENIED)

            local avail_by_rid, avail_by_rid_err = meta_tools.handle("describe_tool", { id = "app.wildcard:echo", available = true }, principal, nil)
            test.is_nil(avail_by_rid_err)
            test.eq(avail_by_rid.tool.name, "wild_echo")
            test.is_false(avail_by_rid.active)
            test.eq(avail_by_rid.trait_ids[1], "app:trait_wildcard")

            local invoked: { { id: string, descriptor_name: string? } } = {}
            local function invoker(tid: string, _args: any, _path: any, descriptor: any?): (any, any, boolean)
                invoked[#invoked + 1] = { id = tid, descriptor_name = descriptor and descriptor.name or nil }
                return { called = tid }, nil, false
            end
            local r_alias, err_alias = meta_tools.handle("call_tool", { id = "dummy", arguments = {} }, principal, invoker)
            test.is_nil(err_alias)
            test.eq(r_alias.called, "app:dummy_tool")
            test.eq(invoked[1].descriptor_name, "dummy")

            local r_rid, err_rid = meta_tools.handle("call_tool", { id = "app:dummy_tool", arguments = {} }, principal, invoker)
            test.is_nil(err_rid)
            test.eq(r_rid.called, "app:dummy_tool")
            test.eq(invoked[2].descriptor_name, "dummy")
            test.eq(#invoked, 2)

            -- Inactive allowed tool called by canonical registry ID hints the allowed trait without invoking
            local r_inactive_rid, err_inactive_rid = meta_tools.handle("call_tool", { id = "app.wildcard:echo", arguments = {} }, principal, invoker)
            test.is_nil(r_inactive_rid)
            test.not_nil(err_inactive_rid)
            test.eq(err_inactive_rid:kind(), errors.PERMISSION_DENIED)
            test.eq(err_inactive_rid:message(), "tool not active: app.wildcard:echo. Activate an allowed trait via use_trait: app:trait_wildcard")
            test.eq(#invoked, 2)

            -- Existing registered tool outside the principal's active/allowed catalog must be denied without invoking or hinting
            for _, ungranted_id in ipairs({ "app:probe_tool", "probe_component" }) do
                local r_ungranted, err_ungranted = meta_tools.handle("call_tool", { id = ungranted_id, arguments = {} }, principal, invoker)
                test.is_nil(r_ungranted)
                test.not_nil(err_ungranted)
                test.eq(err_ungranted:kind(), errors.PERMISSION_DENIED)
                test.eq(err_ungranted:message(), "tool not active: " .. ungranted_id)
            end
            test.eq(#invoked, 2)

            -- Unknown nonexistent tool ID must also be denied identically without invoking
            local r_missing, err_missing = meta_tools.handle("call_tool", { id = "app:not_granted_tool", arguments = {} }, principal, invoker)
            test.is_nil(r_missing)
            test.not_nil(err_missing)
            test.eq(err_missing:kind(), errors.PERMISSION_DENIED)
            test.eq(err_missing:message(), "tool not active: app:not_granted_tool")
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

            local dup_batch_res, dup_batch_err = meta_tools.handle("describe_tool", {
                ids = { "dummy", "dup_alias" },
                available = true,
            }, dup_principal, nil)
            test.is_nil(dup_batch_res)
            test.not_nil(dup_batch_err)
            test.eq(dup_batch_err:kind(), errors.CONFLICT)
            test.eq(dup_batch_err:details().code, "TOOL_NAME_COLLISION")
            test.eq(dup_batch_err:details().name, "dup_alias")
            test.eq(dup_batch_err:details().tool_ids[1], "app:dup_tool_a")
            test.eq(dup_batch_err:details().tool_ids[2], "app:dup_tool_b")

            local dup_by_id, dup_by_id_err = meta_tools.handle("describe_tool", { id = "app:dup_tool_a", available = true }, dup_principal, nil)
            test.is_nil(dup_by_id_err)
            test.eq(dup_by_id.tool.name, "dup_alias")
            test.contains(dup_by_id.tool.description, "First fixture")
            test.is_true(dup_by_id.active)

            local dup_batch_by_ids, dup_batch_by_ids_err = meta_tools.handle("describe_tool", {
                ids = { "app:dup_tool_a", "app:dup_tool_b" },
                available = true,
            }, dup_principal, nil)
            test.is_nil(dup_batch_by_ids_err)
            test.eq(#dup_batch_by_ids.tools, 2)
            test.contains(dup_batch_by_ids.tools[1].tool.description, "First fixture")
            test.contains(dup_batch_by_ids.tools[2].tool.description, "Second fixture")

            local p1, p1_err = meta_tools.handle("list_tools", {
                available = true,
                limit = 1,
                fields = { "description", "active", "trait_ids" },
            }, dup_principal, nil)
            test.is_nil(p1_err)
            test.eq(#p1.tools, 1)
            test.eq(p1.tools[1].name, "dummy")
            test.is_true(p1.tools[1].active)
            test.eq(p1.next_cursor, "dummy")
            local p2, p2_err = meta_tools.handle("list_tools", {
                available = true,
                limit = 1,
                cursor = p1.next_cursor,
                fields = { "description", "active", "trait_ids" },
            }, dup_principal, nil)
            test.is_nil(p2_err)
            test.eq(#p2.tools, 1)
            test.eq(p2.tools[1].name, "dup_alias")
            test.is_true(p2.tools[1].active)
            test.contains(p2.tools[1].description, "First fixture")
            test.is_nil(p2.next_cursor)

            -- find_tools matches second colliding fixture's description, deduplicates cleanly,
            -- and aggregates active/trait_ids consistently with list_tools across colliding rows.
            local f_second, f_second_err = meta_tools.handle("find_tools", {
                available = true,
                query = "Second fixture",
                fields = { "description", "active", "trait_ids" },
            }, dup_principal, nil)
            test.is_nil(f_second_err)
            test.eq(#f_second.tools, 1)
            test.eq(f_second.tools[1].name, "dup_alias")
            test.is_true(f_second.tools[1].active)
            test.eq(#f_second.tools[1].trait_ids, 0)
            test.contains(f_second.tools[1].description, "Second fixture")

            -- When one colliding tool is active and another is inactive, find_tools matching only
            -- the inactive colliding tool still matches list_tools on aggregated active state.
            local original_active_tool_ids = surface.active_tool_ids
            surface.active_tool_ids = function()
                return { ["app:dup_tool_a"] = true }, nil
            end
            local split_list, split_list_err = meta_tools.handle("list_tools", {
                available = true,
                fields = { "active" },
            }, dup_principal, nil)
            local split_find, split_find_err = meta_tools.handle("find_tools", {
                available = true,
                query = "Second fixture",
                fields = { "active" },
            }, dup_principal, nil)
            surface.active_tool_ids = original_active_tool_ids
            test.is_nil(split_list_err)
            test.is_nil(split_find_err)
            local list_dup_row: any = nil
            for _, row in ipairs(split_list.tools) do
                if row.name == "dup_alias" then list_dup_row = row end
            end
            test.not_nil(list_dup_row)
            test.is_true(list_dup_row.active)
            test.eq(#split_find.tools, 1)
            test.eq(split_find.tools[1].name, "dup_alias")
            test.eq(split_find.tools[1].active, list_dup_row.active)

            -- Canonical registry ID takes precedence over another tool's alias in describe_tool (single + batch) and call_tool
            local shadow_principal = {
                active_trait_ids = {},
                allowed_tool_ids = { ["app:dummy_tool"] = true, ["app:shadow_alias_tool"] = true },
                allowed_trait_ids = {},
                restrict_traits = true,
            }
            local shadow_desc, shadow_desc_err = meta_tools.handle("describe_tool", { id = "app:dummy_tool" }, shadow_principal, nil)
            test.is_nil(shadow_desc_err)
            test.eq(shadow_desc.tool.name, "dummy")

            local shadow_batch, shadow_batch_err = meta_tools.handle("describe_tool", {
                ids = { "app:dummy_tool", "dummy" },
            }, shadow_principal, nil)
            test.is_nil(shadow_batch_err)
            test.eq(#shadow_batch.tools, 1)
            test.eq(shadow_batch.tools[1].tool.name, "dummy")

            local shadow_called: { { id: string, descriptor_name: string? } } = {}
            local shadow_res, shadow_call_err = meta_tools.handle("call_tool", { id = "app:dummy_tool", arguments = {} }, shadow_principal,
                function(tid: string, _args: any, _path: any, descriptor: any?): (any, any, boolean)
                    shadow_called[#shadow_called + 1] = { id = tid, descriptor_name = descriptor and descriptor.name or nil }
                    return { called = tid }, nil, false
                end)
            test.is_nil(shadow_call_err)
            test.eq(shadow_res.called, "app:dummy_tool")
            test.eq(shadow_called[1].id, "app:dummy_tool")
            test.eq(shadow_called[1].descriptor_name, "dummy")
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
            local _, map_fields_err = meta_tools.handle("list_tools", { fields = { description = true } }, principal, nil)
            test.is_true(errors.is(map_fields_err, errors.INVALID))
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
                ids = { "dummy", "app.wildcard:echo", "not_a_tool", "app:dummy_tool", "wild_echo" },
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
                ids = { "dummy", "wild_echo", "app.wildcard:echo", "totally_unknown" },
                available = true,
            }, restricted, nil)
            test.is_nil(restricted_batch_err)
            test.eq(#restricted_batch.tools, 1)
            test.eq(restricted_batch.tools[1].tool.name, "dummy")

            local _, both_err = meta_tools.handle("describe_tool", { id = "dummy", ids = { "dummy" } }, principal, nil)
            test.is_true(errors.is(both_err, errors.INVALID))
            local _, empty_err = meta_tools.handle("describe_tool", { ids = {} }, principal, nil)
            test.is_true(errors.is(empty_err, errors.INVALID))
            local _, empty_item_err = meta_tools.handle("describe_tool", { ids = { "" } }, principal, nil)
            test.is_true(errors.is(empty_item_err, errors.INVALID))
            local _, empty_items_err = meta_tools.handle("describe_tool", { ids = { "", "" } }, principal, nil)
            test.is_true(errors.is(empty_items_err, errors.INVALID))
            local _, blank_item_err = meta_tools.handle("describe_tool", { ids = { "   " } }, principal, nil)
            test.is_true(errors.is(blank_item_err, errors.INVALID))
            local _, mixed_empty_err = meta_tools.handle("describe_tool", { ids = { "dummy", "" } }, principal, nil)
            test.is_true(errors.is(mixed_empty_err, errors.INVALID))
            local _, blank_single_err = meta_tools.handle("describe_tool", { id = "   " }, principal, nil)
            test.is_true(errors.is(blank_single_err, errors.INVALID))
        end)
    end)
end

return {
    run = test.run_cases(define_tests),
    reflection_probe = reflection_probe,
}
