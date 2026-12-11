-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local funcs = require("funcs")

-- run calls a first_admin method through the contract, or the bound function
-- directly when request.direct is set.
local function run(request)
    if request.direct then
        return funcs.call("kickside.users.first_admin:" .. request.method, request.input)
    end
    local definition, get_err = contract.get("kickside.users:first_admin")
    if get_err then return nil, get_err end
    local service, open_err = definition:open()
    if open_err then return nil, open_err end
    return service[request.method](service, request.input)
end

return {run = run}
