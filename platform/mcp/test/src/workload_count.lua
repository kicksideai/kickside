-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local security = require("security")
return {run = function(input)
    local body = input.projection.body
    body.count = (body.count or 0) + input.range.processed_count
    body.owner = assert(security.actor()):id()
    return {body = body, last_seq = input.range.to_seq}
end}
