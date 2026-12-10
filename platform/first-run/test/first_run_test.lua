-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local env = require("env")
local funcs = require("funcs")
local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local sql = require("sql")
local system = require("system")
local user_lifecycle_repo = require("user_lifecycle_repo")

local LISTENER = "app:setup_listener"
-- Wippy Views declares the PUBLIC_API_URL variable in the host env store.
local PUBLIC_API_URL = "wippy.views:public_api_url"
local OWNER = "owner@example.test"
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

local function row()
    return query("SELECT * FROM app_bootstrap WHERE id = 1")[1]
end

local function set_state(state)
    execute([[UPDATE app_bootstrap SET state = $1, claim_digest = NULL, claim_expires_at = NULL,
        setup_digest = NULL, setup_expires_at = NULL WHERE id = 1]], {state})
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

local function first_admin(method)
    return assert(funcs.call("app:first_admin_call", {method = method}))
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

local function post(path, body, headers, cookies)
    local response, err = http_client.post(base() .. path, {
        headers = headers or json_headers(),
        body = json.encode(body),
        cookies = cookies,
        timeout = "10s",
    })
    assert(response, tostring(err))
    local decoded = json.decode(assert(response.body))
    return response, decoded
end

local function account(headers, cookies)
    return post("/api/public/setup/account",
        {email = OWNER, full_name = "Instance Owner", password = PASSWORD}, headers, cookies)
end

local function owners()
    return #query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})
end

local function sign_in()
    local response = post("/api/public/user/token", {email = OWNER, password = PASSWORD},
        {["Content-Type"] = "application/json"})
    return response.status_code
end

local function setup_cookie(response): (string, string)
    local value = tostring(assert(header(response, "Set-Cookie")))
    return value, tostring(assert(value:match("ks_first_run_setup=([^;]*)")))
end

