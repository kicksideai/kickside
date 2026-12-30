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
local admin_repo = require("admin_repo")
local lifecycle = require("lifecycle")
local trigger_reconcile = require("trigger_reconcile")

local PASSWORD = "Continuity-fixture-123!"
local ADMIN, BASE, TEAM = "app.security:admin", "kickside.security.groups:members", "app.security:continuity_team"
local MODULE, SECOND = "app:continuity_module", "app:continuity_module_second"
local ACCESS = "app:continuity_module_access"
-- A person's only role: the host wiring, the core modules of the application's user group and MCP.
local ONLY = {"app:continuity_core_access", "app:continuity_host_calls", "app:continuity_host_context",
    "app:continuity_host_environment", "app:continuity_host_data", "app:continuity_host_security", "app:continuity_host_identity",
    "kickside.core.jobs.security:module_access", "kickside.component.security:module_access",
    "kickside.contract.security:module_access", "kickside.core.security:module_access",
    "kickside.execution.security:module_access", "kickside.mcp.security:module_access"}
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

        test.it("applies a role that is created, extended, narrowed, disabled, enabled and deleted", function()
            local slug, role = new_role({SECOND})
            both(NONE, "after creating the role")
            assign(role)
            both({first = false, second = true, endpoint = false}, "after assigning the new role")
            save_role(slug, {SECOND, MODULE})
            both(ALL, "after extending the role")
            save_role(slug, {SECOND})
            both({first = false, second = true, endpoint = false}, "after narrowing the role")
            save_role(slug, {SECOND}, false)
            both(NONE, "after disabling the role")
            test.is_true(held(member.id)[role])
            save_role(slug, {SECOND}, true)
            both({first = false, second = true, endpoint = false}, "after enabling the role")
            delete_role(slug)
            both(NONE, "after deleting the role")
            for _, who in ipairs({member, administrator}) do test.is_nil(held(who.id)[role]) end
            test.is_true(held(member.id)[BASE])
        end)

        test.it("signs in and issues a token for a person who holds a disabled role", function()
            local slug, role = new_role({SECOND})
            assign(role)
            save_role(slug, {SECOND}, false)
            for _, who in ipairs({member, administrator}) do
                local session = succeed(sign_in(who.id)).token
                local credential = succeed(create_credential(session)).credential.token
                tool_answers({name = who.name, credential = credential}, "continuity_core", true, "with a disabled role")
            end
        end)

        test.it("keeps the sign-in of a person whose only role is disabled and returns the rights with the role", function()
            local slug, role = new_role(ONLY)
            local only = person("single role", {role})
            continues(only, NONE, "with the only role")
            save_role(slug, ONLY, false)
            local refused = request("GET", "/api/test/continuity-core", only.session)
            test.eq(refused.status_code, 403, tostring(refused.body))
            local tool = call_tool(only.credential, "continuity_core")
            test.eq(tool.status_code, 403, "token with the only role disabled: " .. tostring(tool.body))
            save_role(slug, ONLY, true)
            continues(only, NONE, "after enabling the only role")
        end)

        test.it("applies roles given, replaced and taken through the repository", function()
            local _, role = new_role({SECOND})
            assign(role)
            both({first = false, second = true, endpoint = false}, "after giving the role")
            local _, wider = new_role({MODULE})
            test.not_nil((sources.set_user_groups(member.id, {BASE, wider})))
            test.not_nil((sources.set_user_groups(administrator.id, {ADMIN, wider})))
            both(ALL, "after replacing the role")
            for _, who in ipairs({member, administrator}) do
                test.not_nil((groups.remove_user_from_group(who.id, wider)))
            end
            both(NONE, "after taking the role")
        end)

        test.it("applies roles given, replaced and taken through the API", function()
            local _, role = new_role({SECOND})
            local _, wider = new_role({MODULE})
            local function put(path, body_of)
                succeed(request("PUT", "/api/users/" .. member.id .. path, operator, body_of({BASE, TEAM})))
                succeed(request("PUT", "/api/users/" .. administrator.id .. path, operator, body_of({ADMIN})))
            end
            local function with(extra)
                return function(kept)
                    if extra then kept[#kept + 1] = extra end
                    return {groups = kept}
                end
            end
            for _, path in ipairs({"/groups", ""}) do
                put(path, with(role))
                both({first = false, second = true, endpoint = false}, "after giving the role" .. path)
                put(path, with(wider))
                both(ALL, "after replacing the role" .. path)
                put(path, with(nil))
                both(NONE, "after taking the role" .. path)
            end
        end)

        test.it("applies roles given, replaced and taken by a sourced sync", function()
            local _, role = new_role({SECOND})
            local _, wider = new_role({MODULE})
            local function sync(add, remove)
                for _, who in ipairs({member, administrator}) do
                    test.not_nil((sources.write_sourced_plan(who.id, "continuity-directory", add, remove)))
                end
            end
            sync({role}, {})
            both({first = false, second = true, endpoint = false}, "after the sync gives the role")
            sync({wider}, {role})
            both(ALL, "after the sync replaces the role")
            sync({}, {wider})
            both(NONE, "after the sync takes the role")
        end)

        test.it("takes the administrator role away without ending the sign-in or the token", function()
            local session = administrator.session
            succeed(request("PUT", "/api/users/" .. administrator.id .. "/groups", operator, {groups = {BASE}}))
            continues(administrator, NONE, "after losing the administrator role")
            local listing = request("GET", "/api/users", session)
            test.eq(listing.status_code, 403, tostring(listing.body))
        end)

        test.it("keeps the sign-in and the token when an account is saved with its stored status", function()
            for _, save in ipairs({
                {title = "the name through the API", apply = function(who)
                    return succeed(request("PUT", "/api/users/" .. who.id, operator, {full_name = "Renamed person"})).result
                end},
                {title = "the name and the status through the API", apply = function(who)
                    return succeed(request("PUT", "/api/users/" .. who.id, operator,
                        {full_name = "Renamed again", status = "active"})).result
                end},
                {title = "the account through the repository", apply = function(who)
                    return assert(admin_repo.update(who.id, {full_name = "Renamed in the repository", status = "active"}))
                end},
                {title = "the account through the lifecycle", apply = function(who)
                    return assert(lifecycle.update(who.id, {full_name = "Renamed in the lifecycle", status = "active"}))
                end},
            }) do
                for _, who in ipairs({member, administrator}) do test.eq(save.apply(who).sessions_revoked, 0, save.title) end
                both(NONE, "after saving " .. save.title)
            end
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
