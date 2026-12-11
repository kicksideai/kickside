-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Owner-only one-shot module recommendations for the modules step.
local http = require("http")
local agent_invoke = require("agent_invoke")
local owner = require("owner")
local recommendations = require("recommendations")
local setup_http = require("setup_http")

local ENDPOINT = "kickside.first-run.api:recommendations.endpoint"

local function handler(): (nil, error?)
    local req, res, context_err = setup_http.context()
    if context_err then return nil, context_err end

    local refused, _, check_err = owner.check(ENDPOINT)
    if check_err then return setup_http.coded(res, check_err, "RECOMMENDATION_FAILED", "module recommendation failed") end
    if refused then return setup_http.owner_refusal(res, refused) end

    local body, body_err = req:body_json()
    if body_err or type(body) ~= "table" then
        return setup_http.json_reply(res, http.STATUS.BAD_REQUEST,
            {success = false, code = "BAD_REQUEST", error = "valid JSON object body is required"})
    end
    local result, err = recommendations.recommend(body, agent_invoke)
    if err then return setup_http.coded(res, err, "RECOMMENDATION_FAILED", "module recommendation failed") end
    return setup_http.json_reply(res, http.STATUS.OK, result)
end

return {handler = handler}
