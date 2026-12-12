-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local registry = require("registry")

local function catalog_contains(meta_type: string, id: string): (boolean?, any?)
    local entries, err = registry.find({ ["meta.type"] = meta_type })
    if err then return nil, err end
    for _, entry in ipairs(entries) do
        if entry.id == id then return true, nil end
    end
    return false, nil
end

local function run(args: any): (any?, any?)
    local has_trait, trait_err = catalog_contains("agent.trait", args.trait)
    if trait_err then return nil, trait_err end
    local has_tool, tool_err = catalog_contains("tool", args.tool)
    if tool_err then return nil, tool_err end
    local _, trait_get_err = registry.get(args.trait)
    local _, tool_get_err = registry.get(args.tool)
    return {
        has_trait = has_trait,
        has_tool = has_tool,
        trait_denied = errors.is(trait_get_err, errors.PERMISSION_DENIED),
        tool_denied = errors.is(tool_get_err, errors.PERMISSION_DENIED),
    }, nil
end

return { run = run }
