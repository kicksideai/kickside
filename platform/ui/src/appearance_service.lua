-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Shared workspace appearance & navigation domain service.
-- Owns canonical validation, kickside/settings persistence, branding logo
-- storage, effective navigation assembly, and nav.changed realtime broadcast
-- so HTTP endpoints (set_config, upload_logo) and admin agent tools
-- (AppearanceRead, AppearanceManage) never diverge.

local contract = require("contract")
local registry = require("registry")
local security = require("security")
local logger = require("logger"):named("kickside.ui.appearance")
local nav = require("nav")
local nav_providers = require("nav_providers")
local ui_types = require("ui_types")
local branding = require("branding")
local chat_appearance = require("chat_appearance")

type Map = { [string]: any }

local SETTINGS_CONTRACT = ui_types.CONTRACT.SETTINGS
local REALTIME_CONTRACT = ui_types.CONTRACT.REALTIME
local NAV_PROVIDER_CONTRACT = ui_types.CONTRACT.NAV_PROVIDER

local MAX_BYTES: number = ui_types.BRANDING_UPLOAD.max_bytes
local TYPE_LABELS: { string } = {}
for _, format in ipairs(ui_types.BRANDING_UPLOAD.formats) do
    TYPE_LABELS[#TYPE_LABELS + 1] = tostring(format.label)
end
local TYPE_LIST_TEXT = table.concat(TYPE_LABELS, ", ")

local SETTABLE: { [string]: string } = {}
SETTABLE[ui_types.KEY.LAYOUT] = "string"
SETTABLE[ui_types.KEY.OVERRIDES] = "table"
SETTABLE[ui_types.KEY.CATEGORIES] = "table"
SETTABLE[ui_types.KEY.CUSTOM_ITEMS] = "table"
SETTABLE[ui_types.KEY.TITLE] = "string"
SETTABLE[ui_types.KEY.LOGO_URL] = "string"
SETTABLE[ui_types.KEY.HOME] = "string"
SETTABLE[ui_types.KEY.PRIMARY_COLOR] = "string"

local M = {}

local function shallow_copy(src: any): Map
    local out: Map = {}
    if type(src) == "table" then
        for k, v in pairs(src :: Map) do
            out[k] = v
        end
    end
    return out
end

local function default_chat_profile(): Map
    return {
        intro = "default",
        markdown = "",
        show_message = true,
        show_agent_picker = true,
    }
end

local function default_chat_appearance(): Map
    return {
        navigation = { visible = true, placement = "first" },
        sessions = default_chat_profile(),
        sidebar = default_chat_profile(),
    }
end

local function merge_profile(base: any, current: any, patch: any): any
    if patch ~= nil and type(patch) ~= "table" then
        return patch
    end
    local out = shallow_copy(base)
    if type(current) == "table" then
        for k, v in pairs(current :: Map) do
            out[k] = v
        end
    end
    if type(patch) == "table" then
        for k, v in pairs(patch :: Map) do
            out[k] = v
        end
    end
    return out
end

local function merge_chat_appearance(current: any, patch: any, hide_new_chat: any): Map
    local defaults = default_chat_appearance()
    local cur: Map = type(current) == "table" and (current :: Map) or {}
    local p: Map = type(patch) == "table" and (patch :: Map) or {}
    local merged: Map = {
        navigation = merge_profile(defaults.navigation, cur.navigation, p.navigation),
        sessions = merge_profile(defaults.sessions, cur.sessions, p.sessions),
        sidebar = merge_profile(defaults.sidebar, cur.sidebar, p.sidebar),
    }
    -- Preserve any unknown top-level keys from patch so canonical validate() rejects them.
    for k, v in pairs(p) do
        if k ~= "navigation" and k ~= "sessions" and k ~= "sidebar" then
            merged[k] = v
        end
    end
    if hide_new_chat ~= nil then
        if type(merged.navigation) ~= "table" then
            merged.navigation = shallow_copy(defaults.navigation)
        end
        (merged.navigation :: Map).visible = not (hide_new_chat == true)
    end
    return merged
end

local function open_settings(actor: any, scope: any): (any?, string?)
    local def, derr = contract.get(SETTINGS_CONTRACT)
    if derr or not def then
        return nil, "settings contract: " .. tostring(derr)
    end
    local inst, oerr = (def :: any):with_actor(actor):with_scope(scope):open()
    if oerr or not inst then
        return nil, "settings open: " .. tostring(oerr)
    end
    return inst, nil
end

-- Broadcasts nav.changed to all connected clients via the realtime contract.
-- A missing realtime binding leaves nothing to notify; a refused broadcast is
-- returned as an error string.
function M.broadcast_changed(actor: any, scope: any): string?
    local def = contract.get(REALTIME_CONTRACT)
    if not def then return nil end
    local inst, open_err = (def :: any):with_actor(actor):with_scope(scope):open()
    if open_err or not inst then return "realtime open: " .. tostring(open_err) end
    local result, broadcast_err = inst:broadcast({ topic = "nav.changed", data = {} })
    if broadcast_err then return tostring(broadcast_err) end
    if type(result) ~= "table" or result.success ~= true then
        return tostring(type(result) == "table" and result.error or "no broadcast result")
    end
    return nil
end

function M.read_config(actor: any, scope: any): (Map?, string?)
    local inst, oerr = open_settings(actor, scope)
    if not inst then return nil, oerr end
    local settings, read_err = inst:get_namespace({ namespace = ui_types.SETTINGS_NS })
    if read_err then return nil, tostring(read_err) end
    if type(settings) ~= "table" or not settings.success then
        return nil, tostring(type(settings) == "table" and settings.error or "settings read failed")
    end
    local cfg = shallow_copy(settings.values)
    if cfg.logo_url then
        cfg.logo_url = branding.resolve_url(cfg.logo_url)
    end
    return {
        config = cfg,
        overridden = type(settings.overridden) == "table" and settings.overridden or {},
    }, nil
end

local function nav_provider_port(actor: any, scope: any): (any?, any?)
    local def, derr = contract.get(NAV_PROVIDER_CONTRACT)
    if derr or not def then return nil, derr or "nav_provider contract not found" end

    local function bindings(): (any?, any?)
        local ids, err = (def :: any):implementations()
        if err or type(ids) ~= "table" then
            return nil, err or "nav_provider implementations returned no result"
        end
        local out: { any } = {}
        for _, raw_id in ipairs(ids :: { any }) do
            local id = tostring(raw_id)
            local entry, entry_err = registry.get(id)
            if entry_err then return nil, entry_err end
            local meta = (type(entry) == "table" and (entry :: any).meta) or {}
            out[#out + 1] = { id = id, priority = tonumber((meta :: any).priority) or 0 }
        end
        return out, nil
    end

    local function start(binding_id: string, args: any, _timeout_ms: number): (any?, any?)
        local inst, oerr = (def :: any):with_actor(actor):with_scope(scope):open(binding_id)
        if oerr or not inst then return nil, oerr or "nav_provider binding did not open" end
        local future, cerr = inst:list_async(args)
        if cerr then return nil, cerr end
        return future, nil
    end

    return { bindings = bindings, start = start }, nil
end

local function caller_locale(actor: any, scope: any): string
    local def = contract.get(ui_types.CONTRACT.PROFILE)
    if not def then return ui_types.DEFAULT_LOCALE end
    local inst = (def :: any):with_actor(actor):with_scope(scope):open()
    if not inst then return ui_types.DEFAULT_LOCALE end
    local r: any = inst:get({ namespace = ui_types.PROFILE_LOCALE_NS, key = ui_types.PROFILE_LOCALE_KEY })
    if r and r.success and type(r.value) == "string" and r.value ~= "" then return r.value :: string end
    return ui_types.DEFAULT_LOCALE
end

-- Reads the full administrative appearance config and effective nav items
-- (including hidden surfaces).
function M.read_appearance(actor: any, scope: any): (Map?, string?)
    local state, rerr = M.read_config(actor, scope)
    if not state then return nil, rerr end
    local cfg = state.config :: Map

    local port, perr = nav_provider_port(actor, scope)
    local collected: nav_providers.Collected? = nil
    if port then
        collected, perr = nav_providers.collect(port, {
            locale = caller_locale(actor, scope),
            manage = true,
        })
    end
    if not collected then
        logger:error("nav providers unavailable", { error = tostring(perr) })
        return nil, "navigation providers unavailable"
    end

    local effective = nav.effective(cfg, collected.items, true, collected.categories)
    local compact_items: { Map } = {}
    for _, item in ipairs(effective.items :: { Map }) do
        compact_items[#compact_items + 1] = {
            id = item.id,
            route_name = item.route_name,
            label = item.label,
            path = item.path,
            category = item.category,
            order = item.order,
            hidden = item.hidden == true,
        }
    end

    local appearance = cfg.chat_appearance
    local new_chat = type(appearance) == "table" and (appearance :: Map).navigation or nil

    return {
        title = cfg.title or ui_types.DEFAULT_TITLE,
        logo_url = cfg.logo_url or "",
        primary_color = cfg.primary_color or "",
        home = ui_types.safe_home_path(cfg.home),
        layout = effective.layout,
        chat_appearance = appearance or {},
        new_chat = new_chat,
        categories = cfg.categories or {},
        overrides = cfg.overrides or {},
        custom_items = cfg.custom_items or {},
        overridden = state.overridden,
        logo_upload = ui_types.BRANDING_UPLOAD,
        items = compact_items,
        count = #compact_items,
    }, nil
end

-- Validates and writes one or more workspace appearance settings through
-- kickside/settings and broadcasts nav.changed when at least one key changed.
-- opts:
--   reset_appearance: boolean (true when raw JSON explicitly carried chat_appearance: {})
--   merge_chat_appearance: boolean (true for tool partial updates + hide_new_chat shortcut)
--   strict_primary_color: boolean (true to refuse invalid/illegible hex colors instead of clearing)
--   strict_layout: boolean (true to require layout in {vertical, horizontal})
-- Returns { updated = { string } } on success, or (nil, { status = number, error = string, updated = ... }).
function M.update_config(actor: any, scope: any, body: Map, opts: Map?): (Map?, Map?)
    local options: Map = type(opts) == "table" and (opts :: Map) or {}
    local inst, oerr = open_settings(actor, scope)
    if not inst then
        return nil, { status = 500, error = tostring(oerr) }
    end

    local appearance = body.chat_appearance
    local hide_new_chat = body.hide_new_chat
    if hide_new_chat ~= nil and type(hide_new_chat) ~= "boolean" then
        return nil, { status = 400, error = "hide_new_chat must be a boolean" }
    end

    local reset_appearance = options.reset_appearance == true
    local effective_appearance: any = nil
    if appearance ~= nil or hide_new_chat ~= nil then
        if appearance ~= nil and type(appearance) ~= "table" then
            return nil, { status = 400, error = "chat_appearance must be an object" }
        end
        if reset_appearance and hide_new_chat == nil then
            effective_appearance = {}
        elseif options.merge_chat_appearance == true then
            -- Explicit empty {} without hide_new_chat resets chat_appearance to inherited default.
            if type(appearance) == "table" and next(appearance :: Map) == nil and hide_new_chat == nil then
                reset_appearance = true
                effective_appearance = {}
            else
                local current_state, read_err = M.read_config(actor, scope)
                if not current_state then
                    return nil, { status = 500, error = tostring(read_err) }
                end
                local current_cfg = current_state.config :: Map
                local merged = merge_chat_appearance(current_cfg.chat_appearance, appearance, hide_new_chat)
                local result = chat_appearance.validate({ value = merged })
                if not result.valid then
                    return nil, { status = 400, error = tostring(result.error) }
                end
                effective_appearance = merged
            end
        else
            local result = chat_appearance.validate({ value = appearance })
            if not result.valid then
                return nil, { status = 400, error = tostring(result.error) }
            end
            effective_appearance = appearance
        end
    end

    -- Pre-validate all supplied scalar/table controls before writing anything so
    -- a bad field never leaves partial settings behind.
    local pending: { { key: string, value: any } } = {}
    for key, want in pairs(SETTABLE) do
        local v = body[key]
        if v ~= nil then
            if type(v) ~= want then
                return nil, { status = 400, error = key .. " must be a " .. want }
            end
            if key == ui_types.KEY.LAYOUT and options.strict_layout == true then
                if v ~= ui_types.LAYOUT.VERTICAL and v ~= ui_types.LAYOUT.HORIZONTAL then
                    return nil, { status = 400, error = "layout must be vertical or horizontal" }
                end
            end
            if key == ui_types.KEY.LOGO_URL and ui_types.safe_logo_url(v) ~= v then
                return nil, { status = 400, error = key .. " must be a same-origin app or branding URL" }
            end
            if key == ui_types.KEY.HOME and v ~= "" and ui_types.safe_home_path(v) ~= v then
                return nil, { status = 400, error = key .. " must be an in-app path starting with /" }
            end
            if key == ui_types.KEY.PRIMARY_COLOR then
                local trimmed = (v :: string):gsub("%s", "")
                local safe = ui_types.safe_primary_color(v)
                if options.strict_primary_color == true and trimmed ~= "" and safe == "" then
                    if not string.match(trimmed, "^#%x%x%x$") and not string.match(trimmed, "^#%x%x%x%x%x%x$") then
                        return nil, { status = 400, error = "primary_color must be a #rgb or #rrggbb hex color (or empty string to reset)" }
                    end
                    return nil, { status = 400, error = "primary_color " .. trimmed .. " fails WCAG contrast requirements against light or dark surfaces" }
                end
                v = safe
            end
            pending[#pending + 1] = { key = key, value = v }
        end
    end

    local updated: { string } = {}
    for _, item in ipairs(pending) do
        local r = inst:set({ namespace = ui_types.SETTINGS_NS, key = item.key, value = item.value })
        if not r or not r.success then
            return nil, { status = 400, error = item.key .. ": " .. tostring(r and r.error) }
        end
        updated[#updated + 1] = item.key
    end

    if effective_appearance ~= nil then
        local r
        if reset_appearance then
            r = inst:unset({ namespace = ui_types.SETTINGS_NS, key = "chat_appearance" })
        else
            r = inst:set({ namespace = ui_types.SETTINGS_NS, key = "chat_appearance", value = effective_appearance })
        end
        if not r or not r.success then
            return nil, { status = 400, error = "chat_appearance: " .. tostring(r and r.error) }
        end
        updated[#updated + 1] = "chat_appearance"
    end

    if #updated > 0 then
        local broadcast_err = M.broadcast_changed(actor, scope)
        if broadcast_err then
            return nil, { status = 500, updated = updated, error = "nav.changed broadcast: " .. broadcast_err }
        end
    end

    return { updated = updated }, nil
end

-- Validates a branding logo upload against BRANDING_UPLOAD rules (<= 2 MiB,
-- PNG/JPG/WebP/GIF only, strictly rejecting SVG and mismatched MIME/extension)
-- and stores it via branding.save.
function M.save_logo(bytes: any, filename: any, mime_type: any): (Map?, Map?)
    if type(bytes) ~= "string" or #bytes == 0 then
        return nil, { status = 400, error = "empty file" }
    end
    if #bytes > MAX_BYTES then
        return nil, { status = 400, error = "file too large (max 2MB)" }
    end
    if type(filename) ~= "string" or filename == "" then
        return nil, { status = 400, error = "filename is required" }
    end
    local ext = (filename:match("%.([%a%d]+)$") or ""):lower()
    local expected_mime = ui_types.BRANDING_IMAGE_MIME[ext]
    local mime = type(mime_type) == "string" and mime_type ~= "" and mime_type or ""
    if mime == "" and expected_mime then
        mime = expected_mime
    end
    if not mime:match("^image/") then
        return nil, { status = 400, error = "logo must be an image" }
    end
    if not expected_mime or expected_mime ~= mime then
        return nil, { status = 400, error = "unsupported image type (" .. TYPE_LIST_TEXT .. ")" }
    end

    branding.save(bytes, mime)
    return {
        url = branding.url(),
        filename = "logo." .. ext,
        size = #bytes,
        content_type = mime,
    }, nil
end

return M
