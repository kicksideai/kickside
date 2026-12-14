-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")

local function handler()
    local res = http.response()
    res:set_header("Location", "/")
    res:set_status(302)
end

return { handler = handler }
