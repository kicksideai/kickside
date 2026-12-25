-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Comprehensive tests for admin-scoped Workspace Appearance agent trait,
-- MCP presets, AppearanceRead & AppearanceManage tools, validation guards,
-- nav.changed broadcasts, and strict non-admin member refusal.

local test = require("test")
local base64 = require("base64")
local fs = require("fs")
local funcs = require("funcs")
local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local security = require("security")
local sql = require("sql")
local principal_fixture = require("principal_fixture")

local TRAIT_ID = "kickside.ui.traits:appearance"
local READ_TOOL = "kickside.ui.traits:appearance_read"
local MANAGE_TOOL = "kickside.ui.traits:appearance_manage"
local BROADCAST_FUNC = "kickside.ui.traits:broadcast_nav_changed"
local PRESET_READER = "kickside.ui.mcp:appearance_reader"
local PRESET_ADMIN = "kickside.ui.mcp:appearance_admin"
local ADMIN_POLICY = "kickside.ui.security:appearance_admin_access"

local function base_url(): string
    local entry = registry.get("app:gateway") :: any
    local port = tostring(entry.data.addr):match(":(%d+)$")
    assert(port, "gateway port unavailable")
    return "http://127.0.0.1:" .. port
end

local function admin_caller(): any
    local token = principal_fixture.token("app:ui_test_admin_without_broadcast")
    local store = assert(security.token_store("kickside.users.security:tokens"))
    local actor, scope, verr = store:validate(token)
    store:close()
    assert(not verr and actor and scope, tostring(verr))
    return funcs.new():with_actor(actor):with_scope(scope), actor, scope
end

local function member_caller(): any
    local actor = security.new_actor("appearance-member-test", {})
    local scope = assert(security.new_scope({
        assert(security.policy("kickside.ui.security:module_access")),
        assert(security.policy("kickside.ui.security:module_runtime")),
        assert(security.policy("kickside.ui.security:ui_endpoint_access")),
        assert(security.policy("kickside.ui.security:system_tabs_access")),
    }))
    return funcs.new():with_actor(actor):with_scope(scope)
end

local function clear_broadcasts()
    local db = assert(sql.get("app:db"))
    assert(db:execute("CREATE TABLE IF NOT EXISTS ui_nav_broadcasts (topic TEXT NOT NULL, authorized TEXT NOT NULL)"))
    assert(db:execute("DELETE FROM ui_nav_broadcasts"))
    db:release()
end

local function count_broadcasts(): (number, { any })
    local db = assert(sql.get("app:db"))
    local rows, err = db:query("SELECT topic, authorized FROM ui_nav_broadcasts", {})
    db:release()
    assert(rows, tostring(err))
    return #rows, rows
end

