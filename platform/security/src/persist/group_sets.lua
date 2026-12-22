-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local json = require("json")
local canonical_json = require("canonical_json")
local consts = require("security_consts")
local persisted_json = require("persisted_json")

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

-- save(groups) registers the scope name Users 0.2.8 signs a person in with.
function M.save(groups)
    local name, sorted_or_err = M.name_for(groups)
    if not name then return nil, sorted_or_err end
    local sorted = sorted_or_err
    local encoded, encode_err = json.encode(sorted)
    if encode_err then return nil, (errors.wrap(encode_err, "group set persistence failed") :: error) end
    local id, config_err = consts.db_id()
    if config_err then return nil, config_err end
    local db, db_err = sql.get(id)
    if db_err then return nil, (errors.wrap(db_err, "group set persistence failed") :: error) end
    local _, write_err = db:execute([[INSERT INTO kickside_security_group_sets (scope_name, groups_json)
        VALUES ($1, $2) ON CONFLICT (scope_name) DO NOTHING]], {name, encoded})
    db:release()
    if write_err then return nil, (errors.wrap(write_err, "group set persistence failed") :: error) end
    return name, nil
end

function M.list()
    local id, config_err = consts.db_id()
    if config_err then return nil, config_err end
    local db, db_err = sql.get(id)
    if db_err then return nil, (errors.wrap(db_err, "group set persistence failed") :: error) end
    local rows, read_err = db:query("SELECT scope_name, groups_json FROM kickside_security_group_sets ORDER BY scope_name", {})
    db:release()
    if read_err then return nil, (errors.wrap(read_err, "group set persistence failed") :: error) end
    local out = {}
    for _, row in ipairs(rows) do
        local groups, decode_err = persisted_json.decode_table(row.groups_json, "kickside_security_group_sets.groups_json")
        if decode_err then return nil, decode_err end
        out[#out + 1] = {scope_name = row.scope_name, groups = groups}
    end
    return out, nil
end

return M
