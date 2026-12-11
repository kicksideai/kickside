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
local ACCOUNT = "/setup/account"
local FIRST_RUN_NAMESPACES = {
    "kickside.first-run", "kickside.first-run.api", "kickside.first-run.security",
    "kickside.first-run.setup", "kickside.first-run.instruments",
}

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

local function port()
    local gateway = assert(system.supervisor.state("app:gateway"))
    return assert(tostring(gateway.details):match(":(%d+)$"))
end

local function base()
    return "http://127.0.0.1:" .. port()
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

local function post(path, body, headers, address)
    local response, err = http_client.post((address or base()) .. path, {
        headers = headers or json_headers(),
        body = json.encode(body),
        timeout = "10s",
    })
    assert(response, tostring(err))
    local decoded = response.body and response.body ~= "" and json.decode(response.body) or {}
    return response, decoded
end

local function account(headers, address)
    return post(ACCOUNT, {email = OWNER, full_name = "Instance Owner", password = PASSWORD}, headers, address)
end

local function code(body)
    return type(body.details) == "table" and body.details.code or nil
end

-- refused asserts the account endpoint's local-proof refusal.
local function refused(response, body, label)
    test.eq(response.status_code, 403, label .. " " .. tostring(response.body))
    test.is_false(body.success, label)
    test.eq(code(body), "invalid_proof", label)
end

local function owners()
    return #query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})
end

