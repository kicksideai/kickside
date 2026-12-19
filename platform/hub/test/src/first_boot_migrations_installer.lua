-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")
local installer = require("installer")

type Dependencies = installer.Dependencies
type Run = installer.Run

return {
    needs_review = installer.needs_review,
    run = function(_deps: Dependencies): (Run?, unknown?)
        assert(process.send("app:first_boot_migrations_observer", "trace", "installer"))
        return { status = "none" } :: Run, nil
    end,
}
