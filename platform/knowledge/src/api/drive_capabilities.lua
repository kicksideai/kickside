-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local engines = require("engines")
local kb_access = require("kb_access")

local M = {}
type Dependencies = {
    get_kb: (string, integer) -> (any?, any?),
    resolve_engine: (string) -> (any?, error?),
    engine_by_impl: (string) -> (any?, error?),
}

local defaults: Dependencies = {
    get_kb = kb_access.get,
    resolve_engine = engines.resolve,
    engine_by_impl = engines.by_impl,
}

function M.recursive(registry: any, component: any, kb_id: string, dependencies: Dependencies?): boolean
    local deps = dependencies or defaults
    if type(component.get_context_snapshot) ~= "function" then return false end
    for _, id in ipairs({"kickside.uploads:attachment_relative_path_capability",
        "kickside.automation:config_revision_capability", "kickside.sync:confirm_subfolder_removal_capability"}) do
        if not registry.get(id) then return false end
    end

    local kb = deps.get_kb(kb_id, component.ACCESS.WRITE)
    if not kb then return false end
    local engine
    if type(kb.meta.kb_type) == "string" and kb.meta.kb_type ~= "" then
        engine = deps.resolve_engine(kb.meta.kb_type)
    else
        engine = deps.engine_by_impl(kb.impl_id)
    end
    return engine ~= nil and engine.impl_id == kb.impl_id and engine.displays_relative_paths == true
end

return M
