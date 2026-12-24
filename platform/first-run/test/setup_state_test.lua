-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local trigger_reconcile = require("trigger_reconcile")
local env = require("env")
local funcs = require("funcs")
local http_client = require("http_client")
local json = require("json")
local time = require("time")
local registry = require("registry")
local sql = require("sql")
local http_address = require("http_address")
local admin_repo = require("admin_repo")
local user_lifecycle_repo = require("user_lifecycle_repo")

local LISTENER = "app:setup_listener"
local PUBLIC_API_URL = "wippy.views:public_api_url"
local ADMIN = "setup-admin@example.test"
local MEMBER = "setup-member@example.test"
local PASSWORD = "strong-owner-password"
-- A signed-in member outside the administrator group: the harness binds no
-- policy to this group.
local MEMBER_GROUP = "app.security:setup_member"
local RECOMMENDATIONS = "/api/v1/first-run/recommendations"
local SETUP = "/api/v1/first-run/setup"
local FINISH = "/api/v1/first-run/finish"
local KEEPER_INSTALL = "/api/v1/keeper/hub/dependencies/install"

local function query(statement, params)
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(statement, params or {})
    db:release()
    return assert(rows, tostring(err))
end

local function execute(statement, params)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, params or {})
    db:release()
    if err then error(tostring(err)) end
end

local function base()
    return assert(http_address.url("app:gateway"))
end

-- The scope projection applies its own registry commits; a snapshot is taken after it has settled.
local function bind(addr)
    test.not_nil((trigger_reconcile.trigger()))
    local entry = assert(registry.get(LISTENER))
    local changes = assert(registry.snapshot()):changes()
    entry.data.addr = addr
    changes:update({id = LISTENER, kind = entry.kind, meta = entry.meta, data = entry.data})
    assert(changes:apply())
end

local function request(method, path, token, body)
    local options = {headers = {["Content-Type"] = "application/json", ["Origin"] = base()}, timeout = "10s"}
    if token then options.headers.Authorization = "Bearer " .. token end
    if body ~= nil then options.body = json.encode(body) end
    local response, err = http_client.request(method, base() .. path, options)
    assert(response, tostring(err))
    local decoded = response.body and response.body ~= "" and json.decode(response.body) or {}
    return response.status_code, decoded
end

local function sign_in(email)
    local status, body = request("POST", "/api/public/user/token", nil, {email = email, password = PASSWORD})
    test.eq(status, 200, json.encode(body))
    return body.token
end

-- create_admin creates the first administrator through local setup.
local function create_admin()
    bind("127.0.0.1:19131")
    assert(env.set(PUBLIC_API_URL, base()))
    local status, body = request("POST", "/api/public/user/setup/account", nil,
        {email = ADMIN, full_name = "Setup Admin", password = PASSWORD})
    test.eq(status, 200, json.encode(body))
    return body.token
end

local function create_member()
    assert(admin_repo.create({email = MEMBER, full_name = "Member", password = PASSWORD}, {MEMBER_GROUP}))
    return sign_in(MEMBER)
end

-- What the workspace shell gets: the splash offered to the caller, and whether
-- any navigation item leads to setup.
local function shell(token)
    local status, body = request("GET", "/api/v1/nav/list", token)
    test.eq(status, 200, json.encode(body))
    local navigation = json.encode({items = body.items, categories = body.categories})
    test.is_nil((navigation:find("setup", 1, true)))
    return body.splash and body.splash.id or nil
end

local function denied(status)
    return status == 401 or status == 403
end

