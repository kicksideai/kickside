-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {failure = nil :: any}

function M.resolve(name: string): (any?, any?)
    if M.failure then return nil, M.failure end
    return {name = name, capabilities = {"generate"}, providers = {{id = "provider"}}}
end

return M
