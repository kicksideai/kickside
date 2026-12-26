-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- POST /inbox/{id}/state — update read/unread and/or archive state for one
-- item owned by the authenticated actor.

local http = require("http")
local json = require("json")
local security = require("security")
local http_errors = require("http_errors")
local writer = require("inbox_writer")

local M = { _modules = {} }

local function dep(name: string, fallback: any): any
    if type(M._modules) == "table" and M._modules[name] ~= nil then return M._modules[name] end
    return fallback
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

    local id = req:param("id")
    if type(id) ~= "string" or id == "" then
        res:set_status(h.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = "id is required" })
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
    local item, err = dep("writer", writer).update_state(id, {
        read = b.read,
        archived = b.archived,
    })
    if err then
        local status = http_errors.classify(err)
        res:set_status(status)
        res:write_json({ success = false, error = status >= 500 and "failed to update inbox item" or tostring(err) })
        return
    end

    local out: { [string]: any } = {}
    for k, v in pairs(item :: { [string]: any }) do out[k] = v end
    out.files = nil
    out.is_read = out.read_at ~= nil
    out.is_archived = out.archived_at ~= nil

    res:set_status(h.STATUS.OK)
    res:write_json({ success = true, item = out })
end

M.handler = handler
return M
