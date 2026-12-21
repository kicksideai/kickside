-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local role_entries = require("role_entries")

-- Runs one pass over the generated role entries. A registry conflict means that
-- another commit came first: the change of the caller is stored, and the scope
-- service runs a pass after that commit, which includes it.
local function run(): (boolean?, error?)
    local version, err = role_entries.project()
    if not version and not errors.is(err, errors.CONFLICT) then return nil, err end
    return true, nil
end

return { run = run }
