-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- AppearanceManage admin tool: updates workspace branding, primary color,
-- home path, layout, navigation categories/overrides/custom items, and
-- chat_appearance (including hide_new_chat), plus logo upload and reset.
-- Enforces strict administrator access and delegates all validation, storage,
-- and nav.changed broadcasts to the canonical appearance_service.

local base64 = require("base64")
local security = require("security")
local ui_types = require("ui_types")
local appearance_service = require("appearance_service")
local tool_result = require("tool_result")

type Map = { [string]: any }

local CONFIG_GATE = "kickside.ui.api:set_config.endpoint"
local LOGO_GATE = "kickside.ui.api:upload_logo.endpoint"
-- 2 MiB binary encodes to <= 2,796,204 base64 chars; reject oversized strings before decoding.
local MAX_BASE64_CHARS = math.ceil(ui_types.BRANDING_UPLOAD.max_bytes / 3) * 4 + 1024

local UPDATE_FIELDS = {
    "title", "primary_color", "home", "logo_url", "layout",
    "categories", "overrides", "custom_items", "chat_appearance", "hide_new_chat",
}

local function require_admin(): (any?, any?, error?)
    local actor = security.actor()
    local scope = security.scope()
    if not actor or not scope then
        return nil, nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "authentication required" })
    end
    if not security.can("access", CONFIG_GATE) then
        return nil, nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "administrator access required to manage workspace appearance" })
    end
    return actor, scope, nil
end

local function handle_update_config(actor: any, scope: any, args: Map): (any?, error?)
    local has_field = false
    for _, key in ipairs(UPDATE_FIELDS) do
        if args[key] ~= nil then
            has_field = true
            break
        end
    end
    if not has_field then
        return tool_result.fail(errors.INVALID, "update_config requires at least one appearance field to update")
    end

    local saved, ferr = appearance_service.update_config(actor, scope, args, {
        merge_chat_appearance = true,
        strict_primary_color = true,
        strict_layout = true,
    })
    if not saved then
        local status = ferr and ferr.status or 400
        local kind = status >= 500 and errors.INTERNAL or errors.INVALID
        return tool_result.fail(kind, tostring(ferr and ferr.error or "failed to update appearance"))
    end

    local current, rerr = appearance_service.read_config(actor, scope)
    if not current then
        return { success = true, updated = saved.updated }, nil
    end
    local cfg = current.config :: Map
    local chat = cfg.chat_appearance
    return {
        success = true,
        updated = saved.updated,
        title = cfg.title or ui_types.DEFAULT_TITLE,
        logo_url = cfg.logo_url or "",
        primary_color = cfg.primary_color or "",
        home = ui_types.safe_home_path(cfg.home),
        layout = cfg.layout or ui_types.DEFAULT_LAYOUT,
        chat_appearance = chat or {},
        new_chat = type(chat) == "table" and (chat :: Map).navigation or nil,
        categories = cfg.categories or {},
        overrides = cfg.overrides or {},
        custom_items = cfg.custom_items or {},
    }, nil
end

local function handle_upload_logo(actor: any, scope: any, args: Map): (any?, error?)
    if not security.can("access", LOGO_GATE) then
        return tool_result.fail(errors.PERMISSION_DENIED, "administrator access required to upload workspace logo")
    end
    local encoded = args.data_base64
    if type(encoded) ~= "string" or encoded == "" then
        return tool_result.fail(errors.INVALID, "upload_logo requires non-empty data_base64")
    end
    -- Strip optional whitespace/newlines before checking base64 bounds.
    local compact = (encoded :: string):gsub("%s+", "")
    if compact == "" then
        return tool_result.fail(errors.INVALID, "upload_logo requires non-empty data_base64")
    end
    if #compact > MAX_BASE64_CHARS then
        return tool_result.fail(errors.INVALID, "file too large (max 2MB)")
    end
    local bytes, derr = base64.decode(compact)
    if derr or type(bytes) ~= "string" then
        return tool_result.fail(errors.INVALID, "invalid base64 image data")
    end

    local saved, serr = appearance_service.save_logo(bytes, args.filename, args.mime_type)
    if not saved then
        local status = serr and serr.status or 400
        local kind = status >= 500 and errors.INTERNAL or errors.INVALID
        return tool_result.fail(kind, tostring(serr and serr.error or "logo upload failed"))
    end

    local apply_logo = args.apply_logo ~= false
    if apply_logo then
        local updated, uerr = appearance_service.update_config(actor, scope, { logo_url = saved.url }, {})
        if not updated then
            local status = uerr and uerr.status or 500
            local kind = status >= 500 and errors.INTERNAL or errors.INVALID
            return tool_result.fail(kind, tostring(uerr and uerr.error or "failed to apply logo_url"))
        end
    else
        local berr = appearance_service.broadcast_changed(actor, scope)
        if berr then
            return tool_result.fail(errors.INTERNAL, "nav.changed broadcast: " .. berr)
        end
    end

    return {
        success = true,
        url = saved.url,
        filename = saved.filename,
        size = saved.size,
        content_type = saved.content_type,
        applied = apply_logo,
    }, nil
end

local function handle_reset_logo(actor: any, scope: any): (any?, error?)
    local saved, ferr = appearance_service.update_config(actor, scope, { logo_url = "" }, {})
    if not saved then
        local status = ferr and ferr.status or 500
        local kind = status >= 500 and errors.INTERNAL or errors.INVALID
        return tool_result.fail(kind, tostring(ferr and ferr.error or "failed to reset logo"))
    end
    return {
        success = true,
        updated = saved.updated,
        logo_url = "",
    }, nil
end

local function handler(args: any): (any?, error?)
    local actor, scope, auth_err = require_admin()
    if auth_err then
        return nil, auth_err
    end
    if type(args) ~= "table" then
        return tool_result.fail(errors.INVALID, "arguments object is required")
    end
    local input = args :: Map
    local action = input.action
    if action == "update_config" then
        return handle_update_config(actor, scope, input)
    elseif action == "upload_logo" then
        return handle_upload_logo(actor, scope, input)
    elseif action == "reset_logo" then
        return handle_reset_logo(actor, scope)
    end
    return tool_result.fail(errors.INVALID, "action must be update_config, upload_logo, or reset_logo")
end

return { handler = handler }
