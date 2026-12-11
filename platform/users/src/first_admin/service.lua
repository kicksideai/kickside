-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local registry = require("registry")

local bootstrap_repo = require("bootstrap_repo")
local consts = require("consts")

local M = {}
local CONFIG = "kickside.users.first_admin:config"
local LOOPBACK = {["127.0.0.1"] = true, ["::1"] = true, ["localhost"] = true}

local function internal(message)
    return errors.new({kind = errors.INTERNAL, message = message})
end

local function loopback_setup()
    local config = registry.get(CONFIG)
    local id = config and config.meta and config.meta.server
    local server = type(id) == "string" and id ~= "" and registry.get(id)
    local addr = server and server.kind == "http.service" and server.data.addr
    if type(addr) ~= "string" then
        return nil, internal("Setup server configuration is unavailable")
    end

    local host = addr:match("^%[([^%]]+)%]:%d+$") or addr:match("^([^:]+):%d+$") or addr
    return LOOPBACK[host:lower()] == true
end

local function admin_group()
    local group_id, err = env.get(consts.ENV_IDS.ADMIN_GROUP_ID)
    if err then return nil, err end
    if type(group_id) ~= "string" or group_id == "" then
        return nil, internal("Admin group is unavailable")
    end
    return group_id
end

function M.state()
    local loopback, config_err = loopback_setup()
    if config_err then return nil, config_err end
    local status, err = bootstrap_repo.status()
    if err then return nil, err end
    local _, owner_admin = consts.derive_scope(consts.get_config(), status.owner_groups)
    return {
        state = status.state,
        loopback_setup = loopback,
        owner_id = status.owner_id,
        owner_admin = status.owner_id ~= nil and owner_admin,
    }
end

local function valid_details(request)
    return type(request) == "table"
        and consts.validate_email(request.email)
        and consts.validate_password(request.password)
        and type(request.full_name) == "string"
        and consts.validate_full_name(request.full_name)
        and request.full_name:find("%S") ~= nil
end

-- create accepts only the local proof: the caller has verified that the request
-- came straight from this machine, and the setup server must bind to loopback.
function M.create(request)
    if not valid_details(request) then
        return nil, errors.new({kind = errors.INVALID, message = "Invalid administrator account details"})
    end
    local proof = request.proof
    local loopback = false
    if type(proof) == "table" and proof.kind == "local" then
        local config_err
        loopback, config_err = loopback_setup()
        if config_err then return nil, config_err end
    end
    local group_id, group_err = admin_group()
    if group_err then return nil, group_err end

    local user_id, err = bootstrap_repo.create_owner({
        email = request.email,
        full_name = request.full_name,
        password = request.password,
        status = consts.USER_STATUS.ACTIVE,
    }, group_id, function()
        if not loopback then return consts.new_error(consts.ERROR_CODE.INVALID_PROOF) end
    end)
    if err then return nil, err end
    return {user_id = user_id}
end

return M
