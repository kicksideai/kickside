-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local jobs_wake = require("jobs_wake")

local function nudge_workers(): (nil, error)
    return nil, errors.new({kind = errors.CONFLICT, message = "post-commit conflict",
        details = {sqlstate = "55P03"}})
end

return {wake_job = jobs_wake.wake_job, nudge_workers = nudge_workers}
