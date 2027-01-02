-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local subject = require("subject")

return {
    run = function()
        subject.handler()
        return http.answer
    end,
}
