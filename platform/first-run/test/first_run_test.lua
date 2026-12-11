-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local env = require("env")
local funcs = require("funcs")
local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local security = require("security")
local sql = require("sql")
local system = require("system")
local user_lifecycle_repo = require("user_lifecycle_repo")

local LISTENER = "app:setup_listener"
-- Wippy Views declares PUBLIC_API_URL in the host env store, as in the application.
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
    execute("UPDATE app_bootstrap SET state = $1, owner_id = NULL WHERE id = 1", {state})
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

local function post(path, body, headers)
    local response, err = http_client.post(base() .. path, {
        headers = headers or json_headers(),
        body = json.encode(body),
        timeout = "10s",
    })
    assert(response, tostring(err))
    local decoded = json.decode(assert(response.body))
    return response, decoded
end

local function account(headers)
    return post("/api/public/setup/account",
        {email = OWNER, full_name = "Instance Owner", password = PASSWORD}, headers)
end

local function owners()
    return #query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})
end

local function sign_in()
    local response = post("/api/public/user/token", {email = OWNER, password = PASSWORD},
        {["Content-Type"] = "application/json"})
    return response.status_code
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
            test.is_true(response.body:find('data-mode="local"', 1, true) ~= nil, response.body)
            test.is_true(response.body:find('data-api="/api/public/setup"', 1, true) ~= nil, response.body)
            test.is_true(response.body:find('data-wizard="/setup/continue"', 1, true) ~= nil, response.body)
            test.is_true(response.body:find('src="/kickside-first-run/setup.js"', 1, true) ~= nil, response.body)
            test.eq(header(response, "Cache-Control"), "no-store")
            test.eq(header(response, "Referrer-Policy"), "no-referrer")
            test.is_true(header(response, "Content-Security-Policy"):find("script-src 'self' 'nonce-", 1, true) ~= nil)
        end)

        test.it("guides an exposed pending instance to local browser setup", function()
            for _, case in ipairs({{addr = "0.0.0.0:19131", url = base()}, {addr = "127.0.0.1:19131", url = "http://kickside.example.com"}}) do
                bind(case.addr)
                assert(env.set(PUBLIC_API_URL, case.url))
                local response = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
                test.eq(response.status_code, 200)
                test.is_true(response.body:find('data-mode="exposed"', 1, true) ~= nil, response.body)
                test.eq(header(response, "Cache-Control"), "no-store")
                test.eq(header(response, "Referrer-Policy"), "no-referrer")
            end
            test.eq(owners(), 0)
        end)

        test.it("creates the administrator from a local request and returns an ordinary session", function()
            bind("127.0.0.1:19131")
            local response, body = account()
            test.eq(response.status_code, 200)
            test.is_true(body.success)
            test.is_true(type(body.token) == "string" and body.token ~= "")
            test.is_nil(body.user)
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

        test.it("continues setup at the configured origin when opened through another loopback name", function()
            bind("127.0.0.1:19131")
            local port = tonumber(base():match(":(%d+)$")) + 1
            local configured = "http://localhost:" .. port
            assert(env.set(PUBLIC_API_URL, configured))
            -- The page answers with a redirect; the scope reaches only 127.0.0.1,
            -- so the client stops at the hop and names the Location it was sent.
            local scope = security.new_scope({assert(security.policy("app:loopback_ip_fetch"))})
            local page, err = funcs.new():with_scope(scope):call("app:fetch_page", base() .. "/setup")
            test.is_nil(page)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            test.eq(err:details().url, configured .. "/setup")
            local response = account(json_headers({["Origin"] = base()}))
            test.eq(response.status_code, 403)
            test.eq(owners(), 0)
        end)

        test.it("tells the browser the account exists when its session cannot be issued", function()
            bind("127.0.0.1:19131")
            execute("ALTER TABLE kickside_user_sessions RENAME TO kickside_user_sessions_held")
            local response = account(json_headers({["Origin"] = base()}))
            execute("ALTER TABLE kickside_user_sessions_held RENAME TO kickside_user_sessions")
            test.eq(response.status_code, 201, response.body)
            local body = json.decode(response.body)
            test.is_false(body.success)
            test.eq(body.error, "account_created")
            test.is_nil(body.token)
            test.eq(owners(), 1)
            local status = assert(funcs.call("kickside.first-run:status"))
            test.is_false(status.pending)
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

        test.it("serves the sealed page for sign-in and resume and answers 410 to account creation", function()
            set_state("sealed")
            for _, addr in ipairs({"127.0.0.1:19131", "0.0.0.0:19131"}) do
                bind(addr)
                local page = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
                test.eq(page.status_code, 200)
                test.is_true(page.body:find('data-mode="sealed"', 1, true) ~= nil, page.body)
                local response, body = account()
                test.eq(response.status_code, 410)
                test.eq(body.error, "already_set_up")
            end
            test.eq(owners(), 0)
        end)

        test.it("runs the boot step for every state without changing the bootstrap row", function()
            bind("127.0.0.1:19131")
            local result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.status, "success")
            test.eq(row().state, "pending")

            bind("0.0.0.0:19131")
            result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.status, "success")
            test.eq(row().state, "pending")

            set_state("sealed")
            result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.message, "first administrator exists")
            test.eq(row().state, "sealed")
        end)

        test.it("boots and serves setup without PUBLIC_API_URL, keeping the form closed", function()
            assert(env.set(PUBLIC_API_URL, ""))
            for _, addr in ipairs({"127.0.0.1:19131", "0.0.0.0:19131"}) do
                bind(addr)
                local result = assert(funcs.call("kickside.first-run:ready_line"))
                test.eq(result.status, "success")
                test.eq(result.message, "first administrator setup is open")
                local page = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
                test.eq(page.status_code, 200)
                test.is_true(page.body:find('data-mode="exposed"', 1, true) ~= nil)
                test.eq(account().status_code, 403)
            end
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("leaves the application PUBLIC_API_URL lookup intact", function()
            assert(env.set(PUBLIC_API_URL, "http://localhost:18080"))
            test.eq(assert(funcs.call("app:app_public_url")), "http://localhost:18080")
            local result = assert(funcs.call("kickside.first-run:ready_line"))
            test.eq(result.status, "success")
            test.eq(assert(funcs.call("app:app_public_url")), "http://localhost:18080")
        end)

        test.it("serves the wizard as a workspace page that the Finish setup prompt opens", function()
            local page = assert(registry.get("kickside.first-run:wizard_page"))
            test.eq(page.meta.type, "view.page")
            test.eq(page.meta.mountRoute, "/setup/:part(.*)*")
            local prompt = assert(registry.get("kickside.first-run:resume_prompt"))
            test.eq(prompt.meta.type, "ui.prompt")
            test.eq(prompt.meta.href, "/setup/continue")
            test.is_true(prompt.meta.hold_splashes)
            test.eq(prompt.meta.eligibility, "kickside.first-run:resumable")
            local response = assert(http_client.get(base() .. "/kickside-first-run/wizard/index.html", {timeout = "10s"}))
            test.eq(response.status_code, 200)
            test.is_true(response.body:find('data-role="@wippy/scripts"', 1, true) ~= nil, response.body)
        end)

        test.it("reports pending until the instance is sealed, then its owner", function()
            local status = assert(funcs.call("kickside.first-run:status"))
            test.is_true(status.pending)
            test.is_nil(status.owner_id)
            bind("127.0.0.1:19131")
            local _, body = account()
            test.is_true(body.success)
            status = assert(funcs.call("kickside.first-run:status"))
            test.is_false(status.pending)
            test.eq(status.owner_id, query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})[1].user_id)
            test.is_true(status.owner_admin)
        end)
    end)
end)}
