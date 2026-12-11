-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local base64 = require("base64")
local crypto = require("crypto")
local http = require("http")
local templates = require("templates")
local bootstrap = require("bootstrap")
local local_request = require("local_request")
local setup_http = require("setup_http")

local TEMPLATE_SET = "kickside.first-run.setup:templates"
local function mode(req, state, public_url)
    if state.state == "sealed" then return "sealed" end
    if state.loopback_setup and local_request.direct(req, public_url) then return "local" end
    return "exposed"
end

local function nonce()
    local bytes, err = crypto.random.bytes(16)
    if err then return nil, err end
    return base64.encode(bytes)
end

local function render(data)
    local set, get_err = templates.get(TEMPLATE_SET)
    if get_err then return nil, get_err end
    local html, render_err = set:render("page", data)
    set:release()
    return html, render_err
end

local function handler()
    local req, res, context_err = setup_http.context()
    if context_err then return nil, context_err end

    local function failed(err)
        setup_http.private(res)
        res:set_content_type("text/plain")
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write("Setup is unavailable")
        return nil, err
    end

    local service, open_err = bootstrap.open()
    if open_err then return failed(open_err) end
    local state, state_err = service:state()
    if state_err then return failed(state_err) end
    local public_url, url_err = bootstrap.public_url()
    if url_err then return failed(url_err) end
    local api_base, base_err = bootstrap.api_base()
    if base_err then return failed(base_err) end
    local wizard_path, wizard_err = bootstrap.wizard_path()
    if wizard_err then return failed(wizard_err) end
    local script_nonce, nonce_err = nonce()
    if nonce_err then return failed(nonce_err) end

    -- The application's session lives at its configured origin, so a local
    -- visit through another loopback name continues there.
    local origin = state.state ~= "sealed" and state.loopback_setup and local_request.elsewhere(req, public_url) or nil
    if origin then
        setup_http.private(res)
        res:set_header("Location", origin .. "/setup")
        res:set_status(http.STATUS.FOUND)
        return
    end

    local page_mode = mode(req, state, public_url)
    local html, render_err = render({
        mode = page_mode,
        apiBase = api_base,
        wizardPath = wizard_path,
        nonce = script_nonce,
        component = bootstrap.COMPONENT,
    })
    if render_err then return failed(render_err) end

    setup_http.private(res)
    res:set_header("Content-Security-Policy", "default-src 'none'; script-src 'self' 'nonce-" .. script_nonce
        .. "'; style-src 'self' 'nonce-" .. script_nonce .. "'; connect-src 'self'; img-src 'self' data: blob: https:; font-src 'self' data:; "
        .. "base-uri 'none'; form-action 'none'; frame-ancestors 'none'")
    res:set_header("X-Content-Type-Options", "nosniff")
    res:set_content_type("text/html")
    res:set_status(http.STATUS.OK)
    res:write(assert(html))
end

return {handler = handler}
