-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local time = require("time")

local function run(args: any): any
    time.sleep("2s")
    return { text = args.input.text }
end

return { run = run }
