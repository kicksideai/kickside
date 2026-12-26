-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local delete_api = require("delete_api")
local probe_http = require("probe_http")
local upload_lib = require("upload_lib")

local CASES = {
    { errors.INVALID, 400 },
    { errors.PERMISSION_DENIED, 403 },
    { errors.NOT_FOUND, 404 },
    { errors.CONFLICT, 409 },
    { errors.ALREADY_EXISTS, 409 },
    { errors.RATE_LIMITED, 429 },
    { errors.UNAVAILABLE, 503 },
    { errors.TIMEOUT, 504 },
    { errors.INTERNAL, 500 },
}

return test.run_cases(function()
    test.describe("DELETE /uploads/{uuid} error status mapping", function()
        for _, row in ipairs(CASES) do
            test.it("maps " .. row[1] .. " to HTTP " .. tostring(row[2]), function()
                probe_http.reset()
                probe_http.upload_id = "upload-1"
                local secret_detail = "SQLSTATE 42P01 secret_internal_table"
                upload_lib.failure = errors.new({ kind = row[1], message = secret_detail })
                delete_api.delete_handler()
                test.eq(probe_http.status, row[2])
                test.is_false(probe_http.body.success)
                test.eq(probe_http.body.error, "Failed to delete upload")
                if row[2] >= 500 then
                    test.is_nil(probe_http.body.details)
                else
                    test.eq(probe_http.body.details, secret_detail)
                end
            end)
        end
    end)
end)
