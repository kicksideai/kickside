-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Response headers for the setup endpoints and their error answers, encoded by
-- the contract module's HTTP error mapping.
local http = require("http")
local http_errors = require("http_errors")

local M = {}

M.MAX_BODY = 4096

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

-- fail answers err with the status its kind maps to. An account created
-- without a session answers 201: the account exists and the administrator
-- signs in. Internal failures return err for the runtime log.
function M.fail(res, err: error): (nil, error?)
    local status = http_errors.classify(err)
    local details = err:details()
    if type(details) == "table" and details.code == "account_created" then status = http.STATUS.CREATED end
    M.json(res, status, http_errors.response(err))
    if status >= 500 then return nil, err end
    return nil, nil
end

function M.body(req): {[string]: unknown}?
    local body, err = req:body_json()
    if err or type(body) ~= "table" then return nil end
    return body
end

return M
