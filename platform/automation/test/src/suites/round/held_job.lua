-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A general job that occupies its worker until the test releases it.
local process = require("process")
local time = require("time")
local channel = require("channel")

local function run(input: any): (any?, error?)
    local payload = input.payload
    local topic = "round.held." .. input.job.id
    local release = process.listen(topic, { message = true })
    local _, err = process.send(payload.reply_pid, payload.reply_topic,
        { job_id = input.job.id, pid = tostring(process.pid()), release_topic = topic })
    if err then process.unlisten(release); return nil, err end
    local got = channel.select({ release:case_receive(), time.after("60s"):case_receive() })
    process.unlisten(release)
    if got.channel ~= release then
        return nil, errors.new({ kind = errors.TIMEOUT, message = "the test never released this job" })
    end
    return { ok = true }, nil
end

return { run = run }
