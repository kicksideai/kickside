-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- migrations_applied: the bootloader that follows the migration bootloader,
-- also called after an install's migrations. It wakes the retention owner and
-- runs the system lifecycle convergence: system components and their grants are
-- in place before callers are released, and declared state matches the
-- installed code. The resident boot process runs the same convergence.

local process = require("process")
local consts = require("lifecycle_consts")
local logger = require("logger"):named("kickside.lifecycle")
local converge = require("lifecycle_converge")
local retention_notifier = require("retention_notifier")

local function run(_: any?): any
    local _, notify_err = retention_notifier.notify({kind = "migrations_applied"})
    if notify_err then
        if errors.is(notify_err, errors.NOT_FOUND) then
            logger:warn("retention owner unreachable during migration wake; boot sweep will reconcile", {
                error = tostring(notify_err),
            })
        else
            return {status = "error", message = "retention migration wake failed: " .. tostring(notify_err)}
        end
    end
    local pid, lookup_err = process.registry.lookup(consts.BOOT_NAME, process.registry.CONSISTENT)
    if lookup_err and not errors.is(lookup_err, errors.NOT_FOUND) then
        return { status = "error", message = "lifecycle boot lookup failed: " .. tostring(lookup_err) }
    end
    local count, converge_err = converge.run()
    logger:info("system lifecycle converged after migrations", {failed = converge_err ~= nil})
    -- A resident boot reports its convergence failures in its log, as before the
    -- call converged itself; without one, a failed provisioning fails startup.
    if not count and not pid then
        return {status = "error", message = "system component provisioning failed: " .. tostring(converge_err)}
    end
    return {status = "success", message = "system components converged"}
end

return { run = run }
