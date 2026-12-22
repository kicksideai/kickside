-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local client = require("client")
local consts = require("df_consts")
local data_reader = require("data_reader")
local M = {}

local function read_error(err: any): error
    if type(err) == "string" then
        return errors.new({ kind = errors.UNAVAILABLE, message = err, retryable = true })
    end
    return err or errors.new({ kind = errors.UNAVAILABLE, message = "Dataflow client unavailable", retryable = true })
end

-- read returns the named outputs of a completed run and whether they come from a declined output.
function M.read(dataflow_id: string): ({ outputs: any, declined: boolean }?, error?)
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
    local reader, reader_err = data_reader.with_dataflow(dataflow_id)
    if reader_err or not reader then return nil, read_error(reader_err) end
    local declined, declined_err = reader:with_data_types(consts.DATA_TYPE.WORKFLOW_OUTPUT)
        :with_data_discriminators("declined"):exists()
    if declined_err then return nil, read_error(declined_err) end
    return { outputs = output, declined = declined == true }, nil
end

return M
