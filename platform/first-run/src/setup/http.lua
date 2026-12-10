-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")

local M = {}

M.COOKIE = "ks_first_run_setup"
M.MAX_BODY = 4096

local REASONS = {
    already_set_up = {http.STATUS.GONE, "already_set_up"},
    invalid_proof = {http.STATUS.FORBIDDEN, "invalid_proof"},
    admin_exists = {http.STATUS.CONFLICT, "admin_exists"},
}

-- private marks every setup response as uncacheable and referrer-free; it runs
-- before set_status, which commits the headers.
function M.private(res)
    res:set_header("Cache-Control", "no-store")
    res:set_header("Referrer-Policy", "no-referrer")
end

function M.reply(res, status, body, cookie)
    M.private(res)
    if cookie then res:set_header("Set-Cookie", cookie) end
    res:set_status(status)
    res:write_json(body)
end

function M.fail(res, status, code)
    M.reply(res, status, {success = false, error = code})
end

function M.sealed(res)
    M.fail(res, http.STATUS.GONE, "already_set_up")
end

-- refuse maps a first-admin contract error onto the HTTP answer for the page.
function M.refuse(res, err)
    local reason = errors.is(err, errors.PERMISSION_DENIED) and REASONS[err:message()]
    if reason then return M.fail(res, reason[1], reason[2]) end
    if errors.is(err, errors.INVALID) then return M.fail(res, http.STATUS.BAD_REQUEST, "invalid_request") end
    M.fail(res, http.STATUS.INTERNAL_ERROR, "setup_unavailable")
    return nil, err
end

function M.cookie(path, value, max_age, secure)
    local parts = {M.COOKIE .. "=" .. value, "Path=" .. path, "Max-Age=" .. tostring(max_age),
        "HttpOnly", "SameSite=Strict"}
    if secure then parts[#parts + 1] = "Secure" end
    return table.concat(parts, "; ")
end

function M.read_cookie(req)
    local header = req:header("Cookie")
    if type(header) ~= "string" then return nil end
    for pair in header:gmatch("[^;]+") do
        local name, value = pair:match("^%s*([^=%s]+)=([^%s]*)%s*$")
        if name == M.COOKIE then return value end
    end
    return nil
end

-- same_origin requires a JSON request whose Origin is the configured public origin.
function M.same_origin(req, local_request, public_url)
    return local_request.is_json(req) and req:header("Origin") == local_request.origin(public_url)
end

function M.body(req)
    local body, err = req:body_json()
    if err or type(body) ~= "table" then return nil end
    return body
end

return M
