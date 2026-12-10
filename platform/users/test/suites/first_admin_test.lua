-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local contract = require("contract")
local funcs = require("funcs")
local sql = require("sql")
local hash = require("hash")
local registry = require("registry")
local security = require("security")
local time = require("time")
local session = require("session")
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
    execute([[UPDATE app_bootstrap SET state = $1, claim_digest = NULL, claim_expires_at = NULL,
        setup_digest = NULL, setup_expires_at = NULL WHERE id = 1]], {state})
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

local function details(proof, email)
    return {proof = proof, email = email or OWNER, full_name = "First administrator", password = "strong-test-password"}
end

local function claim(token)
    return success("claim", {token = token or success("issue_claim").token})
end

local function setup_proof(secret)
    return {kind = "setup", secret = secret}
end

local function unchanged(expected)
    local current = row()
    for _, key in ipairs({"state", "claim_digest", "claim_expires_at", "setup_digest", "setup_expires_at"}) do
        test.eq(current[key], expected[key], key)
    end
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
    local state = row()
    test.eq(state.state, "sealed")
    test.is_nil(state.claim_digest)
    test.is_nil(state.claim_expires_at)
    test.is_nil(state.setup_digest)
    test.is_nil(state.setup_expires_at)
end

return {run = test.run_cases(function()
    test.describe("first administrator contract", function()
        local original
        test.before_each(function()
            original = assert(registry.current_version())
            set_state("pending")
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
            local result, err = api:issue_claim()
            test.is_nil(result)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            local direct, direct_err = funcs.new():with_actor(member):with_scope(scope)
                :call(CONTRACT .. ".create", details({kind = "local"}))
            test.is_nil(direct)
            test.is_true(errors.is(direct_err, errors.PERMISSION_DENIED), tostring(direct_err))
            test.is_nil(row().claim_digest)
        end)

        test.it("reads the configured bind address and allows only loopback local setup", function()
            test.eq(success("state").state, "pending")
            for _, addr in ipairs({"0.0.0.0:19115", ":19115", "127.0.0.2:19115", "[::]:19115"}) do
                bind(addr)
                test.is_false(success("state").loopback_setup, addr)
                refused("invalid_proof", "create", details({kind = "local"}))
            end
            for _, addr in ipairs({"127.0.0.1:19115", "[::1]:19115", "localhost:19115"}) do
                bind(addr)
                test.is_true(success("state").loopback_setup, addr)
                refused("loopback_setup", "issue_claim")
            end
            local owner = success("create", details({kind = "local"}))
            test.eq(owner.email, OWNER)
            check_sealed()
        end)

        test.it("rotates remote claims, stores only digests, and spends a claim once", function()
            local first = success("issue_claim")
            local next_claim = success("issue_claim")
            test.neq(first.token, next_claim.token)
            test.is_true(next_claim.token:match("^ks_setup_[A-Za-z0-9_-]+$") ~= nil)
            test.eq(#next_claim.token, 52)
            test.eq(row().claim_digest, assert(hash.sha256(next_claim.token)))
            test.eq(row().claim_expires_at, next_claim.expires_at)
            test.is_true(next_claim.expires_at - time.now():unix() <= 1800)
            refused("invalid_proof", "claim", {token = first.token})
            local setup = claim(next_claim.token)
            local claimed = row()
            test.eq(claimed.state, "claimed")
            test.is_nil(claimed.claim_digest)
            test.is_nil(claimed.claim_expires_at)
            test.eq(#setup.secret, 43)
            test.eq(claimed.setup_digest, assert(hash.sha256(setup.secret)))
            test.eq(claimed.setup_expires_at, setup.expires_at)
            local ttl = setup.expires_at - time.now():unix()
            test.is_true(ttl >= 899 and ttl <= 900)
            refused("invalid_proof", "claim", {token = next_claim.token})
            refused("invalid_proof", "issue_claim")
            unchanged(claimed)
        end)

        test.it("rejects wrong, missing, oversized, and expired proofs without updating the singleton", function()
            local token = success("issue_claim").token
            local pending = row()
            refused("invalid_proof", "claim", {token = "ks_setup_" .. string.rep("a", 43)})
            refused("invalid_proof", "claim", {token = string.rep("a", 4096)})
            refused("invalid_proof", "create", details(setup_proof(token)))
            unchanged(pending)
            execute("UPDATE app_bootstrap SET claim_expires_at = 1")
            pending = row()
            refused("invalid_proof", "claim", {token = token})
            unchanged(pending)
            local setup = claim()
            local claimed = row()
            for _, proof in ipairs({{}, {kind = "unknown"}, setup_proof(string.rep("a", 43)),
                setup_proof(string.rep("a", 4096))}) do
                refused("invalid_proof", "create", details(proof))
            end
            refused("invalid_proof", "create", details())
            unchanged(claimed)
            execute("UPDATE app_bootstrap SET setup_expires_at = 1")
            claimed = row()
            refused("invalid_proof", "create", details(setup_proof(setup.secret)))
            refused("invalid_proof", "issue_claim")
            unchanged(claimed)
        end)

        test.it("bounds account fields before creation", function()
            local proof = setup_proof(claim().secret)
            local before = row()
            for _, field in ipairs({"email", "full_name", "password"}) do
                local data = details(proof)
                data[field] = string.rep("a", 4096)
                local result, err = call("create", data)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID), tostring(err))
            end
            unchanged(before)
        end)

        test.it("refuses creation when an administrator already exists", function()
            local setup = claim()
            assert(admin_repo.create(details(nil, SECOND), {ADMIN}))
            local claimed = row()
            refused("admin_exists", "create", details(setup_proof(setup.secret)))
            unchanged(claimed)
        end)

        test.it("lets exactly one concurrent claim spend the token", function()
            local request = {token = success("issue_claim").token}
            local winner, reason = race("claim", request, request)
            test.eq(reason, "invalid_proof")
            test.eq(row().setup_digest, assert(hash.sha256(winner.secret)))
        end)

        test.it("lets exactly one concurrent create seal and returns a user ready to mint a session", function()
            local proof = setup_proof(claim().secret)
            local owner, reason = race("create", details(proof), details(proof, SECOND))
            test.eq(reason, "already_set_up")
            test.eq(#query("SELECT user_id FROM app_users WHERE email IN ($1, $2)", {OWNER, SECOND}), 1)
            test.is_true(owner.password_hash:match("^pbk2%$") ~= nil)
            local minted, err = session.mint(owner)
            assert(minted, tostring(err))
            test.is_true(minted.is_admin)
            check_sealed()
            refused("already_set_up", "create", details(proof))
            assert(user_lifecycle_repo.delete_if_exists(owner.user_id))
            refused("already_set_up", "create", details(proof))
            refused("already_set_up", "claim", {token = ""})
            refused("already_set_up", "issue_claim")
        end)

        test.it("rolls back user and membership when sealing fails and permits retry", function()
            local proof = setup_proof(claim().secret)
            local before = row()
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
            local ok, user, err = pcall(call, "create", details(proof))
            execute(remove)
            test.is_true(ok)
            test.is_nil(user)
            test.is_true(tostring(err):find("seal", 1, true) ~= nil, tostring(err))
            unchanged(before)
            test.eq(#query("SELECT user_id FROM app_users WHERE email = $1", {OWNER}), 0)
            test.eq(#query("SELECT user_id FROM app_user_groups WHERE group_id = $1", {ADMIN}), 0)
            success("create", details(proof))
            check_sealed()
        end)

        test.it("seals an established database and keeps its existing administrator", function()
            local owner = assert(admin_repo.create(details(), {ADMIN}))
            execute("DROP TABLE app_bootstrap")
            execute("DELETE FROM _migrations WHERE id = $1", {MIGRATION})
            local result = assert(funcs.call(MIGRATION, {database_id = "app:db", id = MIGRATION, direction = "up"}))
            test.eq(result.failed, 0)
            check_sealed()
            test.eq(query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})[1].user_id, owner.user_id)
            refused("already_set_up", "issue_claim")
        end)
    end)
end)}
