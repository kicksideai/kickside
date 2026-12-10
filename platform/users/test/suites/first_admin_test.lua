-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local contract = require("contract")
local funcs = require("funcs")
local sql = require("sql")
local registry = require("registry")
local security = require("security")
local admin_repo = require("admin_repo")
local user_lifecycle_repo = require("user_lifecycle_repo")

local CONTRACT = "kickside.users:first_admin"
local CALL = "kickside.users:first_admin_call"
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

local function call(method, input)
    return funcs.call(CALL, {method = method, input = input})
end

local function success(method, input)
    local result, err = call(method, input)
    return assert(result, tostring(err))
end

local function refused(reason, method, input)
    local result, err = call(method, input)
    test.is_nil(result)
    test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
    test.eq(err:message(), reason)
end

local LOCAL = {kind = "local"}

local function details(proof, email)
    return {proof = proof, email = email or OWNER, full_name = "First administrator", password = "strong-test-password"}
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
    return y, xerr:message()
end

local function check_sealed()
    test.eq(row().state, "sealed")
end

return {run = test.run_cases(function()
    test.describe("first administrator contract", function()
        local original
        test.before_each(function()
            original = assert(registry.current_version())
            set_state("pending")
            bind("127.0.0.1:19115")
        end)

        test.after_each(function()
            if registry.current_version() ~= original then assert(registry.apply_version(original)) end
            local users = query("SELECT user_id FROM app_users WHERE email IN ($1, $2)", {OWNER, SECOND})
            for _, user in ipairs(users) do assert(user_lifecycle_repo.delete_if_exists(user.user_id)) end
            set_state("pending")
        end)

        test.it("denies members even with transport permissions", function()
            local member = security.new_actor("ordinary_member")
            local scope = security.new_scope({assert(security.policy("app:user"))})
            local def = assert(contract.get(CONTRACT))
            local api = assert(def:with_actor(member):with_scope(scope):open())
            local result, err = api:state()
            test.is_nil(result)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            local direct, direct_err = funcs.new():with_actor(member):with_scope(scope)
                :call(CONTRACT .. ".create", details(LOCAL))
            test.is_nil(direct)
            test.is_true(errors.is(direct_err, errors.PERMISSION_DENIED), tostring(direct_err))
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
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
                test.eq(field, "user_id")
            end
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
            local ok, user, err = pcall(call, "create", details(LOCAL))
            execute(remove)
            test.is_true(ok)
            test.is_nil(user)
            test.is_true(tostring(err):find("seal", 1, true) ~= nil, tostring(err))
            test.eq(row().state, "pending")
            test.is_nil(row().owner_id)
            test.eq(#query("SELECT user_id FROM app_users WHERE email = $1", {OWNER}), 0)
            test.eq(#query("SELECT user_id FROM app_user_groups WHERE group_id = $1", {ADMIN}), 0)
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
            test.is_nil(success("state").owner_id)
            test.eq(query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})[1].user_id, owner.user_id)
            refused("already_set_up", "create", details(LOCAL))
        end)
    end)
end)}
