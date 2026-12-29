-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")

local M = {}

local FLOWS = {
    {
        id = "kickside.workflows.call:wf-1",
        title = "Billing Sync",
        description = "Syncs invoices to ERP",
        flow_ref = { kind = "flow", id = "wf-1", version = 2 },
        input_schema = { type = "object" },
        output_schema = { type = "object" },
        result_source = "finish",
    },
    {
        id = "kickside.workflows.call:wf-2",
        title = "Lead Enrichment",
        description = "Scores inbound prospects",
        flow_ref = { kind = "flow", id = "wf-2", version = 1 },
        input_schema = { type = "object" },
        output_schema = { type = "object" },
        result_source = "finish",
    },
}

local function slice(rows, opts)
    local o = type(opts) == "table" and opts or {}
    local limit = o.limit or 25
    local offset = o.offset or 0
    local out = {}
    local finish = math.min(#rows, offset + limit)
    for i = offset + 1, finish do
        out[#out + 1] = rows[i]
    end
    return out, nil, finish < #rows and finish or nil
end

function M.catalog(opts)
    fixture.record_flows("catalog", opts)
    if type(opts) == "table" and opts.id then
        for _, row in ipairs(FLOWS) do
            if row.flow_ref.id == opts.id then
                return { row }, nil, nil
            end
        end
        return {}, nil, nil
    end
    return slice(FLOWS, opts)
end

function M.summaries(opts)
    fixture.record_flows("summaries", opts)
    local rows = {}
    for _, row in ipairs(FLOWS) do
        rows[#rows + 1] = {
            id = row.id,
            title = row.title,
            description = row.description,
            flow_ref = row.flow_ref,
            result_source = row.result_source,
        }
    end
    return slice(rows, opts)
end

function M.search_summaries(opts)
    local o = type(opts) == "table" and opts or {}
    fixture.record_flows("search_summaries", {
        limit = o.limit,
        offset = o.offset,
    })
    local matcher = type(o.matcher) == "function" and o.matcher or nil
    local matched = {}
    for _, row in ipairs(FLOWS) do
        local summary = {
            id = row.id,
            title = row.title,
            description = row.description,
            flow_ref = row.flow_ref,
            result_source = row.result_source,
        }
        if matcher == nil or matcher(summary) then
            matched[#matched + 1] = summary
        end
    end
    local page_rows, err, next_offset = slice(matched, o)
    return page_rows, err, next_offset, false
end

return M
