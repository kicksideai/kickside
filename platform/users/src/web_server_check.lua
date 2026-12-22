-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local channel = require("channel")
local process = require("process")
local time = require("time")
local web_server = require("web_server")

local POLL = "200ms"

-- run ends once the web server accepts connections and fails with the reason
-- when it cannot. The service is a boot gate: the runtime stops on its failure
-- and writes the reason as the last output of the start.
local function run(dependencies: any): (number?, error?)
    local server = dependencies.web_server or web_server
    local select = dependencies.channel or channel
    local proc = dependencies.process or process
    local clock = dependencies.time or time
    local lifecycle = proc.events()

    if not server.starts_with_boot() then return 0, nil end
    while true do
        local listening, failure = server.state()
        if listening then return 0, nil end
        if failure then
            return nil, errors.new({kind = errors.UNAVAILABLE, message = failure, retryable = false})
        end
        local timer = clock.after(POLL)
        local picked = select.select({lifecycle:case_receive(), timer:case_receive()})
        if picked.channel == lifecycle then return 0, nil end
    end
end

local function main(): (number?, error?)
    return run({})
end

return {main = main, run = run}
