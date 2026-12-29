-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")

local M = {}

function M.catalog()
    fixture.record_blocks()
    return {
        ["app:pub.alpha"] = {
            id = "app:pub.alpha",
            kind = "block",
            label = "Alpha Runner",
            blurb = "Computes quarterly revenue telemetry",
            category = "Analytics",
            icon = "tabler:bolt",
            hue = "violet",
            waits = false,
            public = true,
            source_kind = "block",
            tool = false,
            input_schema = { type = "object" },
            config_schema = { type = "object" },
            output_schema = { type = "object" },
            ports = { { id = "result", direction = "out" } },
            declaration = { internal = true },
        },
        ["app:pub.beta"] = {
            id = "app:pub.beta",
            kind = "block",
            label = "Beta Notifier",
            blurb = "Delivers Slack alerts",
            category = "Messaging",
            icon = "tabler:mail",
            hue = "blue",
            waits = false,
            public = true,
            source_kind = "block",
            tool = false,
            input_schema = { type = "object" },
            config_schema = { type = "object" },
            output_schema = { type = "object" },
            ports = { { id = "result", direction = "out" } },
        },
        ["app:priv.secret"] = {
            id = "app:priv.secret",
            kind = "block",
            label = "Private Secret",
            blurb = "Internal only",
            category = "Internal",
            public = false,
            ports = {},
        },
    }, nil, nil
end

return M
