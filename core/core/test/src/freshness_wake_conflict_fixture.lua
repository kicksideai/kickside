-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local jobs_wake = require("jobs_wake")

local function wake_job(): (nil, error)
    return nil, errors.new({kind = errors.CONFLICT, message = "serialization conflict",
        details = {sqlstate = "40001"}})
end

return {wake_job = wake_job, nudge_workers = jobs_wake.nudge_workers}
