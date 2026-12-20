-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/v1/workflow-runs/{dataflow_id}/state — one run's state for the chat card.
-- GET /api/v1/workflow-runs/{dataflow_id}/steps/{node_id} — one step's output, on demand.
-- run_state checks access: READ on the workflow of a workflow run, else the caller's own run.

local http = require("http")
local http_errors = require("http_errors")
local security = require("security")
local run_state = require("run_state")

local M = {}

local function respond(res: any, body: any?, err: any?): ()
    if err then
        res:set_status((http_errors.classify(err)))
        res:write_json({ success = false, error = tostring(err) })
        return
    end
    res:set_status(http.STATUS.OK)
    res:write_json(body)
end

local function open(): (any?, any?)
    local req, res = http.request(), http.response()
    if not req or not res then return nil, nil end
    res:set_content_type(http.CONTENT.JSON)
    if not security.actor() then
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "authentication required" })
        return nil, nil
    end
    return req, res
end

function M.state(): ()
    local req, res = open()
    if not req then return end
    local state, err = run_state.read(tostring(req:param("dataflow_id") or ""))
    respond(res, { success = true, state = state }, err)
end

function M.step(): ()
    local req, res = open()
    if not req then return end
    local step, err = run_state.step(tostring(req:param("dataflow_id") or ""), tostring(req:param("node_id") or ""))
    respond(res, { success = true, step = step }, err)
end

return M
