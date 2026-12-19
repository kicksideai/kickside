-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The Finish setup navigation entry. It exists while setup is open for the
-- caller: setup_open answers only to callers with setup access, so everyone else
-- gets no entry, and a closed setup leaves none behind.
local funcs = require("funcs")

local ITEM = {
    id = "first_run_setup",
    title = "Finish setup",
    description = "Name your workspace, add a model, modules or an external agent.",
    icon = "tabler:sparkles",
    path = "/finish-setup",
    route_name = "first_run_setup",
    order = 5,
    render = "component",
    component_tag = "kickside-first-run-resume",
}

local function list(_args: any): ({items: {any}, categories: {any}}, any?)
    local open, err = funcs.call("kickside.first-run:setup_open")
    if err or open ~= true then return {items = {}, categories = {}}, nil end
    return {items = {ITEM}, categories = {}}, nil
end

return {list = list}
