-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Identity and closing words of the Inbox item an Inbox review creates.
local M = {}

type Note = { reason: string, label: string, message: string }

local ENDED: Note = { reason = "ended", label = "Closed",
    message = "The workflow run no longer waits for this review." }

local NOTES: { [string]: Note } = {
    timed_out = { reason = "timed_out", label = "Timed out",
        message = "This review timed out before it was answered." },
    cancelled = { reason = "cancelled", label = "Cancelled",
        message = "The workflow run was cancelled before this review was answered." },
    failed = { reason = "failed", label = "Run failed",
        message = "The workflow run failed before this review was answered." },
    terminated = { reason = "terminated", label = "Run stopped",
        message = "The workflow run was stopped before this review was answered." },
}

function M.id(dataflow_id: any, signal_id: any): string?
    if type(dataflow_id) ~= "string" or dataflow_id == "" or type(signal_id) ~= "string" or signal_id == "" then
        return nil
    end
    return "workflow-decision:" .. dataflow_id .. ":" .. signal_id
end

function M.note(reason: any): Note
    local note: Note? = nil
    if type(reason) == "string" then note = NOTES[reason] end
    return note or ENDED
end

return M