local function define_tests()
    test.describe("Workspace Appearance admin trait, tools, and MCP presets", function()
        test.it("declares public trait, tools with MCP scopes, and admin MCP presets", function()
            local trait = assert(registry.get(TRAIT_ID))
            test.eq(trait.meta.type, "agent.trait")
            test.eq(trait.meta.public, true)
            test.eq(trait.meta.title, "Workspace Appearance")
            test.eq(trait.meta.icon, "tabler:palette")
            test.eq(#trait.data.tools, 2)
            test.eq(trait.data.tools[1], READ_TOOL)
            test.eq(trait.data.tools[2], MANAGE_TOOL)

            local read_tool = assert(registry.get(READ_TOOL))
            test.eq(read_tool.meta.type, "tool")
            test.eq(read_tool.meta.public, true)
            test.eq(read_tool.meta.llm_alias, "AppearanceRead")
            test.eq(read_tool.meta.mcp.required_scopes[1], "state.read")
            test.eq(#read_tool.meta.mcp.required_scopes, 1)

            local manage_tool = assert(registry.get(MANAGE_TOOL))
            test.eq(manage_tool.meta.type, "tool")
            test.eq(manage_tool.meta.public, true)
            test.eq(manage_tool.meta.llm_alias, "AppearanceManage")
            test.eq(manage_tool.meta.mcp.required_scopes[1], "state.read")
            test.eq(manage_tool.meta.mcp.required_scopes[2], "state.write")

            local reader_preset = assert(registry.get(PRESET_READER))
            test.eq(reader_preset.meta.type, "mcp.preset")
            test.eq(#reader_preset.meta.tool_ids, 1)
            test.eq(reader_preset.meta.tool_ids[1], READ_TOOL)
            test.eq(reader_preset.data.scopes[1], "state.read")
            test.eq(#reader_preset.data.scopes, 1)
            test.eq(reader_preset.data.default_active[1], TRAIT_ID)

            local admin_preset = assert(registry.get(PRESET_ADMIN))
            test.eq(admin_preset.meta.type, "mcp.preset")
            test.eq(#admin_preset.meta.tool_ids, 2)
            test.eq(admin_preset.meta.tool_ids[1], READ_TOOL)
            test.eq(admin_preset.meta.tool_ids[2], MANAGE_TOOL)
            test.eq(admin_preset.data.scopes[1], "state.read")
            test.eq(admin_preset.data.scopes[2], "state.write")
            test.eq(admin_preset.data.default_active[1], TRAIT_ID)
        end)

        test.it("keeps trait, tools, and presets strictly admin-only with exact resource IDs", function()
            local decl = assert(registry.get(ADMIN_POLICY))
            local resources = decl.data.policy.resources
            for _, r in ipairs(resources) do
                test.is_nil(tostring(r):find("*", 1, true), "wildcard forbidden in allow policy: " .. tostring(r))
            end

            local member_actor = security.new_actor("member-check", {})
            local member_policies = {
                "kickside.ui.security:module_access",
                "kickside.ui.security:module_runtime",
                "kickside.ui.security:ui_endpoint_access",
                "kickside.ui.security:system_tabs_access",
            }
            local admin_resources = { TRAIT_ID, READ_TOOL, MANAGE_TOOL, PRESET_READER, PRESET_ADMIN }
            for _, policy_id in ipairs(member_policies) do
                local policy = assert(security.policy(policy_id))
                for _, res_id in ipairs(admin_resources) do
                    for _, action in ipairs({ "registry.get", "registry.find", "funcs.call", "access" }) do
                        test.eq(policy:evaluate(member_actor, action, res_id), "undefined",
                            policy_id .. " must not allow " .. action .. " on " .. res_id)
                    end
                end
            end

            local admin_policy = assert(security.policy(ADMIN_POLICY))
            local admin_actor = security.new_actor("admin-check", {})
            for _, res_id in ipairs(admin_resources) do
                for _, action in ipairs({ "registry.get", "registry.find", "funcs.call", "access" }) do
                    test.eq(admin_policy:evaluate(admin_actor, action, res_id), "allow",
                        ADMIN_POLICY .. " must allow " .. action .. " on " .. res_id)
                end
            end
        end)

        test.it("refuses non-admin member invocations of AppearanceRead and AppearanceManage at runtime", function()
            local member = member_caller()
            local r_val, r_err = member:call(READ_TOOL, {})
            test.is_nil(r_val)
            test.not_nil(r_err)
            test.is_true(errors.is(r_err, errors.PERMISSION_DENIED), tostring(r_err))

            local m_val, m_err = member:call(MANAGE_TOOL, { action = "update_config", title = "Hijacked" })
            test.is_nil(m_val)
            test.not_nil(m_err)
            test.is_true(errors.is(m_err, errors.PERMISSION_DENIED), tostring(m_err))

            -- Even if an actor has funcs.call permission on the tool itself, missing set_config.endpoint
            -- access must still fail closed with PERMISSION_DENIED.
            local escalated_actor = security.new_actor("member-with-call-only", {})
            local call_only_scope = assert(security.new_scope({
                assert(security.policy(ADMIN_POLICY)),
            }))
            local call_only = funcs.new():with_actor(escalated_actor):with_scope(call_only_scope)
            local cr_val, cr_err = call_only:call(READ_TOOL, {})
            test.is_nil(cr_val)
            test.is_true(errors.is(cr_err, errors.PERMISSION_DENIED), tostring(cr_err))
            local cm_val, cm_err = call_only:call(MANAGE_TOOL, { action = "update_config", title = "Nope" })
            test.is_nil(cm_val)
            test.is_true(errors.is(cm_err, errors.PERMISSION_DENIED), tostring(cm_err))
        end)

        test.it("reads and updates branding, home, primary_color, layout, nav overrides, and chat_appearance with nav.changed broadcast", function()
            local admin = admin_caller()
            local initial, init_err = admin:call(READ_TOOL, {})
            test.is_nil(init_err, tostring(init_err))
            test.eq(initial.success, true)
            test.is_string(initial.title)
            test.is_table(initial.items)
            test.is_true(initial.count >= 1)

            local found_surface = false
            for _, item in ipairs(initial.items) do
                if item.route_name == "ui-test-surface" then
                    found_surface = true
                    test.eq(item.path, "/ui-test-surface")
                    test.eq(item.category, "ui_test")
                end
            end
            test.is_true(found_surface, "AppearanceRead must include ui-test-surface in compact items")

            local ok, test_err = pcall(function()
                clear_broadcasts()

                -- Update branding, primary color, home, layout, categories, overrides, and hide_new_chat.
                local upd, uerr = admin:call(MANAGE_TOOL, {
                    action = "update_config",
                    title = "Acme Workspace",
                    primary_color = "#2563EB",
                    home = "/ui-test-surface",
                    layout = "horizontal",
                    categories = { { key = "ops", label = "Operations", icon = "tabler:bolt", order = 10 } },
                    overrides = {
                        ["ui-test-surface"] = { hidden = true, order = 5, category = "ops", label = "Ops Console" },
                    },
                    hide_new_chat = true,
                })
                test.is_nil(uerr, tostring(uerr))
                test.eq(upd.success, true)
                test.eq(upd.title, "Acme Workspace")
                test.eq(upd.primary_color, "#2563eb")
                test.eq(upd.home, "/ui-test-surface")
                test.eq(upd.layout, "horizontal")
                test.eq(upd.new_chat.visible, false)
                test.eq(upd.new_chat.placement, "first")

                local n_broadcasts, b_rows = count_broadcasts()
                test.eq(n_broadcasts, 1)
                test.eq(b_rows[1].topic, "nav.changed")
                test.eq(b_rows[1].authorized, "yes")

                -- Verify AppearanceRead reflects all persisted updates and hidden item override.
                local after, aerr = admin:call(READ_TOOL, {})
                test.is_nil(aerr, tostring(aerr))
                test.eq(after.title, "Acme Workspace")
                test.eq(after.primary_color, "#2563eb")
                test.eq(after.home, "/ui-test-surface")
                test.eq(after.layout, "horizontal")
                test.eq(after.new_chat.visible, false)
                test.eq(after.categories[1].label, "Operations")
                local surface_row
                for _, item in ipairs(after.items) do
                    if item.route_name == "ui-test-surface" then surface_row = item end
                end
                test.not_nil(surface_row)
                test.eq(surface_row.hidden, true)
                test.eq(surface_row.label, "Ops Console")
                test.eq(surface_row.category, "ops")
                test.eq(surface_row.order, 5)

                -- Partial chat_appearance merge preserves navigation.visible = false while updating placement & sessions intro.
                local partial, perr = admin:call(MANAGE_TOOL, {
                    action = "update_config",
                    chat_appearance = {
                        navigation = { placement = "last" },
                        sessions = { intro = "hidden" },
                    },
                })
                test.is_nil(perr, tostring(perr))
                test.eq(partial.new_chat.visible, false)
                test.eq(partial.new_chat.placement, "last")
                test.eq(partial.chat_appearance.sessions.intro, "hidden")

                -- Empty {} resets chat_appearance back to inherited default.
                local reset_chat, rcerr = admin:call(MANAGE_TOOL, {
                    action = "update_config",
                    chat_appearance = {},
                })
                test.is_nil(rcerr, tostring(rcerr))
                test.eq(json.encode(reset_chat.chat_appearance), "{}")
                test.is_nil(reset_chat.new_chat)
            end)

            -- Restore original settings cleanly.
            admin:call(MANAGE_TOOL, {
                action = "update_config",
                title = initial.title,
                primary_color = initial.primary_color,
                home = initial.home,
                layout = initial.layout,
                categories = initial.categories,
                overrides = initial.overrides,
                custom_items = initial.custom_items,
                chat_appearance = initial.chat_appearance,
            })
            if not ok then error(test_err) end
        end)

        test.it("uploads and resets workspace logo via AppearanceManage and serves exact bytes", function()
            local admin = admin_caller()
            local initial = assert(admin:call(READ_TOOL, {}))
            local source = assert(fs.get("app:module_source"))
            local png_bytes = assert(source:readfile("test/fixtures/logo.png"))

            local ok, test_err = pcall(function()
                clear_broadcasts()
                local up, uerr = admin:call(MANAGE_TOOL, {
                    action = "upload_logo",
                    filename = "brand.png",
                    mime_type = "image/png",
                    data_base64 = base64.encode(png_bytes),
                })
                test.is_nil(uerr, tostring(uerr))
                test.eq(up.success, true)
                test.eq(up.url, "/api/public/branding/logo")
                test.eq(up.filename, "logo.png")
                test.eq(up.size, #png_bytes)
                test.eq(up.content_type, "image/png")
                test.eq(up.applied, true)

                local after = assert(admin:call(READ_TOOL, {}))
                test.eq(after.logo_url, "/api/public/branding/logo")

                local served, serr = http_client.get(base_url() .. up.url, { timeout = 10 })
                test.is_nil(serr)
                test.eq(served.status_code, 200)
                test.eq(served.headers["Content-Type"], "image/png")
                test.eq(served.headers["X-Content-Type-Options"], "nosniff")
                test.eq(tostring(served.body), png_bytes)

                local n_after_up = count_broadcasts()
                test.eq(n_after_up, 1)

                -- reset_logo clears logo_url back to "" and broadcasts nav.changed.
                local reset, rerr = admin:call(MANAGE_TOOL, { action = "reset_logo" })
                test.is_nil(rerr, tostring(rerr))
                test.eq(reset.success, true)
                test.eq(reset.logo_url, "")
                test.eq(assert(admin:call(READ_TOOL, {})).logo_url, "")
                local n_after_reset = count_broadcasts()
                test.eq(n_after_reset, 2)

                -- apply_logo = false stores bytes without setting logo_url.
                local stored_only, soerr = admin:call(MANAGE_TOOL, {
                    action = "upload_logo",
                    filename = "brand.png",
                    mime_type = "image/png",
                    data_base64 = base64.encode(png_bytes),
                    apply_logo = false,
                })
                test.is_nil(soerr, tostring(soerr))
                test.eq(stored_only.applied, false)
                test.eq(assert(admin:call(READ_TOOL, {})).logo_url, "")
            end)

            admin:call(MANAGE_TOOL, { action = "update_config", logo_url = initial.logo_url })
            if not ok then error(test_err) end
        end)

        test.it("rejects illegible colors, unsafe home/logo URLs, SVG uploads, mismatched MIME, and oversized images", function()
            local admin = admin_caller()

            -- Illegible WCAG colors (#ffffff on light, #000000 on dark) and invalid hex.
            for _, bad_color in ipairs({ "#ffffff", "#000000", "#fefefe", "blue", "#12345" }) do
                local v, err = admin:call(MANAGE_TOOL, { action = "update_config", primary_color = bad_color })
                test.is_nil(v, "must reject primary_color " .. bad_color)
                test.is_true(errors.is(err, errors.INVALID), bad_color .. ": " .. tostring(err))
            end

            -- Unsafe home paths.
            for _, bad_home in ipairs({ "//evil.test", "https://evil.test", "dashboards" }) do
                local v, err = admin:call(MANAGE_TOOL, { action = "update_config", home = bad_home })
                test.is_nil(v, "must reject home " .. bad_home)
                test.is_true(errors.is(err, errors.INVALID), bad_home .. ": " .. tostring(err))
            end

            -- Off-origin or SVG logo URLs.
            for _, bad_logo in ipairs({ "https://evil.test/logo.png", "/kickside-branding/logo.svg", "javascript:alert(1)" }) do
                local v, err = admin:call(MANAGE_TOOL, { action = "update_config", logo_url = bad_logo })
                test.is_nil(v, "must reject logo_url " .. bad_logo)
                test.is_true(errors.is(err, errors.INVALID), bad_logo .. ": " .. tostring(err))
            end

            -- Invalid layout.
            local lv, lerr = admin:call(MANAGE_TOOL, { action = "update_config", layout = "diagonal" })
            test.is_nil(lv)
            test.is_true(errors.is(lerr, errors.INVALID))

            -- SVG upload rejected (both explicit mime and omitted mime).
            local svg_b64 = base64.encode("<svg xmlns='http://www.w3.org/2000/svg'/>")
            local sv1, serr1 = admin:call(MANAGE_TOOL, {
                action = "upload_logo",
                filename = "evil.svg",
                mime_type = "image/svg+xml",
                data_base64 = svg_b64,
            })
            test.is_nil(sv1)
            test.is_true(errors.is(serr1, errors.INVALID), tostring(serr1))

            local sv2, serr2 = admin:call(MANAGE_TOOL, {
                action = "upload_logo",
                filename = "evil.svg",
                data_base64 = svg_b64,
            })
            test.is_nil(sv2)
            test.is_true(errors.is(serr2, errors.INVALID), tostring(serr2))

            -- Mismatched extension vs MIME type rejected.
            local mm, mmerr = admin:call(MANAGE_TOOL, {
                action = "upload_logo",
                filename = "brand.png",
                mime_type = "image/jpeg",
                data_base64 = base64.encode("not-a-jpg"),
            })
            test.is_nil(mm)
            test.is_true(errors.is(mmerr, errors.INVALID), tostring(mmerr))

            -- Oversized (> 2 MiB) upload rejected.
            local big_b64 = string.rep("A", 3 * 1024 * 1024)
            local bv, berr = admin:call(MANAGE_TOOL, {
                action = "upload_logo",
                filename = "huge.png",
                mime_type = "image/png",
                data_base64 = big_b64,
            })
            test.is_nil(bv)
            test.is_true(errors.is(berr, errors.INVALID), tostring(berr))

            -- Empty update_config rejected.
            local ev, eerr = admin:call(MANAGE_TOOL, { action = "update_config" })
            test.is_nil(ev)
            test.is_true(errors.is(eerr, errors.INVALID))
        end)

        test.it("broadcasts nav.changed under an MCP session scope that denies realtime.broadcast and refuses direct broadcaster calls", function()
            local _, actor = admin_caller()
            local mcp_denied_scope = assert(security.new_scope({
                assert(security.policy("app:admin_without_broadcast")),
                assert(security.policy("app:mcp_deny_realtime_broadcast")),
            }))
            test.eq(mcp_denied_scope:evaluate(actor, "realtime.broadcast", "kickside.realtime:nav.changed"), "deny")

            local mcp_admin = funcs.new():with_actor(actor):with_scope(mcp_denied_scope)
            local initial, init_err = mcp_admin:call(READ_TOOL, {})
            test.is_nil(init_err, tostring(init_err))

            local ok, test_err = pcall(function()
                clear_broadcasts()
                local upd, uerr = mcp_admin:call(MANAGE_TOOL, {
                    action = "update_config",
                    title = "MCP Broadcast Test",
                    primary_color = "#1D4ED8",
                })
                test.is_nil(uerr, tostring(uerr))
                test.eq(upd.success, true)
                test.eq(upd.title, "MCP Broadcast Test")
                test.eq(upd.primary_color, "#1d4ed8")

                local n_broadcasts, b_rows = count_broadcasts()
                test.eq(n_broadcasts, 1)
                test.eq(b_rows[1].topic, "nav.changed")
                test.eq(b_rows[1].authorized, "yes")
            end)

            mcp_admin:call(MANAGE_TOOL, {
                action = "update_config",
                title = initial.title,
                primary_color = initial.primary_color,
            })
            if not ok then error(test_err) end

            -- Ordinary member cannot invoke the private broadcaster directly.
            local member = member_caller()
            local bv, berr = member:call(BROADCAST_FUNC, {})
            test.is_nil(bv)
            test.not_nil(berr)
            test.is_true(errors.is(berr, errors.PERMISSION_DENIED), tostring(berr))

            -- Even a caller holding ADMIN_POLICY alone cannot invoke the private broadcaster directly.
            local admin_only_scope = assert(security.new_scope({
                assert(security.policy(ADMIN_POLICY)),
            }))
            local admin_only = funcs.new():with_actor(actor):with_scope(admin_only_scope)
            local av, aerr = admin_only:call(BROADCAST_FUNC, {})
            test.is_nil(av)
            test.not_nil(aerr)
            test.is_true(errors.is(aerr, errors.PERMISSION_DENIED), tostring(aerr))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
