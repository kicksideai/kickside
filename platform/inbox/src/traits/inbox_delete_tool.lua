-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- DeleteInboxItem tool: permanently removes one item owned by the caller.

local security = require("security")
local writer = require("inbox_writer")

local function non_empty_string(value: any): boolean
    return type(value) == "string" and value ~= ""
end

local function handle(args: any): (any?, any?)
    args = type(args) == "table" and args or {}

    local actor = security.actor()
    if not actor or not non_empty_string(actor:id()) then
        return nil, errors.new({ message = "authenticated actor is required", kind = errors.PERMISSION_DENIED })
    end

    if not non_empty_string(args.id) then
        return nil, errors.new({ message = "id is required", kind = errors.INVALID })
    end

    local _, err = writer.delete(args.id)
    if err then return nil, err end
    return { success = true, id = args.id }, nil
end

return { handle = handle }
