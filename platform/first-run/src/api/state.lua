-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The owner's setup state: which workspace settings the owner has saved. Every
-- other step reads its owner's API directly.
local contract = require("contract")
local http = require("http")
local owner = require("owner")
local setup_http = require("setup_http")
local types = require("first_run_types")

local M = {}

local STATE_ENDPOINT = "kickside.first-run.api:state.endpoint"
local FAILED = "SETUP_STATE_FAILED"
local FAILED_MESSAGE = "setup state is unavailable"

-- appearance reports which workspace settings the owner has saved: the
-- workspace name, and the logo or navigation layout.
local function appearance(): (types.Appearance?, error?)
    local definition, get_err = contract.get(types.SETTINGS)
    if get_err then return nil, get_err end
    local settings, open_err = definition:open()
    if open_err then return nil, open_err end
    local result, call_err = settings:get_namespace({namespace = "kickside.ui"})
    if call_err then return nil, call_err end
    if type(result) ~= "table" then
        return nil, errors.new({kind = errors.INTERNAL, message = "Settings answered no envelope"})
    end
    if not result.success then
        -- Settings answers its own error, native or as text.
        local failure = result.error
        if type(failure) == "userdata" then return nil, failure :: error end
        return nil, errors.new({kind = errors.INTERNAL, message = tostring(failure or "appearance read failed")})
    end
    local saved: {[string]: boolean} = {}
    for _, key in ipairs(result.overridden or {}) do saved[tostring(key)] = true end
    return {title = saved.title == true, logo = saved.logo_url == true, layout = saved.layout == true}, nil
end

function M.get(): (nil, error?)
    local _, res, context_err = setup_http.context()
    if context_err then return nil, context_err end

    local refused, _, check_err = owner.check(STATE_ENDPOINT)
    if check_err then return setup_http.coded(res, check_err, FAILED, FAILED_MESSAGE) end
    if refused then return setup_http.owner_refusal(res, refused) end

    local saved, read_err = appearance()
    if read_err then return setup_http.coded(res, read_err, FAILED, FAILED_MESSAGE) end
    return setup_http.json_reply(res, http.STATUS.OK, {success = true, appearance = saved})
end

return M
