-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local funcs = require("funcs")
local time = require("time")
local setup_http = require("setup_http")
local gov_client = require("gov_client")
local governance = require("governance")

local function finish(): (nil, error?)
    local res, res_err = http.response()
    if res_err then return nil, res_err end

    -- Keeper publishes First Run's routes before the apply releases its lock.
    -- Wait for that apply before closing the claim and letting the wizard uninstall.
    local deadline = time.now():add("30s")
    local wait_err = governance.await_idle(function()
        return gov_client.get_state({}, "2s")
    end, function()
        time.sleep("250ms")
        return time.now():before(deadline)
    end)
    if wait_err then return setup_http.fail(res, wait_err) end

    local outcome, err = funcs.call("kickside.users:setup_complete")
    if err then return setup_http.fail(res, err) end
    setup_http.json(res, http.STATUS.OK, {success = true, outcome = outcome})
    return nil, nil
end

return {finish = finish}
