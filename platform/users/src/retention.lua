-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Users retention owner entrypoint: opens the configured Users database and
-- delegates bounded, cursor-resumable cleanup to retention_core.
local support = require("user_repo_support")
local core = require("retention_core")

local M = {}

function M.run(input: table?): any
    local change = type(input) == "table" and input.change or nil
    if type(change) == "table" and change.kind == "lease_released" then
        local cur = type(input) == "table" and input.cursor or nil
        if type(cur) == "string" and cur ~= "" then
            return { success = true, deleted = 0, needs_continue = true, cursor = cur }
        end
        return { success = true, deleted = 0 }
    end
    local db, db_err = support.get_db()
    if db_err or not db then
        return { success = false, error = db_err or errors.new({
            message = "Users retention database unavailable", kind = errors.UNAVAILABLE, retryable = true }) }
    end
    local result = core.run_in(db, input)
    db:release()
    return result
end

return M
