-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local env = require("env")
local registry = require("registry")

local bootstrap_repo = require("bootstrap_repo")
local consts = require("consts")
local session = require("session")
local user_groups_repo = require("user_groups_repo")

local M = {}
local CONFIG = "kickside.users.first_admin:config"
local LOOPBACK = {["127.0.0.1"] = true, ["::1"] = true, ["localhost"] = true}

local function internal(message)
    return errors.new({kind = errors.INTERNAL, message = message})
end

-- loopback_setup reports whether the setup server binds to loopback; an
-- unbound setup_server leaves local setup closed.
local function loopback_setup(): (boolean?, error?)
    local config, config_err = registry.get(CONFIG)
    if config_err then return nil, config_err end
    local id = config.meta and config.meta.server
    if id == "" then return false, nil end
    if type(id) ~= "string" then return nil, internal("Setup server configuration is unavailable") end
    local server, server_err = registry.get(id)
    if server_err then return nil, server_err end
    local addr = server.kind == "http.service" and server.data and server.data.addr
    if type(addr) ~= "string" then
        return nil, internal("Setup server " .. id .. " is not an HTTP service")
    end

    local host = addr:match("^%[([^%]]+)%]:%d+$") or addr:match("^([^:]+):%d+$") or addr
    return LOOPBACK[host:lower()] == true, nil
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

local function client_text(client, field)
    local value = type(client) == "table" and client[field] or nil
    if type(value) == "string" and value ~= "" then return value:sub(1, 300) end
    return "unknown"
end

-- sign_in issues the created administrator's session through the session
-- minting password login uses.
local function sign_in(user_id, client)
    local account, read_err = user_groups_repo.get_user_with_groups(user_id)
    if read_err then return nil, read_err end
    local ip, agent = client_text(client, "ip_address"), client_text(client, "user_agent")
    local minted, mint_err = session.mint(account, {ip_address = ip, user_agent = agent},
        {auth_method = "bootstrap", ip = ip, user_agent = agent})
    if not minted then
        if type(mint_err) == "userdata" then return nil, mint_err end
        return nil, errors.new({kind = errors.INTERNAL, message = "administrator session could not be issued: " .. tostring(mint_err)})
    end
    return {token = minted.token, expiration = minted.expiration, scope = minted.scope_id, is_admin = minted.is_admin}, nil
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
    -- The account and the seal are committed: a failed session is the
    -- distinct account_created outcome, carrying its cause, and the
    -- administrator signs in with the password just set.
    local issued, session_err = sign_in(user_id, request.client)
    if session_err then
        return nil, consts.new_error(consts.ERROR_CODE.ACCOUNT_CREATED, {
            details = {user_id = user_id, cause = tostring(session_err)},
        })
    end
    return {user_id = user_id, session = issued}
end

return M
