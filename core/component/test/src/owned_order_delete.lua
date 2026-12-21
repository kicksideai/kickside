-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Harness deletable: records each delete in order and refuses, non-retryably,
-- while owned_delete_gate names the component.
local sql = require("sql")
local ctx = require("ctx")

local function handle(_request: any): (any, error?)
    local id = tostring(ctx.get("component_id"))
    local db, err = sql.get("app:db")
    if err or not db then return nil, err end
    local serial = db:type() == sql.type.POSTGRES and "BIGSERIAL PRIMARY KEY" or "INTEGER PRIMARY KEY AUTOINCREMENT"
    local _, order_err = db:execute("CREATE TABLE IF NOT EXISTS owned_delete_order (id " .. serial .. ", component_id TEXT NOT NULL)")
    local _, gate_err = db:execute("CREATE TABLE IF NOT EXISTS owned_delete_gate (component_id TEXT PRIMARY KEY)")
    if order_err or gate_err then db:release(); return nil, order_err or gate_err end
    local gate, read_err = db:query("SELECT component_id FROM owned_delete_gate WHERE component_id=$1", { id })
    if read_err then db:release(); return nil, read_err end
    if gate[1] then
        db:release()
        return nil, errors.new({ kind = errors.INVALID, retryable = false, message = "owned delete gate is closed",
            details = { code = "owned_delete_gate" } })
    end
    local _, insert_err = db:execute("INSERT INTO owned_delete_order (component_id) VALUES ($1)", { id })
    db:release()
    if insert_err then return nil, insert_err end
    return { success = true }, nil
end

return { handle = handle }
