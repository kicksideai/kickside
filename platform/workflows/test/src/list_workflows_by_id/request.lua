-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M: any = {
    CONTENT = { JSON = "application/json" },
    STATUS = { OK = 200, BAD_REQUEST = 400, UNAUTHORIZED = 401 },
    parameters = {},
}

function M.request(): any
    return { query = function(_self: any, key: string) return M.parameters[key] end }
end

function M.response(): any
    return {
        set_content_type = function() end,
        set_status = function(_self: any, status: any) M.status = status end,
        write_json = function(_self: any, body: any) M.body = body end,
    }
end

return M
