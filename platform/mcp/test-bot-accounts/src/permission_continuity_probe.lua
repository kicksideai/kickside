-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")

return {respond = function()
    local response = http.response()
    response:set_content_type(http.CONTENT.JSON)
    response:write_json({success = true})
end}
