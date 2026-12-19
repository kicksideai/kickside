-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local fixture = require("fixture")
return {run = function(): (integer?, error?)
    local ids, err = fixture.ensure_system()
    if err then return nil, err end
    return #ids, nil
end}
