-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local sql = require("sql")
local registry = require("registry")
local security = require("security")
local admin_repo = require("admin_repo")
local user_lifecycle_repo = require("user_lifecycle_repo")

local CALL = "kickside.users:first_admin_call"
local STATE_ONLY = "kickside.users:first_admin_state_call"
local CREATE_ONLY = "kickside.users:first_admin_create_call"
local MEMBER = "kickside.users:first_admin_member_call"
local MODULE_ACCESS = "kickside.users:first_admin_module_access_call"
local UNRESTRICTED = "kickside.users:first_admin_unrestricted_call"
local CONFIG = "kickside.users.first_admin:config"
local LISTENER = "app:setup_listener"
local ADMIN = "app.security:admin"
local OWNER = "first-admin@example.test"
local SECOND = "second-admin@example.test"
local EMAILS = {OWNER, SECOND, "third-admin@example.test", "fourth-admin@example.test", "fifth-admin@example.test"}
local MIGRATION = "kickside.users.migrations:19_app_bootstrap"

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

local function row()
    return query("SELECT * FROM app_bootstrap WHERE id = 1")[1]
end

local function set_state(state)
    execute("UPDATE app_bootstrap SET state = $1 WHERE id = 1", {state})
end

local function bind(addr)
    local entry = assert(registry.get(LISTENER))
    local changes = assert(registry.snapshot()):changes()
    entry.data.addr = addr
    changes:update({id = LISTENER, kind = entry.kind, meta = entry.meta, data = entry.data})
    assert(changes:apply())
end

local function unbind_setup_server()
    local entry = assert(registry.get(CONFIG))
    local changes = assert(registry.snapshot()):changes()
    entry.meta.server = ""
    changes:update({id = CONFIG, kind = entry.kind, meta = entry.meta, data = entry.data})
    assert(changes:apply())
end

local function call(method, input)
    return funcs.call(CALL, {method = method, input = input})
end

local function success(method, input)
    local result, err = call(method, input)
    return assert(result, tostring(err))
end

local function code(err)
    local details = err and err:details()
    return type(details) == "table" and details.code or nil
end

local function refused(reason, method, input)
    local result, err = call(method, input)
    test.is_nil(result)
    test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
    test.eq(code(err), reason)
end

-- via starts the caller from an empty scope, so it holds only its declared policies.
local function via(caller, method, input, direct)
    return funcs.new():with_scope(security.new_scope({}))
        :call(caller, {method = method, input = input, direct = direct})
end

local LOCAL = {kind = "local"}

local function details(proof, email)
    return {
        proof = proof, email = email or OWNER, full_name = "First administrator", password = "strong-test-password",
        client = {ip_address = "127.0.0.1", user_agent = "setup-test"},
    }
end

local function denied(result, err)
    test.is_nil(result)
    test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
end

local function test_users()
    return query("SELECT user_id FROM app_users WHERE email IN ($1, $2, $3, $4, $5)", EMAILS)
end

local function owners()
    return #test_users()
end

local function sessions(user_id)
    return #query("SELECT token_key FROM kickside_user_sessions WHERE user_id = $1", {user_id})
end

