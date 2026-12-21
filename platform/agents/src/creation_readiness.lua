-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Whether the caller can create an agent now: they may create agents, and the
-- model an agent is created with resolves to an available card.
local security = require("security")
local llm = require("llm")
local agent_types = require("agent_types")

local M = {}

local CREATE_ENDPOINT = "kickside.agents.api:create_user_agent.endpoint"

M.REASON = { NOT_PERMITTED = "not_permitted", MODEL_REQUIRED = "model_required" }

type Readiness = {can_create: boolean, reason: string?}
M.Readiness = Readiness

-- check answers for model, by default the model create assigns.
function M.check(model: string?): (Readiness?, error?)
    if security.can("access", CREATE_ENDPOINT) ~= true then
        return {can_create = false, reason = M.REASON.NOT_PERMITTED}, nil
    end
    local _, err = llm.resolve_model(model or agent_types.DEFAULT_MODEL)
    if err then
        if errors.is(err, errors.NOT_FOUND) then return {can_create = false, reason = M.REASON.MODEL_REQUIRED}, nil end
        return nil, err
    end
    return {can_create = true}, nil
end

return M
