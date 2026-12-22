local dataflow_repo = require("dataflow_repo")
local destination = require("destination")
local consts = require("consts")
local json = require("json")
local M = {}
local ENDED: { [string]: boolean } = {
    [consts.STATUS.COMPLETED_SUCCESS] = true,
    [consts.STATUS.COMPLETED_FAILURE] = true,
    [consts.STATUS.CANCELLED] = true,
    [consts.STATUS.TERMINATED] = true,
    [consts.STATUS.SKIPPED] = true,
}
local function str(value: any): string
    return type(value) == "string" and value or ""
end
local function dependency(): any
    return (M :: any)._dataflow_repo or dataflow_repo
end
local function flow_authorizer_id(flow: any): string
    if type(flow) ~= "table" then return "" end
    local raw = (flow :: any).actor_context
    local context: any = raw
    if type(raw) == "string" and raw ~= "" then
        local decoded, decode_err = json.decode(raw)
        if decode_err or type(decoded) ~= "table" then return "" end
        context = decoded
    end
    if type(context) ~= "table" then return "" end
    local meta = type((context :: any).actor_meta) == "table" and (context :: any).actor_meta or nil
    local identity = meta and type(meta.execution_identity) == "table" and meta.execution_identity or nil
    local authorizer = identity and type(identity.authorized_by) == "table" and identity.authorized_by or nil
    if authorizer and str(authorizer.kind) == "user" then return str(authorizer.id) end
    return ""
end
-- authorize(...) -> whether the reviewer may answer, an error, and whether the wait
-- has ended for good. A wait that has not parked yet has not ended.
function M.authorize(dataflow_id: string, signal_id: string, reviewer_id: string): (boolean?, any?, boolean?)
    local repo = dependency()
    local flow, flow_err = repo.get(dataflow_id)
    if flow_err then
        -- The inspection names a Flow that no longer exists with a typed error.
        local _, missing = destination.get(dataflow_id)
        if missing and (missing:details() or {}).code == "BLOCK_FLOW_NOT_FOUND" then return nil, missing, true end
        return nil, missing or ("review signal lookup failed: " .. tostring(flow_err))
    end
    local nodes, nodes_err = repo.get_nodes_for_dataflow(dataflow_id)
    if nodes_err then return nil, "review signal lookup failed: " .. tostring(nodes_err) end
    local authorized = false
    local ended = type(flow) == "table" and ENDED[str(flow.status)] == true
    for _, node in ipairs(type(nodes) == "table" and nodes or {}) do
        local config = type(node.config) == "table" and node.config or {}
        local recorded_signal = str(config.signal_id) ~= "" and str(config.signal_id) or str(node.node_id)
        if recorded_signal == signal_id and node.type == "kickside.blocks:await"
            and config.arm_id == "kickside.inbox:arm_decision" then
            local block = type(config.block_config) == "table" and config.block_config or {}
            local assignee = str(block.assignee)
            if assignee ~= "" then
                authorized = assignee == reviewer_id
            elseif type(flow) == "table" then
                local actor_id = str(flow.actor_id)
                local authorizer_id = flow_authorizer_id(flow)
                authorized = (actor_id ~= "" and actor_id == reviewer_id)
                    or (authorizer_id ~= "" and authorizer_id == reviewer_id)
            end
            ended = ended or ENDED[str(node.status)] == true
        end
    end
    if not authorized then return nil, "review signal access denied" end

    return true, nil, ended
end
return M
