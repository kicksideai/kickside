-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- HTTP handlers for user-defined workflow folders (groups) and workflow description/folder assignment.

local http = require("http")
local json = require("json")
local security = require("security")
local http_errors = require("http_errors")
local repo = require("workflow_repo")

local M = {}

local function decode_body(req: any): (any?, string?)
    local raw = req:body()
    if type(raw) ~= "string" or raw == "" then return {}, nil end
    local decoded, err = json.decode(raw)
    if err or type(decoded) ~= "table" then return nil, "invalid JSON body" end
    return decoded, nil
end

local function write_err(res: any, err: any)
    res:set_status(http_errors.classify(err))
    res:write_json({
        success = false,
        error = type(err) == "userdata" and err:message() or tostring(err or "request failed"),
    })
end

function M.list_groups()
    local req = http.request()
    local res = http.response()
    if not req or not res then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end
    local result, err = repo.list_groups()
    if err or not result then write_err(res, err); return end
    res:set_status(http.STATUS.OK)
    res:write_json({
        success = true,
        groups = result.groups or {},
        ungrouped_count = result.ungrouped_count or 0,
    })
end

function M.create_group()
    local req = http.request()
    local res = http.response()
    if not req or not res then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end
    local body, berr = decode_body(req)
    if berr or not body then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = berr or "invalid JSON body" })
        return
    end
    local group, err = repo.create_group(body.name, body.color)
    if err or not group then write_err(res, err); return end
    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, group = group })
end

function M.update_group()
    local req = http.request()
    local res = http.response()
    if not req or not res then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end
    local id = tostring(req:param("id") or "")
    local body, berr = decode_body(req)
    if berr or not body then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = berr or "invalid JSON body" })
        return
    end
    local group, err = repo.update_group(id, body)
    if err or not group then write_err(res, err); return end
    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, group = group })
end

function M.delete_group()
    local req = http.request()
    local res = http.response()
    if not req or not res then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end
    local id = tostring(req:param("id") or "")
    local ok, err = repo.delete_group(id)
    if not ok then write_err(res, err); return end
    res:set_status(http.STATUS.OK)
    res:write_json({ success = true })
end

function M.set_workflow_group()
    local req = http.request()
    local res = http.response()
    if not req or not res then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end
    local id = tostring(req:param("id") or "")
    local access_err = repo.require_access(id, repo.ACCESS.WRITE :: number)
    if access_err then
        res:set_status(http.STATUS.FORBIDDEN)
        res:write_json({ success = false, error = "access denied" })
        return
    end
    local body, berr = decode_body(req)
    if berr or not body then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = berr or "invalid JSON body" })
        return
    end
    local group_id, err = repo.set_workflow_group(id, body.group_id)
    if err then write_err(res, err); return end
    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, group_id = group_id })
end

function M.set_workflow_description()
    local req = http.request()
    local res = http.response()
    if not req or not res then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end
    local id = tostring(req:param("id") or "")
    local access_err = repo.require_access(id, repo.ACCESS.WRITE :: number)
    if access_err then
        res:set_status(http.STATUS.FORBIDDEN)
        res:write_json({ success = false, error = "access denied" })
        return
    end
    local body, berr = decode_body(req)
    if berr or not body then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ success = false, error = berr or "invalid JSON body" })
        return
    end
    local desc, err = repo.set_workflow_description(id, body.description)
    if err then write_err(res, err); return end
    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, description = desc })
end

return M
