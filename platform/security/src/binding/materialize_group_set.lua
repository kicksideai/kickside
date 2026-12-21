-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Users 0.2.8 signs a person in with the named scope this function returns.
local security = require("security")
local trigger_reconcile = require("trigger_reconcile")
local group_sets = require("group_sets")
local groups_resolver = require("groups")
local error_envelope = require("error_envelope")

local function register(groups: any): (string?, error?)
    local _, resolve_err = groups_resolver.resolve(groups)
    if resolve_err then return nil, resolve_err end
    local name, save_err = group_sets.save(groups)
    if not name then return nil, save_err end
    local _, pass_err = trigger_reconcile.trigger()
    if pass_err then return nil, pass_err end
    return name, nil
end

local function materialize(args)
    if not security.can("security.groups.compose", "kickside.security.binding:materialize_group_set") then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "group composition requires runtime authority"})
    end
    if type(args) ~= "table" or type(args.groups) ~= "table" or #args.groups == 0 then
        return nil, errors.new({kind = errors.INVALID, message = "groups must be a non-empty array"})
    end
    local name, err = register(args.groups)
    if not name then
        return nil, (errors.new({kind = errors.UNAVAILABLE, message = tostring(err),
            retryable = err:retryable(), details = {cause = error_envelope.encode(err)} :: { [string]: any }}) :: error)
    end
    return {scope_name = name}, nil
end

return {materialize = materialize}
