-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local await = require("await")

local M = {}

local NAMESPACE = "kickside.core.migrations"

function M.ready(): (boolean?, error?)
    return await.wait({ namespace = NAMESPACE })
end

return M
