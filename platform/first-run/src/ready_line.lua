-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local bootstrap = require("bootstrap")
local console = require("console")

local function run()
    local service, open_err = bootstrap.open()
    if open_err then return {status = "error", message = tostring(open_err)} end
    local state, state_err = service:state()
    if state_err then return {status = "error", message = tostring(state_err)} end
    if state.state == "sealed" then return {status = "success", message = "first administrator exists"} end

    local public_url, url_err = bootstrap.public_url()
    if url_err then return {status = "error", message = tostring(url_err)} end
    for _, line in ipairs(console.lines(state, public_url)) do print(line) end
    return {status = "success", message = "first administrator setup is open"}
end

return {run = run}
