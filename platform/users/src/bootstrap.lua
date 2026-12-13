-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The first-administrator bootstrap: its state, whether the setup server binds
-- to loopback, and the creation of the administrator with its session.
local env = require("env")
local logger = require("logger")
local registry = require("registry")

local bootstrap_repo = require("bootstrap_repo")
local consts = require("consts")
local session = require("session")
local user_groups_repo = require("user_groups_repo")

local M = {}
local CONFIG = "kickside.users:setup_config"
local LOOPBACK = {["127.0.0.1"] = true, ["::1"] = true, ["localhost"] = true}

local function internal(message)
    return errors.new({kind = errors.INTERNAL, message = message})
end

-- setup_listener reports how the setup server listens: whether it binds to
-- loopback and the scheme it serves (https under a TLS mode, http otherwise).
-- An unbound setup_server leaves local setup closed.
function M.setup_listener(): ({loopback: boolean, scheme: string}?, error?)
    local config, config_err = registry.get(CONFIG)
    if config_err then return nil, config_err end
    local id = config.meta and config.meta.server
    if id == "" then return {loopback = false, scheme = "http"}, nil end
    if type(id) ~= "string" then return nil, internal("Setup server configuration is unavailable") end
    local server, server_err = registry.get(id)
    if server_err then return nil, server_err end
    local data = server.kind == "http.service" and server.data or nil
    local addr = data and data.addr
    if type(addr) ~= "string" then
        return nil, internal("Setup server " .. id .. " is not an HTTP service")
    end

    local host = addr:match("^%[([^%]]+)%]:%d+$") or addr:match("^([^:]+):%d+$") or addr
    local tls = type(data.tls) == "table" and data.tls.mode or ""
    return {loopback = LOOPBACK[host:lower()] == true, scheme = (tls ~= nil and tls ~= "") and "https" or "http"}, nil
end

local function admin_group()
    local group_id, err = env.get(consts.ENV_IDS.ADMIN_GROUP_ID)
    if err then return nil, err end
    if type(group_id) ~= "string" or group_id == "" then
        return nil, internal("Admin group is unavailable")
    end
    return group_id
end

function M.account_status()
    local group_id, group_err = admin_group()
    if group_err then return nil, group_err end
    return bootstrap_repo.status(group_id)
end

-- status includes the unfinished local claim and the setup listener details.
function M.status()
    local listener, config_err = M.setup_listener()
    if config_err then return nil, config_err end
    local status, err = M.account_status()
    if err then return nil, err end
    return {state = status.state, claim = status.claim, loopback_setup = listener.loopback, setup_scheme = listener.scheme}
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

-- create creates the administrator, seals bootstrap and returns that
-- administrator's session. The caller has verified that the request came
-- straight from this machine to a loopback-bound setup server.
function M.create(request, client)
    if not valid_details(request) then
        return nil, errors.new({kind = errors.INVALID, message = "Invalid administrator account details"})
    end
    local group_id, group_err = admin_group()
    if group_err then return nil, group_err end

    local user_id, err = bootstrap_repo.create_administrator({
        email = request.email,
        full_name = request.full_name,
        password = request.password,
        status = consts.USER_STATUS.ACTIVE,
    }, group_id)
    if err then return nil, err end
    -- The account and the seal are committed: a failed session is the
    -- distinct account_created outcome. The administrator signs in with
    -- the password just set.
    local issued, session_err = sign_in(user_id, client)
    if session_err then
        logger:error("first administrator session could not be issued", {error = tostring(session_err)})
        return nil, consts.new_error(consts.ERROR_CODE.ACCOUNT_CREATED)
    end
    return issued
end

-- complete_setup consumes the claim after the workspace wizard.
function M.complete_setup(): (boolean?, error?)
    return bootstrap_repo.complete_setup()
end

return M
