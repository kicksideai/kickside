-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local time = require("time")
local bootstrap = require("bootstrap")
local local_request = require("local_request")
local setup_http = require("setup_http")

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
    local api_base, base_err = bootstrap.api_base()
    if base_err then return setup_http.refuse(res, base_err) end
    if not setup_http.same_origin(req, local_request, public_url) then
        return setup_http.fail(res, http.STATUS.FORBIDDEN, "invalid_origin")
    end
    local body = setup_http.body(req)
    if not body or type(body.token) ~= "string" then
        return setup_http.fail(res, http.STATUS.BAD_REQUEST, "invalid_request")
    end

    local setup, claim_err = service:claim({token = body.token})
    if claim_err then return setup_http.refuse(res, claim_err) end
    local cookie = setup_http.cookie(api_base .. "/account", setup.secret,
        math.max(0, setup.expires_at - time.now():unix()), local_request.is_https_url(public_url))
    setup_http.reply(res, http.STATUS.OK, {success = true, expires_at = setup.expires_at}, cookie)
end

return {handler = handler}
