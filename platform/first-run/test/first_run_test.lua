-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local trigger_reconcile = require("trigger_reconcile")
local env = require("env")
local funcs = require("funcs")
local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local sql = require("sql")
local http_address = require("http_address")

local LISTENER = "app:setup_listener"
local ADMIN_MIGRATION = "kickside.users.migrations:02_init_admin_user"
local SEAL_MIGRATION = "kickside.users.migrations:22_seal_pending_bootstrap"
local ADMIN_ENV = {
    ["kickside.users.env:admin_init_enabled"] = "true",
    ["kickside.users.env:default_admin_email"] = "quickstart-admin@example.test",
    ["kickside.users.env:default_admin_password"] = "strong-quickstart-password",
}
-- Wippy Views declares PUBLIC_API_URL in the host env store, as in the application.
local PUBLIC_API_URL = "wippy.views:public_api_url"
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

-- banner reads the startup banner Users prints once per start.
local function banner()
    return assert(funcs.call("kickside.users:startup_banner"))
end

local function row()
    return query("SELECT * FROM app_bootstrap WHERE id = 1")[1]
end

local function set_state(state)
    execute("UPDATE app_bootstrap SET state = $1, claim = NULL WHERE id = 1", {state})
end

-- claim records how Users set up the administrator on this instance.
local function claim(how)
    execute("UPDATE app_bootstrap SET claim = $1 WHERE id = 1", {how})
end

local function base()
    return assert(http_address.url("app:gateway"))
end

local function port()
    return assert(base():match(":(%d+)$"))
end

-- The scope projection applies its own registry commits; a snapshot is taken after it has settled.
local function bind(addr)
    test.not_nil((trigger_reconcile.trigger()))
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


local function setup_open()
    local open, err = funcs.call("kickside.first-run:setup_open")
    test.is_nil(err)
    return open
end

local function page(path)
    return assert(http_client.get(base() .. (path or "/setup"), {timeout = "10s"}))
end

local function check_redirects_home()
    for _, path in ipairs({"/setup", "/setup/continue", "/kickside-first-run/wizard/index.html", "/kickside-first-run/wizard/"}) do
        local response = page(path)
        test.eq(response.url, base() .. "/", path)
        test.eq(response.status_code, 200, path)
        test.is_nil((response.body:find('id="setup-app"', 1, true)), path)
    end
end

