-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local crypto = require("crypto")
local registry = require("registry")
local http_client = require("http_client")
local json = require("json")
local users = require("user_repo")
local groups = require("user_groups_repo")
local lifecycle = require("user_lifecycle_repo")
local session = require("session")
local index = require("session_index")
local scope_store = require("scope_store")
local trigger_reconcile = require("trigger_reconcile")

local ADMIN_GROUP = "app:guard_administrators"
local MANAGER_GROUP = "app:guard_users_management"
local ROLE = "app:guard_member_role"
local CUSTOM_SLUG = "guard_administrators"
local CUSTOM_ADMIN = "kickside.security.scopes:" .. CUSTOM_SLUG
local PASSWORD = "guard-fixture-password"
local REFUSED = "administrator_required"
local LAST = "last_administrator"

local owned, tokens = {}, {}
local original, admin, second, manager, plain

local function execute(statement, args)
    local db = assert(sql.get("app:db"))
    local result, err = db:execute(statement, args)
    db:release()
    assert(not err, tostring(err))
    return result
end

local function query(statement, args)
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(statement, args)
    db:release()
    test.is_nil(err)
    return rows
end

local function fixture(group_ids)
    local id = assert(crypto.random.uuid())
    test.not_nil((users.create({user_id = id, email = id .. "@test.local", password = PASSWORD, status = "active"})))
    for _, group in ipairs(group_ids) do test.not_nil((groups.assign_user_to_group(id, group))) end
    owned[#owned + 1] = id
    local minted = assert(session.mint(assert(groups.get_user_with_groups(id))))
    tokens[#tokens + 1] = minted.token
    return {id = id, token = minted.token, email = id .. "@test.local"}
end

local function request(method, path, payload, who)
    local port = assert(tostring(assert(registry.get("app:gateway")).data.addr):match(":(%d+)$"))
    local response, err = http_client.request(method, "http://127.0.0.1:" .. port .. path, {
        headers = {Authorization = "Bearer " .. (who or admin).token, ["Content-Type"] = "application/json"},
        body = payload and assert(json.encode(payload)) or nil,
    })
    test.is_nil(err)
    return response
end

local function decode(response)
    return assert(json.decode(response.body))
end

local function refused(response, code, label)
    test.eq(response.status_code, 403, label .. ": " .. tostring(response.body))
    local body = decode(response)
    test.is_false(body.success, label)
    test.eq(body.code, code, label)
    test.eq(body.kind, errors.PERMISSION_DENIED, label)
end

local function group_set(id)
    local rows = query("SELECT group_id FROM app_user_groups WHERE user_id=$1", {id})
    local set = {}
    for _, row in ipairs(rows) do set[row.group_id] = true end
    return set
end

local function account(id)
    return query("SELECT email, password_hash, status, full_name FROM app_users WHERE user_id=$1", {id})[1]
end

local function count(table_name)
    return tonumber(query("SELECT COUNT(*) AS count FROM " .. table_name)[1].count)
end

local function sign_in(who)
    local response = request("POST", "/api/public/user/token", {email = who.email, password = PASSWORD}, admin)
    return response.status_code
end

local function create_account(payload, who)
    local response = request("POST", "/api/users", payload, who)
    if response.status_code == 201 then owned[#owned + 1] = decode(response).user.user_id end
    return response
end

local function create_bot(payload, who)
    local response = request("POST", "/api/users/bots", payload, who)
    if response.status_code == 201 then owned[#owned + 1] = decode(response).user.user_id end
    return response
end

local function save_custom_administrators(enabled: boolean)
    test.is_nil(select(2, scope_store.upsert({slug = CUSTOM_SLUG, policies = {}, enabled = enabled}, "tester")))
    test.is_nil(select(2, trigger_reconcile.trigger()))
end

local function administrators(extra)
    local set = {[ADMIN_GROUP] = true, ["app.security:scope_unrestricted"] = true}
    for _, group in ipairs(extra or {}) do set[group] = true end
    local list = {}
    for group in pairs(set) do list[#list + 1] = group end
    return list
end

-- The policy and every policy it includes, as a role built from Users management holds them.
local function management_closure()
    local ids, seen = {}, {}
    local function include(id)
        if seen[id] then return end
        seen[id] = true
        ids[#ids + 1] = id
        for _, child in ipairs(assert(registry.get(id)).meta.includes or {}) do include(child) end
    end
    include("kickside.users.security:module_access")
    return ids
end

local function define_tests()
    test.describe("administrator accounts and the administrator role", function()
        test.before_each(function()
            original = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            local host = assert(registry.get("kickside.contract:host_credential_eligibility"))
            host.meta.credential_eligibility = "kickside.users.binding:credential_eligibility"
            changes:update(host)
            local catalog_binding = assert(registry.get("kickside.users.test.security:security_scopes_binding"))
            catalog_binding.data.contracts[1].methods.list = "kickside.security.binding:list_scopes_func"
            changes:update(catalog_binding)
            local router = assert(registry.get("app:api"))
            router.data.middleware = {"token_auth"}
            router.data.post_middleware = {"endpoint_firewall"}
            router.data.options = {token_store = "kickside.users.security:tokens"}
            changes:update(router)
            local admin_env = assert(registry.get("kickside.users.env:admin_group_id"))
            admin_env.data.default = ADMIN_GROUP
            changes:update(admin_env)
            local inventory = assert(registry.get("kickside.users:bot_account_inventory"))
            inventory.meta.consumers = {{entries = {{entry = "kickside.users.binding:credential_subject_lookup", kind = "function.lua", meta = {credential_admission = "users"}}}}}
            changes:update(inventory)
            for _, id in ipairs(management_closure()) do
                local policy = assert(registry.get(id))
                policy.data.groups = {MANAGER_GROUP}
                changes:update(policy)
            end
            changes:create({id = "app:guard_administrator_role", kind = "registry.entry",
                meta = {type = "kickside.security.role", title = "Guard administrators"},
                data = {role_id = ADMIN_GROUP, protected = true}})
            changes:create({id = "app:guard_manager_role", kind = "registry.entry",
                meta = {type = "kickside.security.role", title = "Guard users management"},
                data = {role_id = MANAGER_GROUP}})
            changes:create({id = "app:guard_member_role", kind = "registry.entry",
                meta = {type = "kickside.security.role", title = "Guard member"},
                data = {role_id = ROLE}})
            changes:create({id = "app:guard_member_runtime", kind = "security.policy", data = {
                groups = {MANAGER_GROUP}, policy = {effect = "allow", resources = "*", actions = {"db.get", "env.get", "registry.get", "registry.find",
                    "contract.get", "contract.open", "contract.call", "contract.implementations", "contract.security", "funcs.call", "funcs.security"}},
            }})
            for _, group in ipairs({ADMIN_GROUP, ROLE}) do
                changes:create({id = "app:policy_" .. group:gsub("[^%w]", "_"), kind = "security.policy", data = {
                    groups = {group}, policy = {actions = "access", resources = "kickside.users.api:me.endpoint", effect = "allow"},
                }})
            end
            test.is_nil(select(2, changes:apply()))
            admin = fixture(administrators())
            second = fixture({ADMIN_GROUP})
            manager = fixture({MANAGER_GROUP})
            plain = fixture({})
        end)
        test.after_each(function()
            for _, token in ipairs(tokens) do test.not_nil((index.discard_minted(token))) end
            for _, id in ipairs(owned) do
                execute("DELETE FROM app_user_bot_accounts WHERE user_id=$1", {id})
                test.not_nil((lifecycle.delete(id)))
                execute("DELETE FROM app_user_bot_audit WHERE user_id=$1", {id})
            end
            test.is_nil(select(2, scope_store.delete(CUSTOM_SLUG)))
            test.is_nil(select(2, trigger_reconcile.trigger()))
            test.is_nil(select(2, registry.apply_version(original)))
            owned, tokens = {}, {}
        end)

        test.it("refuses a user manager every way of giving the administrator role", function()
            local before = {users = count("app_users"), bots = count("app_user_bot_accounts"), memberships = count("app_user_groups")}
            refused(request("PUT", "/api/users/" .. plain.id .. "/groups", {groups = {ADMIN_GROUP}}, manager), REFUSED, "groups of another account")
            refused(request("PUT", "/api/users/" .. manager.id .. "/groups", {groups = {ADMIN_GROUP}}, manager), REFUSED, "groups of itself")
            refused(request("PUT", "/api/users/" .. manager.id .. "/groups", {groups = {ADMIN_GROUP, MANAGER_GROUP}}, manager), REFUSED, "groups of itself next to its own role")
            refused(request("PUT", "/api/users/" .. plain.id, {full_name = "Renamed", groups = {ADMIN_GROUP}}, manager), REFUSED, "account update with groups")
            refused(create_account({email = "guard-direct@test.local", password = PASSWORD, full_name = "Direct", groups = {ADMIN_GROUP}}, manager), REFUSED, "new account")
            refused(create_bot({full_name = "Guard bot", groups = {ADMIN_GROUP}}, manager), REFUSED, "new bot")
            test.is_nil(group_set(plain.id)[ADMIN_GROUP])
            test.is_nil(group_set(manager.id)[ADMIN_GROUP])
            test.is_true(account(plain.id).full_name ~= "Renamed")
            test.eq(count("app_users"), before.users)
            test.eq(count("app_user_bot_accounts"), before.bots)
            test.eq(count("app_user_groups"), before.memberships)
            test.is_false(decode(request("GET", "/api/user/me", nil, manager)).security.is_admin)
        end)

        test.it("refuses a user manager every change to an administrator account", function()
            local victim = account(second.id)
            local path = "/api/users/" .. second.id
            refused(request("PUT", path, {password = "guard-takeover-password"}, manager), REFUSED, "password")
            refused(request("PUT", path, {email = "taken-" .. second.email}, manager), REFUSED, "e-mail")
            refused(request("PUT", path, {status = "inactive"}, manager), REFUSED, "deactivation")
            refused(request("PUT", path, {full_name = "Renamed"}, manager), REFUSED, "name")
            refused(request("PUT", path .. "/groups", {groups = {}}, manager), REFUSED, "taking the role away")
            refused(request("PUT", path, {groups = {ROLE}}, manager), REFUSED, "replacing the roles")
            refused(request("DELETE", path, nil, manager), REFUSED, "deletion")
            refused(request("PUT", "/api/users/" .. second.email, {password = "guard-takeover-password"}, manager), REFUSED, "password by e-mail address")
            refused(request("DELETE", "/api/users/" .. second.email, nil, manager), REFUSED, "deletion by e-mail address")
            local after = account(second.id)
            test.eq(after.email, victim.email)
            test.eq(after.password_hash, victim.password_hash)
            test.eq(after.status, "active")
            test.eq(after.full_name, victim.full_name)
            test.is_true(group_set(second.id)[ADMIN_GROUP])
            test.eq(sign_in(second), 200)
        end)

        test.it("lets a user manager keep managing ordinary accounts", function()
            local created = create_account({email = "guard-ordinary@test.local", password = PASSWORD, full_name = "Ordinary"}, manager)
            test.eq(created.status_code, 201, tostring(created.body))
            local id = decode(created).user.user_id
            test.eq(request("PUT", "/api/users/" .. id, {full_name = "Edited", email = "guard-edited@test.local"}, manager).status_code, 200)
            local assigned = request("PUT", "/api/users/" .. id .. "/groups", {groups = {ROLE}}, manager)
            test.eq(assigned.status_code, 200, tostring(assigned.body))
            test.is_true(group_set(id)[ROLE])
            test.eq(request("PUT", "/api/users/" .. id, {groups = {ROLE, MANAGER_GROUP}}, manager).status_code, 200)
            test.eq(request("PUT", "/api/users/" .. id, {groups = {}}, manager).status_code, 200)
            test.eq(request("PUT", "/api/users/" .. id, {status = "inactive"}, manager).status_code, 200)
            test.eq(account(id).status, "inactive")
            local bot = create_bot({full_name = "Ordinary bot", groups = {ROLE}}, manager)
            test.eq(bot.status_code, 201, tostring(bot.body))
            test.eq(request("DELETE", "/api/users/" .. id, nil, manager).status_code, 202)
            test.eq(request("GET", "/api/users", nil, manager).status_code, 200)
            test.eq(request("PUT", "/api/users/" .. manager.id, {full_name = "Manager"}, manager).status_code, 200)
        end)

        test.it("lets an administrator give, take away and manage the administrator role", function()
            local path = "/api/users/" .. plain.id
            test.eq(request("PUT", path .. "/groups", {groups = {ADMIN_GROUP}}).status_code, 200)
            test.is_true(group_set(plain.id)[ADMIN_GROUP])
            test.eq(request("PUT", path, {password = "guard-reset-password", full_name = "Reset"}).status_code, 200)
            test.eq(request("PUT", path, {groups = {ROLE}}).status_code, 200)
            test.is_nil(group_set(plain.id)[ADMIN_GROUP])
            test.eq(request("PUT", path .. "/groups", {groups = {ADMIN_GROUP}}).status_code, 200)
            test.eq(request("PUT", path, {status = "inactive"}).status_code, 200)
            test.eq(request("DELETE", path).status_code, 202)
            local direct = create_account({email = "guard-admin@test.local", password = PASSWORD, full_name = "Admin", groups = {ADMIN_GROUP}})
            test.eq(direct.status_code, 201, tostring(direct.body))
            local bot = create_bot({full_name = "Admin bot", groups = {ADMIN_GROUP}})
            test.eq(bot.status_code, 201, tostring(bot.body))
        end)

        test.it("keeps the last active administrator", function()
            local own = "/api/users/" .. admin.id
            local others = "/api/users/" .. second.id
            local bot = create_bot({full_name = "Admin bot", groups = {ADMIN_GROUP}})
            test.eq(bot.status_code, 201, tostring(bot.body))
            test.eq(request("PUT", others, {status = "inactive"}).status_code, 200)
            refused(request("PUT", own, {status = "inactive"}), LAST, "deactivating the last administrator")
            refused(request("PUT", own .. "/groups", {groups = {}}), LAST, "removing the role from the last administrator")
            refused(request("PUT", own, {groups = {ROLE}}), LAST, "replacing the roles of the last administrator")
            refused(request("DELETE", own), LAST, "deleting the last administrator")
            test.eq(account(admin.id).status, "active")
            test.is_true(group_set(admin.id)[ADMIN_GROUP])
            test.eq(request("PUT", own, {full_name = "Still here"}).status_code, 200)
            test.eq(request("PUT", others, {status = "active"}).status_code, 200)
            test.eq(request("PUT", own .. "/groups", {groups = {ROLE}}).status_code, 200)
            test.is_nil(group_set(admin.id)[ADMIN_GROUP])
        end)

        test.it("reports to the Users screen who may manage administrators", function()
            local own = decode(request("GET", "/api/users/assignable-scopes", nil, admin))
            test.eq(own.administrator_role, ADMIN_GROUP)
            test.is_true(own.can_manage_administrators)
            local delegated = decode(request("GET", "/api/users/assignable-scopes", nil, manager))
            test.eq(delegated.administrator_role, ADMIN_GROUP)
            test.is_false(delegated.can_manage_administrators)
        end)

        test.it("follows a custom administrator role as it is disabled and enabled", function()
            save_custom_administrators(true)
            local changes = assert(registry.snapshot()):changes()
            local admin_env = assert(registry.get("kickside.users.env:admin_group_id"))
            admin_env.data.default = CUSTOM_ADMIN
            changes:update(admin_env)
            test.is_nil(select(2, changes:apply()))
            local holder = fixture({CUSTOM_ADMIN, MANAGER_GROUP})
            local victim = fixture({CUSTOM_ADMIN})
            local path = "/api/users/" .. victim.id
            local function administers(expected, step)
                local profile = decode(request("GET", "/api/user/me", nil, holder)).security
                test.eq(profile.is_admin, expected, step)
                test.eq(profile.permissions.can_manage_users, expected, step)
                test.eq(profile.scope == CUSTOM_ADMIN, expected, step)
                test.eq(#profile.groups, 2, step)
                local screen = decode(request("GET", "/api/users/assignable-scopes", nil, holder))
                test.eq(screen.administrator_role, CUSTOM_ADMIN, step)
                test.eq(screen.can_manage_administrators, expected, step)
            end

            administers(true, "while the role is enabled")
            test.eq(request("PUT", path, {full_name = "Managed"}, holder).status_code, 200)

            save_custom_administrators(false)
            administers(false, "while the role is disabled")
            refused(request("PUT", path, {password = "guard-takeover-password"}, holder), REFUSED, "password")
            refused(request("PUT", path .. "/groups", {groups = {}}, holder), REFUSED, "groups")
            refused(request("PUT", path, {status = "inactive"}, holder), REFUSED, "deactivation")
            refused(request("DELETE", path, nil, holder), REFUSED, "deletion")
            test.eq(account(victim.id).status, "active")
            test.is_true(group_set(victim.id)[CUSTOM_ADMIN])
            test.eq(request("PUT", "/api/users/" .. plain.id, {full_name = "Ordinary"}, holder).status_code, 200)
            test.eq(sign_in(holder), 200)

            save_custom_administrators(true)
            administers(true, "after the role is enabled again")
            test.eq(request("PUT", path, {password = "guard-reset-password"}, holder).status_code, 200)
        end)
    end)
end

return {run = test.run_cases(define_tests)}
