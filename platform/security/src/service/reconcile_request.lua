-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local security = require("security")
local events = require("events")
local consts = require("security_consts")

-- Runs a pass in the scope of the Security service. The scope replaces the
-- caller's, whose own refusals would otherwise reach the registry write. The
-- service repeats a pass that fails here.
local function run(): (boolean?, error?)
    local scope, scope_err = security.named_scope("kickside.security.service:scope_projection_writer")
    if not scope then return nil, scope_err end
    local done, err = funcs.new():with_scope(scope):call("kickside.security.service:role_entries_pass")
    if err then
        local _, send_err = events.send(consts.ROLE_ENTRIES_EVENTS, consts.PASS_FAILED, "/")
        if send_err then return nil, (errors.wrap(err, "the service was not told to repeat it: " .. tostring(send_err)) :: error) end
        return nil, err
    end
    return done, nil
end

return { run = run }
