-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local M = {}

function M.await_idle(read_state: () -> (table?, unknown?), pause: () -> boolean): error?
    repeat
        local state, err = read_state()
        local governance = state and state.governance
        if err or type(governance) ~= "table" or type(governance.operation_in_progress) ~= "boolean" then
            return errors.new({kind = errors.UNAVAILABLE, message = "Could not check Keeper's registry operation."})
        end
        if not governance.operation_in_progress then return nil end
    until not pause()
    return errors.new({kind = errors.UNAVAILABLE, message = "Keeper is still applying registry changes."})
end

return M
