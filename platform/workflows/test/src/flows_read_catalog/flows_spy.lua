-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")

local M = {}

function M.catalog(opts)
    fixture.record_flows(opts)
    if type(opts) == "table" and opts.id and opts.id ~= "wf-1" then
        return {}, nil, nil
    end
    return {
        {
            id = "kickside.workflows.call:wf-1",
            title = "Billing Sync",
            description = "Syncs invoices",
            flow_ref = { kind = "flow", id = "wf-1", version = 2 },
            input_schema = { type = "object" },
            output_schema = { type = "object" },
            result_source = "finish",
        },
    }, nil, nil
end

return M
