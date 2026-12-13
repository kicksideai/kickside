-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Informs the operator only: every outcome reports success so first-run never
-- stops the application from starting.
local funcs = require("funcs")
local console = require("console")
local local_request = require("local_request")

local function run()
    local state, state_err = funcs.call("kickside.users:bootstrap_status")
    if state_err then return {status = "success", message = "first-run state unavailable: " .. tostring(state_err)} end
    if state.state == "sealed" then return {status = "success", message = "first administrator exists"} end

    local public_url = local_request.public_url()
    for _, line in ipairs(console.lines(state, public_url)) do print(line) end
    return {status = "success", message = "first administrator setup is open"}
end

return {run = run}
