-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local logger = require("logger"):named("kickside.security.role_entries")

-- trigger() brings the generated role entries up to date with the committed
-- declarations and rows, under Security's own identity.
local function trigger(): (boolean?, error?)
    local result, err = funcs.call("kickside.security.service:reconcile_request")
    if err then return nil, err end
    return result == true, nil
end

-- after_write() runs the pass for a change that is already stored. The change
-- is in force without the entries, so a failed pass is logged and the write
-- keeps its answer.
local function after_write(): ()
    local _, err = trigger()
    if err then logger:error("role entries pass failed after a stored change", { error = err }) end
end

return { trigger = trigger, after_write = after_write }
