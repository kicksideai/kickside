-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local await = require("await")

local M = {}

-- Modules whose tables the first-boot path reads: Settings holds the install
-- state and Users holds the workspace bootstrap state. A namespace with no
-- registered migrations has nothing pending.
M.NAMESPACES = { "kickside.settings.migrations", "kickside.users.migrations" }

function M.ready(): (boolean?, error?)
    for _, namespace in ipairs(M.NAMESPACES) do
        local ok, err = await.wait({ namespace = namespace })
        if err or not ok then return nil, err end
    end
    return true, nil
end

return M
