-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")
local time = require("time")

local function run(request: table): table
    assert(process.send("app:first_boot_migrations_observer", "trace", "step:" .. tostring(request.action)))
    time.after("10s"):receive()
    return { ok = true, value = { applicable = true, install_payload = { component = "kickside/first-run" } } }
end

return { run = run }
