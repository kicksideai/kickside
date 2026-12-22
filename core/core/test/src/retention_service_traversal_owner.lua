-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")
local owner_hooks = require("owner_hooks")
local function run(change: table?): (any, error?)
    fixture.hooks = fixture.hooks + 1
    fixture.owner_change = change
    if fixture.before_owner then fixture.before_owner() end
    local report, err = owner_hooks.run(change)
    if report and fixture.owner_deadline_ms then
        report.deadline_ms = math.min(report.deadline_ms or fixture.owner_deadline_ms, fixture.owner_deadline_ms)
    end
    return report, err
end
return {run = run}
