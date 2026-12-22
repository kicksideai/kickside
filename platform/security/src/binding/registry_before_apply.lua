-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local changeset_view = require("changeset_view")
local role_entries = require("role_entries")

-- Keeper calls before_apply observers with the planned registry operations of a
-- changeset and applies the operations they return in the same registry
-- version, so a published module's roles and functions start together.
local function run(args)
    if type(args) ~= "table" or args.phase ~= "before_apply" or type(args.planned) ~= "table"
        or #args.planned == 0 then
        return {ops = {}}, nil
    end
    local snap, snap_err = registry.snapshot()
    if not snap then return nil, snap_err end
    local ops, err = role_entries.plan(changeset_view.of(snap, args.planned))
    if not ops then return nil, (errors.wrap(err :: error, "role entries cannot be planned for the registry changeset") :: error) end
    return {ops = ops}, nil
end

return {run = run}
