-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GetInboxItem tool: fetches one full inbox item owned by the authenticated
-- actor, including metadata, resolution outcome, and viewer-scoped file info.

local security = require("security")
local reader = require("inbox_reader")
local inbox_files = require("inbox_files")
local object_fields = require("object_fields")
local inbox_types = require("inbox_types")

local function non_empty_string(value: any): boolean
    return type(value) == "string" and value ~= ""
end

local function handle(args: any): (any?, any?)
    args = type(args) == "table" and args or {}

    local actor = security.actor()
    local actor_id = actor and actor:id() or nil
    if not non_empty_string(actor_id) then
        return nil, errors.new({ message = "authenticated actor is required", kind = errors.PERMISSION_DENIED })
    end

    local id = args.id
    if not non_empty_string(id) then
        return nil, errors.new({ message = "id is required", kind = errors.INVALID })
    end

    local item, err = reader.get(id)
    if err then return nil, err end
    if not item or (item :: any).actor_id ~= actor_id then
        return nil, errors.new({ message = inbox_types.ERROR.NOT_FOUND, kind = errors.NOT_FOUND })
    end

    local r = item :: { [string]: any }
    local files = nil
    if r.files ~= nil then
        local listed, files_err = inbox_files.list(r.files)
        if not files_err then files = listed end
    end

    return {
        item = {
            id = r.id,
            item_type = r.item_type,
            title = r.title,
            content = r.content,
            status = r.status,
            priority = r.priority,
            is_read = r.read_at ~= nil,
            read_at = r.read_at,
            is_archived = r.archived_at ~= nil,
            archived_at = r.archived_at,
            created_at = r.created_at,
            resolved_at = r.resolved_at,
            action = r.action,
            form = r.form ~= nil and object_fields.object(r.form) or nil,
            metadata = object_fields.object(r.metadata),
            files = files,
            file_count = r.files ~= nil and #r.files or 0,
        },
    }, nil
end

return { handle = handle }
