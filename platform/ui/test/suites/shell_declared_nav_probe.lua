-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry_nav = require("registry_nav")

local function run()
    return registry_nav.list({})
end

return { run = run }
