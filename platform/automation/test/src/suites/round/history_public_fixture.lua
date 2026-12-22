-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local execution_identity = require("execution_identity")
local control_api = require("control_api")
local security = require("security")

local M = {}
type Map = { [string]: any }

function M.install_child(input: {parent_id: string}): (any?, any)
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
    local status, body = control_api.history_response(actor, input.id, {kind = input.kind or "deliveries"})
    return {status = status, body = body}, nil
end

function M.read_publication_outcomes(input: {refs: {{kb_id: string, external_id: string}}}): ({Map}?, any)
    local actor, err = security.actor()
    if not actor then return nil, err end
    local results: {Map} = {}
    for index, ref in ipairs(input.refs) do
        local _, access_err = component.validate_access(ref.kb_id, component.ACCESS.READ)
        results[index] = access_err and {} or {status="indexed", reason=actor:id() .. ":" .. ref.external_id}
    end
    return results, nil
end

return M
