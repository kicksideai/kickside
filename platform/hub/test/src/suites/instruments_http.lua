-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http_client = require("http_client")
local registry = require("registry")
local security = require("security")
local system = require("system")
local test = require("test")

local function post(path: string, body: string, group: string)
    local actor = assert(security.new_actor(group, {}))
    -- The named scope resolves policies attached to the group by the host.
    local scope = assert(security.named_scope(group))
    if group == "app:admin" then
        for _, resource in ipairs({ "kickside.ui:*", "kickside.ui:system_onboarding" }) do
            test.eq(scope:evaluate(actor, "access", resource), "undefined", resource)
        end
        for _, entry in ipairs(assert(registry.find({ [".ns"] = "kickside.ui" }))) do
            local resource = tostring(entry.id)
            test.eq(scope:evaluate(actor, "access", resource), "undefined", resource)
        end
    end
    local store = assert(security.token_store("app:tokens"))
    local token, err = store:create(actor, scope, { expiration = "1m" })
    store:close()
    local authorization = "Bearer " .. assert(token, tostring(err))
    local gateway = assert(system.supervisor.state("app:gateway"))
    local port = assert(tostring(gateway.details):match(":(%d+)$"))
    return http_client.post("http://127.0.0.1:" .. port .. "/api/onboarding/" .. path, {
        headers = { Authorization = authorization, ["Content-Type"] = "application/json" },
        body = body,
        timeout = 10,
    })
end

return { post = post }
