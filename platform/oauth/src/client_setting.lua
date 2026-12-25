-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Resolves setting references declared by registered OAuth providers so
-- end-user OAuth authorization and token refresh can read admin-gated client
-- credentials without exposing arbitrary settings.

local contract = require("contract")
local registry = require("registry")
local security = require("security")
local oauth_types = require("oauth_types")

local M = {}

local ALLOWED_SLOTS = {
    oauth_client_id = "oauth_client_id_setting",
    oauth_client_secret = "oauth_client_secret_setting",
    oauth_tenant = "oauth_tenant_setting",
}

local function is_declared_provider_setting(ref: string, slot: string?): boolean
    local entries, err = registry.find({ ["*meta.oauth_provider"] = "" })
    if err or type(entries) ~= "table" then return false end
    local wanted_key = slot and ALLOWED_SLOTS[slot] or nil
    for _, entry in ipairs(entries) do
        local data = type(entry) == "table" and (entry :: any).data or nil
        local connector = type(data) == "table" and data.connector_contract or nil
        local context_values = type(connector) == "table" and connector.context_values or nil
        if type(context_values) == "table" then
            if wanted_key then
                if context_values[wanted_key] == ref then return true end
            else
                for _, ctx_key in pairs(ALLOWED_SLOTS) do
                    if context_values[ctx_key] == ref then return true end
                end
            end
        end
    end
    return false
end

function M.resolve(args: any): string?
    if type(args) ~= "table" then return nil end
    local ref = args.ref
    local slot = type(args.slot) == "string" and (args.slot :: string) or nil
    if type(ref) ~= "string" or ref == "" then return nil end
    if slot ~= nil and ALLOWED_SLOTS[slot] == nil then return nil end
    local ns, key = ref:match("^(.+):([^:]+)$")
    if not ns or not key then return nil end
    if not is_declared_provider_setting(ref, slot) then return nil end

    local actor = security.actor()
    local scope = security.scope()
    if not actor or not scope then return nil end
    local def = contract.get(oauth_types.CONTRACT.SETTINGS)
    if not def then return nil end
    local inst = def:with_actor(actor):with_scope(scope):open()
    if not inst then return nil end
    local r = inst:get({ namespace = ns, key = key })
    if r and (r :: any).success and type((r :: any).value) == "string" and (r :: any).value ~= "" then
        return (r :: any).value :: string
    end
    return nil
end

return M
