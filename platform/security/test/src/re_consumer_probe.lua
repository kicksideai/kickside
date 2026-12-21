-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local security = require("security")
return {run = function() return security.can("read", "app:re_item_c") and "allow" or "refused" end}
