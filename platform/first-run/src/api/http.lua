-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Response headers for the setup endpoints and their error answers, encoded by
-- the contract module's HTTP error mapping.
local funcs = require("funcs")
local http = require("http")
local http_errors = require("http_errors")
local user_consts = require("user_consts")

local M = {}

-- private marks every setup response as uncacheable and referrer-free; it runs
-- before set_status, which commits the headers.
function M.private(res)
    res:set_header("Cache-Control", "no-store")
    res:set_header("Referrer-Policy", "no-referrer")
end

function M.json(res, status: number, body: {[string]: unknown})
    M.private(res)
    res:set_content_type(http.CONTENT.JSON)
    res:set_status(status)
    res:write_json(body)
end

-- fail answers err with the status its kind maps to. Internal failures return
-- err for the runtime log.
function M.fail(res, err: error): (nil, error?)
    local status = http_errors.classify(err)
    M.json(res, status, http_errors.response(err))
    if status >= 500 then return nil, err end
    return nil, nil
end

function M.require_open(): error?
    local open, err = funcs.call("kickside.first-run:setup_open")
    if err then return err end
    if not open then return user_consts.new_error(user_consts.ERROR_CODE.SETUP_CLOSED) end
end

function M.body(req): {[string]: unknown}?
    local body, err = req:body_json()
    if err or type(body) ~= "table" then return nil end
    return body
end

return M
