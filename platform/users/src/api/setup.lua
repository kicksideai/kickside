-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The public first-administrator surface: the bootstrap read and the account
-- entry. Every answer is uncacheable and referrer-free; errors use the contract
-- module's HTTP error envelope.
local http = require("http")
local bootstrap = require("bootstrap")
local local_request = require("local_request")
local http_errors = require("http_errors")
local consts = require("consts")

local MAX_BODY = 4096

local function json(res, status: number, body: {[string]: unknown})
    res:set_header("Cache-Control", "no-store")
    res:set_header("Referrer-Policy", "no-referrer")
    res:set_content_type(http.CONTENT.JSON)
    res:set_status(status)
    res:write_json(body)
end

-- fail answers err with the status its kind maps to. An account created
-- without a session answers 201: the account exists and the administrator
-- signs in. Internal failures return err for the runtime log.
local function fail(res, err: error | string): (nil, error | string | nil)
    local status = http_errors.classify(err)
    local body = http_errors.response(err)
    if consts.has_error_code(err, consts.ERROR_CODE.ACCOUNT_CREATED) then
        status = http.STATUS.CREATED
        body.error = consts.ERROR.ACCOUNT_CREATED
    elseif consts.has_error_code(err, consts.ERROR_CODE.SEAL_FAILED) then
        body.error = consts.ERROR.SEAL_FAILED
    end
    json(res, status, body)
    if status >= 500 then return nil, err end
    return nil, nil
end

local function account(): (nil, error | string | nil)
    local req, req_err = http.request({max_body = MAX_BODY})
    if req_err then return nil, req_err end
    local res, res_err = http.response()
    if res_err then return nil, res_err end

    local status, status_err = bootstrap.account_status()
    if status_err then return fail(res, status_err) end
    if status.state ~= "pending" then return fail(res, consts.new_error(consts.ERROR_CODE.SETUP_CLOSED)) end

    local listener, listener_err = bootstrap.setup_listener()
    if listener_err then return fail(res, listener_err) end
    local public_url, url_err = local_request.public_url()
    if url_err then return fail(res, url_err) end
    -- Only a direct same-origin request from this machine to a loopback-bound
    -- instance may create the administrator.
    if not listener.loopback or not local_request.allows(req, public_url, listener.scheme) then
        return fail(res, consts.new_error(consts.ERROR_CODE.INVALID_PROOF))
    end
    local body, body_err = req:body_json()
    if body_err or type(body) ~= "table" then
        return fail(res, errors.new({kind = errors.INVALID, message = "A JSON object body is required",
            details = {code = "invalid_request"}}))
    end

    local session, create_err = bootstrap.create(body, {
        ip_address = req:remote_addr() or "unknown",
        user_agent = req:header("User-Agent") or "unknown",
    })
    if create_err then return fail(res, create_err) end
    json(res, http.STATUS.OK, {
        success = true,
        token = session.token,
        security = {scope = session.scope, is_admin = session.is_admin},
        expiration = session.expiration,
    })
    return nil, nil
end

-- bootstrap answers the bootstrap state and whether this browser may create
-- the administrator here. While local setup is open, setup_origin names the
-- configured origin when the request comes straight from this machine through
-- another loopback name or port, where the application's session lives.
local function read(): (nil, error | string | nil)
    local req, req_err = http.request()
    if req_err then return nil, req_err end
    local res, res_err = http.response()
    if res_err then return nil, res_err end

    local status, status_err = bootstrap.status()
    if status_err then return fail(res, status_err) end
    local public_url, url_err = local_request.public_url()
    if url_err then return fail(res, url_err) end
    -- Local setup is open only while bootstrap is pending on a loopback-bound
    -- setup server; a sealed or exposed instance names no origin.
    local open = status.state == "pending" and status.loopback_setup == true
    json(res, http.STATUS.OK, {
        success = true,
        state = status.state,
        local_setup = open and local_request.at_origin(req, public_url, status.setup_scheme),
        setup_origin = open and local_request.elsewhere(req, public_url, status.setup_scheme) or nil,
    })
    return nil, nil
end

return {account = account, bootstrap = read}
