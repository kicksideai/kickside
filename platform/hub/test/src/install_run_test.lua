-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local env = require("env")
local json = require("json")
local http_client = require("http_client")
local http_address = require("http_address")
local process = require("process")
local security = require("security")
local time = require("time")
local channel = require("channel")
local state = require("state")
local installer = require("installer")
local launch = require("launch")
local fixture = require("fixture")

local KEY = "install_run"
local ADMIN = "install-run-admin"
local SELECTION = "kickside.hub.first_boot:install_modules"

local function token(policies: { string }): string
    local store = assert(security.token_store("app:tokens"))
    local list = {}
    for _, id in ipairs(policies) do list[#list + 1] = assert(security.policy(id)) end
    local scope = assert(security.new_scope(list))
    return assert(store:create(security.new_actor(ADMIN, {}), scope, { expiration = "5m" }))
end

local function call(method: string, body: unknown?, policies: { string }?): (number, table)
    local url = assert(http_address.url("app:gateway")) .. "/api/hub/install-run"
    local headers = { Authorization = "Bearer " .. token(policies or { "app:admin" }), ["Content-Type"] = "application/json" }
    local response, err
    if method == "GET" then
        response, err = http_client.get(url, { timeout = "10s", headers = headers })
    else
        local payload: string
        if type(body) == "string" then payload = body :: string else payload = assert(json.encode(body)) end
        response, err = http_client.post(url, { timeout = "10s", headers = headers, body = payload })
    end
    assert(response, tostring(err))
    local decoded = assert(json.decode(response.body)) :: table
    return response.status_code, decoded
end

local function start(components: { string }, policies: { string }?): (number, table)
    local modules = {}
    for index, component in ipairs(components) do modules[index] = { component = component } end
    local status, answer = call("POST", { modules = modules }, policies)
    return status, answer
end

local function record(): (table, number)
    local value, revision, err = state.read(KEY)
    assert(value, tostring(err))
    return value, revision or 0
end

local function put(value: table, revision: number?, key: string?)
    local ok, _, err = state.write(value, revision, key)
    assert(ok, tostring(err))
end

local function wait_until(check: () -> boolean, what: string)
    local deadline = time.now():unix() + 40
    while not check() do
        test.is_true(time.now():unix() < deadline, "timed out waiting: " .. what)
        time.sleep("50ms")
    end
end

-- settled waits until no worker runs and the record holds a final state, and answers GET's view.
local function settled(): table
    local view: table = {}
    wait_until(function()
        local status
        status, view = call("GET")
        return status == 200 and view.status ~= "running" and view.active == false
    end, "the run settles")
    return view
end

local function item(view: table, component: string): table
    for _, row in ipairs(view.modules or {}) do
        if row.component == component then return row end
    end
    error("no module " .. component .. " in the run")
end

local function steps(name: string, component: string?): { table }
    local out = {}
    for _, entry in ipairs(fixture.log()) do
        if entry.step == name and (component == nil or entry.component == component) then out[#out + 1] = entry end
    end
    return out
end

local function reset()
    wait_until(function() return not launch.active() end, "no worker runs")
    fixture.reset()
    local _, revision = state.read(KEY)
    put({}, revision, KEY)
end

local function define_tests()
    test.describe("module install runs", function()
        test.before_each(reset)

        test.it("refuses an invalid request and writes nothing", function()
            local _, before = record()
            local many = {}
            for index = 1, 21 do many[index] = "fixture/m" .. index end
            local oversized = assert(json.encode({ modules = { { component = "fixture/ok",
                parameters = { { name = "fixture.ok:blob", value = string.rep("x", 17000) } } } } }))
            for _, body in ipairs({
                { modules = {} },
                { modules = (function() local rows = {} for i, c in ipairs(many) do rows[i] = { component = c } end return rows end)() },
                { modules = { { component = "not-a-module" } } },
                { modules = { { component = "Fixture/OK" }, { component = "fixture/ok" } } },
                { modules = { { component = "fixture/ok", version = 7 } } },
                oversized,
                "not json",
            }) do
                local status, answer = call("POST", body)
                test.eq(status, 400)
                test.eq(answer.code, "INVALID_REQUEST")
            end
            local _, after = record()
            test.eq(after, before)
            test.eq(#fixture.log(), 0)
        end)

        test.it("answers 202 and records every module's outcome as data", function()
            local status, answer = start({ "fixture/ok", "fixture/fails", "fixture/needs-setting", "fixture/present" })
            test.eq(status, 202)
            test.not_nil(answer.id)
            local view = settled()
            test.eq(view.id, answer.id)
            test.eq(view.status, "failed")
            test.eq(view.requested_by, ADMIN)
            test.eq(item(view, "fixture/ok").status, "installed")
            local failed = item(view, "fixture/fails")
            test.eq(failed.status, "failed")
            test.eq(failed.code, "MIGRATIONS_FAILED")
            test.eq(failed.detail, "migration 0001_create raised: boom")
            local blocked = item(view, "fixture/needs-setting")
            test.eq(blocked.status, "failed")
            test.eq(blocked.code, "REQUIREMENTS_MISSING")
            test.eq(blocked.missing[1], fixture.NEEDS_SETTING)
            test.eq(item(view, "fixture/present").status, "installed")
            test.eq(#steps("install", "fixture/present"), 0)
            test.eq(#steps("install", "fixture/needs-setting"), 0)
            -- Each step is recorded before the next: the intent before Keeper installs, the outcome before the next module.
            test.eq(steps("install", "fixture/ok")[1].recorded, "installing")
            test.eq(steps("plan", "fixture/fails")[1].recorded, "pending")
            local stored = record()
            for _, row in ipairs(stored.modules) do test.is_nil(row.request) end
            test.eq(steps("install", "fixture/ok")[1].actor, ADMIN)
        end)

        test.it("keeps running after the starting request ended and refuses a second run meanwhile", function()
            local status, answer = start({ "fixture/hold", "fixture/ok" })
            test.eq(status, 202)
            -- The worker records the install intent before it calls Keeper, then holds there.
            wait_until(function() return #steps("held", "fixture/hold") > 0 end, "the worker reaches the held install")
            local _, running = call("GET")
            test.eq(running.status, "running")
            test.is_true(running.active)
            test.not_nil(process.registry.lookup(launch.NAME, process.registry.CONSISTENT),
                "install run worker registers on the CONSISTENT plane")
            test.is_nil(process.registry.lookup(launch.NAME, process.registry.LOCAL),
                "install run worker does not register on the LOCAL plane")
            test.eq(steps("held", "fixture/hold")[1].recorded, "installing")
            local held, before = record()
            local second, refused = start({ "fixture/present" })
            test.eq(second, 409)
            test.eq(refused.code, "INSTALL_RUN_ACTIVE")
            local still, after = record()
            test.eq(still.id, held.id)
            test.eq(after, before)
            fixture.switch("release", true)
            local view = settled()
            test.eq(view.id, answer.id)
            test.eq(view.status, "completed")
            test.eq(item(view, "fixture/hold").status, "installed")
            test.eq(item(view, "fixture/ok").status, "installed")
        end)

        test.it("reads the run without writing", function()
            start({ "fixture/ok" })
            settled()
            local _, before = record()
            call("GET")
            call("GET")
            local _, after = record()
            test.eq(after, before)
        end)

        test.it("refuses a request without a session", function()
            local url = assert(http_address.url("app:gateway")) .. "/api/hub/install-run"
            local response = assert(http_client.get(url, { timeout = "10s" }))
            test.eq(response.status_code, 401)
            test.eq(#fixture.log(), 0)
        end)

        test.it("grants what a run needs through the policies the admin scope carries", function()
            local policies = {}
            for _, name in ipairs({ "install_run_endpoint_access", "worker_spawn", "worker_host", "worker_name",
                "worker_started", "run_reads" }) do
                policies[#policies + 1] = assert(security.policy("kickside.hub.install_run:" .. name))
            end
            local scope = assert(security.new_scope(policies))
            local actor = security.new_actor(ADMIN, {})
            for _, grant in ipairs({
                { "access", "kickside.hub.install_run:start.endpoint" },
                { "access", "kickside.hub.install_run:status.endpoint" },
                { "process.spawn", "kickside.hub.install_run:worker" },
                { "process.host", "app:processes" },
                { "process.registry.register.consistent", "kickside.hub.install_run" },
                { "registry.get", "kickside.hub.install_run:config" },
                { "env.get", "kickside.hub.first_boot:install_modules" },
                { "funcs.call", "kickside.hub.first_boot:setup_disabled" },
            }) do
                test.eq(scope:evaluate(actor, grant[1], grant[2]), "allow", grant[1] .. " " .. grant[2])
            end
            test.eq(scope:evaluate(actor, "process.spawn", "kickside.hub.first_boot:process"), "undefined")
        end)

        test.it("refuses members and roles that may only finish required setup", function()
            local member, refused = start({ "fixture/ok" }, {})
            test.eq(member, 403)
            test.eq(refused.code, "FORBIDDEN")
            local setup_only = start({ "fixture/ok" }, { "kickside.hub.instruments:required_setup_endpoint_access" })
            test.eq(setup_only, 403)
            test.eq(call("GET", nil, {}), 403)
            test.eq(#fixture.log(), 0)
        end)

        test.it("passes the module's settings to the plan and keeps them for a retry that names none", function()
            local parameters = { { name = "fixture.fails:mode", value = "fast" } }
            test.eq(call("POST", { modules = { { component = "fixture/fails", version = "1.0.0", parameters = parameters } } }), 202)
            settled()
            test.eq(steps("plan", "fixture/fails")[1].parameters[1].value, "fast")
            test.eq(steps("plan", "fixture/fails")[1].version, "1.0.0")
            test.eq(start({ "fixture/fails" }), 202)
            settled()
            local retried = steps("plan", "fixture/fails")[2]
            test.eq(retried.parameters[1].name, "fixture.fails:mode")
            test.eq(retried.version, "1.0.0")
        end)

        test.it("resumes an installed module at its required setup on retry", function()
            test.eq(start({ "fixture/setup" }), 202)
            local first = settled()
            test.eq(item(first, "fixture/setup").status, "failed")
            test.eq(item(first, "fixture/setup").detail, "the provider refused the setup")
            fixture.switch("setup_accept", true)
            test.eq(start({ "fixture/setup" }), 202)
            local retried = settled()
            test.eq(retried.status, "completed")
            test.eq(item(retried, "fixture/setup").status, "installed")
            test.eq(#steps("install", "fixture/setup"), 1)
            test.eq(#steps("plan", "fixture/setup"), 1)
        end)

        test.it("fails a module whose plan stays temporarily unavailable after three passes", function()
            test.eq(start({ "fixture/flaky-plan", "fixture/ok" }), 202)
            local view = settled()
            local flaky = item(view, "fixture/flaky-plan")
            test.eq(flaky.status, "failed")
            test.eq(flaky.code, "INSTALL_PLAN_FAILED")
            test.eq(flaky.detail, "the hub is unreachable")
            test.eq(#steps("plan", "fixture/flaky-plan"), 3)
            test.eq(item(view, "fixture/ok").status, "installed")
        end)

        test.it("resumes a run left running without a worker when an administrator starts again", function()
            local _, revision = record()
            put({ id = "interrupted", requested_by = ADMIN, status = "running", modules = {
                { component = "fixture/present", status = "installing", descriptors = { fixture.DESCRIPTOR }, attempts = 1 },
                { component = "fixture/ok", status = "installing", descriptors = {}, attempts = 1 },
                { component = "fixture/later", status = "pending" },
            } }, revision, KEY)
            fixture.switch("setup_accept", true)
            local _, before = call("GET")
            test.is_false(before.active)
            local status, answer = start({ "fixture/other" })
            test.eq(status, 409)
            test.eq(answer.code, "INSTALL_RUN_ACTIVE")
            test.is_true(answer.resumed)
            local view = settled()
            test.eq(view.id, "interrupted")
            test.eq(view.status, "completed")
            test.eq(#steps("install", "fixture/present"), 0)
            test.eq(steps("setup")[#steps("setup")].action, "status")
            test.eq(#steps("setup"), 3)
            test.eq(#steps("install", "fixture/ok"), 1)
            test.eq(#steps("install", "fixture/other"), 0)
        end)

        test.it("resumes a running run from the first-boot service after a restart", function()
            local _, revision = record()
            put({ id = "restarted", requested_by = ADMIN, status = "running", modules = {
                { component = "fixture/ok", status = "installing", descriptors = {}, attempts = 1 },
            } }, revision, KEY)
            local events = process.events()
            local service = assert(process.spawn_monitored("app:install_run_first_boot_process", "app:processes"))
            local exited = false
            local deadline = time.after("30s")
            while not exited do
                local selected = channel.select({ events:case_receive(), deadline:case_receive() })
                test.neq(selected.channel, deadline, "the first-boot service exits")
                local event = selected.value
                if event.kind == process.event.EXIT and event.from == service then
                    test.is_nil(event.result and event.result.error)
                    exited = true
                end
            end
            local view = settled()
            test.eq(view.id, "restarted")
            test.eq(view.status, "completed")
            test.eq(item(view, "fixture/ok").status, "installed")
        end)

        test.it("settles the run with the error when the worker cannot go on", function()
            local _, revision = record()
            put({ id = "broken", requested_by = ADMIN, status = "running", modules = {
                { component = "fixture/write-fails", status = "pending" },
                { component = "fixture/ok", status = "pending" },
            } }, revision, KEY)
            assert(process.spawn("app:install_run_failing_worker", "app:processes", "broken"))
            local view = settled()
            test.eq(view.status, "failed")
            for _, component in ipairs({ "fixture/write-fails", "fixture/ok" }) do
                test.eq(item(view, component).code, "RUN_INTERRUPTED")
                test.eq(item(view, component).detail, "the settings disk is full")
            end
        end)

        test.it("never writes over a record another run replaced", function()
            test.eq(start({ "fixture/replaced", "fixture/ok" }), 202)
            wait_until(function() return not launch.active() and #steps("plan", "fixture/replaced") > 0 end, "the worker exits")
            local stored = record()
            test.eq(stored.id, "another-run")
            test.eq(stored.status, "completed")
            test.eq(#steps("plan", "fixture/ok"), 0)

            local _, before = record()
            assert(process.spawn("kickside.hub.install_run:worker", "app:processes", "not-this-run"))
            time.sleep("300ms")
            wait_until(function() return not launch.active() end, "the stale worker exits")
            local _, after = record()
            test.eq(after, before)
        end)

        test.it("answers 503 and records the failure when the worker cannot start", function()
            local status, answer = start({ "fixture/ok" }, { "app:admin", "app:install_run_spawn_denied" })
            test.eq(status, 503)
            test.eq(answer.code, "INSTALLER_UNAVAILABLE")
            local view = settled()
            test.eq(view.status, "failed")
            test.eq(item(view, "fixture/ok").code, "INSTALLER_UNAVAILABLE")
            test.eq(#fixture.log(), 0)
        end)

        test.it("keeps only the latest run, without request data once Keeper installed a module", function()
            test.eq(call("POST", { modules = {
                { component = "fixture/ok", parameters = { { name = "fixture.ok:mode", value = "fast" } } },
                { component = "fixture/fails", parameters = { { name = "fixture.fails:mode", value = "slow" } } },
            } }), 202)
            settled()
            local first = record()
            for _, row in ipairs(first.modules) do
                if row.component == "fixture/ok" then test.is_nil(row.request) else test.not_nil(row.request) end
            end
            test.eq(start({ "fixture/present" }), 202)
            settled()
            local latest = record()
            test.eq(#latest.modules, 1)
            test.eq(latest.modules[1].component, "fixture/present")
            test.neq(latest.id, first.id)
            test.is_true(#assert(json.encode(latest)) < 2048)
        end)
    end)

    test.describe("module install runs while first boot installs", function()
        local first_boot: table? = nil
        test.before_each(function()
            reset()
            first_boot = state.read()
        end)
        test.after_each(function()
            assert(env.set(SELECTION, ""))
            local _, revision = state.read()
            put(first_boot or {}, revision)
        end)

        test.it("waits for first boot only while it is still installing its modules", function()
            assert(env.set(SELECTION, "acme/crm"))
            local _, revision = state.read()
            put({}, revision)
            local busy, answer = start({ "fixture/ok" })
            test.eq(busy, 409)
            test.eq(answer.code, "INSTALL_RUN_ACTIVE")
            test.eq(#fixture.log(), 0)
            local _, current = state.read()
            put({ source = "acme/crm", status = "failed", retryable = false, modules = {
                { component = "acme/crm", status = "failed", code = "INSTALL_PLAN_FAILED" } } }, current)
            test.eq(start({ "fixture/ok" }), 202)
            test.eq(settled().status, "completed")
        end)
    end)

    test.describe("requested run rules in the installer", function()
        test.it("stays running while a module is open even when another failed", function()
            local writes = {}
            local deps: installer.Dependencies = {
                env_modules = function(): (unknown, unknown?) return nil, nil end,
                read_state = function(): (table?, unknown?) return {}, nil end,
                write_state = function(value: installer.Run): (boolean, unknown?)
                    writes[#writes + 1] = { status = value.status, first = value.modules[1].status, second = value.modules[2].status }
                    return true, nil
                end,
                installed = function(): ({ [string]: boolean }?, unknown?) return {}, nil end,
                plan = function(args: table): (installer.Plan?, unknown?)
                    if args.component == "acme/bad" then return nil, errors.new({ kind = errors.NOT_FOUND, message = "no such module" }) end
                    return { requirements = {}, applicable = true, install_payload = { component = args.component } }, nil
                end,
                install = function(args: table): (installer.InstallResult?, unknown?)
                    return { operation_id = "keeper:1", dependency = { component = args.component }, plan = { requirements = {} } }, nil
                end,
                setup = function(): (installer.SetupResult?, unknown?, unknown?) return nil, nil, nil end,
                now = function(): number return 1000 end,
                requested = true,
            }
            local run: installer.Run = { id = "r", status = "running", modules = {
                installer.request_item("acme/bad", nil, nil), installer.request_item("acme/good", nil, nil) } }
            local result = assert(installer.pass(deps, run))
            test.eq(result.status, "failed")
            test.eq(writes[1].first, "failed")
            test.eq(writes[1].status, "running")
            test.eq(writes[#writes].status, "failed")
            test.eq(result.modules[1].detail, "no such module")
            test.eq(result.modules[2].status, "installed")
        end)

        test.it("checks an install that has no receipt yet once, when the worker takes the run over", function()
            local run: installer.Run = { id = "r", status = "running", modules = {
                { component = "acme/a", status = "installing" },
                { component = "acme/b", status = "installing", operation_id = "keeper:b", descriptors = {} },
                { component = "acme/c", status = "failed", code = "INSTALL_UNCERTAIN" },
            } }
            test.is_true(installer.normalize(run))
            test.eq(run.modules[1].code, "INSTALL_INTERRUPTED")
            test.is_nil(run.modules[2].code)
            test.eq(run.modules[3].status, "failed")
            test.is_false(installer.normalize(run))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