return {run = test.run_cases(function()
    test.describe("first-run setup", function()
        local original

        test.before_each(function()
            original = assert(registry.current_version())
            set_state("pending")
            assert(env.set(PUBLIC_API_URL, base()))
        end)

        test.after_each(function()
            if registry.current_version() ~= original then assert(registry.apply_version(original)) end
            for _, user in ipairs(query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})) do
                assert(user_lifecycle_repo.delete_if_exists(user.user_id))
            end
            set_state("pending")
            assert(env.set(PUBLIC_API_URL, base()))
        end)

        test.it("serves the account form privately to a direct browser on a loopback-bound instance", function()
            bind("127.0.0.1:19131")
            local response = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
            test.eq(response.status_code, 200, response.body)
            test.is_true(response.body:find('var MODE = "local"', 1, true) ~= nil, response.body)
            test.eq(header(response, "Cache-Control"), "no-store")
            test.eq(header(response, "Referrer-Policy"), "no-referrer")
            test.is_true(header(response, "Content-Security-Policy"):find("script-src 'nonce-", 1, true) ~= nil)
            bind("0.0.0.0:19131")
            response = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
            test.is_true(response.body:find('var MODE = "claim"', 1, true) ~= nil, response.body)
        end)

        test.it("creates the administrator from a local request and returns an ordinary session", function()
            bind("127.0.0.1:19131")
            local response, body = account()
            test.eq(response.status_code, 200)
            test.is_true(body.success)
            test.is_true(type(body.token) == "string" and body.token ~= "")
            test.eq(body.user.email, OWNER)
            test.is_true(body.security.is_admin)
            test.is_nil(header(response, "Set-Cookie"))
            test.eq(row().state, "sealed")
            test.eq(sign_in(), 200)
        end)

        test.it("refuses a local request when the setup server is exposed", function()
            bind("0.0.0.0:19131")
            local response, body = account()
            test.eq(response.status_code, 403)
            test.eq(body.error, "invalid_proof")
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("refuses a local request when PUBLIC_API_URL is not loopback", function()
            bind("127.0.0.1:19131")
            assert(env.set(PUBLIC_API_URL, "http://kickside.example.com"))
            local response = account(json_headers({["Origin"] = base()}))
            test.eq(response.status_code, 403)
            test.eq(owners(), 0)
        end)

        test.it("refuses a local request that carries any forwarding header", function()
            bind("127.0.0.1:19131")
            for _, name in ipairs({"Forwarded", "X-Forwarded-For", "X-Forwarded-Host", "X-Real-IP",
                "CF-Connecting-IP", "Via"}) do
                local response = account(json_headers({[name] = "127.0.0.1"}))
                test.eq(response.status_code, 403, name)
            end
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("refuses a local request that is not application/json", function()
            bind("127.0.0.1:19131")
            for _, value in ipairs({"text/plain", "application/x-www-form-urlencoded"}) do
                local response = account(json_headers({["Content-Type"] = value}))
                test.eq(response.status_code, 403, value)
            end
            test.eq(owners(), 0)
        end)

        test.it("refuses a local request whose Origin is missing or different", function()
            bind("127.0.0.1:19131")
            for _, origin in ipairs({"null", "http://localhost:19131", "http://attacker.example"}) do
                local response = account(json_headers({["Origin"] = origin}))
                test.eq(response.status_code, 403, origin)
            end
            local response = account({["Content-Type"] = "application/json"})
            test.eq(response.status_code, 403)
            test.eq(owners(), 0)
        end)

        test.it("exchanges a claim link for a scoped setup cookie, then creates the administrator", function()
            bind("0.0.0.0:19131")
            local token = first_admin("issue_claim").token
            local response, body = post("/api/public/setup/claim", {token = token})
            test.eq(response.status_code, 200)
            test.is_true(body.success)
            local cookie, secret = setup_cookie(response)
            test.is_true(cookie:find("Path=/api/public/setup/account", 1, true) ~= nil)
            test.is_true(cookie:find("HttpOnly", 1, true) ~= nil)
            test.is_true(cookie:find("SameSite=Strict", 1, true) ~= nil)
            test.is_true(cookie:find("Secure", 1, true) == nil)
            test.is_true(cookie:find("Domain", 1, true) == nil)
            test.eq(row().state, "claimed")

            local refused = account(json_headers(), {})
            test.eq(refused.status_code, 403)
            local foreign = account(json_headers({["Origin"] = "http://attacker.example"}), {ks_first_run_setup = secret})
            test.eq(foreign.status_code, 403)

            local created, created_body = account(json_headers(), {ks_first_run_setup = secret})
            test.eq(created.status_code, 200)
            test.is_true(created_body.security.is_admin)
            local cleared = setup_cookie(created)
            test.is_true(cleared:find("Max-Age=0", 1, true) ~= nil)
            test.eq(row().state, "sealed")
            test.eq(sign_in(), 200)
        end)

        test.it("refuses a claim without the public Origin and keeps the link valid", function()
            bind("0.0.0.0:19131")
            local token = first_admin("issue_claim").token
            local digest = row().claim_digest
            local response = post("/api/public/setup/claim", {token = token}, {["Content-Type"] = "application/json"})
            test.eq(response.status_code, 403)
            test.eq(row().claim_digest, digest)
            test.eq(post("/api/public/setup/claim", {token = token}).status_code, 200)
        end)

        test.it("refuses a replayed claim link and a replayed setup cookie", function()
            bind("0.0.0.0:19131")
            local token = first_admin("issue_claim").token
            local first = post("/api/public/setup/claim", {token = token})
            test.eq(first.status_code, 200)
            local _, secret = setup_cookie(first)
            local replay, replay_body = post("/api/public/setup/claim", {token = token})
            test.eq(replay.status_code, 403)
            test.eq(replay_body.error, "invalid_proof")
            test.eq(account(json_headers(), {ks_first_run_setup = secret}).status_code, 200)
            local again = account(json_headers(), {ks_first_run_setup = secret})
            test.eq(again.status_code, 410)
            test.eq(owners(), 1)
        end)

        test.it("answers 410 and the already-set-up page on a sealed instance", function()
            set_state("sealed")
            for _, addr in ipairs({"127.0.0.1:19131", "0.0.0.0:19131"}) do
                bind(addr)
                local page = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
                test.eq(page.status_code, 410)
                test.is_true(page.body:find("This KickSide is already set up", 1, true) ~= nil)
                test.is_true(page.body:find('href="/login"', 1, true) ~= nil)
                local claim, claim_body = post("/api/public/setup/claim", {token = "ks_setup_" .. string.rep("a", 43)})
                test.eq(claim.status_code, 410)
                test.eq(claim_body.error, "already_set_up")
                test.eq(account().status_code, 410)
            end
            test.eq(owners(), 0)
        end)

        test.it("runs the boot step per state without issuing a claim token", function()
            bind("127.0.0.1:19131")
            local result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.status, "success")
            test.is_nil(row().claim_digest)

            bind("0.0.0.0:19131")
            result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.status, "success")
            test.is_nil(row().claim_digest)

            set_state("sealed")
            result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.message, "first administrator exists")
            test.is_nil(row().claim_digest)
        end)

        test.it("reports pending until the instance is sealed", function()
            test.is_true(assert(funcs.call("kickside.first-run:status")).pending)
            set_state("claimed")
            test.is_true(assert(funcs.call("kickside.first-run:status")).pending)
            set_state("sealed")
            test.is_false(assert(funcs.call("kickside.first-run:status")).pending)
        end)
    end)
end)}
