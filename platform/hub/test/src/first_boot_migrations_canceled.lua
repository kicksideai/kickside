-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")

return { ready = function(): (nil, error)
    assert(process.send("app:first_boot_migrations_observer", "trace", "migrations"))
    return nil, errors.new({ kind = errors.CANCELED, message = "migration wait cancelled" })
end }
