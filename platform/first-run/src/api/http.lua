-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")

local M = {}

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

function M.reply(res, status, body)
    M.private(res)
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

function M.body(req)
    local body, err = req:body_json()
    if err or type(body) ~= "table" then return nil end
    return body
end

return M
