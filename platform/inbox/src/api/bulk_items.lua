-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- POST /inbox/bulk — apply a batch organization or lifecycle action
-- (mark_read, mark_unread, archive, unarchive, dismiss, delete) to a bounded
-- list of item ids owned by the authenticated actor.

local http = require("http")
local json = require("json")
local security = require("security")
local writer = require("inbox_writer")
local reader = require("inbox_reader")
local resolve = require("inbox_resolve")

local M = { _modules = {} }

local MAX_BATCH_IDS = 100
local VALID_ACTIONS: { [string]: boolean } = {
    mark_read = true,
    mark_unread = true,
    archive = true,
    unarchive = true,
    dismiss = true,
    delete = true,
}

local function dep(name: string, fallback: any): any
    if type(M._modules) == "table" and M._modules[name] ~= nil then return M._modules[name] end
    return fallback
end

local function error_message(err: any): string
    if type(err) == "table" and type((err :: any).message) == "string" and (err :: any).message ~= "" then
        return (err :: any).message
    end
    return tostring(err)
end

local function handler()
    local h = dep("http", http)
    local res = h.response()
    local req = h.request()
    if not res or not req then return nil, "no http context" end
    res:set_content_type(h.CONTENT.JSON)

    if not dep("security", security).actor() then
        res:set_status(h.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end

    local raw, raw_err = req:body()
    if raw_err or type(raw) ~= "string" or raw == "" then
        res:set_status(h.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "request body is required" })
        return
    end
    local body, perr = dep("json", json).decode(raw)
    if perr or type(body) ~= "table" then
        res:set_status(h.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "invalid json" })
        return
    end

    local b = body :: { [string]: any }
    local action = type(b.action) == "string" and b.action or ""
    if not VALID_ACTIONS[action] then
        res:set_status(h.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "action must be one of mark_read, mark_unread, archive, unarchive, dismiss, delete" })
        return
    end
    if type(b.ids) ~= "table" or #(b.ids :: { any }) == 0 then
        res:set_status(h.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "ids must be a non-empty array of item ids" })
        return
    end
    if #(b.ids :: { any }) > MAX_BATCH_IDS then
        res:set_status(h.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "at most " .. tostring(MAX_BATCH_IDS) .. " ids may be updated per request" })
        return
    end

    local unique_ids: { string } = {}
    local seen: { [string]: boolean } = {}
    for _, raw_id in ipairs(b.ids :: { any }) do
        if type(raw_id) ~= "string" or raw_id == "" then
            res:set_status(h.STATUS.BAD_REQUEST)
            res:write_json({ success = false, error = "each id must be a non-empty string" })
            return
        end
        if not seen[raw_id] then
            seen[raw_id] = true
            unique_ids[#unique_ids + 1] = raw_id
        end
    end

    local w = dep("writer", writer)
    local r = dep("resolve", resolve)
    local rdr = dep("reader", reader)
    local succeeded: { string } = {}
    local failed: { { id: string, error: string } } = {}

    for _, id in ipairs(unique_ids) do
        local op_err: any = nil
        if action == "mark_read" then
            _, op_err = w.update_state(id, { read = true })
        elseif action == "mark_unread" then
            _, op_err = w.update_state(id, { read = false })
        elseif action == "archive" then
            _, op_err = w.update_state(id, { archived = true })
        elseif action == "unarchive" then
            _, op_err = w.update_state(id, { archived = false })
        elseif action == "dismiss" then
            _, op_err = r.apply(id, "dismiss", nil)
        elseif action == "delete" then
            _, op_err = w.delete(id)
        end
        if op_err then
            failed[#failed + 1] = { id = id, error = error_message(op_err) }
        else
            succeeded[#succeeded + 1] = id
        end
    end

    local counts = rdr.counts()
    res:set_status(h.STATUS.OK)
    res:write_json({
        success = true,
        action = action,
        succeeded = succeeded,
        failed = failed,
        counts = type(counts) == "table" and counts or nil,
    })
end

M.handler = handler
return M
