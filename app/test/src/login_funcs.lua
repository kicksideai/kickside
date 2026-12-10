-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

function M.call(id)
    if id == "kickside.first-run:status" then return M.first_run_status, M.first_run_err end
    assert(id == "wippy.facade:host_url")
    return M.host_url
end

return M
