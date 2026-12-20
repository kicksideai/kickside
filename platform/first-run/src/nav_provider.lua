-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The Finish setup navigation entry: a link to the checklist page that names
-- how many items are left. It exists while setup is open for the caller and an
-- item is left: setup_open answers only to callers with setup access, so
-- everyone else gets no entry, and a closed setup leaves none behind.
local funcs = require("funcs")

local function list(_args: any): ({items: {any}, categories: {any}}, any?)
    local open, err = funcs.call("kickside.first-run:setup_open")
    if err or open ~= true then return {items = {}, categories = {}}, nil end
    local state, state_err = funcs.call("kickside.first-run:setup_items")
    if state_err then return {items = {}, categories = {}}, state_err end
    if state.remaining == 0 then return {items = {}, categories = {}}, nil end
    return {items = {{
        id = "first_run_setup",
        title = "Finish setup (" .. tostring(state.remaining) .. ")",
        description = "Name your workspace, add a model, modules or an external agent.",
        icon = "tabler:sparkles",
        path = "/setup/continue",
        route_name = "first_run_setup",
        order = 5,
    }}, categories = {}}, nil
end

return {list = list}
