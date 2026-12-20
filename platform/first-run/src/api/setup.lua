-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Tells the checklist whether setup continues on this instance and the state
-- of each item; the endpoint policy decides who may ask.
local http = require("http")
local funcs = require("funcs")
local setup_http = require("setup_http")

local function handler(): (nil, error?)
    local res, res_err = http.response()
    if res_err then return nil, res_err end
    local open, err = funcs.call("kickside.first-run:setup_open")
    if err then return setup_http.fail(res, err) end
    if open ~= true then
        setup_http.json(res, http.STATUS.OK, {success = true, open = false})
        return nil, nil
    end
    local state, state_err = funcs.call("kickside.first-run:setup_items")
    if state_err then return setup_http.fail(res, state_err) end
    setup_http.json(res, http.STATUS.OK, {
        success = true, open = true, items = state.items, remaining = state.remaining, facts = state.facts,
    })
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
