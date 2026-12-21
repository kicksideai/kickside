-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local store = require("store")

local STORE_ID = "app:resolution_callback_counts"

local function run(args: any): (any?, any?)
    local item_id = type(args) == "table" and tostring((args :: any).item_id or "") or ""
    if item_id == "" then
        return nil, errors.new({ kind = errors.INVALID, message = "item_id is required" })
    end
    local s, err = store.get(STORE_ID)
    if err or not s then return nil, err or "callback count store unavailable" end
    local raw, get_err = s:get(item_id)
    if get_err and not errors.is(get_err, errors.NOT_FOUND) then
        s:release()
        return nil, get_err
    end
    local current = tonumber(raw) or 0
    local _, set_err = s:set(item_id, tostring(current + 1), 0)
    s:release()
    if set_err then return nil, set_err end
    return { ok = true }, nil
end

return { run = run }
