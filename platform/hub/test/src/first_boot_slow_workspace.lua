-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local workspace_setup = require("workspace_setup")

return {
    needed = function(): (boolean, nil) return true, nil end,
    ensure = workspace_setup.ensure,
    ended = function(): (boolean, nil) return false, nil end,
    remove = function(): nil return nil end,
}
