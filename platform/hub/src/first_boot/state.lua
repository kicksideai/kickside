-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")

local M = {}

M.NAMESPACE = "kickside.hub"
M.KEY = "first_boot_install"

local function settings()
    local def, err = contract.get("kickside.settings:settings")
    if err then return nil, err end
    return def:open()
end

function M.read(): (table?, unknown?)
    local inst, err = settings()
    if not inst then return nil, err end
    local result, read_err = inst:get({ namespace = M.NAMESPACE, key = M.KEY })
    if read_err then return nil, read_err end
    if type(result) ~= "table" then
        return nil, errors.new({ kind = errors.INTERNAL, message = "no first-boot settings read result" })
    end
    if result.success ~= true then
        return nil, result.error or errors.new({ kind = errors.INTERNAL, message = "first-boot settings read was not acknowledged" })
    end
    if type(result.value) ~= "table" then
        return nil, errors.new({ kind = errors.INTERNAL, message = "invalid first-boot settings value" })
    end
    return result.value, nil
end

function M.write(value: table): (boolean, unknown?)
    local inst, err = settings()
    if not inst then return false, err end
    local result, write_err = inst:set({ namespace = M.NAMESPACE, key = M.KEY, value = value })
    if write_err then return false, write_err end
    if type(result) ~= "table" then
        return false, errors.new({ kind = errors.INTERNAL, message = "no first-boot settings write result" })
    end
    if result.success ~= true then
        return false, result.error or errors.new({ kind = errors.INTERNAL, message = "first-boot settings write was not acknowledged" })
    end
    return true, nil
end

return M
