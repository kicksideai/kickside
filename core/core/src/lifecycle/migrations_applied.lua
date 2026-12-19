-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- migrations_applied: the bootloader that follows the migration bootloader,
-- also called after an install's migrations. It wakes the retention owner and
-- runs the system lifecycle convergence: system components and their grants are
-- in place before callers are released, and declared state matches the
-- installed code. The resident boot process runs the same convergence.

local logger = require("logger"):named("kickside.lifecycle")
local converge = require("lifecycle_converge")
local retention_notifier = require("retention_notifier")

local function run(_: any?): any
    local _, notify_err = retention_notifier.notify({kind = "migrations_applied"})
    if notify_err then
        return {status = "error", message = "retention migration wake failed: " .. tostring(notify_err)}
    end
    local _, converge_err = converge.run()
    logger:info("system lifecycle converged after migrations", {failed = converge_err ~= nil})
    if converge_err then
        return {status = "error", message = "system lifecycle convergence failed: " .. tostring(converge_err)}
    end
    return {status = "success", message = "system components converged"}
end

return { run = run }
