-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The engine's orchestrator in a process that holds the workflow's name before
-- the activation exists, the order of a named spawn.
local orchestrator = require("orchestrator")

local function run(args: any): any
    local start = process.listen("engine_owned.start")
    local registered, err = process.registry.register("dataflow." .. args.dataflow_id)
    process.send(args.caller, "engine_owned.ready", {
        pid = tostring(process.pid()), error = not registered and tostring(err) or nil,
    })
    if not registered then return { success = false, error = tostring(err) } end
    return orchestrator.run((start:receive()))
end

return { run = run }
