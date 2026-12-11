-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The owner's setup progress: GET returns the checkpoint and which workspace
-- settings are saved, PUT stores a checkpoint.
local http = require("http")
local owner = require("owner")
local checkpoint = require("checkpoint")
local setup_http = require("setup_http")

local M = {}

local STATE_ENDPOINT = "kickside.first-run.api:state.endpoint"
local CHECKPOINT_ENDPOINT = "kickside.first-run.api:checkpoint.endpoint"

local FAILED = "SETUP_STATE_FAILED"
local FAILED_MESSAGE = "setup progress is unavailable"

local function handle(method: string): (nil, error?)
    local req, res, context_err = setup_http.context()
    if context_err then return nil, context_err end

    local refused, _, check_err = owner.check(method == "PUT" and CHECKPOINT_ENDPOINT or STATE_ENDPOINT)
    if check_err then return setup_http.coded(res, check_err, FAILED, FAILED_MESSAGE) end
    if refused then return setup_http.owner_refusal(res, refused) end

    if method == "PUT" then
        local body, body_err = req:body_json()
        if body_err then
            return setup_http.json_reply(res, http.STATUS.BAD_REQUEST,
                {success = false, code = "BAD_REQUEST", error = "JSON object body is required"})
        end
        local normalized, invalid = checkpoint.normalize(body)
        if invalid then return setup_http.coded(res, invalid, "BAD_REQUEST", FAILED_MESSAGE) end
        local stored, err = checkpoint.write(normalized)
        if err then return setup_http.coded(res, err, FAILED, FAILED_MESSAGE) end
        return setup_http.json_reply(res, http.STATUS.OK, {success = true, checkpoint = stored})
    end

    local stored, read_err = checkpoint.read()
    if read_err then return setup_http.coded(res, read_err, FAILED, FAILED_MESSAGE) end
    local appearance, appearance_err = checkpoint.appearance()
    if appearance_err then return setup_http.coded(res, appearance_err, FAILED, FAILED_MESSAGE) end
    return setup_http.json_reply(res, http.STATUS.OK, {success = true, checkpoint = stored, appearance = appearance})
end

function M.get(): (nil, error?) return handle("GET") end
function M.put(): (nil, error?) return handle("PUT") end

return M
