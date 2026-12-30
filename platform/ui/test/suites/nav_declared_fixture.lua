-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Host seams of GET /nav/list with a registry binding that never answers.
local ui_types = require("ui_types")

local M = {}
M.CONTENT = {JSON = "application/json"}
M.STATUS = {OK = 200, SERVICE_UNAVAILABLE = 503}

function M.reset(declared, failure)
    M.declared, M.failure = declared, failure
    M.status, M.body = nil, nil
    M.opened = {}
end

function M.list() return M.declared, M.failure end
function M.resolve() return nil, nil end

function M.request() return {query = function() return nil end} end
function M.response()
    return {
        set_content_type = function() end,
        set_status = function(_self, status) M.status = status end,
        write_json = function(_self, body) M.body = body end,
    }
end

function M.actor() return {id = function() return "nav-reader" end} end
function M.scope() return {} end
function M.can() return false end

local settings = {}
function settings:open() return self, nil end
function settings:get_namespace(_args) return {success = true, values = {}}, nil end

local providers = {}
function providers:implementations() return {ui_types.CONTRACT.REGISTRY_NAV_PROVIDER_BINDING}, nil end
function providers:with_actor(_actor) return self end
function providers:with_scope(_scope) return self end
function providers:open(binding_id)
    M.opened[#M.opened + 1] = binding_id
    return {list_async = function()
        local response = channel.new(1)
        return {response = function() return response end, cancel = function() return true, nil end}, nil
    end}, nil
end

function M.get(id: string): (any, any?)
    if id == ui_types.CONTRACT.SETTINGS then return settings, nil end
    if id == ui_types.CONTRACT.NAV_PROVIDER then return providers, nil end
    return nil, nil
end

return M
