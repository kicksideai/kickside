-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local registry = require("registry")
local http_client = require("http_client")
local json = require("json")
local users = require("users")
local groups = require("groups")
local sources = require("sources")
local lifecycle = require("lifecycle")
local trigger_reconcile = require("trigger_reconcile")

local PASSWORD = "Continuity-fixture-123!"
local ADMIN, BASE, TEAM = "app.security:admin", "kickside.security.groups:members", "app.security:continuity_team"
local MODULE, SECOND = "app:continuity_module", "app:continuity_module_second"
local ACCESS = "app:continuity_module_access"
local TOOLS = {"app:continuity_core", "app:continuity_first", "app:continuity_second"}
local ALL = {first = true, second = true, endpoint = true}
local NONE = {first = false, second = false, endpoint = false}

local accounts, slugs, original, operator
local member: any = nil
local administrator: any = nil

local function query(statement, args)
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(statement, args)
    db:release()
    test.is_nil(err)
    return rows
end

local function execute(statement, args)
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, args)
    db:release()
    test.is_nil(err)
end

local function request(method, path, token, body)
    local base = "http://127.0.0.1:" .. assert(tostring(assert(registry.get("app:gateway")).data.addr):match(":(%d+)$"))
    local response, err = http_client.request(method, base .. path, {
        headers = {["Content-Type"] = "application/json", Authorization = token and "Bearer " .. token or nil},
        body = body and assert(json.encode(body)) or nil,
    })
    test.is_nil(err)
    return response
end

local function succeed(response, status)
    test.eq(response.status_code, status or 200, tostring(response.body))
    return assert(json.decode(response.body))
end

local function sign_in(id)
    return request("POST", "/api/public/user/token", nil, {email = id .. "@continuity.invalid", password = PASSWORD})
end

local function create_credential(session)
    return request("POST", "/api/mcp/credentials", session, {label = "continuity", allowed_tool_ids = TOOLS})
end

local function rows_of(id)
    local epochs = query("SELECT generation FROM app_user_delegation_epochs WHERE user_id=$1", {id})
    local account = query("SELECT auth_generation FROM app_users WHERE user_id=$1", {id})
    return {
        delegation = epochs[1] and tonumber(epochs[1].generation) or 0,
        authentication = account[1] and tonumber(account[1].auth_generation) or nil,
        sessions = query([[SELECT s.token_key FROM kickside_user_sessions s
            JOIN kickside_user_auth_tokens t ON t.token_key = s.token_key
            WHERE s.user_id=$1 ORDER BY s.token_key]], {id}),
    }
end

