-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function arm(args: any): ({ [string]: any }, nil)
    return { armed = true, signal_id = type(args) == "table" and (args :: { [string]: any }).signal_id or nil }, nil
end

return { arm = arm }
