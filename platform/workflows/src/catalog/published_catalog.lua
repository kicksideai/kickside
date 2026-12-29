-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Canonical actor-scoped discovery of workflows that can be executed now. This
-- read-only catalog is shared by the broad Run Flow agent face, automation
-- binding discovery, and picker API projections; execution remains owned by the
-- native Dataflow execution.

local version_read = require("version_read")
local workflow_repo = require("workflow_repo")

local M = {}

type Map = { [string]: any }

local DEFAULT_SEARCH_LIMIT = 25
local DEFAULT_SEARCH_PAGE_SIZE = 100
local DEFAULT_MAX_SEARCH_SCAN = 1000
local DEFAULT_MAX_RAW_SEARCH_SCAN = 2000

local function str(v: any): string
    return type(v) == "string" and v or ""
end

local function map(v: any): Map
    return type(v) == "table" and (v :: Map) or {}
end

local function generic_object_schema(): Map
    local result: Map = {
        ["$schema"] = "https://json-schema.org/draft/2020-12/schema",
        type = "object",
        additionalProperties = true,
    }
    return result
end

local function light_list_options(options: Map): Map
    return {
        published_only = true,
        limit = options.limit,
        offset = options.offset,
        id = options.id,
        include_interface = false,
        include_published_interface = false,
        include_published_description = options.include_published_description == true,
        include_preview = false,
        include_runs = false,
    }
end

local function version_row(workflow_id: string, version: any): (Map?, error?)
    local v = tonumber(version)
    if not v or v < 1 or v ~= math.floor(v) then return nil, errors.new({ kind = errors.INVALID, message = "exact published Flow version required" }) end
    local row, err = version_read.get_source(workflow_id, v)
    if err then return nil, err end
    if not row then return nil, errors.new({ kind = errors.NOT_FOUND, message = "version not found: " .. tostring(v) }) end
    return row :: Map, nil
end

local function summary_candidate(workflow_id: string, item: Map): Map
    local published_version = math.floor(tonumber(item.published_version) or 0)
    local title = str(item.title)
    if title == "" then title = "Workflow " .. workflow_id end
    local description = str(item.published_description)
    if description == "" then description = str(item.description) end
    return {
        id = "kickside.workflows.call:" .. workflow_id,
        title = title,
        description = description,
        flow_ref = {
            kind = "flow",
            id = workflow_id,
            version = published_version,
        },
        result_source = "finish",
    }
end

local function summary_descriptor(workflow_id: string, known_row: any?): (Map?, error?)
    local access_err = workflow_repo.require_access(workflow_id, workflow_repo.ACCESS.READ :: number)
    if access_err then return nil, access_err end

    local item = map(known_row)
    if str(item.id) ~= workflow_id then return nil, errors.new({ kind = errors.NOT_FOUND, message = "workflow is unavailable" }) end
    local published_version = tonumber(item.published_version)
    if not published_version or published_version < 1 then return nil, errors.new({ kind = errors.NOT_FOUND, message = "workflow has no published version" }) end
    return summary_candidate(workflow_id, item), nil
end

local function descriptor(workflow_id: string, known_row: any?): (Map?, error?)
    local access_err = workflow_repo.require_access(workflow_id, workflow_repo.ACCESS.READ :: number)
    if access_err then return nil, access_err end

    local item = map(known_row)
    if str(item.id) ~= workflow_id then return nil, errors.new({ kind = errors.NOT_FOUND, message = "workflow is unavailable" }) end
    local published_version = tonumber(item.published_version)
    if not published_version or published_version < 1 then return nil, errors.new({ kind = errors.NOT_FOUND, message = "workflow has no published version" }) end
    local row, rerr = version_row(workflow_id, published_version)
    if rerr then return nil, rerr end
    if not row then return nil, errors.new({ kind = errors.NOT_FOUND, message = "published workflow not found" }) end
    local iface = map(row.interface)
    local document = map(row.document)
    local params = map(document.params)
    local description = str(params.description)
    if description == "" then description = str(params.llm_description) end
    if description == "" then description = str(params.summary) end
    if description == "" then description = str(item.description) end
    local title = str(item.title)
    if title == "" then title = "Workflow " .. workflow_id end
    local result: Map = {
        id = "kickside.workflows.call:" .. workflow_id,
        title = title,
        description = description,
        flow_ref = {
            kind = "flow",
            id = workflow_id,
            version = row.version,
        },
        input_schema = row.input_schema or iface.input_schema or generic_object_schema(),
        output_schema = iface.output_schema or generic_object_schema(),
        result_source = "finish",
    }
    if type(iface.error_schema) == "table" then
        result.error_schema = iface.error_schema
        result.error_source = "error"
    end
    return result, nil
end

