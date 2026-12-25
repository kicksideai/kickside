-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- ListInboxItems tool: lists compact summaries of the authenticated actor's
-- inbox items with status, unread, item_type, priority, and text filters.

local security = require("security")
local reader = require("inbox_reader")
local inbox_types = require("inbox_types")

local DEFAULT_LIMIT = 20
local MAX_LIMIT = 50
local VALID_STATUS: { [string]: boolean } = {
    pending = true,
    resolved = true,
    archived = true,
    all = true,
}
local VALID_PRIORITY: { [string]: boolean } = {
    low = true,
    normal = true,
    high = true,
    urgent = true,
}

local function non_empty_string(value: any): boolean
    return type(value) == "string" and value ~= ""
end

local function preview_of(item: any): string
    local md = type(item.metadata) == "table" and item.metadata or nil
    if md and type(md.preview) == "string" then
        local text = (md.preview :: string):gsub("%s+", " "):match("^%s*(.-)%s*$") or ""
        if text ~= "" then return #text > 160 and (text:sub(1, 157) .. "...") or text end
    end
    if type(item.content) == "string" and item.content ~= "" then
        for line in (item.content :: string):gmatch("[^\r\n]+") do
            local trimmed = line:gsub("^%s*[>#%-%*%+]+%s*", ""):gsub("%s+", " "):match("^%s*(.-)%s*$") or ""
            if trimmed ~= "" then
                return #trimmed > 160 and (trimmed:sub(1, 157) .. "...") or trimmed
            end
        end
    end
    return ""
end

local function handle(args: any): (any?, any?)
    args = type(args) == "table" and args or {}

    local actor = security.actor()
    if not actor or not non_empty_string(actor:id()) then
        return nil, errors.new({ message = "authenticated actor is required", kind = errors.PERMISSION_DENIED })
    end

    local status = args.status
    if status == nil or status == "" then
        status = "pending"
    elseif type(status) ~= "string" or not VALID_STATUS[status] then
        return nil, errors.new({ message = "status must be one of pending, resolved, archived, all", kind = errors.INVALID })
    end

    local priority = args.priority
    if priority ~= nil and priority ~= "" and (type(priority) ~= "string" or not VALID_PRIORITY[priority]) then
        return nil, errors.new({ message = "priority must be one of low, normal, high, urgent", kind = errors.INVALID })
    end

    if args.unread ~= nil and type(args.unread) ~= "boolean" then
        return nil, errors.new({ message = "unread must be a boolean", kind = errors.INVALID })
    end

    local page = tonumber(args.page) or 1
    if page < 1 or page ~= math.floor(page) then
        return nil, errors.new({ message = "page must be a positive integer", kind = errors.INVALID })
    end
    local limit = tonumber(args.limit) or DEFAULT_LIMIT
    if limit < 1 or limit ~= math.floor(limit) then
        return nil, errors.new({ message = "limit must be a positive integer", kind = errors.INVALID })
    end
    if limit > MAX_LIMIT then limit = MAX_LIMIT end

    local q = reader.query()
    if status == "archived" then
        q:archived()
    elseif status == "resolved" then
        q:resolved():exclude_archived()
    elseif status == "pending" then
        q:by_status(inbox_types.STATUS.PENDING):exclude_archived()
    end

    if args.unread == true then
        q:by_read(false)
    elseif args.unread == false then
        q:by_read(true)
    end

    if non_empty_string(args.item_type) then q:by_type(args.item_type) end
    if non_empty_string(priority) then q:by_priority(priority) end
    if non_empty_string(args.query) then q:search(args.query) end

    local total_count, count_err = q:count()
    if count_err then return nil, count_err end

    q:page(page, limit)
    local rows, err = q:all()
    if err then return nil, err end
    local counts, counts_err = q:counts()
    if counts_err then return nil, counts_err end

    local items = {}
    for _, row in ipairs(rows or {}) do
        local r = row :: { [string]: any }
        items[#items + 1] = {
            id = r.id,
            item_type = r.item_type,
            title = r.title,
            preview = preview_of(r),
            status = r.status,
            priority = r.priority,
            is_read = r.read_at ~= nil,
            is_archived = r.archived_at ~= nil,
            created_at = r.created_at,
            resolved_at = r.resolved_at,
            action = r.action,
            file_count = r.files ~= nil and #r.files or 0,
        }
    end

    local total = total_count or #items
    return {
        items = items,
        count = #items,
        total_count = total,
        page = page,
        limit = limit,
        has_more = (page * limit) < total,
        counts = type(counts) == "table" and counts or {},
    }, nil
end

return { handle = handle }