local function person(name, group_ids)
    local id = uuid.v4()
    test.not_nil((users.create({user_id = id, email = id .. "@continuity.invalid", full_name = name,
        password = PASSWORD, status = "active"})))
    accounts[#accounts + 1] = id
    for _, group in ipairs(group_ids) do test.not_nil((groups.assign_user_to_group(id, group))) end
    local session = succeed(sign_in(id)).token
    local credential = succeed(create_credential(session)).credential.token
    return {id = id, name = name, session = session, credential = credential, rows = rows_of(id)}
end

local function call_tool(credential, name)
    return request("POST", "/api/public/mcp", credential, {jsonrpc = "2.0", id = 1, method = "tools/call",
        params = {name = name, arguments = {value = "served-" .. name}}})
end

local function tool_answers(who, name, expected, step)
    local response = call_tool(who.credential, name)
    local label = who.name .. " " .. name .. " " .. step .. ": " .. tostring(response.body)
    test.eq(response.status_code, 200, label)
    local payload = assert(json.decode(response.body))
    test.not_nil(payload.result, label)
    test.eq(payload.result.isError ~= true, expected, label)
    test.eq(response.body:find("served-" .. name, 1, true) ~= nil, expected, label)
end

-- One token and one browser sign-in stay the person's own through the step, and
-- answer with exactly the rights the person holds after it.
local function continues(who, expected, step)
    local rows = rows_of(who.id)
    test.eq(rows.delegation, who.rows.delegation, who.name .. " delegation generation " .. step)
    test.eq(rows.authentication, who.rows.authentication, who.name .. " sign-in generation " .. step)
    test.eq(#rows.sessions, #who.rows.sessions, who.name .. " session rows " .. step)
    for index, row in ipairs(rows.sessions) do
        test.eq(row.token_key, who.rows.sessions[index].token_key, who.name .. " session key " .. step)
    end
    local core = request("GET", "/api/test/continuity-core", who.session)
    test.eq(core.status_code, 200, who.name .. " sign-in " .. step .. ": " .. tostring(core.body))
    local module = request("GET", "/api/test/continuity-module", who.session)
    test.eq(module.status_code, expected.endpoint and 200 or 403,
        who.name .. " module endpoint " .. step .. ": " .. tostring(module.body))
    tool_answers(who, "continuity_core", true, step)
    tool_answers(who, "continuity_first", expected.first, step)
    tool_answers(who, "continuity_second", expected.second, step)
end

local function both(expected, step)
    continues(member, expected, step)
    continues(administrator, ALL, step)
end

local function ended(who, step)
    local browser = request("GET", "/api/test/continuity-core", who.session)
    test.eq(browser.status_code, 401, who.name .. " sign-in " .. step .. ": " .. tostring(browser.body))
    local tool = call_tool(who.credential, "continuity_core")
    test.eq(tool.status_code, 401, who.name .. " token " .. step .. ": " .. tostring(tool.body))
    test.eq(#rows_of(who.id).sessions, 0, who.name .. " session rows " .. step)
end

-- The token and the sign-in stay stored while their owner is refused, so they
-- answer again as soon as every role of the owner is found.
local function paused(who, step)
    test.eq(request("GET", "/api/test/continuity-core", who.session).status_code, 401, who.name .. " sign-in " .. step)
    test.eq(call_tool(who.credential, "continuity_core").status_code, 503, who.name .. " token " .. step)
    test.eq(sign_in(who.id).status_code, 403, who.name .. " new sign-in " .. step)
    local rows = rows_of(who.id)
    test.eq(rows.delegation, who.rows.delegation, who.name .. " delegation generation " .. step)
    test.eq(#rows.sessions, #who.rows.sessions, who.name .. " session rows " .. step)
end

local function commit(change)
    local changes = assert(registry.snapshot()):changes()
    change(changes)
    test.is_nil(select(2, changes:apply()))
    test.is_nil(select(2, trigger_reconcile.trigger()))
end

local function access(policies)
    return {id = ACCESS, kind = "registry.entry", meta = {type = "kickside.security.group_composition"},
        data = {group_ids = {TEAM, ADMIN}, policies = policies}}
end

local function module_policy(resources)
    local entry = assert(registry.get(MODULE))
    return {id = MODULE, kind = entry.kind, meta = entry.meta,
        data = {policy = {actions = {"funcs.call", "registry.get", "access"}, resources = resources, effect = "allow"}}}
end

local function save_role(slug, policies, enabled)
    succeed(request("POST", "/api/security/scopes", operator,
        {slug = slug, label = "Continuity role", policies = policies, enabled = enabled ~= false}))
end

local function new_role(policies)
    local slug = "continuity-" .. uuid.v4()
    slugs[#slugs + 1] = slug
    save_role(slug, policies)
    return slug, "kickside.security.scopes:" .. slug
end

local function delete_role(slug)
    succeed(request("DELETE", "/api/security/scopes?slug=" .. slug, operator))
    test.is_nil(select(2, trigger_reconcile.trigger()))
end

local function assign(role)
    test.not_nil((groups.assign_user_to_group(member.id, role)))
    test.not_nil((groups.assign_user_to_group(administrator.id, role)))
end

local function held(id)
    local set = {}
    for _, row in ipairs(query("SELECT group_id FROM app_user_groups WHERE user_id=$1", {id})) do set[row.group_id] = true end
    return set
end

return {run = test.run_cases(function()
    test.describe("live permission changes keep tokens and sign-ins", function()
        test.before_each(function()
            accounts, slugs = {}, {}
            original = assert(registry.current_version())
            local id = uuid.v4()
            test.not_nil((users.create({user_id = id, email = id .. "@continuity.invalid", password = PASSWORD, status = "active"})))
            accounts[#accounts + 1] = id
            test.not_nil((groups.assign_user_to_group(id, ADMIN)))
            operator = succeed(sign_in(id)).token
            member = person("member", {BASE, TEAM})
            administrator = person("administrator", {ADMIN})
        end)
        test.after_each(function()
            for _, slug in ipairs(slugs) do delete_role(slug) end
            test.is_nil(select(2, registry.apply_version(original)))
            test.is_nil(select(2, trigger_reconcile.trigger()))
            for _, id in ipairs(accounts) do
                execute("DELETE FROM kickside_mcp_credentials WHERE actor_id=$1", {id})
                test.is_nil(select(2, lifecycle.delete_if_exists(id)))
            end
        end)

        test.it("applies a module that adds access to a role", function()
            both(NONE, "before the module")
            commit(function(changes) changes:create(access({MODULE})) end)
            both(ALL, "after the module")
        end)

        test.it("stops only the tool a module policy no longer names and serves it again when it does", function()
            commit(function(changes) changes:create(access({MODULE})) end)
            both(ALL, "with the module")
            commit(function(changes) changes:update(module_policy({"app:continuity_second", "app:continuity_module.endpoint"})) end)
            both({first = false, second = true, endpoint = true}, "after narrowing")
            commit(function(changes)
                changes:update(module_policy({"app:continuity_first", "app:continuity_second", "app:continuity_module.endpoint"}))
            end)
            both(ALL, "after restoring")
        end)

        test.it("applies the removal of a module", function()
            commit(function(changes) changes:create(access({MODULE})) end)
            both(ALL, "with the module")
            commit(function(changes)
                changes:delete(ACCESS)
                changes:delete(MODULE)
                changes:delete("app:continuity_first")
            end)
            continues(member, NONE, "after the removal")
            continues(administrator, {first = false, second = true, endpoint = true}, "after the removal")
        end)

        test.it("applies a role that is created, extended, narrowed and deleted", function()
            local slug, role = new_role({SECOND})
            both(NONE, "after creating the role")
            assign(role)
            both({first = false, second = true, endpoint = false}, "after assigning the new role")
            save_role(slug, {SECOND, MODULE})
            both(ALL, "after extending the role")
            save_role(slug, {SECOND})
            both({first = false, second = true, endpoint = false}, "after narrowing the role")
            delete_role(slug)
            both(NONE, "after deleting the role")
            for _, who in ipairs({member, administrator}) do test.is_nil(held(who.id)[role]) end
            test.is_true(held(member.id)[BASE])
        end)

        test.it("answers with the same sign-in and token when a role is enabled again", function()
            local slug, role = new_role({SECOND})
            assign(role)
            save_role(slug, {SECOND}, false)
            for _, who in ipairs({member, administrator}) do paused(who, "with the role disabled") end
            save_role(slug, {SECOND}, true)
            both({first = false, second = true, endpoint = false}, "after enabling the role")
        end)

        test.it("answers with the same sign-in and token when the module that brings a role returns", function()
            local role, policy = "app.security:continuity_module_role", "app:continuity_module_role_policy"
            local entry = {id = policy, kind = "security.policy", data = {groups = {role},
                policy = {actions = "access", resources = "app:continuity_module_role_record", effect = "allow"}}}
            commit(function(changes) changes:create(entry) end)
            assign(role)
            both(NONE, "with the module role")
            commit(function(changes) changes:delete(policy) end)
            for _, who in ipairs({member, administrator}) do paused(who, "without the module") end
            commit(function(changes) changes:create(entry) end)
            both(NONE, "after the module returns")
        end)

        local function put(path)
            return function(who, roles)
                succeed(request("PUT", "/api/users/" .. who.id .. path, operator, {groups = roles}))
            end
        end
        for _, way in ipairs({
            {title = "the repository", apply = function(who, roles)
                test.not_nil((sources.set_user_groups(who.id, roles)))
            end},
            {title = "the role assignment", apply = put("/groups")},
            {title = "the account form", apply = put("")},
            {title = "a sourced sync", apply = function(who, roles, extra)
                local add = roles[#roles] == extra and {extra} or {}
                local remove = #add == 0 and {extra} or {}
                test.not_nil((sources.write_sourced_plan(who.id, "continuity-directory", add, remove)))
            end},
        }) do
            test.it("keeps the sign-in and the token when " .. way.title
                .. " gives a role and ends them when it takes the role away", function()
                local _, role = new_role({SECOND})
                local kept = {{who = member, roles = {BASE, TEAM}}, {who = administrator, roles = {ADMIN}}}
                for _, one in ipairs(kept) do
                    local wider = {table.unpack(one.roles)}
                    wider[#wider + 1] = role
                    way.apply(one.who, wider, role)
                end
                both({first = false, second = true, endpoint = false}, "after giving the role")
                for _, one in ipairs(kept) do
                    way.apply(one.who, one.roles, role)
                    ended(one.who, "after taking the role")
                    succeed(sign_in(one.who.id))
                end
            end)
        end

        test.it("keeps the sign-in and the token when an account is saved with a new name", function()
            for _, who in ipairs({member, administrator}) do
                local saved = succeed(request("PUT", "/api/users/" .. who.id, operator, {full_name = "Renamed person"})).result
                test.eq(tonumber(saved.sessions_revoked) or 0, 0)
            end
            both(NONE, "after saving the name")
        end)

        test.it("issues a new token from a sign-in made before a role edit", function()
            local slug, role = new_role({SECOND, MODULE})
            assign(role)
            save_role(slug, {SECOND})
            for _, who in ipairs({member, administrator}) do
                local credential = succeed(create_credential(who.session)).credential.token
                tool_answers({name = who.name, credential = credential}, "continuity_second", true, "after a role edit")
            end
        end)

        test.it("refuses to assign an unknown role and leaves the account as it is", function()
            local unknown = "app.security:continuity_unknown"
            for _, who in ipairs({member, administrator}) do
                local assigned, err = groups.assign_user_to_group(who.id, unknown)
                test.is_nil(assigned)
                test.not_nil(err)
                test.is_nil(held(who.id)[unknown])
            end
            local refused = request("PUT", "/api/users/" .. member.id .. "/groups", operator, {groups = {BASE, unknown}})
            test.eq(refused.status_code, 400, tostring(refused.body))
            both(NONE, "after the refusal")
        end)

        for _, event in ipairs({
            {title = "a save that names the stored status", apply = function(who)
                succeed(request("PUT", "/api/users/" .. who.id, operator, {full_name = "Renamed person", status = "active"}))
            end},
            {title = "a password change", apply = function(who)
                succeed(request("PUT", "/api/users/" .. who.id, operator, {password = "Changed-fixture-456!"}))
            end},
            {title = "a changed status", apply = function(who)
                succeed(request("PUT", "/api/users/" .. who.id, operator, {status = "suspended"}))
            end},
            {title = "disabling the person", apply = function(who)
                test.not_nil((lifecycle.update(who.id, {status = "inactive"})))
            end},
            {title = "deleting the person", apply = function(who)
                test.not_nil((lifecycle.delete(who.id)))
            end},
        }) do
            test.it("ends the sign-in and the token on " .. event.title, function()
                for _, who in ipairs({member, administrator}) do
                    event.apply(who)
                    ended(who, "after " .. event.title)
                end
            end)
        end

        test.it("keeps a token ended when a changed status returns to active", function()
            for _, status in ipairs({"inactive", "active"}) do
                succeed(request("PUT", "/api/users/" .. member.id, operator, {status = status}))
            end
            ended(member, "after the account is active again")
        end)
    end)
end)}
