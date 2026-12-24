-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local readiness = require("readiness")

local function run(model: string)
    return readiness.check(model)
end

return { run = run }
