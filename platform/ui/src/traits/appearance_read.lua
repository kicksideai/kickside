-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- AppearanceRead admin tool: returns live workspace branding, theme tone,
-- default home path, chat_appearance / new_chat config, navigation overrides,
-- categories, custom items, and compact navigable item summaries.

local security = require("security")
local appearance_service = require("appearance_service")
local tool_result = require("tool_result")

local ADMIN_GATE = "kickside.ui.api:set_config.endpoint"

local function handler(_args: any): (any?, error?)
    local actor = security.actor()
    local scope = security.scope()
    if not actor or not scope then
        return tool_result.fail(errors.PERMISSION_DENIED, "authentication required")
    end
    if not security.can("access", ADMIN_GATE) then
        return tool_result.fail(errors.PERMISSION_DENIED, "administrator access required to read workspace appearance")
    end

    local state, err = appearance_service.read_appearance(actor, scope)
    if not state then
        return tool_result.fail(errors.INTERNAL, tostring(err))
    end
    state.success = true
    return state, nil
end

return { handler = handler }