return {run = test.run_cases(function()
    test.describe("first-run setup", function()
        local original
        local admin_env = {}

        test.before_each(function()
            original = assert(registry.current_version())
            set_state("pending")
            assert(env.set(PUBLIC_API_URL, base()))
        end)

        test.after_each(function()
            if registry.current_version() ~= original then assert(registry.apply_version(original)) end
            for key, value in pairs(admin_env) do assert(env.set(key, value)) end
            admin_env = {}
            execute("DELETE FROM app_users WHERE email = $1", {ADMIN_ENV["kickside.users.env:default_admin_email"]})
            set_state("pending")
            assert(env.set(PUBLIC_API_URL, base()))
        end)

        test.it("serves the same private page shell in every bootstrap state and bind", function()
            for _, case in ipairs({
                {state = "pending", addr = "127.0.0.1:19131", url = base()},
                {state = "pending", addr = "0.0.0.0:19131", url = base()},
                {state = "pending", addr = "127.0.0.1:19131", url = "http://localhost:" .. port()},
                {state = "sealed", claim = "local", addr = "127.0.0.1:19131", url = base()},
            }) do
                set_state(case.state)
                if case.claim then claim(case.claim) end
                bind(case.addr)
                assert(env.set(PUBLIC_API_URL, case.url))
                local label = case.state .. " " .. case.addr .. " " .. case.url
                test.is_true(setup_open(), label)
                local response = page()
                test.eq(response.status_code, 200, label .. " " .. response.body)
                test.is_true(response.body:find('<div id="setup-app"></div>', 1, true) ~= nil, label)
                test.is_true(response.body:find('src="/kickside-first-run/setup.js"', 1, true) ~= nil, label)
                test.is_nil(response.body:find("data-mode", 1, true), label)
                test.eq(header(response, "Cache-Control"), "no-store")
                test.eq(header(response, "Referrer-Policy"), "no-referrer")
                test.is_true(header(response, "Content-Security-Policy"):find("script-src 'self' 'nonce-", 1, true) ~= nil)
            end
            test.eq(row().state, "sealed")
        end)

        test.it("redirects every setup document home on an established instance", function()
            -- Users keeps no claim for a database that already held its
            -- administrator: first-run is inert there.
            set_state("sealed")
            check_redirects_home()
            test.is_false(setup_open())
            claim("local")
            test.is_true(setup_open())
            test.is_true(page().body:find('id="setup-app"', 1, true) ~= nil)
            local continuation = page("/setup/continue")
            test.eq(continuation.url, base() .. "/setup/continue")
            test.eq(continuation.status_code, 200, continuation.body)
            test.not_nil(continuation.body)
            local document = page("/kickside-first-run/wizard/index.html")
            test.eq(document.url, base() .. "/kickside-first-run/wizard/index.html")
            test.eq(document.status_code, 200, document.body)
            test.not_nil(document.body)
            set_state("pending")
            test.is_true(setup_open())
        end)

        test.it("keeps setup closed even before a legacy provisioned claim is cleared", function()
            set_state("sealed")
            claim("provisioned")
            test.is_false(setup_open())
            check_redirects_home()
        end)

        test.it("binds its host requirements to the application's routers and server by default", function()
            for id, default in pairs({
                ["kickside.first-run:web_router"] = "app:web",
                ["kickside.first-run:api_router"] = "app:api",
                ["kickside.first-run:ui_server"] = "app:gateway",
            }) do
                test.eq(assert(registry.get(id)).data.default, default, id)
            end
        end)

        test.it("exposes account creation through Users' endpoint alone", function()
            local found = {}
            for _, entry in ipairs(assert(registry.find({[".kind"] = "http.endpoint"}))) do
                local data = entry.data or {}
                if tostring(data.method):upper() == "POST" and tostring(data.path):match("setup/account$") then
                    found[#found + 1] = entry.id
                end
            end
            test.eq(table.concat(found, ","), "kickside.users.api:setup_account.endpoint")
        end)

        test.it("seals stored pending bootstrap when first-run is added to an established install", function()
            bind("127.0.0.1:19131")
            local installed = assert(registry.current_version())
            local changes = assert(registry.snapshot()):changes()
            changes:delete("app:dep.kickside.first-run")
            -- Detach harness consumers so the registry can remove their First Run imports.
            changes:delete("app:recommendations_test")
            local removed = 0
            for _, namespace in ipairs(FIRST_RUN_NAMESPACES) do
                for _, entry in ipairs(assert(registry.find({[".ns"] = namespace}))) do
                    changes:delete(entry.id)
                    removed = removed + 1
                end
            end
            test.is_true(removed > 0)
            assert(changes:apply())
            test.is_nil((registry.get("kickside.first-run.api:page.endpoint")))
            -- No first-run handler answers: the host's facade shell takes
            -- every route no endpoint owns.
            test.is_nil((page().body:find('id="setup-app"', 1, true)))
            -- Migration 20 is already recorded, as on a fresh 0.2.86 that
            -- resolved Users 0.2.43 before the app acquired first-run.
            for key, value in pairs(ADMIN_ENV) do
                admin_env[key] = env.get(key) or ""
                assert(env.set(key, value))
            end
            execute("DELETE FROM _migrations WHERE id = $1", {ADMIN_MIGRATION})
            local provision = assert(funcs.call(ADMIN_MIGRATION, {database_id = "app:db", id = ADMIN_MIGRATION, direction = "up"}))
            test.eq(provision.failed, 0, tostring(provision.error))
            local admins = query("SELECT user_id FROM app_users WHERE email = $1", {ADMIN_ENV["kickside.users.env:default_admin_email"]})
            test.eq(#admins, 1)
            test.eq(row().state, "sealed")
            test.is_nil(row().claim)

            -- Reproduce the persisted pending state left by earlier Users releases.
            set_state("pending")
            execute("DELETE FROM _migrations WHERE id = $1", {SEAL_MIGRATION})
            local upgrade, upgrade_err = funcs.call(SEAL_MIGRATION, {database_id = "app:db", id = SEAL_MIGRATION, direction = "up"})
            test.is_nil(upgrade_err)
            test.eq(upgrade.failed, 0, tostring(upgrade.error))
            test.eq(query("SELECT user_id FROM app_users WHERE email = $1",
                {ADMIN_ENV["kickside.users.env:default_admin_email"]})[1].user_id, admins[1].user_id)
            assert(registry.apply_version(installed))
            test.not_nil((registry.get("kickside.first-run.api:page.endpoint")))
            local splash = assert(registry.get("kickside.first-run:splash.setup"))
            test.not_nil((banner().text:find("next: sign in", 1, true)))
            local eligible, err = funcs.call(splash.meta.eligibility)
            test.is_nil(err)
            test.is_false(eligible)
            test.eq(row().state, "sealed")
            test.is_nil(row().claim)
            check_redirects_home()
            local login = assert(http_client.post(base() .. "/api/public/user/token", {
                headers = {["Content-Type"] = "application/json"},
                body = json.encode({
                    email = ADMIN_ENV["kickside.users.env:default_admin_email"],
                    password = ADMIN_ENV["kickside.users.env:default_admin_password"],
                }),
                timeout = "10s",
            }))
            test.eq(login.status_code, 200, login.body)
            test.is_true(json.decode(login.body).security.is_admin)
        end)

        test.it("writes the startup banner for every state without changing the bootstrap row", function()
            bind("127.0.0.1:19131")
            local result = banner()
            test.not_nil((result.text:find("^KickSide is ")))
            test.eq(row().state, "pending")

            bind("0.0.0.0:19131")
            result = banner()
            test.not_nil((result.text:find("Browser setup requires a direct connection", 1, true)))
            test.eq(row().state, "pending")

            set_state("sealed")
            result = banner()
            test.not_nil((result.text:find("next: sign in", 1, true)))
            test.eq(row().state, "sealed")
        end)

        test.it("reports boot failure when bootstrap status cannot be read", function()
            local entry = assert(registry.get("kickside.users:setup_config"))
            local changes = assert(registry.snapshot()):changes()
            entry.meta.server = "app:missing_setup_listener"
            changes:update({id = entry.id, kind = entry.kind, meta = entry.meta})
            assert(changes:apply())

            local result, err = funcs.call("kickside.users:startup_banner")
            test.is_nil(result)
            test.not_nil(err)
        end)

        test.it("boots and serves setup without PUBLIC_API_URL", function()
            assert(env.set(PUBLIC_API_URL, ""))
            for _, addr in ipairs({"127.0.0.1:19131", "0.0.0.0:19131"}) do
                bind(addr)
                test.not_nil(banner().text)
                test.eq(page().status_code, 200)
            end
            test.eq(row().state, "pending")
        end)

        test.it("leaves the application PUBLIC_API_URL lookup intact", function()
            assert(env.set(PUBLIC_API_URL, "http://localhost:18080"))
            test.eq(assert(funcs.call("app:app_public_url")), "http://localhost:18080")
            test.not_nil((banner().text:find("http://localhost:18080", 1, true)))
            test.eq(assert(funcs.call("app:app_public_url")), "http://localhost:18080")
        end)

        test.it("contributes nothing to the navigation and stores the setup progress in the workspace", function()
            for _, entry in ipairs(assert(registry.find({[".ns"] = "kickside.first-run"}))) do
                test.neq(entry.kind, "contract.binding", entry.id)
                test.is_nil(tostring(entry.meta and entry.meta.type):find("ui.nav", 1, true), entry.id)
            end
            test.is_nil((registry.get("kickside.first-run:splash.running")))
            local setting = assert(registry.get("kickside.first-run:setting.modules_reviewed"))
            test.eq(setting.meta.type, "kickside.settings:definition")
            test.eq(setting.data.namespace, "kickside.first-run")
            test.eq(setting.data.key, "modules_reviewed")
            test.eq(setting.data.value_type, "bool")
            test.eq(setting.data.read_access, "admin")
        end)

        test.it("serves the checklist as a workspace page that the Finish setup splash opens", function()
            local wizard = assert(registry.get("kickside.first-run:wizard_page"))
            test.eq(wizard.meta.type, "view.page")
            test.eq(wizard.meta.mountRoute, "/setup/:part(.*)*")
            local splash = assert(registry.get("kickside.first-run:splash.setup"))
            test.eq(splash.meta.type, "ui.splash")
            test.eq(splash.meta.id, "first_run_setup")
            test.eq(splash.meta.presentation, "dialog")
            test.eq(splash.meta.priority, 100)
            test.eq(splash.meta.audience, "admin")
            test.eq(splash.meta.dismissal, "sign_in")
            test.eq(splash.meta.required_access[1], "kickside.first-run.api:recommendations.endpoint")
            test.eq(splash.meta.eligibility, "kickside.first-run:setup_open")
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