-- catalog returns only workflows the ambient actor can bind and launch: the
-- component-list read gate, a fresh READ recheck, and the lifecycle/publish
-- gates all agree before a descriptor is emitted. READ is the use grant — a
-- read-only share can bind and launch a published Flow; the write paths keep
-- their own WRITE gates.
function M.catalog(args: any?): ({ Map }?, error?, integer?)
    local options: Map = type(args) == "table" and args or {}
    local rows, lerr, next_offset = workflow_repo.list(light_list_options(options))
    if lerr then return nil, lerr end
    local out: { Map } = {}
    for _, raw in ipairs(type(rows) == "table" and rows or {}) do
        local item = map(raw)
        local workflow_id = str(item.id)
        local published_version = tonumber(item.published_version)
        if workflow_id ~= "" and published_version and published_version > 0 then
            local item_descriptor, derr = descriptor(workflow_id, item)
            if derr then return nil, derr end
            out[#out + 1] = item_descriptor
        end
    end
    return out, nil, next_offset
end

-- summaries returns lightweight published-Flow header rows (id, title,
-- description, flow_ref, result_source) without loading compiled commands,
-- allowlists, or block declarations.
function M.summaries(args: any?): ({ Map }?, error?, integer?)
    local options: Map = type(args) == "table" and args or {}
    local rows, lerr, next_offset = workflow_repo.list(light_list_options({
        limit = options.limit,
        offset = options.offset,
        id = options.id,
        include_published_description = true,
    }))
    if lerr then return nil, lerr end
    local out: { Map } = {}
    for _, raw in ipairs(type(rows) == "table" and rows or {}) do
        local item = map(raw)
        local workflow_id = str(item.id)
        local published_version = tonumber(item.published_version)
        if workflow_id ~= "" and published_version and published_version > 0 then
            local item_summary, derr = summary_descriptor(workflow_id, item)
            if derr then return nil, derr end
            out[#out + 1] = item_summary
        end
    end
    return out, nil, next_offset
end

-- search_summaries scans lightweight workflow metadata with bounded published
-- and raw-row caps, filters candidates via `matcher` before calling
-- require_access, stops as soon as the requested page slice plus one lookahead
-- match have been found, and returns truncated = true whenever a scan cap is
-- reached while unread rows remain.
function M.search_summaries(args: any?): ({ Map }?, error?, integer?, boolean)
    local options: Map = type(args) == "table" and args or {}
    local limit = options.limit == nil and DEFAULT_SEARCH_LIMIT or options.limit
    local offset = options.offset == nil and 0 or options.offset
    if type(limit) ~= "number" or limit ~= math.floor(limit) or limit < 1 or limit > 100 then
        return nil, errors.new({ kind = errors.INVALID, message = "limit must be an integer in [1,100]" }), nil, false
    end
    if type(offset) ~= "number" or offset ~= math.floor(offset) or offset < 0 then
        return nil, errors.new({ kind = errors.INVALID, message = "offset must be a non-negative integer" }), nil, false
    end
    local max_scan = DEFAULT_MAX_SEARCH_SCAN
    if type(options.max_scan) == "number" and options.max_scan >= 1 then
        max_scan = math.floor(options.max_scan)
    end
    local max_raw_scan = math.max(max_scan * 2, DEFAULT_MAX_RAW_SEARCH_SCAN)
    if type(options.max_raw_scan) == "number" and options.max_raw_scan >= 1 then
        max_raw_scan = math.floor(options.max_raw_scan)
    end
    local page_size = DEFAULT_SEARCH_PAGE_SIZE
    if type(options.page_size) == "number" and options.page_size >= 1 then
        page_size = math.min(DEFAULT_SEARCH_PAGE_SIZE, math.floor(options.page_size))
    end
    local matcher = type(options.matcher) == "function" and options.matcher or nil

    local out: { Map } = {}
    local matched = 0
    local published_scanned = 0
    local raw_scanned = 0
    local scan_off: integer = 0
    local has_more = false
    local truncated = false

    while published_scanned < max_scan and raw_scanned < max_raw_scan do
        local step = math.min(page_size, max_raw_scan - raw_scanned)
        local rows, lerr, page_next = workflow_repo.list(light_list_options({
            limit = step,
            offset = scan_off,
            include_published_description = true,
        }))
        if lerr then return nil, lerr, nil, false end
        raw_scanned = raw_scanned + step

        local row_list = type(rows) == "table" and rows or {}
        local hit_pub_cap_mid_page = false
        for idx, raw in ipairs(row_list) do
            local item = map(raw)
            local workflow_id = str(item.id)
            local published_version = tonumber(item.published_version)
            if workflow_id ~= "" and published_version and published_version > 0 then
                published_scanned = published_scanned + 1
                local candidate = summary_candidate(workflow_id, item)
                if matcher == nil or matcher(candidate) then
                    matched = matched + 1
                    if matched > (offset :: integer) then
                        local item_summary, derr = summary_descriptor(workflow_id, item)
                        if derr then return nil, derr, nil, false end
                        if #out < (limit :: integer) then
                            out[#out + 1] = item_summary
                        else
                            has_more = true
                            break
                        end
                    end
                end
                if published_scanned >= max_scan then
                    for rem = idx + 1, #row_list do
                        local rem_item = map(row_list[rem])
                        if str(rem_item.id) ~= "" and (tonumber(rem_item.published_version) or 0) > 0 then
                            hit_pub_cap_mid_page = true
                            break
                        end
                    end
                    break
                end
            end
        end

        if has_more then break end
        local more_pages = page_next ~= nil and page_next > scan_off
        if hit_pub_cap_mid_page or ((published_scanned >= max_scan or raw_scanned >= max_raw_scan) and more_pages) then
            truncated = true
            break
        end
        if not more_pages then break end
        scan_off = page_next :: integer
    end

    local next_offset: integer? = has_more and ((offset :: integer) + (limit :: integer)) or nil
    return out, nil, next_offset, truncated
end

-- bindable_items is the compact projection used by declaration pickers. Keeping the
-- projection beside catalog() prevents automation and API consumers from inventing
-- different definitions of "published and callable" while leaving the agent descriptor
-- shape untouched.
function M.bindable_items(args: any?): ({ Map }?, error?, integer?)
    local descriptors, err, next_offset = M.catalog(args)
    if err then return nil, err end
    local items: { Map } = {}
    for _, raw in ipairs(descriptors or {}) do
        local item = map(raw)
        local ref = map(item.flow_ref)
        local workflow_id = str(ref.id)
        if workflow_id ~= "" then
            local title = str(item.title)
            if title == "" then title = workflow_id end
            items[#items + 1] = {
                id = workflow_id,
                label = title,
                title = title,
                icon = "tabler:route",
                flow_ref = ref,
            }
        end
    end
    return items, nil, next_offset
end

return M
