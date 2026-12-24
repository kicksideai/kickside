-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- One token refresh at a time per connection. The process that holds the
-- connection's name refreshes; the name is free again when that process ends,
-- for any reason, and its monitors hear of it.
local process = require("process")
local runtime_config = require("runtime_config")

local M = {}

local OWNER_PROCESS = "kickside.oauth.service:token_refresh"

function M.owner_name(component_id: string): string
    return OWNER_PROCESS .. ":" .. component_id
end

-- The refresh runs in its own process: a caller that is cancelled leaves it to
-- store the vendor's answer.
function M.refresh(request: any): any
    local answer, err = process.exec(OWNER_PROCESS, runtime_config.process_host(), request)
    if err or type(answer) ~= "table" then
        return { success = false, error = "Token refresh did not finish: " .. tostring(err or "no answer"), retriable = true }
    end
    return answer
end

return M
