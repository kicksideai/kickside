-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local http = require("http")
local bootstrap = require("bootstrap")
local local_request = require("local_request")
local setup_http = require("setup_http")

local PROVISIONING = "kickside.users:user_provisioning"

local function mint(req, user)
    local definition, get_err = contract.get(PROVISIONING)
    if get_err then return nil, get_err end
    local provisioning, open_err = definition:open()
    if open_err then return nil, open_err end
    local result, call_err = provisioning:mint_session({
        identifier = user.user_id,
        meta = {
            auth_method = "first_run",
            ip_address = req:remote_addr() or "unknown",
            user_agent = req:header("User-Agent") or "unknown",
        },
    })
    if call_err then return nil, call_err end
    if not result.ok then
        return nil, errors.new({kind = errors.INTERNAL, message = tostring(result.error)})
    end
    return result
end

local function handler()
    local req = http.request({max_body = setup_http.MAX_BODY})
    local res = http.response()

    local service, open_err = bootstrap.open()
    if open_err then return setup_http.refuse(res, open_err) end
    local state, state_err = service:state()
    if state_err then return setup_http.refuse(res, state_err) end
    if state.state == "sealed" then return setup_http.sealed(res) end

    local public_url, url_err = bootstrap.public_url()
    if url_err then return setup_http.refuse(res, url_err) end
    -- Only a direct same-origin request from this machine to a loopback-bound
    -- instance may create the administrator; Users rechecks the bind address.
    if not state.loopback_setup or not local_request.allows(req, public_url) then
        return setup_http.fail(res, http.STATUS.FORBIDDEN, "invalid_proof")
    end
    local body = setup_http.body(req)
    if not body then return setup_http.fail(res, http.STATUS.BAD_REQUEST, "invalid_request") end

    local user, create_err = service:create({
        email = body.email,
        full_name = body.full_name,
        password = body.password,
        proof = {kind = "local"},
    })
    if create_err then return setup_http.refuse(res, create_err) end

    local session, mint_err = mint(req, user)
    if mint_err then
        setup_http.reply(res, http.STATUS.INTERNAL_ERROR, {success = false, error = "session_failed"})
        return nil, mint_err
    end
    setup_http.reply(res, http.STATUS.OK, {
        success = true,
        token = session.token,
        user = {user_id = user.user_id, email = user.email, full_name = user.full_name, status = user.status},
        security = {groups = user.security_groups, scope = session.scope, is_admin = session.is_admin},
        expiration = session.expiration,
    })
end

return {handler = handler}
