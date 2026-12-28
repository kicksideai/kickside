-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local function get_status()
    return { description = "ok" }, nil
end

return { get_status = get_status }
