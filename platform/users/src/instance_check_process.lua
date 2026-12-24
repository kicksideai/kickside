-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local instance_lock = require("instance_lock")

local function main(): (number?, error?)
    return instance_lock.run_check({})
end

return { main = main }
