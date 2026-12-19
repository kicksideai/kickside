-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")

return { ready = function(): (boolean, nil)
    assert(process.send("app:first_boot_migrations_observer", "trace", "migrations"))
    return true, nil
end }
