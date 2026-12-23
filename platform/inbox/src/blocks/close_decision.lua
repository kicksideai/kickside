-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Closes the review of a wait that ended without an answer, with the reason.
local inbox_writer = require("inbox_writer")
local decision_item = require("decision_item")

local M = {}
type Map = { [string]: any }

function M.close(args: any): (Map?, any?)
    local a = type(args) == "table" and (args :: Map) or {}
    local id = decision_item.id(a.dataflow_id, a.signal_id)
    if not id then
        return nil, errors.new({ kind = errors.INVALID, message = "dataflow_id and signal_id are required" })
    end
    local note = decision_item.note(a.reason)
    local _, err = inbox_writer.close(id, { status_label = note.label, closing_note = note.message,
        closing_reason = note.reason })
    if err then return nil, err end
    return { ok = true, message = note.message }, nil
end

return M
