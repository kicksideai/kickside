-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")
local installer = require("installer")

type Run = installer.Run
type Plan = installer.Plan
type InstallResult = installer.InstallResult
type SetupResult = installer.SetupResult
type Dependencies = installer.Dependencies

local M = {}
M.needs_review = installer.needs_review

function M.run(_deps: Dependencies): (Run?, unknown?)
    assert(process.send("app:first_boot_migrations_observer", "trace", "installer"))
    return { status = "none" } :: Run, nil
end

return M
