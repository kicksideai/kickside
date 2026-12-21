-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")
local security = require("security")

-- Runs a pass in the scope of the Security service. The scope replaces the
-- caller's, whose own refusals would otherwise reach the registry write.
local function run(): (boolean?, error?)
    local scope, scope_err = security.named_scope("kickside.security.service:scope_projection_writer")
    if not scope then return nil, scope_err end
    return funcs.new():with_scope(scope):call("kickside.security.service:role_entries_pass")
end

return { run = run }
