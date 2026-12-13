-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local env = require("env")
local funcs = require("funcs")
local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local security = require("security")
local sql = require("sql")
local admin_repo = require("admin_repo")
local user_lifecycle_repo = require("user_lifecycle_repo")

local LISTENER = "app:setup_listener"
local CONFIG = "kickside.users:setup_config"
-- Wippy Views declares PUBLIC_API_URL in the host env store, as in the application.
local PUBLIC_API_URL = "wippy.views:public_api_url"
local ACCOUNT = "/api/public/user/setup/account"
local BOOTSTRAP = "/api/public/user/bootstrap"
local ADMIN = "app.security:admin"
local OWNER = "first-admin@example.test"
local SECOND = "second-admin@example.test"
local PASSWORD = "strong-test-password"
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
    execute("UPDATE app_bootstrap SET state = $1, claim = NULL WHERE id = 1", {state})
end

local function update(id, change)
    local entry = assert(registry.get(id))
    change(entry)
    local changes = assert(registry.snapshot()):changes()
    changes:update({id = id, kind = entry.kind, meta = entry.meta, data = entry.data})
    assert(changes:apply())
end

local function bind(addr)
    update(LISTENER, function(entry) entry.data.addr = addr end)
end

local function port()
    return assert(tostring(assert(registry.get("app:gateway")).data.addr):match(":(%d+)$"))
end

local function base()
    return "http://127.0.0.1:" .. port()
end

local function header(response, name)
    for key, value in pairs(response.headers or {}) do
        if key:lower() == name:lower() then
            return type(value) == "table" and table.concat(value, "\n") or value
        end
    end
    return nil
end

local function json_headers(extra)
    local headers = {["Content-Type"] = "application/json", ["Origin"] = base()}
    for key, value in pairs(extra or {}) do headers[key] = value end
    return headers
end

local function details(email)
    return {email = email or OWNER, full_name = "First administrator", password = PASSWORD}
end

local function decode(response)
    return response.body and response.body ~= "" and json.decode(response.body) or {}
end

-- account posts an account request; at is the address the browser requests,
-- so its Host, and defaults to the gateway at 127.0.0.1.
local function account(input, headers, at)
    local response, err = http_client.post((at or base()) .. ACCOUNT, {
        headers = headers or json_headers(),
        body = type(input) == "string" and input or json.encode(input or details()),
        timeout = "10s",
    })
    assert(response, tostring(err))
    return response, decode(response)
end

local function read_bootstrap(at)
    local response, err = http_client.get((at or base()) .. BOOTSTRAP, {timeout = "10s"})
    assert(response, tostring(err))
    return response, decode(response)
end

local function code(body)
    return type(body.details) == "table" and body.details.code or nil
end

local function refused(response, body, reason, label)
    test.eq(response.status_code, reason == "setup_closed" and 409 or 403, label .. " " .. tostring(response.body))
    test.is_false(body.success, label)
    test.eq(code(body), reason, label)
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

local function created(response, body, label)
    label = label or ""
    test.eq(response.status_code, 200, label .. " " .. tostring(response.body))
    test.is_true(body.success, label)
    test.is_true(type(body.token) == "string" and body.token ~= "", label)
    return body
end

local function check_sealed()
    test.eq(row().state, "sealed")
end

local function validated_id(token)
    local store = assert(security.token_store("kickside.users.security:tokens"))
    local actor, _, err = store:validate(token)
    test.is_nil(err)
    return actor:id()
end

