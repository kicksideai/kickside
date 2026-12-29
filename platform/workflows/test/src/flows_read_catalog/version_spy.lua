-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")

local M = {}

local function make_row(workflow_id, version)
    local rows = fixture.repo_rows()
    local desc = ""
    for _, row in ipairs(rows) do
        if row.id == workflow_id then
            desc = row.description or ""
            break
        end
    end
    return {
        workflow_id = workflow_id,
        version = version,
        document = { params = { description = desc } },
        interface = {
            input_schema = { type = "object", required = { "invoice_id" }, properties = { invoice_id = { type = "string" } } },
            output_schema = { type = "object", properties = { synced = { type = "boolean" } } },
        },
        input_schema = { type = "object", required = { "invoice_id" }, properties = { invoice_id = { type = "string" } } },
    }, nil
end

function M.get(workflow_id, version)
    fixture.record_version_get()
    return make_row(workflow_id, version)
end

function M.get_source(workflow_id, version)
    fixture.record_version_get_source()
    return make_row(workflow_id, version)
end

return M
