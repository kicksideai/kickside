-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function arm(): ({ [string]: any }, nil)
    return { armed = true }, nil
end

return { arm = arm }
