-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local trigger_reconcile = require("trigger_reconcile")

-- Keeper calls registry observers after it applies a changeset or restores a
-- version and before the request returns, so published modules that read the
-- generated role entries find them up to date when it answers.
local function run()
    local ready, err = trigger_reconcile.trigger()
    if not ready then return nil, (errors.wrap(err :: error, "role entries are not up to date after the registry change") :: error) end
    return {success = true}, nil
end

return {run = run}
