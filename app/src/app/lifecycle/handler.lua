-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local env = require("env")
local json = require("json")
local process = require("process")
local registry = require("registry")
local lifecycle = require("lifecycle")
local hub_service = require("hub_service")
local planner = require("planner")
local install_request = require("install_request")
local keeper_config = require("keeper_config")
local required_setup = require("required_setup")

local ACTOR = "app.lifecycle:installer"
local PROFILE_TYPE = "kickside.hub:onboarding_profile"

local function inventory()
    return hub_service.list_dependencies({ include_entries = false, include_migrations = false })
end

local function catalog()
    local entries = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = PROFILE_TYPE })
    return lifecycle.catalog(entries)
end

-- Keeper's install worker holds the install lock and finishes the install
-- even when the caller disconnects.
local function install(args)
    local raw, encode_err = json.encode(args)
    if not raw then return nil, { code = "INTERNAL", error = tostring(encode_err) } end
    local events = process.events()
    local worker, spawn_err = process.spawn_monitored(
        install_request.WORKER, keeper_config.process_host(), raw, { actor_id = ACTOR })
    if not worker then return nil, { code = "INTERNAL", error = "install worker: " .. tostring(spawn_err) } end
    while true do
        local event = events:receive()
        if not event then return nil, { code = "INTERNAL", error = "install worker: no result" } end
        if event.kind == process.event.EXIT and event.from == worker then
            local response = event.result and event.result.value
            if not response then
                local reason = event.result and event.result.error or "no result"
                return nil, { code = "INTERNAL", error = "install worker: " .. tostring(reason) }
            end
            local body = json.decode(response.body or "") or {}
            if response.status ~= http.STATUS.OK or body.success ~= true then return nil, body end
            return body, nil
        end
    end
end

local DEPS = {
    catalog = catalog,
    inventory = inventory,
    plan = function(args) return planner.plan_install(args) end,
    install = install,
    uninstall = function(args) return hub_service.uninstall(args, { actor_id = ACTOR }) end,
    setup = function(descriptor, action) return required_setup.invoke(descriptor, action) end,
}

local function serve(action: string)
    local res = http.response()
    local req = http.request()
    if not res or not req then return nil, "Failed to get HTTP context" end
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")

    local status, body = lifecycle.authorize(env.get("app.lifecycle:token"), req:header("Authorization"))
    if not status then
        if action == "dependencies" then
            status, body = lifecycle.dependencies(DEPS)
        else
            local request, decode_err = lifecycle.decode(req:body())
            if not request then
                status, body = lifecycle.STATUS.UNPROCESSABLE, { success = false, code = "BAD_REQUEST", error = decode_err }
            elseif action == "install" then
                status, body = lifecycle.install(DEPS, request)
            else
                status, body = lifecycle.uninstall(DEPS, request)
            end
        end
    end
    res:set_status(status)
    res:write_json(body)
end

return {
    dependencies = function() return serve("dependencies") end,
    install = function() return serve("install") end,
    uninstall = function() return serve("uninstall") end,
}
