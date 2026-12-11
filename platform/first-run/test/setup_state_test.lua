-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local sql = require("sql")
local system = require("system")
local admin_repo = require("admin_repo")
local user_lifecycle_repo = require("user_lifecycle_repo")
local owner = require("owner")
local checkpoint = require("checkpoint")
local contract = require("contract")

local LISTENER = "app:setup_listener"
local OWNER = "state-owner@example.test"
local OTHER = "state-other@example.test"
local MEMBER = "state-member@example.test"
local PASSWORD = "strong-owner-password"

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
    local gateway = assert(system.supervisor.state("app:gateway"))
    return "http://127.0.0.1:" .. assert(tostring(gateway.details):match(":(%d+)$"))
end

local function bind(addr)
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

local function create_owner()
    bind("127.0.0.1:19131")
    local status, body = request("POST", "/api/public/setup/account", nil,
        {email = OWNER, full_name = "State Owner", password = PASSWORD})
    test.eq(status, 200, json.encode(body))
    return body.token
end

local function fake_security(actor_id, allowed)
    return {
        actor = function()
            if not actor_id then return nil end
            return {id = function() return actor_id end}
        end,
        can = function() return allowed end,
    }
end

local function with_owner_state(state, fn)
    owner._funcs = {call = function() return state, nil end}
    local ok, err = pcall(fn)
    owner._funcs, owner._security = nil, nil
    if not ok then error(err) end
end

return {run = test.run_cases(function()
    test.describe("owner gate", function()
        test.it("admits only the sealed owner with administrator access", function()
            with_owner_state({pending = false, owner_id = "owner-1"}, function()
                owner._security = fake_security(nil, true)
                test.eq(owner.check("endpoint").code, "UNAUTHORIZED")
                owner._security = fake_security("owner-1", false)
                test.eq(owner.check("endpoint").code, "FORBIDDEN")
                owner._security = fake_security("other-admin", true)
                local refused = owner.check("endpoint")
                test.eq(refused.status, 403)
                test.eq(refused.code, "NOT_OWNER")
                owner._security = fake_security("owner-1", true)
                local none, owner_id = owner.check("endpoint")
                test.is_nil(none)
                test.eq(owner_id, "owner-1")
            end)
            with_owner_state({pending = true}, function()
                owner._security = fake_security("owner-1", true)
                test.eq(owner.check("endpoint").code, "PENDING")
            end)
            with_owner_state({pending = false}, function()
                owner._security = fake_security("owner-1", true)
                test.eq(owner.check("endpoint").code, "NOT_OWNER")
            end)
        end)
    end)

    test.describe("checkpoint validation", function()
        test.it("keeps known steps, module roots and setup descriptors", function()
            local value = assert(checkpoint.normalize({
                skipped = {"models", "agent", "models"},
                roots = {"kickside/crm", "KickSide/CRM", "acme/tools"},
                setups = {["kickside/crm"] = {"kickside.crm:required_setup"}},
            }))
            test.eq(#value.skipped, 2)
            test.eq(#value.roots, 2)
            test.eq(value.setups["kickside/crm"][1], "kickside.crm:required_setup")
        end)

        test.it("refuses unknown steps, malformed modules and descriptors, and oversize bodies", function()
            for _, body in ipairs({
                {skipped = {"account"}},
                {roots = {"not a component"}},
                {setups = {["kickside/crm"] = {"no descriptor"}}},
                {setups = {["kickside/crm"] = {}}},
                {setups = {"kickside/crm"}},
                "text",
            }) do
                local value, err = checkpoint.normalize(body)
                test.is_nil(value)
                test.not_nil(err)
            end
            local roots = {}
            for i = 1, 25 do roots[i] = "acme/module-" .. i end
            test.is_nil((checkpoint.normalize({roots = roots})))
        end)
    end)

    test.describe("owner setup endpoints", function()
        local original

        test.before_each(function()
            original = assert(registry.current_version())
            execute("UPDATE app_bootstrap SET state = 'pending', owner_id = NULL WHERE id = 1")
        end)

        test.after_each(function()
            if registry.current_version() ~= original then assert(registry.apply_version(original)) end
            for _, email in ipairs({OWNER, OTHER, MEMBER}) do
                for _, user in ipairs(query("SELECT user_id FROM app_users WHERE email = $1", {email})) do
                    assert(user_lifecycle_repo.delete_if_exists(user.user_id))
                end
            end
            execute("DELETE FROM kickside_settings WHERE namespace = 'kickside.first-run'")
            execute("UPDATE app_bootstrap SET state = 'pending', owner_id = NULL WHERE id = 1")
        end)

        test.it("stores and returns the owner's checkpoint and removes it before uninstall", function()
            local token = create_owner()
            local status, body = request("GET", "/api/v1/first-run/state", token)
            test.eq(status, 200, json.encode(body))
            test.eq(#body.checkpoint.roots, 0)
            test.is_false(body.appearance.title)

            local saved = {skipped = {"models"}, roots = {"kickside/crm"}, setups = {["kickside/crm"] = {"kickside.crm:required_setup"}}}
            status, body = request("PUT", "/api/v1/first-run/checkpoint", token, saved)
            test.eq(status, 200, json.encode(body))
            status, body = request("GET", "/api/v1/first-run/state", token)
            test.eq(body.checkpoint.skipped[1], "models")
            test.eq(body.checkpoint.roots[1], "kickside/crm")
            test.eq(body.checkpoint.setups["kickside/crm"][1], "kickside.crm:required_setup")
            local stored = query("SELECT value FROM kickside_settings WHERE namespace = 'kickside.first-run' AND key = 'checkpoint'")
            test.eq(#stored, 1)
            test.is_true(tostring(stored[1].value):find(PASSWORD, 1, true) == nil)

            status = request("PUT", "/api/v1/first-run/checkpoint", token, {skipped = {"account"}})
            test.eq(status, 400)

            status = request("DELETE", "/api/v1/first-run/checkpoint", token)
            test.eq(status, 200)
            test.eq(#query("SELECT 1 FROM kickside_settings WHERE namespace = 'kickside.first-run'"), 0)
        end)

        test.it("refuses other administrators, members and anonymous callers", function()
            create_owner()
            assert(admin_repo.create({email = OTHER, full_name = "Other Admin", password = PASSWORD}, {"app.security:admin"}))
            assert(admin_repo.create({email = MEMBER, full_name = "Member", password = PASSWORD}, {"app.security:user"}))
            for _, email in ipairs({OTHER, MEMBER}) do
                local token = sign_in(email)
                local status, body = request("GET", "/api/v1/first-run/state", token)
                test.eq(status, 403, email)
                test.is_false(body.success)
                status = request("PUT", "/api/v1/first-run/checkpoint", token, {skipped = {"models"}})
                test.eq(status, 403, email)
            end
            local status = request("GET", "/api/v1/first-run/state", nil)
            test.is_true(status == 401 or status == 403)
            test.eq(#query("SELECT 1 FROM kickside_settings WHERE namespace = 'kickside.first-run'"), 0)
        end)

        test.it("reports saved workspace settings from Appearance", function()
            local token = create_owner()
            local settings = assert(assert(contract.get("kickside.settings:settings")):open())
            local result = settings:set({namespace = "kickside.ui", key = "title", value = "Acme Operations"})
            test.is_true(result.success, tostring(result.error))
            local _, body = request("GET", "/api/v1/first-run/state", token)
            settings:unset({namespace = "kickside.ui", key = "title"})
            test.is_true(body.appearance.title)
            test.is_false(body.appearance.logo)
        end)
    end)
end)}
