-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local production = require("automation")

local function source_schema(port, config)
    local id = type(config) == "table" and config.fixture_competing_edit or nil
    if id then
        local exec = funcs.new()
        local read, read_err = exec:call("kickside.automation.agent:automations_read", {action = "read_config", id = id})
        if read_err then return nil, read_err end
        local winner = read.config._portable_input
        winner.title = "Concurrent recursive edit"
        winner.trigger.config.include_subfolders = true
        local result, err = exec:call("kickside.automation.agent:automations_manage",
            {action = "reconfigure", id = id, input = winner})
        if err then return nil, err end
        assert(result.success)
    end
    return production.source_schema(port, config)
end

return setmetatable({source_schema = source_schema}, {__index = production})
