local canonical_json = require("canonical_json")
local consts = require("security_consts")

local M = {}

function M.name_for(groups)
    if type(groups) ~= "table" or #groups == 0 then return nil, (errors.new({kind = errors.INVALID, retryable = false, message = "group set requires groups"}) :: error) end
    local sorted, seen = {}, {}
    for _, group in ipairs(groups) do
        if type(group) ~= "string" or group == "" then return nil, (errors.new({kind = errors.INVALID, retryable = false, message = "group must be a non-empty id"}) :: error) end
        if not seen[group] then sorted[#sorted + 1] = group; seen[group] = true end
    end
    table.sort(sorted)
    local digest, hash_err = canonical_json.hash(sorted)
    if hash_err then return nil, (errors.wrap(hash_err, "group set persistence failed") :: error) end
    return consts.CUSTOM_SCOPE_NS .. ":set_" .. digest, sorted
end

return M
