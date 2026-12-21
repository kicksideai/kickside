-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")

return {
    needed = function(): (boolean, nil) return false, nil end,
    ensure = function(): nil
        assert(process.send("app:first_boot_migrations_observer", "trace", "ensure"))
        return nil
    end,
    ended = function(): (boolean, nil) return false, nil end,
    remove = function(): nil return nil end,
}
