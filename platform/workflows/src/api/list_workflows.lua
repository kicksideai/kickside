-- GET /api/v1/workflows — the current user's accessible workflow components.
-- `published=true` is the only picker filter; `id` reads one workflow.

local http = require("http")
local http_params = require("http_params")
local http_errors = require("http_errors")
local security = require("security")
local repo = require("workflow_repo")

type Map = { [string]: any }

local DETAIL_FIELDS = {
    labels = true, head_seq = true, interface = true, published_interface = true,
    published_def_seq = true, has_draft_changes = true, parent_id = true, parent_name = true,
    breadcrumb = true, last_run = true, node_count = true, run_count = true,
    group_id = true, group_name = true, group_color = true, description = true, preview = true,
}

local function requested_fields(raw: any): (Map?, string?)
    if raw == nil or raw == "" then return {}, nil end
    if type(raw) ~= "string" then return nil, "fields must be comma-separated field names" end
    local selected: Map = {}
    for field in (raw :: string):gmatch("[^,]+") do
        if not DETAIL_FIELDS[field] then return nil, "unsupported workflow field: " .. field end
        selected[field] = true
    end
    return selected, nil
end

local function summary(record: Map, fields: Map): Map
    local row: Map = {}
    for _, field in ipairs({ "id", "title", "status", "created_at", "updated_at", "published_version" }) do row[field] = record[field] end
    for field, _ in pairs(fields) do row[field] = record[field] end
    return row
end

local function handler()
    local req = http.request()
    local res = http.response()
    if not req or not res then return nil, "no http context" end
    res:set_content_type(http.CONTENT.JSON)

    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return
    end

    local limit, limit_err = http_params.query_int(req, "limit", 25, {min = 1, max = 100})
    if limit_err then http_params.bad_request(res, limit_err:message(), limit_err); return end
    local offset, offset_err = http_params.query_int(req, "offset", 0, {min = 0})
    if offset_err then http_params.bad_request(res, offset_err:message(), offset_err); return end
    local fields, fields_err = requested_fields(req:query("fields"))
    if fields_err then http_params.bad_request(res, fields_err); return end
    local id = req:query("id")
    local group_id = req:query("group_id")
    local has_fields = next(fields :: Map) ~= nil
    local rows, err, next_offset = repo.list({
        limit = limit,
        offset = offset,
        id = type(id) == "string" and id ~= "" and id or nil,
        published_only = req:query("published") == "true",
        group_id = type(group_id) == "string" and group_id ~= "" and group_id or nil,
        include_interface = not has_fields or (fields :: Map).interface == true,
        include_published_interface = not has_fields or (fields :: Map).published_interface == true,
        include_preview = not has_fields or (fields :: Map).preview == true,
        include_runs = not has_fields or (fields :: Map).last_run == true or (fields :: Map).run_count == true,
    })
    if err then
        res:set_status((http_errors.classify(err)))
        res:write_json(http_errors.response(err))
        return
    end
    local items: { Map } = {}
    for _, row in ipairs(rows or {}) do items[#items + 1] = summary(row :: Map, fields :: Map) end
    res:set_status(http.STATUS.OK)
    res:write_json({ success = true, workflows = items, count = #items, next_offset = next_offset })
end

return { handler = handler }
