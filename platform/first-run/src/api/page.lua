-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local base64 = require("base64")
local crypto = require("crypto")
local funcs = require("funcs")
local http = require("http")
local templates = require("templates")
local setup_http = require("setup_http")

local TEMPLATE_SET = "kickside.first-run.setup:templates"
local FOUND = 302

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
    local req, req_err = http.request()
    if req_err then return nil, req_err end
    local res, res_err = http.response()
    if res_err then return nil, res_err end
    -- Links on the page follow the route it is served at.
    local page_path = req:path()

    local function failed(err)
        setup_http.private(res)
        res:set_content_type("text/plain")
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write("Setup is unavailable")
        return nil, err
    end

    -- An established instance has no setup to continue: the workspace answers
    -- a signed-in visit and sign-in answers any other.
    local open, open_err = funcs.call("kickside.first-run:setup_open")
    if open_err then return failed(open_err) end
    if not open then
        setup_http.private(res)
        res:set_header("Location", "/")
        res:set_status(FOUND)
        return nil, nil
    end

    local script_nonce, nonce_err = nonce()
    if nonce_err then return failed(nonce_err) end

    local html, render_err = render({
        wizardPath = page_path .. "/continue",
        nonce = script_nonce,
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
