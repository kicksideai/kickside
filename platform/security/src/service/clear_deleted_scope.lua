-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A deleted custom role leaves no assignments behind: a role still held by a
-- person would make their resolution fail. It runs after every delete,
-- including a repeated one, so a retry finishes an interrupted delete.
local registry = require("registry")
local funcs = require("funcs")
local store = require("scope_store")
local consts = require("security_consts")

local function failure(kind: string, message: string, retryable: boolean?): error
    return (errors.new({kind = kind, retryable = retryable == true, message = message}) :: error)
end

local function clear(slug: any): (any?, error?)
    if type(slug) ~= "string" or not slug:match("^[%w][%w_.-]*$") then
        return nil, failure(errors.INVALID, "slug must be alphanumeric (with _.-)")
    end
    local row, read_err = store.get(slug)
    if read_err then return nil, read_err end
    if row then return nil, failure(errors.CONFLICT, "custom role exists: " .. slug) end
    local config, config_err = registry.get("kickside.security:composition_config")
    if config_err then return nil, config_err end
    local fencer = config and config.meta and config.meta.delegation_fencer
    if type(fencer) ~= "string" or fencer == "" then
        return nil, failure(errors.UNAVAILABLE, "host delegation fencer is unconfigured", true)
    end
    local group = consts.CUSTOM_SCOPE_NS .. ":" .. slug
    local result, err = funcs.call(fencer, {group_ids = {group}, deleted_group_ids = {group},
        reason = "custom scope deleted"})
    if err then return nil, err end
    if type(result) ~= "table" or result.success ~= true then
        return nil, failure(errors.INTERNAL, "custom role assignments were not removed")
    end
    return {success = true}, nil
end

return {clear = clear}
