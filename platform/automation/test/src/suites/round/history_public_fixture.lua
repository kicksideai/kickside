-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local execution_identity = require("execution_identity")
local control_api = require("control_api")
local security = require("security")

local M = {}
type Map = { [string]: any }

function M.install_child(input: Map): (any?, any)
    local parent, err = component.get_identity_receipt(input.parent_id)
    if err then return nil, err end
    return execution_identity.run_as(parent.execution_identity, "kickside.automation.agent:automations_manage", {
        action = "install",
        type = "kickside.automation.round.fixture:collection_kind",
        parent_id = input.parent_id,
        input = {items = {{key = "board-item"}}},
    })
end

function M.read_public_history(input: Map): (Map?, any)
    local actor, err = security.actor()
    if err then return nil, err end
    local status, body = control_api.history_response(actor, input.id, {kind = "deliveries"})
    return {status = status, body = body}, nil
end

return M
