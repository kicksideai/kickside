-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local security = require("security")
local funcs = require("funcs")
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

local function user_id(email)
    local rows = query("SELECT user_id FROM app_users WHERE email = $1", {email})
    return assert(rows[1], email).user_id
end

-- as_admin returns a call context for actor_id with the policies the harness
-- binds to the administrator group, as a signed-in administrator has.
local function as_admin(actor_id)
    local policies = {}
    for _, id in ipairs({"kickside.first-run.security:owner_access", "kickside.first-run.security:owner_state_call"}) do
        policies[#policies + 1] = assert(security.policy(id))
    end
    return funcs.new():with_actor(security.new_actor(actor_id, {})):with_scope(security.new_scope(policies))
end

local function resumable(actor_id)
    local value, err = as_admin(actor_id):call("kickside.first-run:resumable")
    test.is_nil(err, tostring(err))
    return value
end

local function profile_as(actor_id)
    local definition = assert(contract.get("kickside.users.profile:profile"))
    return assert(definition:with_actor(security.new_actor(actor_id, {})):open())
end

local function stored_checkpoints()
    return query("SELECT user_id, value FROM kickside_profile WHERE namespace = 'kickside.first-run' AND key = 'checkpoint'")
end

return {run = test.run_cases(function()
    test.describe("owner gate", function()
        test.it("admits only the recorded owner while that account is an administrator", function()
            test.is_nil(owner.decide({pending = false, owner_id = "owner-1", owner_admin = true}, "owner-1"))
            test.eq(owner.decide({pending = false, owner_id = "owner-1", owner_admin = true}, "other-admin").code, "NOT_OWNER")
            test.eq(owner.decide({pending = false, owner_id = "owner-1", owner_admin = false}, "owner-1").code, "NOT_OWNER")
            test.eq(owner.decide({pending = false, owner_admin = false}, "owner-1").code, "NOT_OWNER")
            local pending = owner.decide({pending = true, owner_admin = false}, "owner-1")
            test.eq(pending.status, 409)
            test.eq(pending.code, "PENDING")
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
                {skipped = "models"},
                {skipped = {models = true}},
                {roots = "kickside/crm"},
                {roots = {1}},
                {setups = {["kickside/crm"] = "kickside.crm:required_setup"}},
                {roots = {"not a component"}},
                {setups = {["kickside/crm"] = {"no descriptor"}}},
                {setups = {["kickside/crm"] = {}}},
                {setups = {"kickside/crm"}},
                "text",
            }) do
                local value, err = checkpoint.normalize(body)
                test.is_nil(value)
                test.not_nil(err)
                test.is_true(errors.is(err, errors.INVALID))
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
            execute("DELETE FROM kickside_profile WHERE namespace = 'kickside.first-run'")
            execute("UPDATE app_bootstrap SET state = 'pending', owner_id = NULL WHERE id = 1")
        end)

        test.it("stores and returns the owner's checkpoint in the owner's profile", function()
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
            local stored = stored_checkpoints()
            test.eq(#stored, 1)
            test.eq(stored[1].user_id, user_id(OWNER))
            test.is_true(tostring(stored[1].value):find(PASSWORD, 1, true) == nil)

            status, body = request("PUT", "/api/v1/first-run/checkpoint", token, {skipped = {"account"}})
            test.eq(status, 400)
            test.eq(body.code, "BAD_REQUEST")
            status = request("PUT", "/api/v1/first-run/checkpoint", token, {roots = "kickside/crm"})
            test.eq(status, 400)
            status, body = request("GET", "/api/v1/first-run/state", token)
            test.eq(body.checkpoint.roots[1], "kickside/crm")
        end)

        test.it("keeps the owner's checkpoint out of reach of another administrator's direct writes", function()
            local token = create_owner()
            local saved = {skipped = {"models"}, roots = {"kickside/crm"}}
            local status = request("PUT", "/api/v1/first-run/checkpoint", token, saved)
            test.eq(status, 200)
            assert(admin_repo.create({email = OTHER, full_name = "Other Admin", password = PASSWORD}, {"app.security:admin"}))
            local other = user_id(OTHER)

            local settings = assert(assert(contract.get("kickside.settings:settings")):with_actor(security.new_actor(other, {})):open())
            local set_result = settings:set({namespace = "kickside.first-run", key = "checkpoint", value = {}})
            test.is_false(set_result.success)
            settings:unset({namespace = "kickside.first-run", key = "checkpoint"})

            local profile = profile_as(other)
            local written = profile:set({namespace = "kickside.first-run", key = "checkpoint", value = {roots = {}}})
            test.is_true(written.success, tostring(written.error))
            local cleared = profile:unset({namespace = "kickside.first-run", key = "checkpoint"})
            test.is_true(cleared.success, tostring(cleared.error))

            local _, body = request("GET", "/api/v1/first-run/state", token)
            test.eq(body.checkpoint.skipped[1], "models")
            test.eq(body.checkpoint.roots[1], "kickside/crm")
            local rows = query("SELECT 1 FROM kickside_profile WHERE namespace = 'kickside.first-run' AND user_id = $1", {user_id(OWNER)})
            test.eq(#rows, 1)
        end)

        test.it("offers setup only to the owner on a fresh install with two administrators", function()
            create_owner()
            assert(admin_repo.create({email = OTHER, full_name = "Other Admin", password = PASSWORD}, {"app.security:admin"}))
            test.is_true(resumable(user_id(OWNER)))
            test.is_false(resumable(user_id(OTHER)))
        end)

        test.it("offers setup to nobody on an instance sealed without a recorded owner", function()
            create_owner()
            execute("UPDATE app_bootstrap SET owner_id = NULL WHERE id = 1")
            test.is_false(resumable(user_id(OWNER)))
            local status, body = request("GET", "/api/v1/first-run/state", sign_in(OWNER))
            test.eq(status, 403)
            test.eq(body.code, "NOT_OWNER")
        end)

        test.it("stops offering setup to an owner who is no longer an administrator", function()
            create_owner()
            local owner_id = user_id(OWNER)
            execute("DELETE FROM app_user_groups WHERE user_id = $1", {owner_id})
            test.is_false(resumable(owner_id))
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
                status = request("POST", "/api/v1/first-run/recommendations", token, {need = "crm"})
                test.eq(status, 403, email)
            end
            local status = request("GET", "/api/v1/first-run/state", nil)
            test.is_true(status == 401 or status == 403)
            test.eq(#stored_checkpoints(), 0)
        end)

        test.it("answers the owner's malformed recommendation request with its stable code", function()
            local token = create_owner()
            local status, body = request("POST", "/api/v1/first-run/recommendations", token, {need = "crm", candidates = {}})
            test.eq(status, 400, json.encode(body))
            test.eq(body.code, "BAD_REQUEST")
            status = request("POST", "/api/v1/first-run/recommendations", nil, {need = "crm"})
            test.is_true(status == 401 or status == 403)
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
