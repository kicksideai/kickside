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

-- read answers the stored value and the revision of its override (0 while it holds the declared default).
function M.read(key: string?): (table?, number?, unknown?)
    local inst, err = settings()
    if not inst then return nil, nil, err end
    local result, read_err = inst:get({ namespace = M.NAMESPACE, key = key or M.KEY })
    if read_err then return nil, nil, read_err end
    if type(result) ~= "table" then
        return nil, nil, errors.new({ kind = errors.INTERNAL, message = "no hub settings read result" })
    end
    if result.success ~= true then
        return nil, nil, result.error or errors.new({ kind = errors.INTERNAL, message = "hub settings read was not acknowledged" })
    end
    if type(result.value) ~= "table" then
        return nil, nil, errors.new({ kind = errors.INTERNAL, message = "invalid hub settings value" })
    end
    return result.value, tonumber(result.revision) or 0, nil
end

-- write stores the value. With expected_revision it applies only while the stored override is at that
-- revision; a newer revision answers a CONFLICT error. It answers the revision after the write.
function M.write(value: table, expected_revision: number?, key: string?): (boolean, number?, unknown?)
    local inst, err = settings()
    if not inst then return false, nil, err end
    local result, write_err = inst:set({ namespace = M.NAMESPACE, key = key or M.KEY, value = value,
        expected_revision = expected_revision })
    if write_err then return false, nil, write_err end
    if type(result) ~= "table" then
        return false, nil, errors.new({ kind = errors.INTERNAL, message = "no hub settings write result" })
    end
    if result.conflict == true then
        return false, tonumber(result.revision), errors.new({ kind = errors.CONFLICT,
            message = "the stored value changed since it was read", details = { code = "CONFLICT" } })
    end
    if result.success ~= true then
        return false, nil, result.error or errors.new({ kind = errors.INTERNAL, message = "hub settings write was not acknowledged" })
    end
    return true, tonumber(result.revision), nil
end

return M
