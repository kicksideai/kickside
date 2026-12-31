-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local automation = require("automation")

local function run(args: { automation_id: string, drive_key: string }): (any?, any)
    return automation.advance_pin(args.automation_id, args.drive_key)
end

return { run = run }
