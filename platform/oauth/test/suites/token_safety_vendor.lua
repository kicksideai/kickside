-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A vendor that rotates its refresh token on every use and revokes the grant
-- when an earlier token returns.
local http = require("http")
local sql = require("sql")
local time = require("time")

local M = {}

local function database(): any
    local db, err = sql.get("app:db")
    if err then error(tostring(err)) end
    return db
end

local function query(statement: string, params: { any }): any
    local db = database()
    local rows, err = db:query(statement, params)
    db:release()
    if err then error(tostring(err)) end
    return rows
end

local function execute(statement: string, params: { any }): integer
    local db = database()
    local result, err = db:execute(statement, params)
    db:release()
    if err then error(tostring(err)) end
    return math.floor(tonumber(result.rows_affected) or 0)
end

local function answer(id: string, turn: integer, expires: boolean): any
    return {
        access_token = "access-" .. id .. "-" .. turn,
        refresh_token = id .. "." .. turn,
        token_type = "Bearer",
        expires_in = expires and 3600 or nil,
        instance_url = turn < 3 and "https://tenant-" .. turn .. ".example" or nil,
        signature = "vendor-signature",
    }
end

function M.handle(): (any?, any?)
    local req, res = http.request(), http.response()
    local body, body_err = req:body()
    if body_err then return nil, body_err end

    local code = body:match("code=([^&]+)")
    if code then return res:write_json(answer(code, 0, false)) end

    local id, turn = body:match("refresh_token=([^&%.]+)%.(%d+)")
    if not id then
        res:set_status(400)
        return res:write_json({ error = "invalid_request" })
    end
    execute("INSERT INTO oauth_vendor_calls (grant_id,turn) VALUES ($1,$2)", { id, tonumber(turn) })
    local grant = query("SELECT mode,expires FROM oauth_vendor_grants WHERE id=$1", { id })[1]
    if grant.mode == "lost" and execute("UPDATE oauth_vendor_grants SET mode='rotate' WHERE id=$1 AND mode='lost'", { id }) == 1 then
        time.sleep("4s")
        res:set_status(503)
        return res:write_json({ error = "temporarily_unavailable" })
    end
    if grant.mode == "down" then
        time.sleep("700ms")
        res:set_status(503)
        return res:write_json({ error = "temporarily_unavailable" })
    end
    local rotated = execute("UPDATE oauth_vendor_grants SET turn=turn+1 WHERE id=$1 AND turn=$2 AND revoked=0", { id, tonumber(turn) })
    if rotated == 0 then
        execute("UPDATE oauth_vendor_grants SET revoked=1 WHERE id=$1", { id })
        res:set_status(400)
        return res:write_json({ error = "invalid_grant" })
    end
    time.sleep("200ms")
    return res:write_json(answer(id, (tonumber(turn) or 0) + 1, tonumber(grant.expires) == 1))
end

return M