-- race starts one create per input at once and returns the single created
-- result with the refusal code of every other call.
local function race(inputs)
    local executor = funcs.new()
    local futures = {}
    for i, input in ipairs(inputs) do
        futures[i] = assert(executor:async(CALL, {method = "create", input = input}))
    end
    local created, reasons = {}, {}
    for _, future in ipairs(futures) do
        assert(select(2, future:response():receive()))
        local result, err = future:result()
        if err then
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            reasons[#reasons + 1] = code(err)
        else
            created[#created + 1] = result:data()
        end
    end
    test.eq(#created, 1)
    test.eq(#reasons, #inputs - 1)
    return created[1], reasons
end

local function check_sealed()
    test.eq(row().state, "sealed")
end

-- Each case seals bootstrap one way an instance comes to hold an
-- administrator, and returns that administrator's user ID.
local SEALED_WITH_ADMIN = {
    {name = "the administrator setup created", seal = function()
        return success("create", details(LOCAL)).user_id
    end},
    {name = "an administrator present when the migration seals", seal = function()
        local admin = assert(admin_repo.create(details(), {ADMIN}))
        execute("DROP TABLE app_bootstrap")
        execute("DELETE FROM _migrations WHERE id = $1", {MIGRATION})
        local result = assert(funcs.call(MIGRATION, {database_id = "app:db", id = MIGRATION, direction = "up"}))
        test.eq(result.failed, 0)
        return admin.user_id
    end},
}

return {run = test.run_cases(function()
    test.describe("first administrator contract", function()
        local original
        local teardown = {}
        test.before_each(function()
            original = assert(registry.current_version())
            set_state("pending")
            bind("127.0.0.1:19115")
        end)

        test.after_each(function()
            for i = #teardown, 1, -1 do execute(teardown[i]) end
            teardown = {}
            if registry.current_version() ~= original then assert(registry.apply_version(original)) end
            for _, user in ipairs(test_users()) do assert(user_lifecycle_repo.delete_if_exists(user.user_id)) end
            set_state("pending")
        end)

        test.it("refuses callers that hold only the ordinary Users grants", function()
            for _, method in ipairs({"state", "create"}) do
                for _, direct in ipairs({false, true}) do
                    denied(via(MEMBER, method, details(LOCAL), direct))
                end
            end
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("refuses a pending create from a service holding the Users module management bundle", function()
            for _, direct in ipairs({false, true}) do
                denied(via(MODULE_ACCESS, "create", details(LOCAL), direct))
            end
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("lets a state policy holder read state but never create", function()
            local state, state_err = via(STATE_ONLY, "state")
            test.is_nil(state_err)
            test.eq(state.state, "pending")
            denied(via(STATE_ONLY, "create", details(LOCAL)))
            denied(via(STATE_ONLY, "create", details(LOCAL), true))
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("lets a create policy holder create but never read state", function()
            denied(via(CREATE_ONLY, "state"))
            denied(via(CREATE_ONLY, "state", nil, true))
            local created, create_err = via(CREATE_ONLY, "create", details(LOCAL))
            test.is_nil(create_err)
            test.not_nil(created.user_id)
            check_sealed()
        end)

        test.it("grants each policy exactly its method, contract and binding", function()
            local actor = security.new_actor("app:first_admin_service")
            local grants = {
                ["kickside.users.security:first_admin_state"] = "state",
                ["kickside.users.security:first_admin_create"] = "create",
            }
            for id, method in pairs(grants) do
                local policy = assert(security.policy(id))
                local other = method == "state" and "create" or "state"
                local allowed = {
                    {"contract.get", "kickside.users:first_admin"},
                    {"contract.open", "kickside.users.first_admin:binding"},
                    {"contract.call", method},
                }
                for _, pair in ipairs(allowed) do
                    test.eq(policy:evaluate(actor, pair[1], pair[2]), "allow", id .. " " .. pair[1] .. " " .. pair[2])
                end
                local refused_pairs = {
                    {"contract.call", other},
                    {"contract.call", "kickside.users:first_admin"},
                    {"contract.call", "kickside.users.first_admin:binding"},
                    {"contract.get", method},
                    {"contract.get", "kickside.users.first_admin:binding"},
                    {"contract.open", method},
                    {"contract.open", "kickside.users:first_admin"},
                    {"funcs.call", "kickside.users.first_admin:" .. method},
                    {"funcs.call", method},
                    {"contract.get", "kickside.settings:settings"},
                    {"contract.open", "kickside.users:binding"},
                }
                for _, pair in ipairs(refused_pairs) do
                    test.is_true(policy:evaluate(actor, pair[1], pair[2]) ~= "allow", id .. " " .. pair[1] .. " " .. pair[2])
                end
            end
        end)

        test.it("answers state with only the bootstrap state and local setup flag", function()
            for _, expected in ipairs({"pending", "sealed"}) do
                set_state(expected)
                local state = success("state")
                local fields = {}
                for field in pairs(state) do fields[#fields + 1] = field end
                table.sort(fields)
                test.eq(table.concat(fields, ","), "loopback_setup,state")
                test.eq(state.state, expected)
                test.is_true(state.loopback_setup)
            end
        end)

        test.it("refuses every create once sealed with already_set_up and creates nothing", function()
            success("create", details(LOCAL))
            check_sealed()
            local cases = {
                {name = "setup caller, new account", caller = CALL, input = details(LOCAL, SECOND)},
                {name = "unrestricted caller, contract", caller = UNRESTRICTED, input = details(LOCAL, SECOND)},
                {name = "unrestricted caller, direct function", caller = UNRESTRICTED, input = details(LOCAL, SECOND), direct = true},
                {name = "setup caller, existing account", caller = CALL, input = details(LOCAL)},
            }
            for _, case in ipairs(cases) do
                local result, err = via(case.caller, "create", case.input, case.direct)
                test.is_nil(result, case.name)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), case.name .. ": " .. tostring(err))
                test.eq(code(err), "already_set_up", case.name)
            end
            test.eq(owners(), 1)
            test.eq(#query("SELECT user_id FROM app_users WHERE email = $1", {SECOND}), 0)
            check_sealed()
        end)

        test.it("refuses local setup with invalid_proof unless the setup server binds to loopback", function()
            local cases = {
                {name = "all interfaces", addr = "0.0.0.0:19115"},
                {name = "empty host", addr = ":19115"},
                {name = "other loopback-range address", addr = "127.0.0.2:19115"},
                {name = "all IPv6 interfaces", addr = "[::]:19115"},
                {name = "unbound setup server", unbound = true},
            }
            for _, case in ipairs(cases) do
                if case.unbound then unbind_setup_server() else bind(case.addr) end
                local state = success("state")
                test.eq(state.state, "pending", case.name)
                test.is_false(state.loopback_setup, case.name)
                local result, err = call("create", details(LOCAL))
                test.is_nil(result, case.name)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), case.name .. ": " .. tostring(err))
                test.eq(code(err), "invalid_proof", case.name)
                test.eq(row().state, "pending", case.name)
                test.eq(owners(), 0, case.name)
            end
        end)

        test.it("allows local setup on every loopback bind address", function()
            for _, addr in ipairs({"127.0.0.1:19115", "[::1]:19115", "localhost:19115"}) do
                bind(addr)
                test.is_true(success("state").loopback_setup, addr)
            end
            test.eq(owners(), 0)
            local owner = success("create", details(LOCAL))
            test.eq(query("SELECT email FROM app_users WHERE user_id = $1", {owner.user_id})[1].email, OWNER)
            check_sealed()
        end)

        test.it("refuses any proof other than local without updating the singleton", function()
            for _, proof in ipairs({{}, {kind = "setup", secret = string.rep("a", 43)}, {kind = "unknown"}}) do
                local result, err = call("create", details(proof))
                test.is_nil(result)
                test.not_nil(err)
            end
            local result, err = call("create", details())
            test.is_nil(result)
            test.not_nil(err)
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("bounds account fields before creation", function()
            for _, field in ipairs({"email", "full_name", "password"}) do
                local data = details(LOCAL)
                data[field] = string.rep("a", 4096)
                local result, err = call("create", data)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID), tostring(err))
            end
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("issues a session only for the administrator the same call creates", function()
            local created = success("create", details(LOCAL))
            local stored = query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})[1]
            test.eq(created.user_id, stored.user_id)
            test.eq(type(created.session.token), "string")
            test.is_true(created.session.is_admin)
            test.not_nil(created.session.expiration)
            local store = assert(security.token_store("kickside.users.security:tokens"))
            local actor, _, validate_err = store:validate(created.session.token)
            test.is_nil(validate_err)
            test.eq(actor:id(), stored.user_id)
            local result, err = call("create", details(LOCAL, SECOND))
            test.is_nil(result)
            test.eq(code(err), "already_set_up")
        end)

        for _, case in ipairs(SEALED_WITH_ADMIN) do
            test.it("issues no session for the existing account's credentials when sealed by " .. case.name, function()
                local admin_id = case.seal()
                check_sealed()
                local before = sessions(admin_id)
                local result, err = call("create", details(LOCAL))
                test.is_nil(result)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
                test.eq(code(err), "already_set_up")
                test.eq(sessions(admin_id), before)
                test.eq(owners(), 1)
            end)
        end

        test.it("issues no session for an existing administrator's credentials while pending", function()
            local admin = assert(admin_repo.create(details(nil, SECOND), {ADMIN}))
            local result, err = call("create", details(LOCAL, SECOND))
            test.is_nil(result)
            test.eq(code(err), "admin_exists")
            test.eq(sessions(admin.user_id), 0)
            test.eq(row().state, "pending")
        end)

        test.it("answers account_created when the committed account cannot get a session", function()
            -- The session index table is unavailable, so minting fails after the
            -- account and the seal commit.
            execute("ALTER TABLE kickside_user_sessions RENAME TO kickside_user_sessions_held")
            teardown[#teardown + 1] = "ALTER TABLE kickside_user_sessions_held RENAME TO kickside_user_sessions"
            local result, err = call("create", details(LOCAL))
            test.is_nil(result)
            test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
            test.eq(code(err), "account_created")
            local stored = query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})
            test.eq(#stored, 1)
            test.eq(err:details().user_id, stored[1].user_id)
            test.eq(row().state, "sealed")
        end)

        test.it("refuses creation when an administrator already exists", function()
            assert(admin_repo.create(details(nil, SECOND), {ADMIN}))
            refused("admin_exists", "create", details(LOCAL))
            test.eq(row().state, "pending")
        end)

        for _, n in ipairs({2, 5}) do
            test.it("lets exactly one of " .. n .. " concurrent creates seal and refuses the rest", function()
                local inputs = {}
                for i = 1, n do inputs[i] = details(LOCAL, EMAILS[i]) end
                local owner, reasons = race(inputs)
                for _, reason in ipairs(reasons) do test.eq(reason, "already_set_up") end
                test.eq(owners(), 1)
                for field in pairs(owner) do
                    test.is_true(field == "user_id" or field == "session", field)
                end
                local store = assert(security.token_store("kickside.users.security:tokens"))
                test.eq(assert(store:validate(owner.session.token)):id(), owner.user_id)
                local stored = query("SELECT email, password_hash FROM app_users WHERE user_id = $1", {owner.user_id})[1]
                local known = false
                for i = 1, n do known = known or stored.email == EMAILS[i] end
                test.is_true(known, stored.email)
                test.is_true(stored.password_hash:match("^pbk2%$") ~= nil)
                check_sealed()
                refused("already_set_up", "create", details(LOCAL))
                assert(user_lifecycle_repo.delete_if_exists(owner.user_id))
                refused("already_set_up", "create", details(LOCAL))
            end)
        end

        test.it("rolls back user and membership when sealing fails and permits retry", function()
            local db = assert(sql.get("app:db"))
            local postgres = db:type() == sql.type.POSTGRES
            db:release()
            local inject = [[CREATE TRIGGER bootstrap_seal_fault BEFORE UPDATE ON app_bootstrap
                WHEN NEW.state = 'sealed' BEGIN SELECT RAISE(ABORT, 'seal fixture'); END]]
            local remove = "DROP TRIGGER bootstrap_seal_fault"
            if postgres then
                inject = "ALTER TABLE app_bootstrap ADD CONSTRAINT bootstrap_seal_fault CHECK (state <> 'sealed') NOT VALID"
                remove = "ALTER TABLE app_bootstrap DROP CONSTRAINT bootstrap_seal_fault"
            end
            execute(inject)
            teardown[#teardown + 1] = remove
            local user, err = call("create", details(LOCAL))
            test.is_nil(user)
            test.is_true(tostring(err):find("seal", 1, true) ~= nil, tostring(err))
            test.eq(row().state, "pending")
            test.eq(#query("SELECT user_id FROM app_users WHERE email = $1", {OWNER}), 0)
            test.eq(#query("SELECT user_id FROM app_user_groups WHERE group_id = $1", {ADMIN}), 0)
            execute(remove)
            teardown[#teardown] = nil
            success("create", details(LOCAL))
            check_sealed()
        end)

        test.it("seals an established database and keeps its existing administrator", function()
            local owner = assert(admin_repo.create(details(), {ADMIN}))
            execute("DROP TABLE app_bootstrap")
            execute("DELETE FROM _migrations WHERE id = $1", {MIGRATION})
            local result = assert(funcs.call(MIGRATION, {database_id = "app:db", id = MIGRATION, direction = "up"}))
            test.eq(result.failed, 0)
            check_sealed()
            test.eq(success("state").state, "sealed")
            test.eq(query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})[1].user_id, owner.user_id)
            refused("already_set_up", "create", details(LOCAL))
        end)
    end)
end)}
