-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local security = require("security")
local process = require("process")
local consts = require("security_consts")

-- A service that is not registered runs a pass when it starts.
local function tell_service(): error?
    local pid, lookup_err = process.registry.lookup(consts.ROLE_ENTRIES_SERVICE, process.registry.LOCAL)
    if lookup_err and not errors.is(lookup_err, errors.NOT_FOUND) then return lookup_err end
    if not pid then return nil end
    local _, send_err = process.send(tostring(pid), consts.PASS_FAILED, true)
    return send_err
end

-- Runs a pass in the scope of the Security service. The scope replaces the
-- caller's, whose own refusals would otherwise reach the registry write. The
-- service repeats a pass that fails here.
local function run(): (boolean?, error?)
    local scope, scope_err = security.named_scope("kickside.security.service:scope_projection_writer")
    if not scope then return nil, scope_err end
    local done, err = funcs.new():with_scope(scope):call("kickside.security.service:role_entries_pass")
    if err then
        local send_err = tell_service()
        if send_err then return nil, (errors.wrap(err, "the service was not told to repeat it: " .. tostring(send_err)) :: error) end
        return nil, err
    end
    return done, nil
end

return { run = run }
