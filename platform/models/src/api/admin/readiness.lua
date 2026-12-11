-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /models/readiness — {success, ready, fast?}: ready reports whether
-- `class:fast` resolves to a model that can run, and fast names that model.
local http = require("http")
local readiness = require("readiness")

local function handler(): (nil, error?)
    local res = http.response()
    if not res then return nil, errors.new({kind = errors.INTERNAL, message = "the call has no HTTP context"}) end
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")
    local fast, err = readiness.read()
    if err then return nil, err end
    res:set_status(http.STATUS.OK)
    res:write_json({success = true, ready = fast ~= nil, fast = fast})
    return nil, nil
end

return {handler = handler}
