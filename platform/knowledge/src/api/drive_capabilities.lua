-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A partially upgraded host must not offer recursive sync: each marker names a
-- required part of the provider, deletion, metadata and display contract.
local M = {}
function M.recursive(registry: any, component: any, kb_id: string): boolean
    if type(component.get_context_snapshot) ~= "function" then return false end
    local rows = component.query({component_ids = {kb_id}, access_mask = component.ACCESS.WRITE})
    local kb = type(rows) == "table" and rows[1] or nil
    if type(kb) ~= "table" or kb.impl_id ~= "kickside.kb10:embeddable" then return false end
    for _, id in ipairs({"kickside.google.source:drive_tree", "kickside.uploads:attachment_relative_path_capability",
        "kickside.automation:config_revision_capability", "kickside.sync:confirm_subfolder_removal_capability",
        "kickside.kb10:document_relative_path_capability"}) do
        if not registry.get(id) then return false end
    end
    return true
end
return M
