-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Tells the checklist whether setup continues on this instance and how far the
-- administrator got; the endpoint policy decides who may ask.
local http = require("http")
local errors = require("errors")
local funcs = require("funcs")
local contract = require("contract")
local setup_http = require("setup_http")

local SETTINGS = "kickside.settings:settings"

-- modules_reviewed reads the setting the checklist writes when the administrator
-- went through the module picker; Settings answers false until then.
local function modules_reviewed(): (boolean?, error?)
    local def, def_err = contract.get(SETTINGS)
    if def_err then return nil, def_err end
    local inst, open_err = def:open()
    if open_err then return nil, open_err end
    local read = inst:get({namespace = "kickside.first-run", key = "modules_reviewed"})
    if not read or read.success ~= true then return nil, errors.new({message = "the setup progress could not be read", kind = errors.UNAVAILABLE}) end
    return read.value == true, nil
end

local function handler(): (nil, error?)
    local res, res_err = http.response()
    if res_err then return nil, res_err end
    local open, err = funcs.call("kickside.first-run:setup_open")
    if err then return setup_http.fail(res, err) end
    local reviewed, reviewed_err = modules_reviewed()
    if reviewed_err then return setup_http.fail(res, reviewed_err) end
    setup_http.json(res, http.STATUS.OK, {success = true, open = open == true, modules_reviewed = reviewed})
    return nil, nil
end

local function finish(): (nil, error?)
    local res, res_err = http.response()
    if res_err then return nil, res_err end

    local outcome, err = funcs.call("kickside.users:setup_complete")
    if err then return setup_http.fail(res, err) end
    setup_http.json(res, http.STATUS.OK, {success = true, outcome = outcome})
    return nil, nil
end

return {handler = handler, finish = finish}
