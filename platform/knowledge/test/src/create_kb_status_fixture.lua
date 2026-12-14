-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local llm = require("llm")

-- Store lifecycle of an engine whose config validation rejects every create.

local REFUSAL = "extraction model output limit cannot hold one statement"

local function refuse_config(args: any): (any, error?)
    if args.config.extraction_model:match("^class:") then
        -- Reproduce Memory's create-time extraction capacity check.
        local _, err = llm.resolve_model(args.config.extraction_model)
        return nil, err
    end
    return nil, errors.new({ kind = errors.INVALID, message = REFUSAL })
end

return {
    REFUSAL = REFUSAL,
    refuse_config = refuse_config,
}
