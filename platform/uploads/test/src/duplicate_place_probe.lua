-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")

local M = {}

function M.place(params: any): any
    params = type(params) == "table" and params or {}
    local meta = type(params.metadata) == "table" and params.metadata or {}
    local marker = meta.duplicate_marker
    if type(marker) ~= "string" then return { success = true } end
    local db, db_err = sql.get("app:db")
    if db_err or not db then return nil, "db unavailable: " .. tostring(db_err) end
    db:execute([[CREATE TABLE IF NOT EXISTS upload_duplicate_probe (
        upload_id TEXT NOT NULL,
        marker TEXT NOT NULL
    )]])
    local _, err = db:execute("INSERT INTO upload_duplicate_probe(upload_id, marker) VALUES ($1, $2)",
        { tostring(params.upload_id), marker })
    db:release()
    if err then return nil, tostring(err) end
    return { success = true }
end

return M