return {run = test.run_cases(function()
    test.describe("setup authority", function()
        local original

        test.before_each(function()
            original = assert(registry.current_version())
            execute("UPDATE app_bootstrap SET state = 'pending', claim = NULL WHERE id = 1")
        end)

        test.after_each(function()
            if registry.current_version() ~= original then assert(registry.apply_version(original)) end
            for _, email in ipairs({ADMIN, MEMBER}) do
                for _, user in ipairs(query("SELECT user_id FROM app_users WHERE email = $1", {email})) do
                    assert(user_lifecycle_repo.delete_if_exists(user.user_id))
                end
            end
            execute("UPDATE app_bootstrap SET state = 'pending', claim = NULL WHERE id = 1")
        end)

        test.it("tells an administrator whether setup continues on this instance", function()
            local token = create_admin()
            local status, body = request("GET", SETUP, token)
            test.eq(status, 200, json.encode(body))
            test.is_true(body.success)
            test.is_true(body.open)
            test.is_false(body.modules_reviewed)
            local saved, saved_body = request("PUT", "/api/v1/settings", token,
                {namespace = "kickside.first-run", key = "modules_reviewed", value = true})
            test.eq(saved, 200, json.encode(saved_body))
            status, body = request("GET", SETUP, token)
            test.eq(status, 200, json.encode(body))
            test.is_true(body.modules_reviewed)
            test.eq(shell(token), "first_run_setup")
            -- An established instance: Users keeps no claim for its administrator.
            execute("UPDATE app_bootstrap SET claim = NULL WHERE id = 1")
            status, body = request("GET", SETUP, token)
            test.eq(status, 200, json.encode(body))
            test.is_false(body.open)
            local member = create_member()
            for _, caller in ipairs({{label = "anonymous"}, {label = "member", token = member}}) do
                local denied_status = request("GET", SETUP, caller.token)
                test.is_true(denied(denied_status), caller.label .. " " .. tostring(denied_status))
            end
        end)

        test.it("tells how to start KickSide again in the words of the startup banner", function()
            local status, body = request("GET", SETUP, create_admin())
            test.eq(status, 200, json.encode(body))
            local banner = assert(funcs.call("kickside.users:startup_banner"))
            test.not_nil((banner.text:find("start: " .. body.start_again.start, 1, true)))
            test.not_nil((body.start_again.data:find("/.wippy$")))
            test.not_nil((banner.text:find("data: " .. body.start_again.data .. " (", 1, true)))
        end)

        test.it("finishes setup through Users and persists the closed state", function()
            local token = create_admin()
            local status, body = request("POST", FINISH, token)
            test.eq(status, 200, json.encode(body))
            test.is_true(body.success)
            test.eq(body.outcome, "completed")
            status, body = request("POST", FINISH, token)
            test.eq(status, 200, json.encode(body))
            test.is_true(body.success)
            test.eq(body.outcome, "already_closed")
            local row = query("SELECT state, claim FROM app_bootstrap WHERE id = 1")[1]
            test.eq(row.state, "sealed")
            test.is_nil(row.claim)
            status, body = request("GET", SETUP, token)
            test.eq(status, 200, json.encode(body))
            test.is_false(body.open)
            test.is_nil(shell(token))
        end)

        test.it("offers setup again at the next sign-in while it is open", function()
            local token = create_admin()
            test.eq(shell(token), "first_run_setup")
            local status, body = request("POST", "/api/v1/ui/splash/first_run_setup/seen", token)
            test.eq(status, 200, json.encode(body))
            test.is_nil(shell(token))
            time.sleep("1100ms")
            test.eq(shell(sign_in(ADMIN)), "first_run_setup")
        end)

        test.it("refuses recommendations when setup is closed", function()
            local token = create_admin()
            execute("UPDATE app_bootstrap SET claim = NULL WHERE id = 1")
            local status, body = request("POST", RECOMMENDATIONS, token, {})
            test.eq(status, 409, json.encode(body))
            test.is_false(body.success)
            test.eq(body.details.code, "setup_closed")
        end)

        test.it("refuses finish while bootstrap is still pending", function()
            assert(admin_repo.create({email = ADMIN, full_name = "Setup Admin", password = PASSWORD}, {"app.security:admin"}))
            local status, body = request("POST", FINISH, sign_in(ADMIN))
            test.eq(status, 409, json.encode(body))
            test.is_false(body.success)
            test.eq(body.details.code, "setup_pending")
        end)

        test.it("refuses the account step after setup closes", function()
            create_admin()
            execute("UPDATE app_bootstrap SET claim = NULL WHERE id = 1")
            local status, body = request("POST", "/api/public/user/setup/account", nil,
                {email = MEMBER, full_name = "Another Admin", password = PASSWORD})
            test.eq(status, 409, json.encode(body))
            test.eq(body.details.code, "setup_closed")
        end)

        test.it("refuses recommendations and completion to anonymous callers and members without administrator authority", function()
            create_admin()
            local member = create_member()
            for _, caller in ipairs({{label = "anonymous"}, {label = "member", token = member}}) do
                for _, path in ipairs({RECOMMENDATIONS, FINISH}) do
                    local status, body = request("POST", path, caller.token, {})
                    test.is_true(denied(status), path .. " " .. caller.label .. " " .. tostring(status) .. " " .. json.encode(body))
                end
            end
        end)

        test.it("refuses the module-step Keeper install to anonymous callers and members", function()
            create_admin()
            local member = create_member()
            for _, caller in ipairs({{label = "anonymous"}, {label = "member", token = member}}) do
                local status, body = request("POST", KEEPER_INSTALL, caller.token, {component = "kickside/first-run"})
                test.is_true(denied(status), caller.label .. " " .. tostring(status) .. " " .. json.encode(body))
            end
            test.not_nil((registry.get("kickside.first-run.api:page.endpoint")))
        end)

        test.it("admits any administrator to module recommendations and answers a malformed request with its code", function()
            local token = create_admin()
            local status, body = request("POST", RECOMMENDATIONS, token, {need = "crm", candidates = {}})
            test.eq(status, 400, json.encode(body))
            test.is_false(body.success)
            test.eq(body.details.code, "BAD_REQUEST")
            assert(admin_repo.create({email = MEMBER, full_name = "Second Admin", password = PASSWORD}, {"app.security:admin"}))
            status, body = request("POST", RECOMMENDATIONS, sign_in(MEMBER), {need = "crm", candidates = {}})
            test.eq(status, 400, json.encode(body))
            test.eq(body.details.code, "BAD_REQUEST")
        end)

        test.it("grants module recommendations through the setup policy alone", function()
            local policy = assert(registry.get("kickside.first-run.security:setup_access"))
            test.eq(policy.kind, "security.policy")
            test.eq(#policy.data.groups, 0)
            test.eq(table.concat(policy.data.policy.resources, ","),
                "kickside.first-run.api:recommendations.endpoint,kickside.first-run.api:setup.endpoint,kickside.first-run.api:finish.endpoint,kickside.first-run:setup_open")
            test.eq(table.concat(policy.data.policy.actions, ","), "access,funcs.call")
        end)
    end)
end)}
