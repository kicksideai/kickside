-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local bootstrap = require("bootstrap")
local local_request = require("local_request")
local setup_http = require("setup_http")

local function refused(code: string, kind: string, message: string): error
    return errors.new({kind = kind, message = message, details = {code = code}})
end

local function handler(): (nil, error?)
    local req, req_err = http.request({max_body = setup_http.MAX_BODY})
    if req_err then return nil, req_err end
    local res, res_err = http.response()
    if res_err then return nil, res_err end

    local service, open_err = bootstrap.open()
    if open_err then return setup_http.fail(res, open_err) end
    local state, state_err = service:state()
    if state_err then return setup_http.fail(res, state_err) end

    local public_url, url_err = bootstrap.public_url()
    if url_err then return setup_http.fail(res, url_err) end
    -- Only a direct same-origin request from this machine to a loopback-bound
    -- instance may create the administrator; Users rechecks the bind address
    -- and refuses a sealed bootstrap.
    if not state.loopback_setup or not local_request.allows(req, public_url) then
        return setup_http.fail(res, refused("invalid_proof", errors.PERMISSION_DENIED,
            "Local setup requires a direct request from this machine"))
    end
    local body = setup_http.body(req)
    if not body then
        return setup_http.fail(res, refused("invalid_request", errors.INVALID, "A JSON object body is required"))
    end

    local user, create_err = service:create({
        email = body.email,
        full_name = body.full_name,
        password = body.password,
        proof = {kind = "local"},
        client = {ip_address = req:remote_addr() or "unknown", user_agent = req:header("User-Agent") or "unknown"},
    })
    if create_err then return setup_http.fail(res, create_err) end

    local session = user.session
    setup_http.json(res, http.STATUS.OK, {
        success = true,
        token = session.token,
        security = {scope = session.scope, is_admin = session.is_admin},
        expiration = session.expiration,
    })
    return nil, nil
end

return {handler = handler}
