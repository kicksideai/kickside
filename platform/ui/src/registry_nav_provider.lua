local shell = require("shell")
local ui_types = require("ui_types")

local M = {}

local SKIP: { [string]: boolean } = {}
SKIP["type"] = true
SKIP["private"] = true
SKIP["comment"] = true
SKIP["module"] = true
SKIP["module_version"] = true
SKIP["visible_when_any"] = true

-- A nav item may declare visible_when_any = <registry meta.type>: it is offered only while the caller can discover at
-- least one entry of that type, so a surface made of contributions is not offered to a caller who has none.
local function offered(meta: any, discovered: { [string]: boolean }): (boolean, any?)
    local required = meta.visible_when_any
    if type(required) ~= "string" or required == "" then return true, nil end
    if discovered[required] == nil then
        local entries, err = shell.discover(required)
        if err then return false, err end
        discovered[required] = #entries > 0
    end
    return discovered[required], nil
end

local function contributions_of(meta_type: string, with_id: boolean, discovered: { [string]: boolean }): (any?, any?)
    local out: { any } = {}
    local entries, err = shell.discover(meta_type)
    if err then return nil, err end
    for _, entry in ipairs(entries) do
        local e = entry :: { id: string, meta: any }
        local meta = e.meta or {}
        if not meta.private then
            local shown, shown_err = offered(meta, discovered)
            if shown_err then return nil, shown_err end
            if shown then
                local row: { [string]: any } = {}
                for k, v in pairs(meta :: { [string]: any }) do
                    if not SKIP[k] then row[k] = v end
                end
                if with_id then
                    row.id = e.id or ""
                    -- A declared entry's comment is its description.
                    if row.description == nil and type(meta.comment) == "string" then row.description = meta.comment end
                end
                out[#out + 1] = row
            end
        end
    end
    return out
end

function M.list(_args: any): (any?, any?)
    local discovered: { [string]: boolean } = {}
    local items, item_err = contributions_of(ui_types.NAV_ITEM_TYPE, true, discovered)
    if item_err then return nil, item_err end
    local categories, category_err = contributions_of(ui_types.NAV_CATEGORY_TYPE, false, discovered)
    if category_err then return nil, category_err end
    return {items = items, categories = categories}, nil
end

return M