-- race starts one account request per input at once and returns the single
-- created body with the refusal code of every other request.
local function race(inputs)
    local executor = funcs.new()
    local futures = {}
    for i, input in ipairs(inputs) do
        futures[i] = assert(executor:async("kickside.users:setup_account_post", {
            url = base() .. ACCOUNT, headers = json_headers(), body = json.encode(input),
        }))
    end
    local winners, reasons = {}, {}
    for _, future in ipairs(futures) do
        assert(select(2, future:response():receive()))
        local result = assert(future:result()):data()
        if result.status == 200 then
            winners[#winners + 1] = result.body
        else
            test.eq(result.status, 409, json.encode(result.body))
            reasons[#reasons + 1] = code(result.body)
        end
    end
    test.eq(#winners, 1)
    test.eq(#reasons, #inputs - 1)
    return winners[1], reasons
end

local function reseal_through_migration()
    execute("DROP TABLE app_bootstrap")
    execute("DELETE FROM _migrations WHERE id = $1", {MIGRATION})
    local result = assert(funcs.call(MIGRATION, {database_id = "app:db", id = MIGRATION, direction = "up"}))
    test.eq(result.failed, 0)
end

-- Each case seals bootstrap one way an instance comes to hold an
-- administrator, and returns that administrator's user ID.
local SEALED_WITH_ADMIN = {
    {name = "the administrator setup created", seal = function()
        local response, body = account()
        return validated_id(created(response, body).token)
    end},
    {name = "an administrator present when the migration seals", seal = function()
        local admin = assert(admin_repo.create(details(), {ADMIN}))
        reseal_through_migration()
        return admin.user_id
    end},
}

return {run = test.run_cases(function()
    test.describe("first administrator setup", function()
        local original, original_url
        local teardown = {}

        test.before_each(function()
            original = assert(registry.current_version())
            original_url = env.get(PUBLIC_API_URL)
            set_state("pending")
            bind("127.0.0.1:19115")
            assert(env.set(PUBLIC_API_URL, base()))
        end)

        test.after_each(function()
            for i = #teardown, 1, -1 do execute(teardown[i]) end
            teardown = {}
            if registry.current_version() ~= original then assert(registry.apply_version(original)) end
            for _, user in ipairs(test_users()) do assert(user_lifecycle_repo.delete_if_exists(user.user_id)) end
            set_state("pending")
            assert(env.set(PUBLIC_API_URL, original_url or ""))
        end)

        test.it("creates the administrator from a local request and returns its session", function()
            local response, body = account()
            created(response, body)
            test.eq(header(response, "Cache-Control"), "no-store")
            test.eq(header(response, "Referrer-Policy"), "no-referrer")
            test.is_nil(header(response, "Set-Cookie"))
            local fields = {}
            for field in pairs(body) do fields[#fields + 1] = field end
            table.sort(fields)
            test.eq(table.concat(fields, ","), "expiration,security,success,token")
            test.is_true(body.security.is_admin)
            test.eq(type(body.security.scope), "string")
            local stored = query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})[1]
            test.eq(validated_id(body.token), stored.user_id)
            check_sealed()
            -- The administrator was claimed through local setup.
            test.eq(row().claim, "local")
        end)

        test.it("refuses with invalid_proof unless the setup server binds to loopback", function()
            local cases = {
                {name = "all interfaces", addr = "0.0.0.0:19115"},
                {name = "empty host", addr = ":19115"},
                {name = "other loopback-range address", addr = "127.0.0.2:19115"},
                {name = "all IPv6 interfaces", addr = "[::]:19115"},
                {name = "unbound setup server", unbound = true},
            }
            for _, case in ipairs(cases) do
                if case.unbound then
                    update(CONFIG, function(entry) entry.meta.server = "" end)
                else
                    bind(case.addr)
                end
                local response, body = account()
                refused(response, body, "invalid_proof", case.name)
                local _, state = read_bootstrap()
                test.eq(state.state, "pending", case.name)
                test.is_false(state.local_setup, case.name)
                test.eq(row().state, "pending", case.name)
                test.eq(owners(), 0, case.name)
            end
        end)

        test.it("accepts every loopback bind address of the setup server", function()
            for _, addr in ipairs({"127.0.0.1:19115", "[::1]:19115", "localhost:19115"}) do
                bind(addr)
                local _, state = read_bootstrap()
                test.is_true(state.local_setup, addr)
            end
            created(account())
            check_sealed()
        end)

        test.it("refuses a request when PUBLIC_API_URL is unset or not loopback", function()
            for _, url in ipairs({"", "http://kickside.example.com"}) do
                assert(env.set(PUBLIC_API_URL, url))
                local response, body = account()
                refused(response, body, "invalid_proof", url)
            end
            test.eq(owners(), 0)
        end)

        test.it("refuses a request that carries any proxy header, in any case and with any value", function()
            for _, name in ipairs({"Forwarded", "forwarded", "Via", "VIA", "X-Forwarded-For", "x-forwarded-host",
                "X-FORWARDED-PROTO", "X-Forwarded-Port", "X-Real-IP", "x-real-ip", "CF-Connecting-IP", "cf-connecting-ip"}) do
                for _, value in ipairs({"127.0.0.1", ""}) do
                    local response, body = account(nil, json_headers({[name] = value}))
                    refused(response, body, "invalid_proof", name .. "=" .. value)
                end
            end
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("refuses a request that is not application/json", function()
            for _, value in ipairs({"text/plain", "application/x-www-form-urlencoded", "multipart/form-data",
                "application/json; charset=utf-8", "text/json"}) do
                local response, body = account(nil, json_headers({["Content-Type"] = value}))
                refused(response, body, "invalid_proof", value)
            end
            test.eq(owners(), 0)
        end)

        test.it("refuses a request whose Origin is missing or different", function()
            for _, origin in ipairs({"null", "http://localhost:" .. port(), "https://127.0.0.1:" .. port(),
                "http://127.0.0.1", "http://127.0.0.1.:" .. port(), base() .. "/", "http://attacker.example"}) do
                local response, body = account(nil, json_headers({["Origin"] = origin}))
                refused(response, body, "invalid_proof", origin)
            end
            local response, body = account(nil, {["Content-Type"] = "application/json"})
            refused(response, body, "invalid_proof", "no origin")
            test.eq(owners(), 0)
        end)

        test.it("admits Host and Origin only when they equal the configured origin as a browser compares them", function()
            local p = port()
            -- Each case: PUBLIC_API_URL, the address the browser requests (its
            -- Host; the gateway at 127.0.0.1 by default), its Origin, and
            -- whether creation succeeds.
            for _, case in ipairs({
                {url = "HTTP://127.0.0.1:" .. p .. "/", origin = "http://127.0.0.1:" .. p, created = true},
                {url = "http://127.0.0.1:" .. p, origin = "HTTP://127.0.0.1:" .. p, created = true},
                {url = "http://LocalHost:" .. p, at = "http://localhost:" .. p, origin = "http://localhost:" .. p, created = true},
                {url = "http://localhost.:" .. p, at = "http://localhost.:" .. p, origin = "http://localhost.:" .. p, created = true},
                -- A trailing dot is another browser origin with its own storage.
                {url = "http://localhost:" .. p, at = "http://localhost.:" .. p, origin = "http://localhost.:" .. p},
                {url = "http://localhost.:" .. p, at = "http://localhost:" .. p, origin = "http://localhost:" .. p},
                {url = "http://localhost:" .. p, at = "http://localhost:" .. p, origin = "http://localhost.:" .. p},
                {url = "http://localhost:" .. p, origin = "http://localhost:" .. p},
                {url = "http://localhost:" .. p, at = "http://localhost:" .. p, origin = "http://127.0.0.1:" .. p},
                {url = "http://127.0.0.1", origin = "http://127.0.0.1"},
                {url = "http://127.0.0.1:80", origin = "http://127.0.0.1"},
                {url = "http://127.0.0.1.:" .. p, origin = "http://127.0.0.1:" .. p},
                {url = "http://[::1]:" .. p, origin = "http://[::1]:" .. p},
            }) do
                assert(env.set(PUBLIC_API_URL, case.url))
                local label = case.url .. " " .. tostring(case.at) .. " " .. case.origin
                local response, body = account(nil, json_headers({["Origin"] = case.origin}), case.at)
                if case.created then
                    created(response, body, label)
                    test.eq(owners(), 1, label)
                    for _, user in ipairs(test_users()) do assert(user_lifecycle_repo.delete_if_exists(user.user_id)) end
                    set_state("pending")
                else
                    refused(response, body, "invalid_proof", label)
                    test.eq(owners(), 0, label)
                end
            end
        end)

        test.it("answers a malformed body as an invalid request", function()
            local response, body = account("[1,")
            test.eq(response.status_code, 400, response.body)
            test.is_false(body.success)
            test.eq(body.kind, errors.INVALID)
            test.eq(code(body), "invalid_request")
            test.eq(owners(), 0)
        end)

        test.it("bounds account fields before creation", function()
            for _, field in ipairs({"email", "full_name", "password"}) do
                local input = details()
                input[field] = string.rep("a", 1000)
                local response, body = account(input)
                test.eq(response.status_code, 400, field .. " " .. tostring(response.body))
                test.eq(body.kind, errors.INVALID, field)
            end
            local response = account({email = OWNER, full_name = string.rep("a", 4096), password = PASSWORD})
            test.eq(response.status_code, 400, response.body)
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("refuses every request once sealed with setup_closed and creates nothing", function()
            created(account())
            check_sealed()
            for _, email in ipairs({SECOND, OWNER}) do
                local response, body = account(details(email))
                refused(response, body, "setup_closed", email)
            end
            test.eq(owners(), 1)
            test.eq(#query("SELECT user_id FROM app_users WHERE email = $1", {SECOND}), 0)
            bind("0.0.0.0:19115")
            local response, body = account(details(SECOND))
            refused(response, body, "setup_closed", "exposed")
            test.eq(body.kind, errors.CONFLICT)
            check_sealed()
        end)

        for _, case in ipairs(SEALED_WITH_ADMIN) do
            test.it("issues no session for the existing account's credentials when sealed by " .. case.name, function()
                local admin_id = case.seal()
                check_sealed()
                local before = sessions(admin_id)
                local response, body = account()
                refused(response, body, "setup_closed", case.name)
                test.is_nil(body.token)
                test.eq(sessions(admin_id), before)
                test.eq(owners(), 1)
            end)
        end

        test.it("issues no session for an existing administrator's credentials while pending", function()
            local admin = assert(admin_repo.create(details(SECOND), {ADMIN}))
            local response, body = account(details(SECOND))
            refused(response, body, "setup_closed", "pending")
            test.is_nil(body.token)
            test.eq(sessions(admin.user_id), 0)
            test.eq(row().state, "pending")
        end)

        test.it("reports the stored pending state even if a legacy administrator exists", function()
            assert(admin_repo.create(details(SECOND), {ADMIN}))
            local response, body = read_bootstrap()
            test.eq(response.status_code, 200)
            test.eq(body.state, "pending")
            test.eq(row().state, "pending")
        end)

        test.it("uses the loopback authority rules for the setup listener", function()
            bind("localhost.:19115")
            local _, local_status = read_bootstrap()
            test.is_true(local_status.local_setup)
            bind("127.0.0.1:65536")
            local _, invalid_status = read_bootstrap()
            test.is_false(invalid_status.local_setup)
        end)

        test.it("answers account_created when the committed account cannot get a session", function()
            -- The session index table is unavailable, so minting fails after the
            -- account and the seal commit.
            execute("ALTER TABLE kickside_user_sessions RENAME TO kickside_user_sessions_held")
            teardown[#teardown + 1] = "ALTER TABLE kickside_user_sessions_held RENAME TO kickside_user_sessions"
            local response, body = account()
            test.eq(response.status_code, 201, response.body)
            test.is_false(body.success)
            test.eq(body.kind, errors.UNAVAILABLE)
            test.eq(body.error, "The administrator account exists; sign in to continue")
            test.eq(code(body), "account_created")
            test.is_nil(body.details.user_id)
            test.is_nil(body.details.cause)
            test.is_nil(body.token)
            local stored = query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})
            test.eq(#stored, 1)
            check_sealed()
        end)

        for _, n in ipairs({2, 5}) do
            test.it("lets exactly one of " .. n .. " concurrent requests create the administrator", function()
                local inputs = {}
                for i = 1, n do inputs[i] = details(EMAILS[i]) end
                local winner, reasons = race(inputs)
                for _, reason in ipairs(reasons) do test.eq(reason, "setup_closed") end
                test.eq(owners(), 1)
                local stored = query("SELECT user_id, email, password_hash FROM app_users WHERE email IN ($1, $2, $3, $4, $5)", EMAILS)[1]
                test.eq(validated_id(winner.token), stored.user_id)
                test.is_true(stored.password_hash:match("^pbk2%$") ~= nil)
                check_sealed()
                assert(user_lifecycle_repo.delete_if_exists(stored.user_id))
                local response, body = account()
                refused(response, body, "setup_closed", "after removal")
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
            local response, body = account()
            test.eq(response.status_code, 500, response.body)
            test.is_false(body.success, response.body)
            test.is_nil(body.token)
            test.eq(body.kind, errors.INTERNAL)
            test.eq(body.error, "The first administrator could not be sealed")
            test.eq(code(body), "seal_failed")
            test.is_nil(body.details.user_id)
            test.is_nil(body.details.cause)
            test.eq(row().state, "pending")
            test.eq(#query("SELECT user_id FROM app_users WHERE email = $1", {OWNER}), 0)
            test.eq(#query("SELECT user_id FROM app_user_groups WHERE group_id = $1", {ADMIN}), 0)
            execute(remove)
            teardown[#teardown] = nil
            created(account())
            check_sealed()
        end)

        test.it("seals an established database and keeps its existing administrator", function()
            local owner = assert(admin_repo.create(details(), {ADMIN}))
            reseal_through_migration()
            check_sealed()
            -- An established database was never claimed through setup.
            test.is_nil(row().claim)
            local _, state = read_bootstrap()
            test.eq(state.state, "sealed")
            test.eq(query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})[1].user_id, owner.user_id)
            local response, body = account(details(SECOND))
            refused(response, body, "setup_closed", "established")
        end)

        test.it("answers the bootstrap read with only its fields", function()
            for _, expected in ipairs({"pending", "sealed"}) do
                set_state(expected)
                local response, body = read_bootstrap()
                test.eq(response.status_code, 200, response.body)
                test.eq(header(response, "Cache-Control"), "no-store")
                local fields = {}
                for field in pairs(body) do fields[#fields + 1] = field end
                table.sort(fields)
                test.eq(table.concat(fields, ","), "local_setup,state,success")
                test.eq(body.state, expected)
                -- Local setup is open only while pending.
                test.eq(body.local_setup, expected == "pending")
            end
        end)

        test.it("opens local setup only to a direct request at the configured origin of a loopback-bound instance", function()
            local p = port()
            for _, case in ipairs({
                {name = "exposed bind", addr = "0.0.0.0:19115", url = base()},
                {name = "public URL elsewhere", url = "http://kickside.example.com"},
                {name = "no public URL", url = ""},
                {name = "proxied", url = base(), headers = {["X-Forwarded-For"] = "10.0.0.5"}},
                {name = "https public URL on a plain listener", url = "https://127.0.0.1:" .. p},
            }) do
                if case.addr then bind(case.addr) end
                assert(env.set(PUBLIC_API_URL, case.url))
                local response, err = http_client.get(base() .. BOOTSTRAP, {headers = case.headers, timeout = "10s"})
                assert(response, tostring(err))
                local body = decode(response)
                test.eq(response.status_code, 200, case.name .. " " .. response.body)
                test.is_false(body.local_setup, case.name)
                test.is_nil(body.setup_origin, case.name)
                bind("127.0.0.1:19115")
            end
            assert(env.set(PUBLIC_API_URL, "http://localhost:" .. p))
            local _, body = read_bootstrap("http://localhost:" .. p)
            test.is_true(body.local_setup)
            test.is_nil(body.setup_origin)
        end)

        test.it("names the configured origin to a local visit through another loopback name or port", function()
            local p = port()
            for _, case in ipairs({
                {url = "http://localhost:" .. p, origin = "http://localhost:" .. p},
                {url = "http://localhost:" .. (tonumber(p) + 1), origin = "http://localhost:" .. (tonumber(p) + 1)},
                {url = "http://127.0.0.1:" .. (tonumber(p) + 1) .. "/", origin = "http://127.0.0.1:" .. (tonumber(p) + 1)},
            }) do
                assert(env.set(PUBLIC_API_URL, case.url))
                set_state("pending")
                local _, pending = read_bootstrap()
                test.is_false(pending.local_setup, case.url)
                test.eq(pending.setup_origin, case.origin, case.url)
                set_state("sealed")
                local _, sealed = read_bootstrap()
                test.is_false(sealed.local_setup, case.url)
                test.is_nil(sealed.setup_origin, case.url)
                set_state("pending")
                bind("0.0.0.0:19115")
                local _, exposed = read_bootstrap()
                test.is_false(exposed.local_setup, case.url)
                test.is_nil(exposed.setup_origin, case.url)
                bind("127.0.0.1:19115")
                local response, body = account()
                refused(response, body, "invalid_proof", case.url)
            end
            test.eq(owners(), 0)
        end)

        test.it("lets boot code read the bootstrap state under bootstrap_read alone", function()
            local scope = security.new_scope({})
            local state = assert(funcs.new():with_scope(scope):call("kickside.users:bootstrap_status_call",
                "kickside.users:bootstrap_status"))
            local fields = {}
            for field in pairs(state) do fields[#fields + 1] = field end
            table.sort(fields)
            test.eq(table.concat(fields, ","), "loopback_setup,setup_scheme,state")
            test.eq(state.setup_scheme, "http")
            test.eq(state.state, "pending")
            test.is_true(state.loopback_setup)
            bind("0.0.0.0:19115")
            test.is_false(assert(funcs.new():with_scope(scope):call("kickside.users:bootstrap_status_call",
                "kickside.users:bootstrap_status")).loopback_setup)
            bind("127.0.0.1:19115")
            created(account())
            test.eq(assert(funcs.new():with_scope(scope):call("kickside.users:bootstrap_status_call",
                "kickside.users:bootstrap_status")).claim, "local")
            local result, err = funcs.new():with_scope(scope):call("kickside.users:bootstrap_status_call",
                "kickside.users.persist:session_revoker")
            test.is_nil(result)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            local actor = security.new_actor("app:boot_reader")
            local policy = assert(security.policy("kickside.users.security:bootstrap_read"))
            test.eq(policy:evaluate(actor, "funcs.call", "kickside.users:bootstrap_status"), "allow")
            for _, pair in ipairs({
                {"funcs.call", "kickside.users.api:setup_account"},
                {"funcs.call", "kickside.users:bootstrap"},
                {"registry.get", "kickside.users:bootstrap_status"},
            }) do
                test.is_true(policy:evaluate(actor, pair[1], pair[2]) ~= "allow", pair[1] .. " " .. pair[2])
            end
        end)
    end)
end)}
