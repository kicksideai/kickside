-- values: facade requirement defaults by ID; entries: other entries by ID.
local M = {values = {}, entries = {}}
M.failure = errors.new({kind = errors.UNAVAILABLE, message = "login theme config unavailable"})
function M.get(id): (any?, any?)
    if M.failure then return nil, M.failure end
    if M.values[id] ~= nil then return {data = {default = M.values[id]}}, nil end
    if M.entries[id] then return M.entries[id], nil end
    return nil, errors.new({kind = errors.NOT_FOUND, message = "entry not found: " .. tostring(id)})
end
return M
