-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
-- Calls a function from inside the scope this probe runs with.
return {run = function(request) return funcs.call(request.target, request.arg) end}
