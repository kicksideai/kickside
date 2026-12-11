-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Shared response headers and error mapping for the first-run endpoints.
local http = require("http")
local types = require("first_run_types")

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

local function code(err: error): string?
    local details = err:details()
    local value = type(details) == "table" and details.code or nil
    return type(value) == "string" and value or nil
end

-- refuse maps a first-admin contract error onto the HTTP answer for the page by
-- its stable details.code.
function M.refuse(res, err: error)
    local reason = errors.is(err, errors.PERMISSION_DENIED) and REASONS[code(err) or ""] or nil
    if reason then return M.fail(res, reason[1], reason[2]) end
    if code(err) == "account_created" then
        -- The account and the seal are committed without a session: the
        -- administrator signs in with the password just set.
        M.reply(res, http.STATUS.CREATED, {success = false, error = "account_created"})
        return nil, err
    end
    if errors.is(err, errors.INVALID) then return M.fail(res, http.STATUS.BAD_REQUEST, "invalid_request") end
    M.fail(res, http.STATUS.INTERNAL_ERROR, "setup_unavailable")
    return nil, err
end

-- context returns the request and response of the current HTTP call, or the
-- runtime's error when the call has none.
function M.context(options: {max_body: integer}?): (unknown, unknown, error?)
    local req, req_err
    if options then req, req_err = http.request(options) else req, req_err = http.request() end
    if req_err then return nil, nil, req_err end
    local res, res_err = http.response()
    if res_err then return nil, nil, res_err end
    if not req or not res then
        return nil, nil, errors.new({kind = errors.INTERNAL, message = "the call has no HTTP context"})
    end
    return req, res, nil
end

-- json_reply answers an API call with an uncacheable JSON body.
function M.json_reply(res, status: number, body: {[string]: unknown})
    res:set_content_type(http.CONTENT.JSON)
    M.reply(res, status, body)
end

-- owner_refusal answers the owner gate's refusal.
function M.owner_refusal(res, refused: types.Refusal)
    M.json_reply(res, refused.status, {success = false, code = refused.code, error = refused.error})
end

-- coded answers err with the status its kind maps to and its details.code; an
-- internal failure answers fallback_code and fallback_message only, and returns
-- err for the runtime log.
function M.coded(res, err: error, fallback_code: string, fallback_message: string): (nil, error?)
    if errors.is(err, errors.INVALID) then
        M.json_reply(res, http.STATUS.BAD_REQUEST, {success = false, code = code(err) or fallback_code, error = err:message()})
        return nil, nil
    end
    if errors.is(err, errors.UNAVAILABLE) then
        M.json_reply(res, http.STATUS.SERVICE_UNAVAILABLE, {success = false, code = code(err) or fallback_code, error = err:message()})
        return nil, nil
    end
    M.json_reply(res, http.STATUS.INTERNAL_ERROR, {success = false, code = code(err) or fallback_code, error = fallback_message})
    return nil, err
end

function M.body(req)
    local body, err = req:body_json()
    if err or type(body) ~= "table" then return nil end
    return body
end

return M
