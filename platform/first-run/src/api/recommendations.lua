-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- One-shot module recommendations for the modules step; the endpoint policy
-- decides who may call it.
local http = require("http")
local agent_invoke = require("agent_invoke")
local recommendations = require("recommendations")
local setup_http = require("setup_http")

local function handler(): (nil, error?)
    local req, req_err = http.request()
    if req_err then return nil, req_err end
    local res, res_err = http.response()
    if res_err then return nil, res_err end

    local closed = setup_http.require_open()
    if closed then return setup_http.fail(res, closed) end

    local body = setup_http.body(req)
    if not body then
        return setup_http.fail(res, errors.new({kind = errors.INVALID, message = "A JSON object body is required",
            details = {code = "BAD_REQUEST"}}))
    end
    local result, err = recommendations.recommend(body, agent_invoke)
    if err then return setup_http.fail(res, err) end
    setup_http.json(res, http.STATUS.OK, result)
    return nil, nil
end

return {handler = handler}
