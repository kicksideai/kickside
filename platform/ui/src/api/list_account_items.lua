-- GET /account/items — the entries of the person's own account, discovered from
-- ui.account_item registry entries and ordered. Owned by the shell (kickside.ui):
-- a module contributes one (e.g. Linked accounts) by declaring a registry.entry.
-- `tabs` are the entries with a tab_tag, a component for a tab of the Profile page;
-- `items` are the entries with a component_tag, a component that opens as a popup.
-- An entry with both tags is in both lists, and its item says `tab`. registry.find runs as the caller, so an
-- entry the user cannot read is absent.
local http = require("http")
local shell = require("shell")

local function handler()
    local res = http.response()
    if not res then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)

    local entries, err = shell.discover("ui.account_item")
    if err then
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write_json({ success = false, error = "failed to load account menu" })
        return
    end

    local items, tabs = {}, {}
    for _, entry in ipairs(entries) do
        local e = (type(entry.data) == "table") and entry.data or entry
        if shell.is_key(e.key) then
            local label = shell.as_string(e.label, e.key, 80)
            local icon = shell.is_icon(e.icon) and e.icon or "tabler:link"
            local order = tonumber(e.order) or 100
            local has_tab = shell.is_component_tag(e.tab_tag)
            if shell.is_component_tag(e.component_tag) then
                items[#items + 1] = {
                    key = e.key, label = label, icon = icon, order = order, component_tag = e.component_tag,
                    tab = has_tab or nil,
                }
            end
            if has_tab then
                tabs[#tabs + 1] = {
                    key = e.key, label = label, icon = icon, order = order,
                    render = "component", component_tag = e.tab_tag,
                }
            end
        end
    end
    shell.sort_by_order(items)
    shell.sort_by_order(tabs)

    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, items = items, tabs = tabs })
end

return { handler = handler }
