-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Whether the fast model class is backed: the catalog's own resolution of
-- `class:fast`, which selects an enabled member on an available provider
-- profile, or reports why none is available.
local model_catalog = require("model_catalog")

local M = {}

-- The model `class:fast` resolves to.
type FastModel = {class: string, model: string, title: string, provider_id: string?}
M.FastModel = FastModel

-- read answers the model `class:fast` resolves to, or nil when the class has
-- no member or no available provider profile.
function M.read(): (FastModel?, error?)
    local card, err = model_catalog.resolve("class:fast")
    if err then
        if errors.is(err, errors.NOT_FOUND) or errors.is(err, errors.UNAVAILABLE) then return nil, nil end
        if type(err) ~= "userdata" then return nil, errors.new({kind = errors.INTERNAL, message = tostring(err)}) end
        return nil, err
    end
    if not card then return nil, nil end
    return {class = "fast", model = card.name, title = card.title or card.name, provider_id = card.provider_id}, nil
end

return M