local function remove_owner()
    for _, user in ipairs(query("SELECT user_id FROM app_users WHERE email = $1", {OWNER})) do
        assert(user_lifecycle_repo.delete_if_exists(user.user_id))
    end
    set_state("pending")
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
            remove_owner()
            assert(env.set(PUBLIC_API_URL, base()))
        end)

        test.it("serves the account form privately to a direct browser on a loopback-bound instance", function()
            bind("127.0.0.1:19131")
            local response = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
            test.eq(response.status_code, 200, response.body)
            test.is_true(response.body:find('data-mode="local"', 1, true) ~= nil, response.body)
            test.is_true(response.body:find('data-api="/setup"', 1, true) ~= nil, response.body)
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
            test.eq(header(response, "Cache-Control"), "no-store")
            test.eq(row().state, "sealed")
            test.eq(sign_in(), 200)
        end)

        test.it("refuses a local request when the setup server is exposed", function()
            bind("0.0.0.0:19131")
            local response, body = account()
            refused(response, body, "exposed")
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("answers a malformed account body as an invalid request", function()
            bind("127.0.0.1:19131")
            local response, err = http_client.post(base() .. ACCOUNT, {headers = json_headers(), body = "[1,", timeout = "10s"})
            assert(response, tostring(err))
            local body = json.decode(response.body)
            test.eq(response.status_code, 400, response.body)
            test.is_false(body.success)
            test.eq(body.kind, errors.INVALID)
            test.eq(code(body), "invalid_request")
            test.eq(owners(), 0)
        end)

        test.it("continues setup at the configured origin when opened through another loopback name", function()
            bind("127.0.0.1:19131")
            local next_port = tonumber(port()) + 1
            local configured = "http://localhost:" .. next_port
            assert(env.set(PUBLIC_API_URL, configured))
            -- The page answers with a redirect; the scope reaches only 127.0.0.1,
            -- so the client stops at the hop and names the Location it was sent.
            local scope = security.new_scope({assert(security.policy("app:loopback_ip_fetch"))})
            local page, err = funcs.new():with_scope(scope):call("app:fetch_page", base() .. "/setup")
            test.is_nil(page)
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            test.eq(err:details().url, configured .. "/setup")
            local response, body = account()
            refused(response, body, "other loopback name")
            test.eq(owners(), 0)
        end)

        test.it("tells the browser the account exists when its session cannot be issued", function()
            bind("127.0.0.1:19131")
            execute("ALTER TABLE kickside_user_sessions RENAME TO kickside_user_sessions_held")
            local response, body = account()
            execute("ALTER TABLE kickside_user_sessions_held RENAME TO kickside_user_sessions")
            test.eq(response.status_code, 201, response.body)
            test.is_false(body.success)
            test.eq(code(body), "account_created")
            test.is_nil(body.token)
            test.eq(owners(), 1)
            test.eq(row().state, "sealed")
        end)

        test.it("refuses a local request when PUBLIC_API_URL is not loopback", function()
            bind("127.0.0.1:19131")
            assert(env.set(PUBLIC_API_URL, "http://kickside.example.com"))
            local response, body = account()
            refused(response, body, "public url")
            test.eq(owners(), 0)
        end)

        test.it("refuses a local request that carries any proxy header, in any case and with any value", function()
            bind("127.0.0.1:19131")
            for _, name in ipairs({"Forwarded", "forwarded", "Via", "VIA", "X-Forwarded-For", "x-forwarded-host",
                "X-FORWARDED-PROTO", "X-Forwarded-Port", "X-Real-IP", "x-real-ip", "CF-Connecting-IP", "cf-connecting-ip"}) do
                for _, value in ipairs({"127.0.0.1", ""}) do
                    local response, body = account(json_headers({[name] = value}))
                    refused(response, body, name .. "=" .. value)
                end
            end
            test.eq(row().state, "pending")
            test.eq(owners(), 0)
        end)

        test.it("refuses a local request that is not application/json", function()
            bind("127.0.0.1:19131")
            for _, value in ipairs({"text/plain", "application/x-www-form-urlencoded", "multipart/form-data",
                "application/json; charset=utf-8", "text/json"}) do
                local response, body = account(json_headers({["Content-Type"] = value}))
                refused(response, body, value)
            end
            test.eq(owners(), 0)
        end)

        test.it("refuses a local request whose Origin is missing or different", function()
            bind("127.0.0.1:19131")
            for _, origin in ipairs({"null", "http://localhost:" .. port(), "https://127.0.0.1:" .. port(),
                "http://127.0.0.1", "http://127.0.0.1.:" .. port(), base() .. "/", "http://attacker.example"}) do
                local response, body = account(json_headers({["Origin"] = origin}))
                refused(response, body, origin)
            end
            local response, body = account({["Content-Type"] = "application/json"})
            refused(response, body, "no origin")
            test.eq(owners(), 0)
        end)

        test.it("admits Host and Origin only when they equal the configured origin after normalization", function()
            bind("127.0.0.1:19131")
            local p = port()
            -- Each case: PUBLIC_API_URL, the address the browser requests (its
            -- Host; the gateway address by default), its Origin, and whether
            -- creation succeeds.
            for _, case in ipairs({
                {url = "HTTP://127.0.0.1:" .. p .. "/", origin = "http://127.0.0.1:" .. p, created = true},
                {url = "http://127.0.0.1:" .. p, origin = "HTTP://127.0.0.1:" .. p, created = true},
                {url = "http://LocalHost:" .. p, at = "http://localhost:" .. p, origin = "http://localhost:" .. p, created = true},
                {url = "http://localhost:" .. p, at = "http://localhost.:" .. p, origin = "http://localhost.:" .. p, created = true},
                {url = "http://localhost.:" .. p, at = "http://localhost:" .. p, origin = "http://localhost:" .. p, created = true},
                {url = "http://localhost:" .. p, origin = "http://localhost:" .. p},
                {url = "http://localhost:" .. p, at = "http://localhost:" .. p, origin = "http://127.0.0.1:" .. p},
                {url = "http://127.0.0.1", origin = "http://127.0.0.1"},
                {url = "http://127.0.0.1:80", origin = "http://127.0.0.1"},
                {url = "http://127.0.0.1.:" .. p, origin = "http://127.0.0.1:" .. p},
                {url = "http://[::1]:" .. p, origin = "http://[::1]:" .. p},
            }) do
                assert(env.set(PUBLIC_API_URL, case.url))
                local label = case.url .. " " .. tostring(case.at) .. " " .. case.origin
                local response, body = account(json_headers({["Origin"] = case.origin}), case.at)
                if case.created then
                    test.eq(response.status_code, 200, label .. " " .. tostring(response.body))
                    test.is_true(body.success, label)
                    test.eq(owners(), 1, label)
                    remove_owner()
                else
                    refused(response, body, label)
                    test.eq(owners(), 0, label)
                end
            end
        end)

        test.it("refuses account creation once sealed and still serves the sealed page", function()
            set_state("sealed")
            for _, case in ipairs({{addr = "127.0.0.1:19131", code = "already_set_up"}, {addr = "0.0.0.0:19131", code = "invalid_proof"}}) do
                bind(case.addr)
                local page = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
                test.eq(page.status_code, 200)
                test.is_true(page.body:find('data-mode="sealed"', 1, true) ~= nil, page.body)
                local response, body = account()
                test.eq(response.status_code, 403, case.addr)
                test.is_false(body.success)
                test.eq(code(body), case.code, case.addr)
            end
            test.eq(owners(), 0)
            test.eq(row().state, "sealed")
        end)

        test.it("serves no setup endpoint once first-run is removed", function()
            bind("127.0.0.1:19131")
            local changes = assert(registry.snapshot()):changes()
            local removed = 0
            -- The harness suites import first-run libraries, which the registry
            -- keeps while they have dependents; a library serves no request.
            for _, namespace in ipairs(FIRST_RUN_NAMESPACES) do
                for _, entry in ipairs(assert(registry.find({[".ns"] = namespace}))) do
                    if entry.kind ~= "library.lua" then
                        changes:delete(entry.id)
                        removed = removed + 1
                    end
                end
            end
            test.is_true(removed > 0)
            assert(changes:apply())
            test.is_nil(registry.get("kickside.first-run.api:account.endpoint"))
            -- No first-run handler answers: the host's facade shell takes
            -- every route no endpoint owns.
            local response = account()
            test.is_nil(tostring(header(response, "Content-Type")):find("json", 1, true), response.body)
            test.is_nil(response.body:find("invalid_proof", 1, true))
            local page = assert(http_client.get(base() .. "/setup", {timeout = "10s"}))
            test.is_nil(page.body:find('id="setup-app"', 1, true), page.body)
            test.eq(row().state, "pending")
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
                local response, body = account()
                refused(response, body, addr)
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

        test.it("serves the wizard as a workspace page that the Finish setup splash opens", function()
            local page = assert(registry.get("kickside.first-run:wizard_page"))
            test.eq(page.meta.type, "view.page")
            test.eq(page.meta.mountRoute, "/setup/:part(.*)*")
            local splash = assert(registry.get("kickside.first-run:splash.setup"))
            test.eq(splash.meta.type, "ui.splash")
            test.eq(splash.meta.id, "first_run_setup")
            test.eq(splash.meta.presentation, "dialog")
            test.eq(splash.meta.priority, 100)
            test.eq(splash.meta.required_access[1], "kickside.first-run.api:recommendations.endpoint")
            local step = assert(registry.get("kickside.first-run:splash.setup.step.resume"))
            test.eq(step.meta.type, "ui.splash.step")
            test.eq(step.meta.splash, "first_run_setup")
            test.eq(step.meta.component_tag, "kickside-first-run-resume")
            local view = assert(registry.get("kickside.first-run:resume_view"))
            test.eq(view.meta.type, "view.component")
            test.eq(view.meta.tag_name, "kickside-first-run-resume")
            test.eq(view.meta.entry_point, "resume.js")
            local response = assert(http_client.get(base() .. "/kickside-first-run/wizard/index.html", {timeout = "10s"}))
            test.eq(response.status_code, 200)
            test.is_true(response.body:find('data-role="@wippy/scripts"', 1, true) ~= nil, response.body)
        end)
    end)
end)}
