-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Which waiting steps of a run a person ends, and where they answer. The function that
-- opens a wait (its arm) declares the place in meta.answer_route; a step whose arm declares
-- none, and a step that waits for anything else, continues without a person. The arm names
-- in meta.close_ref what closes the place when the run ends without an answer.

local registry = require("registry")
local funcs = require("funcs")
local security = require("security")
local node_reader = require("node_reader")
local consts = require("consts")
local review_signal = require("review_signal")

type Map = { [string]: any }

local M = {}

local function str(value: any): string
    return type(value) == "string" and value or ""
end

local function map(value: any): Map
    return type(value) == "table" and (value :: Map) or {}
end

-- What the arm declares under key; an arm that no longer exists declares nothing.
local function declared(arm_id: string, key: string, reg: any?): (string, error?)
    local reader = reg or registry
    local arm, arm_err = reader.get(arm_id)
    if arm_err then
        if errors.is(arm_err, errors.NOT_FOUND) then return "", nil end
        return "", arm_err
    end
    return str(map(map(arm).meta)[key]), nil
end

-- The app route a step is answered at, or nil when its arm declares none.
local function route_of(arm_id: string, dataflow_id: string, signal_id: string, reg: any?): (string?, error?)
    local route, arm_err = declared(arm_id, "answer_route", reg)
    if arm_err then return nil, arm_err end
    if route == "" then return nil, nil end
    local ids: { [string]: string } = { dataflow_id = dataflow_id, signal_id = signal_id }
    return (route:gsub("{([%w_]+)}", ids)), nil
end

-- route_for_node(node, dataflow_id[, reg]) -> app route for one waiting node, the
-- status the engine gives a step once its arm has opened the place it is answered at,
-- or nil when its arm declares none, no longer exists, or lives in a namespace
-- the viewer cannot read (matching ended_by_person). Unexpected registry errors
-- still propagate instead of being swallowed.
function M.route_for_node(node: Map, dataflow_id: string, reg: any?): (string?, error?)
    if str(node.status) ~= "waiting" then return nil, nil end
    local cfg = map(node.config)
    local arm_id = str(cfg.arm_id)
    if arm_id == "" or dataflow_id == "" then return nil, nil end
    local signal_id = str(cfg.signal_id) ~= "" and str(cfg.signal_id) or str(node.node_id)
    local route, err = route_of(arm_id, dataflow_id, signal_id, reg)
    if err and errors.is(err, errors.PERMISSION_DENIED) then return nil, nil end
    if err then return nil, err end
    return route, nil
end

-- routes_for_caller(flow, nodes[, reg]) -> { [node_id] = app route } of the waiting nodes the
-- caller answers. The rule that accepts an answer decides who that is.
function M.routes_for_caller(flow: Map, nodes: { Map }, reg: any?): (Map?, error?)
    local out: Map = {}
    local actor = security.actor()
    if not actor then return out, nil end
    local caller_id = tostring(actor:id())
    for _, node in ipairs(nodes) do
        if review_signal.may_answer(flow, map(node.config).block_config, caller_id) then
            local route, err = M.route_for_node(node, str(flow.dataflow_id), reg)
            if err then return nil, err end
            out[str(node.node_id)] = route
        end
    end
    return out, nil
end

-- ended_by_person(arm_id) -> whether a person ends the waits this arm opens. An arm the
-- current identity may not read is not known to wait for a person.
function M.ended_by_person(arm_id: string): (boolean?, error?)
    local route, err = route_of(arm_id, "", "")
    if err and errors.is(err, errors.PERMISSION_DENIED) then return false, nil end
    if err then return nil, err end
    return route ~= nil, nil
end

-- routes(dataflow_id) -> { [node_id] = app route } of the run's steps that wait for a person.
-- It names the places only: who may answer is the owner's decision there.
function M.routes(dataflow_id: string): (Map?, error?)
    local rows, err = node_reader.with_dataflow(dataflow_id):with_statuses("waiting")
        :fetch_options({ config = true, metadata = false }):all()
    if err then return nil, errors.new({ kind = errors.UNAVAILABLE, message = tostring(err) }) end
    local out: Map = {}
    for _, row in ipairs(rows or {}) do
        local config, node_id = map((row :: Map).config), str((row :: Map).node_id)
        if str(config.arm_id) ~= "" then
            local signal_id = str(config.signal_id) ~= "" and config.signal_id or node_id
            local route, route_err = route_of(config.arm_id, dataflow_id, signal_id)
            if route_err then return nil, route_err end
            out[node_id] = route
        end
    end
    return out, nil
end

-- close({ dataflow_id, reason }) -> { closed = count }: the steps an ended run leaves
-- unanswered are closed where their arm opened them. Closing twice changes nothing.
function M.close(args: Map): (Map?, error?)
    local dataflow_id = str(args.dataflow_id)
    local rows, err = node_reader.with_dataflow(dataflow_id)
        :with_statuses_excluded(consts.STATUS.TEMPLATE, consts.STATUS.PENDING, consts.STATUS.COMPLETED_SUCCESS,
            consts.STATUS.SKIPPED)
        :fetch_options({ config = true, metadata = false }):all()
    if err then return nil, errors.new({ kind = errors.UNAVAILABLE, message = tostring(err) }) end
    local closed = 0
    for _, row in ipairs(rows or {}) do
        local config, node_id = map((row :: Map).config), str((row :: Map).node_id)
        local close_ref, arm_err = "", nil
        if str(config.arm_id) ~= "" then close_ref, arm_err = declared(config.arm_id, "close_ref") end
        if arm_err then return nil, arm_err end
        if close_ref ~= "" then
            local _, close_err = funcs.call(close_ref, { dataflow_id = dataflow_id, reason = args.reason,
                signal_id = str(config.signal_id) ~= "" and config.signal_id or node_id })
            if close_err then return nil, close_err end
            closed = closed + 1
        end
    end
    return { closed = closed }, nil
end

return M
