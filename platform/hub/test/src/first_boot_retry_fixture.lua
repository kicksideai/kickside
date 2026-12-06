-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local process = require("process")
local installer = require("installer")

type Run = installer.Run
type Plan = installer.Plan
type InstallResult = installer.InstallResult
type SetupResult = installer.SetupResult
type Dependencies = installer.Dependencies

local M = {
    OBSERVER = "app:first_boot_retry_observer",
    BACKOFF = "app:first_boot_retry_backoff",
}
local attempts = 0

function M.run(_deps: Dependencies): Run
    attempts = attempts + 1
    assert(process.send(M.OBSERVER, M.BACKOFF, attempts))
    return { status = "running", retryable = true, message = "fixture install needs a retry" }
end

return M
