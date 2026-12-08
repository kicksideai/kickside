-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local client = require("client")
local M = {}

local function read_error(err: any): error
    if type(err) == "string" then
        return errors.new({ kind = errors.UNAVAILABLE, message = err, retryable = true })
    end
    return err or errors.new({ kind = errors.UNAVAILABLE, message = "Dataflow client unavailable", retryable = true })
end

function M.read(dataflow_id: string): (any?, error?)
    local cli, err = client.new()
    if err or not cli then return nil, read_error(err) end
    -- Dataflow status is scoped to the current actor.
    local status, status_err = cli:get_status(dataflow_id)
    if status_err then return nil, read_error(status_err) end
    if status ~= "completed" then
        return nil, errors.new({ kind = errors.CONFLICT, message = "Dataflow has no completed output", retryable = true })
    end
    local output, output_err = cli:output(dataflow_id)
    if output_err then return nil, read_error(output_err) end
    return output, nil
end

return M
