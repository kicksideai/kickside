-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Whether a person can create an agent that answers now: the model an agent is
-- created with resolves to an available model card.
local llm = require("llm")
local agent_types = require("agent_types")

local M = {}

type Readiness = {can_create: boolean, reason: string?}
M.Readiness = Readiness

-- The reason a created agent could not answer: its model resolves to no available card.
M.MODEL_REQUIRED = "model_required"

-- check answers the readiness for model, by default the model create assigns.
function M.check(model: string?): (Readiness?, error?)
    local card, err = llm.resolve_model(model or agent_types.DEFAULT_MODEL)
    if err then
        if errors.is(err, errors.NOT_FOUND) then return {can_create = false, reason = M.MODEL_REQUIRED}, nil end
        return nil, err
    end
    if not card then return {can_create = false, reason = M.MODEL_REQUIRED}, nil end
    return {can_create = true}, nil
end

return M
