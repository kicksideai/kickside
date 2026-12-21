-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The hub state store, except that the first write recording fixture/write-fails as installing fails.
local state = require("state")

local M = { NAMESPACE = state.NAMESPACE, KEY = state.KEY }
local failed = false

function M.read(key: string?): (table?, number?, unknown?)
    return state.read(key)
end

function M.write(value: table, expected_revision: number?, key: string?): (boolean, number?, unknown?)
    if not failed then
        for _, item in ipairs(value.modules or {}) do
            if item.component == "fixture/write-fails" and item.status == "installing" then
                failed = true
                return false, nil, errors.new({ kind = errors.INTERNAL, message = "the settings disk is full" })
            end
        end
    end
    return state.write(value, expected_revision, key)
end

return M
