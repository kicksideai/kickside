-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The calling user's Inbox items, read as the Inbox page reads them.
local inbox_reader = require("inbox_reader")

return { run = function(): (any?, any?) return inbox_reader.query():all() end }
