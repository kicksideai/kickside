-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {CONTENT = {JSON = "application/json"}, STATUS = {OK = 200, INTERNAL_ERROR = 500}}

M.answer = {}

function M.response()
    return {
        set_content_type = function() end,
        set_status = function(_, status) M.answer.status = status end,
        write_json = function(_, body) M.answer.body = body end,
    }
end

return M
