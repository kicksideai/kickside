-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- UpdateInboxItems tool: marks one or more actor-owned inbox items read/unread
-- or archived/unarchived.

local security = require("security")
local writer = require("inbox_writer")

local MAX_IDS = 50
local ACTIONS: { [string]: { read: boolean?, archived: boolean? } } = {
    mark_read = { read = true },
    mark_unread = { read = false },
    archive = { archived = true },
    unarchive = { archived = false },
}

local function non_empty_string(value: any): boolean
    return type(value) == "string" and value ~= ""
end

local function handle(args: any): (any?, any?)
    args = type(args) == "table" and args or {}

    local actor = security.actor()
    if not actor or not non_empty_string(actor:id()) then
        return nil, errors.new({ message = "authenticated actor is required", kind = errors.PERMISSION_DENIED })
    end

    local action = type(args.action) == "string" and args.action or ""
    local patch = ACTIONS[action]
    if not patch then
        return nil, errors.new({ message = "action must be one of mark_read, mark_unread, archive, unarchive", kind = errors.INVALID })
    end

    local ids: { string } = {}
    local seen: { [string]: boolean } = {}
    if non_empty_string(args.id) then
        ids[1] = args.id
        seen[args.id] = true
    end
    if type(args.ids) == "table" then
        for _, raw in ipairs(args.ids :: { any }) do
            if not non_empty_string(raw) then
                return nil, errors.new({ message = "each item id must be a non-empty string", kind = errors.INVALID })
            end
            if not seen[raw] then
                seen[raw] = true
                ids[#ids + 1] = raw
            end
        end
    end
    if #ids == 0 then
        return nil, errors.new({ message = "id or ids is required", kind = errors.INVALID })
    end
    if #ids > MAX_IDS then
        return nil, errors.new({ message = "at most " .. tostring(MAX_IDS) .. " items may be updated at once", kind = errors.INVALID })
    end

    local succeeded: { string } = {}
    local failed: { { id: string, error: string } } = {}
    for _, id in ipairs(ids) do
        local _, err = writer.update_state(id, patch)
        if err then
            failed[#failed + 1] = { id = id, error = tostring(err) }
        else
            succeeded[#succeeded + 1] = id
        end
    end

    return {
        success = #failed == 0,
        action = action,
        succeeded = succeeded,
        failed = failed,
    }, nil
end

return { handle = handle }
