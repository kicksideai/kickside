-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Settings change keeper process entry; the loop lives in keeper_loop.

local loop = require("keeper_loop")

return { main = loop.main }
