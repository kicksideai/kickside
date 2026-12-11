-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local sql = require("sql")
local registry = require("registry")
local security = require("security")
local admin_repo = require("admin_repo")
local user_lifecycle_repo = require("user_lifecycle_repo")

local CONTRACT = "kickside.users:first_admin"
local CALL = "kickside.users:first_admin_call"
local STATE_ONLY = "kickside.users:first_admin_state_call"
local CREATE_ONLY = "kickside.users:first_admin_create_call"
local MEMBER = "kickside.users:first_admin_member_call"
local UNRESTRICTED = "kickside.users:first_admin_unrestricted_call"
local CONFIG = "kickside.users.first_admin:config"
local LISTENER = "app:setup_listener"
local ADMIN = "app.security:admin"
local OWNER = "first-admin@example.test"
local SECOND = "second-admin@example.test"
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
    execute("UPDATE app_bootstrap SET state = $1, owner_id = NULL WHERE id = 1", {state})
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

local function owners()
    return #query("SELECT user_id FROM app_users WHERE email IN ($1, $2)", {OWNER, SECOND})
end

local function race(method, first, second)
    local executor = funcs.new()
    local a = assert(executor:async(CALL, {method = method, input = first}))
    local b = assert(executor:async(CALL, {method = method, input = second}))
    local function finish(future)
        assert(select(2, future:response():receive()))
        local result, err = future:result()
        if err then return nil, err end
        return result:data()
    end
    local x, xerr = finish(a)
    local y, yerr = finish(b)
    if x then x, y, xerr, yerr = y, x, yerr, xerr end
    test.is_nil(x)
    test.not_nil(y)
    test.is_nil(yerr)
    test.is_true(errors.is(xerr, errors.PERMISSION_DENIED), tostring(xerr))
    return y, code(xerr)
end

local function check_sealed()
    test.eq(row().state, "sealed")
end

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
            local users = query("SELECT user_id FROM app_users WHERE email IN ($1, $2)", {OWNER, SECOND})
            for _, user in ipairs(users) do assert(user_lifecycle_repo.delete_if_exists(user.user_id)) end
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

        test.it("refuses an unrestricted caller's create once bootstrap is sealed", function()
            local owner = success("create", details(LOCAL))
            check_sealed()
            for _, direct in ipairs({false, true}) do
                local result, err = via(UNRESTRICTED, "create", details(LOCAL, SECOND), direct)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
                test.eq(code(err), "already_set_up")
            end
            test.eq(owners(), 1)
            test.eq(row().owner_id, owner.user_id)
            test.eq(#query("SELECT user_id FROM app_users WHERE email = $1", {SECOND}), 0)
        end)

        test.it("keeps local setup closed when no setup server is bound", function()
            unbind_setup_server()
            local state = success("state")
            test.eq(state.state, "pending")
            test.is_false(state.loopback_setup)
            refused("invalid_proof", "create", details(LOCAL))
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("returns the native cause when the owner's membership read fails", function()
            success("create", details(LOCAL))
            execute("ALTER TABLE app_user_groups RENAME TO app_user_groups_fault")
            teardown[#teardown + 1] = "ALTER TABLE app_user_groups_fault RENAME TO app_user_groups"
            local db = assert(sql.get("app:db"))
            local _, native = db:query("SELECT group_id FROM app_user_groups")
            db:release()
            test.not_nil(native)
            local result, err = call("state")
            test.is_nil(result)
            test.not_nil(err)
            test.eq(err:kind(), native:kind())
            test.eq(err:retryable(), native:retryable())
            test.is_true(tostring(err):find("app_user_groups", 1, true) ~= nil, tostring(err))
        end)

        test.it("reports whether the recorded owner currently holds the administrator group", function()
            local pending = success("state")
            test.is_nil(pending.owner_id)
            test.is_false(pending.owner_admin)
            local owner = success("create", details(LOCAL))
            local sealed = success("state")
            test.eq(sealed.owner_id, owner.user_id)
            test.is_true(sealed.owner_admin)
            assert(admin_repo.update(owner.user_id, {}, {}))
            local demoted = success("state")
            test.eq(demoted.owner_id, owner.user_id)
            test.is_false(demoted.owner_admin)
        end)

        test.it("reads the configured bind address and allows only loopback local setup", function()
            test.eq(success("state").state, "pending")
            for _, addr in ipairs({"0.0.0.0:19115", ":19115", "127.0.0.2:19115", "[::]:19115"}) do
                bind(addr)
                test.is_false(success("state").loopback_setup, addr)
                refused("invalid_proof", "create", details(LOCAL))
            end
            for _, addr in ipairs({"127.0.0.1:19115", "[::1]:19115", "localhost:19115"}) do
                bind(addr)
                test.is_true(success("state").loopback_setup, addr)
            end
            test.eq(owners(), 0)
            test.is_nil(success("state").owner_id)
            local owner = success("create", details(LOCAL))
            test.eq(query("SELECT email FROM app_users WHERE user_id = $1", {owner.user_id})[1].email, OWNER)
            check_sealed()
            test.eq(success("state").owner_id, owner.user_id)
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
            test.eq(row().owner_id, stored[1].user_id)
        end)

        test.it("refuses creation when an administrator already exists", function()
            assert(admin_repo.create(details(nil, SECOND), {ADMIN}))
            refused("admin_exists", "create", details(LOCAL))
            test.eq(row().state, "pending")
        end)

        test.it("lets exactly one concurrent create seal and returns only the created user ID", function()
            local owner, reason = race("create", details(LOCAL), details(LOCAL, SECOND))
            test.eq(reason, "already_set_up")
            test.eq(owners(), 1)
            for field in pairs(owner) do
                test.is_true(field == "user_id" or field == "session", field)
            end
            local store = assert(security.token_store("kickside.users.security:tokens"))
            test.eq(assert(store:validate(owner.session.token)):id(), owner.user_id)
            local stored = query("SELECT email, password_hash FROM app_users WHERE user_id = $1", {owner.user_id})[1]
            test.is_true(stored.email == OWNER or stored.email == SECOND)
            test.is_true(stored.password_hash:match("^pbk2%$") ~= nil)
            check_sealed()
            refused("already_set_up", "create", details(LOCAL))
            assert(user_lifecycle_repo.delete_if_exists(owner.user_id))
            refused("already_set_up", "create", details(LOCAL))
        end)

        test.it("records the created administrator as the owner only in the same seal", function()
            local owner, reason = race("create", details(LOCAL), details(LOCAL, SECOND))
            test.eq(reason, "already_set_up")
            test.eq(row().owner_id, owner.user_id)
            test.eq(success("state").owner_id, owner.user_id)
            refused("already_set_up", "create", details(LOCAL))
            test.eq(row().owner_id, owner.user_id)
        end)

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
            test.is_nil(row().owner_id)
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
            local state = success("state")
            test.is_nil(state.owner_id)
            test.is_false(state.owner_admin)
            test.eq(query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})[1].user_id, owner.user_id)
            refused("already_set_up", "create", details(LOCAL))
        end)
    end)
end)}
