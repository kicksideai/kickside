-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local base64 = require("base64")
local crypto = require("crypto")
local fs = require("fs")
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

local function serve(document)
    local res, res_err = http.response()
    if res_err then return nil, res_err end
    setup_http.private(res)

    local open, err = funcs.call("kickside.first-run:setup_open")
    if not err and not open then
        res:set_header("Location", "/")
        res:set_status(FOUND)
        return nil, nil
    end

    local html
    if not err then html, err = document(res) end
    if err then
        res:set_content_type("text/plain")
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write("Setup is unavailable")
        return nil, err
    end

    res:set_header("X-Content-Type-Options", "nosniff")
    res:set_content_type("text/html")
    res:set_status(http.STATUS.OK)
    res:write(assert(html))
    return nil, nil
end

local function account_document(res)
    local script_nonce, nonce_err = nonce()
    if nonce_err then return nil, nonce_err end

    local html, render_err = render({wizardPath = "/setup/continue", nonce = script_nonce})
    if render_err then return nil, render_err end

    res:set_header("Content-Security-Policy", "default-src 'none'; script-src 'self' 'nonce-" .. script_nonce
        .. "'; style-src 'self' 'nonce-" .. script_nonce .. "'; connect-src 'self'; img-src 'self' data: blob: https:; font-src 'self' data:; "
        .. "base-uri 'none'; form-action 'none'; frame-ancestors 'none'")
    return html
end

local function read_file(id, path)
    local files, err = fs.get(id)
    if err then return nil, err end
    return files:readfile(path)
end

return {
    handler = function() return serve(account_document) end,
    continue_page = function()
        return serve(function() return read_file("wippy.facade:public_files", "/index.html") end)
    end,
    wizard_document = function()
        return serve(function() return read_file("kickside.first-run:ui_fs", "/wizard/index.html") end)
    end,
}
