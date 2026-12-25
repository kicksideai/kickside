-- PUT /nav/config updates editable navigation and appearance settings through
-- the canonical appearance_service (backed by kickside/settings). The router
-- enforces administrator access, and the writer uses the current actor for
-- audit records.

local http = require("http")
local json = require("json")
local security = require("security")
local appearance_service = require("appearance_service")

local CHAT_APPEARANCE_RESET_SCHEMA = {
    type = "object",
    required = { "chat_appearance" },
    properties = { chat_appearance = { type = "object", maxProperties = 0 } },
}

local function handler()
    local res = http.response()
    local req = http.request()
    if not res or not req then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)

    local actor = security.actor()
    local scope = security.scope()
    if not actor or not scope then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end

    local raw, raw_err = req:body()
    if raw_err or type(raw) ~= "string" then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "invalid request body" })
        return
    end
    local body, perr = json.decode(raw)
    if perr or type(body) ~= "table" then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "invalid json" })
        return
    end

    local b = body :: { [string]: any }
    local appearance = b.chat_appearance
    -- An empty object is the inherited value returned by GET /nav/list.
    -- Check the wire shape so arrays and null-valued fields cannot trigger a reset.
    local reset_appearance = type(appearance) == "table" and next(appearance) == nil
        and json.validate_string(CHAT_APPEARANCE_RESET_SCHEMA, raw)

    local saved, ferr = appearance_service.update_config(actor, scope, b, {
        reset_appearance = reset_appearance,
        strict_primary_color = false,
        strict_layout = false,
    })
    if not saved then
        local status = (ferr and ferr.status) or http.STATUS.BAD_REQUEST
        res:set_status(status)
        local payload: { [string]: any } = {
            success = false,
            error = ferr and ferr.error or "failed to update configuration",
        }
        if ferr and ferr.updated then
            payload.updated = ferr.updated
        end
        res:write_json(payload)
        return
    end

    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, updated = saved.updated })
end

return { handler = handler }
