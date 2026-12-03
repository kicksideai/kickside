-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Universal Uploads delete stage. It receives the upload id from Uploads but
-- delegates each destructive decision to the opaque Uploads relation id.
local links = require("upload_link_repo")
local thread_ingest = require("thread_ingest")

local M = {}

function M.run(args: any): any
    local upload_id = type(args) == "table" and args.upload_id or nil
    if type(upload_id) ~= "string" or upload_id == "" then
        return {success = false, error = "upload_id is required"}
    end
    local after = nil
    while true do
        local rows, next_after, list_err = links.list_fenced_page(upload_id, "knowledge.content", after)
        if list_err then return {success = false, error = tostring(list_err)} end
        for _, link in ipairs(rows or {}) do
            -- The cleanup handler accepts only the opaque ID and reloads the
            -- immutable fenced row, so another caller cannot forge a target.
            local result, cleanup_err = thread_ingest.delete_fenced_upload_link(link.link_id)
            if cleanup_err or type(result) ~= "table" or result.success ~= true then
                return {success = false, error = tostring(cleanup_err or "upload link cleanup reported no success")}
            end
        end
        if not next_after then break end
        after = next_after
    end
    return {success = true}
end

return M
