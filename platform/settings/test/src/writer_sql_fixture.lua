-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}
local stage: string? = nil

function M.fail_at(operation: string)
    stage = operation
end

local tx = {
    execute = function()
        if stage == "execute" then return nil, "execute failure" end
        return true
    end,
    query = function() return { { revision = 1 } } end,
    rollback = function() end,
    commit = function() return nil, "commit failure" end,
}

function M.get(): any
    if stage == "get" then return nil end
    return {
        begin = function()
            if stage == "begin" then return nil, "begin failure" end
            return tx
        end,
        release = function() end,
    }
end

return M
