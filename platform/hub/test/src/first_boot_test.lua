-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local installer = require("installer")
local env = require("env")
local funcs = require("funcs")
local http_client = require("http_client")
local json = require("json")
local security = require("security")
local state = require("state")
local sql = require("sql")
local channel = require("channel")
local process = require("process")
local retry_fixture = require("retry_fixture")
local hub_service = require("hub_service")
local http_address = require("http_address")
local time = require("time")
local workspace_setup = require("workspace_setup")

local SELECTION = "kickside.hub.first_boot:install_modules"

local function read_first_boot(): (table?, unknown?)
    local value, _, err = state.read()
    return value, err
end

local function write_first_boot(value: table): (boolean, unknown?)
    local ok, _, err = state.write(value)
    return ok, err
end

local function put(value: table)
    local ok, _, err = state.write(value)
    assert(ok, tostring(err))
end

-- Completes a fixture plan the way Keeper's planner does: applicability
-- follows the blocked rows and the install payload carries the planned target.
local function keeper_plan(fixture: table, args: table): installer.Plan
    local plan = {}
    for key, value in pairs(fixture) do plan[key] = value end
    if plan.applicable == nil then
        local applicable = #(plan.missing_requirements or {}) == 0
        for _, requirement in pairs(plan.requirements or {}) do
            if type(requirement) == "table" and (requirement.missing or requirement.invalid) then applicable = false end
        end
        plan.applicable = applicable
    end
    if plan.install_payload == nil then
        plan.install_payload = { component = args.component,
            migration_policy = args.run_migrations == false and "none" or "up" }
    end
    return plan :: installer.Plan
end

local function fake(options)
    local calls = { plan = {}, install = {}, install_args = {}, setup = {}, writes = {} }
    local setup_ready = options.setup_ready == true
    local function snapshot(value: table): table
        local encoded = assert(json.encode(value))
        return assert(json.decode(encoded)) :: table
    end
    local deps: installer.Dependencies = {
        env_modules = function(): (unknown, unknown?) return options.env, options.env_error end,
        read_state = function(): (table?, unknown?)
            if options.read_error then return nil, options.read_error end
            return snapshot(options.state or {})
        end,
        write_state = function(value: installer.Run): (boolean, unknown?)
            if options.write_error then
                local err = options.write_error(value)
                if err then return false, err end
            end
            options.state = snapshot(value :: table)
            calls.writes[#calls.writes + 1] = options.state
            return true
        end,
        installed = function(): ({ [string]: boolean }?, unknown?) return options.installed or {} end,
        plan = function(args: table): (installer.Plan?, unknown?)
            local component = args.component
            calls.plan[#calls.plan + 1] = component
            local err = (options.plan_errors or {})[component]
            if err then return nil, err end
            return keeper_plan((options.plans or {})[component] or { requirements = {} }, args)
        end,
        install = function(args: table): (installer.InstallResult?, unknown?)
            local component = args.component
            calls.install[#calls.install + 1] = component
            calls.install_args[#calls.install_args + 1] = args
            if (options.install_errors or {})[component] then
                return nil, options.install_errors[component]
            end
            if options.install_reply then
                local receipt, err = options.install_reply(component)
                return receipt :: installer.InstallResult?, err
            end
            return { operation_id = "keeper:" .. component,
                dependency = { component = component, version = "1.2.3" },
                plan = (options.applied_plans or {})[component] or
                    (options.plans or {})[component] or { requirements = {} } }
        end,
        setup = function(descriptor: string, action: string): (installer.SetupResult?, unknown?, unknown?)
            calls.setup[#calls.setup + 1] = descriptor .. ":" .. action
            if options.setup_reply then return options.setup_reply(descriptor, action) end
            if action == "apply" then setup_ready = not options.setup_pending end
            if action == "apply" and options.setup_pending then
                return { success = true, ready = false, status = "building" }
            end
            if not setup_ready then return { success = true, ready = false, status = "pending" } end
            return { success = true, ready = true, status = "ready" }
        end,
        now = function(): number return options.now or 1000 end,
    }
    return deps, calls
end

local function define_tests()
    test.describe("first boot module install", function()
        test.it("installs first-run as a separate root only while Users has setup open", function()
            local component = "kickside/first-run"
            local open, present = true, false
            local calls = 0
            local payload = {component = component, run_migrations = true}
            local function needed() return open and not present end
            local function plan(args)
                calls = calls + 1
                test.eq(args.component, component)
                test.eq(args.run_migrations, true)
                return {applicable = true, install_payload = payload}
            end
            local function install(args)
                test.eq(args, payload)
                present = true
                -- The internal Keeper service returns a receipt. The HTTP wrapper adds success.
                return {operation_id = "first-run-install", dependency = {component = component}}
            end

            test.is_nil(workspace_setup.ensure(needed, plan, install))
            test.eq(calls, 1)
            test.is_true(present)
            test.is_nil(workspace_setup.ensure(needed, plan, install))
            test.eq(calls, 1)
            open, present = false, false
            test.is_nil(workspace_setup.ensure(needed, plan, install))
            test.eq(calls, 1)
            test.is_false(present)
        end)

        test.it("rejects invalid operation IDs, dry runs, and mismatched workspace setup receipts", function()
            local component = "kickside/first-run"
            local function needed() return true end
            local function plan()
                return {applicable = true, install_payload = {component = component}}
            end
            for _, receipt in ipairs({
                {success = true},
                {operation_id = "", dependency = {component = component}},
                {operation_id = "invalid id", dependency = {component = component}},
                {operation_id = "first-run-install", dependency = {component = "other/module"}},
                {operation_id = "first-run-install", dependency = {component = component}, dry_run = true},
                {operation_id = "first-run-install", dependency = {component = component}, success = false},
            }) do
                local err = workspace_setup.ensure(needed, plan, function() return receipt end)
                test.is_true(errors.is(err, errors.INTERNAL))
            end
        end)

        test.it("removes first-run once Users has closed setup, and only then", function()
            local component = "kickside/first-run"
            local ended, installed, calls = false, true, 0
            local function closed() return ended end
            local function root() return installed end
            local function uninstall(args)
                calls = calls + 1
                test.eq(args.component, component)
                installed = false
                return {operation_id = "first-run-uninstall", dependency = {component = component}}
            end

            test.is_nil(workspace_setup.remove(closed, root, uninstall))
            test.eq(calls, 0)
            test.is_true(installed)

            ended = true
            test.is_nil(workspace_setup.remove(closed, root, uninstall))
            test.eq(calls, 1)
            test.is_false(installed)

            test.is_nil(workspace_setup.remove(closed, root, uninstall))
            test.eq(calls, 1)
        end)

        test.it("removes nothing when the claim or the inventory cannot be read, and reports a refused removal", function()
            local unavailable = errors.new({kind = errors.UNAVAILABLE, message = "not readable"})
            local refused = errors.new({kind = errors.CONFLICT, message = "still required"})
            local function yes() return true end
            local function unreadable() return nil, unavailable end
            local function never() error("unexpected uninstall") end
            test.eq(workspace_setup.remove(unreadable, yes, never), unavailable)
            test.eq(workspace_setup.remove(yes, unreadable, never), unavailable)
            test.eq(workspace_setup.remove(yes, yes, function() return nil, refused end), refused)
        end)

        test.it("stops workspace setup ensure and remove before dispatching mutations when stopping", function()
            local component = "kickside/first-run"
            local stopping = false
            local installs, uninstalls = 0, 0
            local ensure_err = workspace_setup.ensure(
                function() return true end,
                function()
                    stopping = true
                    return { applicable = true, install_payload = { component = component } }
                end,
                function()
                    installs = installs + 1
                    return { operation_id = "first-run-install", dependency = { component = component } }
                end,
                function() return stopping end
            )
            test.is_true(errors.is(ensure_err, errors.CANCELED))
            test.eq(installs, 0)

            stopping = false
            local remove_err = workspace_setup.remove(
                function() return true end,
                function()
                    stopping = true
                    return true
                end,
                function()
                    uninstalls = uninstalls + 1
                    return { operation_id = "first-run-uninstall", dependency = { component = component } }
                end,
                function() return stopping end
            )
            test.is_true(errors.is(remove_err, errors.CANCELED))
            test.eq(uninstalls, 0)
        end)

        test.it("reads each bootstrap state as open, ended or not managed by this host", function()
            local cases = {
                {status = {state = "pending"}, open = true, ended = false},
                {status = {state = "sealed", claim = "local"}, open = true, ended = false},
                {status = {state = "sealed"}, open = false, ended = true},
                {status = {state = "sealed", claim = "other"}, open = false, ended = false},
                {status = assert(funcs.call("kickside.hub.first_boot:setup_disabled")), open = false, ended = false},
            }
            for _, case in ipairs(cases) do
                test.eq(workspace_setup.is_open(case.status), case.open, json.encode(case.status))
                test.eq(workspace_setup.is_ended(case.status), case.ended, json.encode(case.status))
            end
        end)

        test.it("keeps workspace setup out of the configured module queue", function()
            local modules, err = installer.parse("kickside/first-run,example/add-on")
            test.is_nil(err)
            test.eq(#modules, 1)
            test.eq(modules[1], "example/add-on")
        end)

        test.it("parses, trims, and removes duplicates", function()
            local modules = installer.parse(" acme/crm , acme/crm,acme/docs-2 ")
            test.eq(#modules, 2)
            test.eq(modules[1], "acme/crm")
            test.eq(modules[2], "acme/docs-2")
        end)

        test.it("refuses an invalid module id", function()
            for _, raw in ipairs({ "Acme/crm", "acme", "acme/crm/x", "-acme/crm", "acme/" .. string.rep("a", 64) }) do
                local modules, err = installer.parse(raw)
                test.is_nil(modules)
                test.not_nil(err)
            end
        end)

        test.it("does nothing without a module list", function()
            local deps, calls = fake({ env = "" })
            local result = installer.run(deps)
            test.eq(result.status, "none")
            test.eq(#calls.writes, 0)
        end)

        test.it("treats an unset optional OS variable as an empty selection", function()
            local deps, calls = fake({ env_error = errors.new({kind = errors.NOT_FOUND, message = "variable unset"}) })
            local result, err = installer.run(deps)
            test.is_nil(err)
            test.eq(result.status, "none")
            test.eq(#calls.writes, 0)
        end)

        test.it("preserves an environment access failure", function()
            local denied = errors.new({kind = errors.PERMISSION_DENIED, message = "cannot read configuration"})
            local deps, calls = fake({ env_error = denied })
            local result, err = installer.run(deps)
            test.is_nil(result)
            test.eq(err, denied)
            test.eq(#calls.writes, 0)
        end)

        test.it("distinguishes unavailable and absent selections in both status readers", function()
            local function unused(): (table?, unknown?)
                error("unexpected state lookup")
            end
            local denied = errors.new({ kind = errors.PERMISSION_DENIED, message = "cannot read configuration" })
            test.eq(installer.readiness(nil, nil, denied), "setup_failed")
            local failed, err = installer.status(nil, unused, denied)
            test.is_nil(failed)
            test.eq(err, denied)
            local absent = errors.new({ kind = errors.NOT_FOUND, message = "variable unset" })
            test.is_nil(installer.readiness(nil, nil, absent))
            local empty, empty_err = installer.status(nil, unused, absent)
            test.is_nil(empty_err)
            test.eq(assert(empty).configured, false)
        end)

        test.it("installs each module once and records completion", function()
            local deps, calls = fake({ env = "acme/crm,acme/docs", installed = { ["acme/docs"] = true } })
            local result = installer.run(deps)
            test.eq(result.status, "completed")
            test.eq(#calls.install, 1)
            test.eq(calls.install[1], "acme/crm")
            test.eq(result.modules[1].status, "installed")
            test.eq(result.modules[2].status, "installed")

            local again, again_calls = fake({ env = "acme/crm,acme/docs", state = result })
            local repeated = installer.run(again)
            test.eq(repeated.status, "completed")
            test.eq(#again_calls.plan, 0)
            test.eq(#again_calls.writes, 0)
        end)

        test.it("keeps a run with a transient preflight failure running so it is tried again", function()
            local deps = fake({ env = "acme/crm,acme/docs", plan_errors = { ["acme/crm"] =
                errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "hub unavailable" }) } })
            local result = installer.run(deps)
            test.eq(result.status, "running")
            test.eq(installer.readiness("acme/crm,acme/docs", result), "installing_modules")
            test.eq(result.modules[1].status, "pending")
            test.eq(result.modules[1].error_kind, errors.UNAVAILABLE)
            test.eq(result.modules[2].status, "installed")

            local retry, calls = fake({ env = "acme/crm,acme/docs", state = result, installed = { ["acme/docs"] = true } })
            local retried = installer.run(retry)
            test.eq(retried.status, "completed")
            test.eq(#calls.install, 1)
            test.eq(calls.install[1], "acme/crm")
        end)

        test.it("does not install a module with missing settings", function()
            local deps, calls = fake({ env = "acme/crm", plans = {
                ["acme/crm"] = { missing_requirements = { "acme.crm:target_db" }, requirements = {} },
            } })
            local result = installer.run(deps)
            test.eq(result.status, "failed")
            test.eq(#calls.install, 0)
            test.contains(result.modules[1].message, "acme.crm:target_db")
        end)

        test.it("installs exactly the payload Keeper planned", function()
            local payload = { id = "app.deps:crm", namespace = "app.deps", component = "acme/crm", version = ">=1.2.0",
                parameters = { { name = "acme.crm:region", value = "eu" } }, requirement_bindings = {},
                migration_policy = "up" }
            local deps, calls = fake({ env = "acme/crm", plans = {
                ["acme/crm"] = { applicable = true, requirements = {}, install_payload = payload },
            } })
            local result = installer.run(deps)
            test.eq(result.status, "completed")
            test.eq(#calls.install_args, 1)
            test.eq(calls.install_args[1], payload)
        end)

        test.it("does not install a plan Keeper reports as not applicable", function()
            local deps, calls = fake({ env = "acme/crm", plans = {
                ["acme/crm"] = { applicable = false, requirements = {} },
            } })
            local result = installer.run(deps)
            test.eq(result.status, "failed")
            test.eq(result.modules[1].code, "INSTALL_PLAN_INVALID")
            test.eq(#calls.install, 0)
        end)

        test.it("does not install without a planned payload", function()
            local deps, calls = fake({ env = "acme/crm", plans = {
                ["acme/crm"] = { applicable = true, requirements = {}, install_payload = false },
            } })
            local result = installer.run(deps)
            test.eq(result.status, "failed")
            test.eq(#calls.install, 0)
        end)

        test.it("keeps the run running when the installed module list cannot be read", function()
            local deps, calls = fake({ env = "acme/crm" })
            deps.installed = function() return nil, errors.new({ kind = errors.UNAVAILABLE, message = "registry busy" }) end
            local result, err = installer.run(deps)
            test.is_nil(err)
            test.eq(result.status, "running")
            test.eq(result.modules[1].message, "Waiting for Keeper inventory.")
            test.eq(#calls.install, 0)
        end)

        test.it("retries pending setup after installation without reinstalling the module", function()
            local deps = fake({ env = "acme/crm", setup_pending = true, plans = {
                ["acme/crm"] = { requirements = { { name = "required_setup", value = "registry:v1:acme.crm:setup" } } },
            } })
            local failed = installer.run(deps)
            test.eq(failed.status, "running")
            test.eq(installer.readiness("acme/crm", failed), "installing_modules")

            local retry, calls = fake({ env = "acme/crm", state = failed, setup_ready = true })
            local result = installer.run(retry)
            test.eq(#calls.install, 0)
            test.eq(#calls.plan, 0)
            test.eq(#calls.setup, 1)
            test.eq(result.status, "completed")
        end)

        test.it("runs the required setup the plan declares", function()
            local deps, calls = fake({ env = "acme/crm", plans = {
                ["acme/crm"] = { requirements = { { name = "required_setup", value = "registry:v1:acme.crm:setup" } } },
            } })
            local result = installer.run(deps)
            test.eq(result.status, "completed")
            test.eq(calls.setup[1], "acme.crm:setup:status")
            test.eq(calls.setup[2], "acme.crm:setup:apply")
            test.eq(calls.setup[3], "acme.crm:setup:status")
        end)
    end)
end

local function define_readiness_tests()
    test.describe("first boot readiness", function()
        test.it("distinguishes malformed configuration from an empty list without reading persisted state", function()
            local function unused() error("unexpected state read") end
            local empty = assert(installer.status("", unused))
            test.is_false(empty.configured)
            local invalid = assert(installer.status("acme/crm@1.2.3", unused))
            test.is_true(invalid.configured)
            test.eq(invalid.status, "failed")
            test.is_false(invalid.retryable)
            test.contains(invalid.message, "invalid module id")
        end)

        test.it("keeps the previous install failure out of a new module selection", function()
            local pending = assert(installer.status("acme/docs", function()
                return {source = "acme/crm", status = "failed", message = "old error", updated_at = "old time"}
            end))
            test.eq(pending.status, "pending")
            test.is_nil(pending.message)
            test.is_nil(pending.updated_at)
            test.eq(pending.modules[1].component, "acme/docs")
        end)

        test.it("projects the supported status fields and keeps recovery details in Settings", function()
            local stored = { source = "acme/crm", status = "failed", retryable = false, message = "Review needed",
                updated_at = "2026-12-05T00:00:00Z", retained = { { component = "acme/old", status = "failed" } },
                modules = { { component = "acme/crm", status = "failed", message = "Check setup",
                    descriptors = { "acme.crm:setup" }, operation_id = "keeper:receipt", version = "1.2.3",
                    setup_attempt = "acme.crm:setup", setup_index = 1, visibility_until = 1000,
                    code = "SETUP_APPLY_UNCERTAIN", error_kind = errors.TIMEOUT, cause_code = "SETUP_TIMEOUT",
                } },
            }
            local status = assert(installer.status("acme/crm", function() return stored end))
            test.eq(status.status, "failed")
            test.eq(status.message, stored.message)
            test.eq(status.updated_at, stored.updated_at)
            test.is_false(status.retryable)
            test.is_nil(status.retained)
            local item = status.modules[1]
            local supported = { component = true, status = true, code = true, message = true, descriptors = true }
            for key in pairs(item) do test.is_true(supported[key]) end
            test.eq(item.component, "acme/crm")
            test.eq(item.status, "failed")
            test.eq(item.code, "SETUP_APPLY_UNCERTAIN")
            test.eq(item.message, "Check setup")
            test.eq(item.descriptors[1], "acme.crm:setup")
            test.eq(stored.modules[1].operation_id, "keeper:receipt")
        end)

        test.it("is ready when no module list is set", function()
            test.is_nil(installer.readiness(nil, nil))
            test.is_nil(installer.readiness("", {}))
        end)

        test.it("is ready only after the configured run completed", function()
            test.is_nil(installer.readiness("acme/crm", {source = "acme/crm", status = "completed"}))
            test.eq(installer.readiness("acme/crm", {source = "acme/crm", status = "running"}), "installing_modules")
            test.eq(installer.readiness("acme/crm", {}), "installing_modules")
            test.eq(installer.readiness("acme/crm,acme/docs", {source = "acme/crm", status = "completed"}),
                "installing_modules")
        end)

        test.it("reports a failed setup", function()
            test.eq(installer.readiness("acme/crm", {source = "acme/crm", status = "failed"}), "setup_failed")
            test.eq(installer.readiness("Not Valid", nil), "setup_failed")
        end)

        test.it("keeps the setup pending while the first-boot service still runs or cannot be read", function()
            -- The setup page entry is visible while the install that registers it is still applying.
            local function service(status) return function() return {status = status} end end
            local failing = function() return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "supervisor"}) end
            test.is_true(workspace_setup.pending(false, nil, service("running")))
            test.is_true(workspace_setup.pending(false, nil, service("starting")))
            test.is_true(workspace_setup.pending(true, nil, service("exited")))
            test.is_true(workspace_setup.pending(nil, errors.new({kind = errors.UNAVAILABLE, message = "registry"}), service("exited")))
            test.is_true(workspace_setup.pending(false, nil, failing))
            test.is_false(workspace_setup.pending(false, nil, service("exited")))
        end)

        test.it("reports ready through the readiness function when nothing is configured", function()
            local result = assert(funcs.call("kickside.hub.first_boot:readiness"))
            test.is_true(result.ready)
            test.is_nil(result.reason)
        end)

        test.it("reports ready to the public probe, whose caller brings no permission", function()
            local result = assert(funcs.new():with_actor(security.new_actor("first-boot-anonymous"))
                :with_scope(security.new_scope({})):call("kickside.hub.first_boot:readiness"))
            test.is_true(result.ready, result.reason)
        end)

        test.it("reads the stored state with only the readiness policy", function()
            local value = {source = "acme/crm", status = "completed", modules = {}}
            put(value)
            local function anonymous(id)
                return funcs.new():with_actor(security.new_actor("first-boot-anonymous"))
                    :with_scope(security.new_scope({})):call(id)
            end
            local stored = assert(anonymous("app:first_boot_state_probe"))
            local denied, denied_err = anonymous("app:first_boot_state_denied_probe")
            put({})
            test.is_nil(denied)
            test.not_nil(denied_err)
            test.eq(stored.source, "acme/crm")
            test.eq(stored.status, "completed")
        end)
    end)
end

local function admin_status()
    local store = assert(security.token_store("app:tokens"))
    local scope = assert(security.new_scope({ assert(security.policy("app:admin")) }))
    local token = assert(store:create(security.new_actor("first-boot-admin", {}), scope, { expiration = "1m" }))
    local response = assert(http_client.get(assert(http_address.url("app:gateway")) .. "/api/hub/first-boot",
        { headers = { Authorization = "Bearer " .. token } }))
    test.eq(response.status_code, 200, response.body)
    local body = assert(response.body)
    return assert(json.decode(body))
end

local function define_recovery_tests()
    test.describe("first boot recovery", function()
        local module = "acme/crm"
        local descriptor = "acme.crm:setup"
        local plan = { requirements = { { name = "required_setup", value = "registry:v1:" .. descriptor } } }
        local unavailable = errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "transient" })
        local function native(kind, code, details)
            details = details or {}
            details.code = code
            return errors.new({ kind = kind, details = details, message = "provider detail should stay out of state" })
        end

        local function interrupted_states()
            return {
                { source = module, status = "running", modules = {
                    { component = module, status = "installing", descriptors = { descriptor }, attempts = 1 },
                } },
                { source = module, status = "failed", modules = {
                    { component = module, status = "failed", code = "INSTALL_UNCERTAIN", descriptors = { descriptor },
                        message = "Inspect the previous Keeper install before retrying." },
                } },
                { source = module, status = "failed", modules = {
                    { component = module, status = "failed", code = "INSTALL_UNCERTAIN", descriptors = { descriptor },
                        error_kind = errors.TIMEOUT, message = "Inspect the Keeper install before retrying." },
                } },
            }
        end

        test.it("finishes an interrupted install that Keeper already has", function()
            for _, stored in ipairs(interrupted_states()) do
                local options = { env = module, state = stored, plans = { [module] = plan },
                    installed = { [module] = true } }
                local deps, calls = fake(options)
                local result = assert(installer.run(deps))
                test.eq(result.status, "completed")
                test.is_nil(installer.readiness(module, result))
                test.eq(result.modules[1].status, "installed")
                test.eq(#calls.plan, 0)
                test.eq(#calls.install, 0)
                test.eq(calls.setup[1], descriptor .. ":status")
                test.eq(calls.setup[2], descriptor .. ":apply")
                test.eq(calls.writes[1].modules[1].code, "INSTALL_INTERRUPTED")
            end
        end)

        test.it("installs again an interrupted install that Keeper does not have", function()
            for _, stored in ipairs(interrupted_states()) do
                local options = { env = module, state = stored, plans = { [module] = plan } }
                local deps, calls = fake(options)
                local result = assert(installer.run(deps))
                test.eq(result.status, "completed")
                test.eq(result.modules[1].status, "installed")
                test.eq(#calls.plan, 1)
                test.eq(#calls.install, 1)
                test.eq(calls.install[1], module)
                test.eq(options.state.modules[1].attempts, (stored.modules[1].attempts or 0) + 1)
            end
        end)

        test.it("stops for review when the reinstall of an interrupted install fails", function()
            for _, stored in ipairs(interrupted_states()) do
                local options = { env = module, state = stored, plans = { [module] = plan },
                    install_errors = { [module] = errors.new({ kind = errors.TIMEOUT, message = "install timed out" }) } }
                local deps, calls = fake(options)
                local result = assert(installer.run(deps))
                test.eq(result.status, "failed")
                test.is_false(result.retryable)
                test.eq(installer.readiness(module, result), "setup_failed")
                test.eq(result.modules[1].code, "REINSTALL_FAILED")
                test.eq(result.modules[1].error_kind, errors.TIMEOUT)
                test.eq(#calls.install, 1)
                options.install_errors = nil
                for _, inventory in ipairs({ {}, { [module] = true } }) do
                    options.installed = inventory
                    local retry, replayed = fake(options)
                    local held = assert(installer.run(retry))
                    test.eq(held.status, "failed")
                    test.eq(held.modules[1].code, "REINSTALL_FAILED")
                    test.eq(#replayed.install, 0)
                    test.eq(#replayed.plan, 0)
                end
            end
        end)

        test.it("waits for Keeper inventory before resuming an interrupted install", function()
            local options = { env = module, state = interrupted_states()[1], plans = { [module] = plan } }
            local deps, calls = fake(options)
            deps.installed = function() return nil, unavailable end
            local waiting = assert(installer.run(deps))
            test.eq(waiting.status, "running")
            test.is_true(waiting.retryable)
            test.eq(waiting.modules[1].code, "INSTALL_INTERRUPTED")
            test.eq(#calls.install, 0)
            local retry, resumed = fake(options)
            test.eq(assert(installer.run(retry)).status, "completed")
            test.eq(#resumed.install, 1)
        end)

        test.it("keeps an interrupted install failed when its package settings are missing", function()
            for _, stored in ipairs(interrupted_states()) do
                local options = { env = module, state = stored, plans = {
                    [module] = { missing_requirements = { "acme.crm:target_db" }, requirements = {} },
                } }
                local deps, calls = fake(options)
                local result = assert(installer.run(deps))
                test.eq(result.status, "failed")
                test.is_false(result.retryable)
                test.eq(installer.readiness(module, result), "setup_failed")
                test.eq(result.modules[1].code, "REQUIREMENTS_MISSING")
                test.contains(result.modules[1].message, "acme.crm:target_db")
                test.eq(#calls.install, 0)
            end
        end)

        test.it("keeps terminal modules failed while retrying independent work", function()
            local env = "acme/missing,acme/denied,acme/retry,acme/ok"
            local options = { env = env, plan_errors = { ["acme/missing"] = native(errors.NOT_FOUND, "NOT_FOUND") },
                install_errors = { ["acme/denied"] = native(errors.PERMISSION_DENIED, "DENIED") } }
            options.plan_errors["acme/retry"] = unavailable
            local deps, calls = fake(options)
            local first = assert(installer.run(deps))
            test.eq(first.status, "failed")
            test.is_true(first.retryable)
            test.eq(first.modules[1].code, "NOT_FOUND")
            test.eq(first.modules[2].error_kind, errors.PERMISSION_DENIED)
            test.eq(first.modules[4].status, "installed")
            test.eq(installer.readiness(env, first), "setup_failed")
            test.eq(#calls.install, 2)
            options.plan_errors["acme/retry"] = nil
            local resume, retried = fake(options)
            local final = assert(installer.run(resume))
            test.eq(final.status, "failed")
            test.is_false(final.retryable)
            test.eq(#retried.install, 1)
            test.eq(retried.install[1], "acme/retry")
            test.eq(#retried.plan, 1)
        end)

        test.it("resolves an install timeout from Keeper inventory on the next run", function()
            for _, published in ipairs({ false, true }) do
                local inventory: { [string]: boolean } = published and { [module] = true } or {}
                local options = { env = module }
                local deps, calls = fake(options)
                options.install_reply = function()
                    options.installed = inventory
                    return nil, errors.new({ kind = errors.TIMEOUT, retryable = true, message = "install timed out" })
                end
                local first = assert(installer.run(deps))
                test.eq(first.status, "failed")
                test.eq(first.modules[1].code, "INSTALL_UNCERTAIN")
                test.eq(first.modules[1].error_kind, errors.TIMEOUT)
                test.is_false(first.retryable)
                test.eq(#calls.install, 1)
                options.install_reply = nil
                local retry, replayed = fake(options)
                local resolved = assert(installer.run(retry))
                test.eq(resolved.status, "completed")
                test.eq(resolved.modules[1].status, "installed")
                test.eq(#replayed.install, published and 0 or 1)
                test.eq(#replayed.plan, published and 0 or 1)
            end
        end)

        test.it("reinstalls once after a Keeper receipt with missing or mismatched dependency identity", function()
            for _, receipt in ipairs({
                { operation_id = "keeper:missing", plan = plan },
                { operation_id = "keeper:other", plan = plan, dependency = { component = "acme/other", version = "9.9.9" } },
            }) do
                local options = { env = module, install_reply = function() return receipt end }
                local deps, calls = fake(options)
                local first = assert(installer.run(deps))
                test.eq(first.status, "failed")
                test.eq(first.modules[1].code, "INSTALL_UNCERTAIN")
                test.is_nil(first.modules[1].operation_id)
                test.is_nil(first.modules[1].version)
                test.eq(#calls.setup, 0)
                local retry, replayed = fake(options)
                local held = assert(installer.run(retry))
                test.eq(held.status, "failed")
                test.eq(held.modules[1].code, "REINSTALL_FAILED")
                test.eq(#replayed.install, 1)
                local again, still = fake(options)
                test.eq(assert(installer.run(again)).status, "failed")
                test.eq(#still.install, 0)
            end
        end)

        test.it("holds a Keeper receipt with non-boolean success or dry-run flags", function()
            for _, flags in ipairs({ { success = "false" }, { dry_run = "true" } }) do
                local deps, calls = fake({ env = module, install_reply = function(component)
                    local malformed: unknown = { operation_id = "keeper:malformed", dependency = { component = component },
                        plan = plan, success = flags.success, dry_run = flags.dry_run }
                    return malformed :: installer.InstallResult
                end })
                local result = assert(installer.run(deps))
                test.eq(result.status, "failed")
                test.eq(result.modules[1].code, "INSTALL_UNCERTAIN")
                test.is_nil(result.modules[1].operation_id)
                test.eq(#calls.setup, 0)
            end
        end)

        test.it("retries a timed-out plan before any apply", function()
            local options = { env = module, plan_errors = { [module] = native(errors.TIMEOUT, "PLAN_TIMEOUT") } }
            local deps, calls = fake(options)
            local pending = assert(installer.run(deps))
            test.eq(pending.status, "running")
            test.eq(#calls.install, 0)
            options.plan_errors = nil
            local final = assert(installer.run(deps))
            test.eq(final.status, "completed")
            test.eq(#calls.install, 1)
        end)

        test.it("rejects incomplete rollback, post-apply failures, and opaque publish conflicts", function()
            local cases = {
                native(errors.INTERNAL, "ROLLBACK_FAILED", {
                    migration_error = { kind = errors.TIMEOUT, code = "MIGRATION_TIMEOUT", retryable = true },
                }),
                native(errors.INTERNAL, "BOOTLOADERS_FAILED", {
                    rollback = { version = 41 }, bootloader_error = { kind = errors.TIMEOUT, retryable = true },
                }),
                native(errors.CONFLICT, "CONFLICT"),
            }
            for _, err in ipairs(cases) do
                local options = { env = module, install_errors = { [module] = err } }
                local deps, calls = fake(options)
                local first = assert(installer.run(deps))
                test.eq(first.status, "failed")
                test.eq(first.modules[1].code, err:details().code)
                test.is_false(first.retryable)
                test.eq(#calls.install, 1)
                options.install_errors = nil
                for _, inventory in ipairs({ {}, { [module] = true } }) do
                    options.installed = inventory
                    local retry, replayed = fake(options)
                    test.eq(assert(installer.run(retry)).status, "failed")
                    test.eq(#replayed.install, 0)
                    test.eq(#replayed.plan, 0)
                end
            end
        end)

        test.it("replans stale migration selection only after Keeper confirms registry restore", function()
            local details = { rollback = { version = 41 }, execution = {
                ["1"] = { step = "validation", status = "ok" },
                ["2"] = { step = "governance", status = "rolled_back" },
                ["3"] = { step = "migrations", status = "failed" },
            } }
            local options = { env = module, install_errors = {
                [module] = native(errors.CONFLICT, "MIGRATION_SELECTION_STALE", details),
            } }
            local deps = fake(options)
            local first = assert(installer.run(deps))
            test.eq(first.modules[1].status, "pending")
            test.eq(first.modules[1].code, "MIGRATION_SELECTION_STALE")
            options.install_errors = nil
            local retry, calls = fake(options)
            test.eq(assert(installer.run(retry)).status, "completed")
            test.eq(#calls.install, 1)
            test.eq(#calls.plan, 1)

            details.rollback = nil
            local missing = fake({ env = module, install_errors = {
                [module] = native(errors.CONFLICT, "MIGRATION_SELECTION_STALE", details),
            } })
            test.eq(assert(installer.run(missing)).status, "failed")
        end)

        test.it("validates the preview and uses the applied plan's deduplicated descriptors", function()
            local options = { env = module, plans = { [module] = { requirements = {
                { name = "required_setup", value = "registry:v2:acme.crm:setup" },
            } } } }
            local deps, calls = fake(options)
            local invalid = assert(installer.run(deps))
            test.eq(invalid.modules[1].code, "INVALID_SETUP_DESCRIPTOR")
            test.eq(#calls.install, 0)

            local applied = { requirements = {
                { name = "required_setup", value = " ", default = " registry:v1:" .. descriptor .. " " },
                { short_name = "required_setup", value = "registry:v1:" .. descriptor },
            } }
            local valid, invoked = fake({ env = module, applied_plans = { [module] = applied } })
            local installed = assert(installer.run(valid))
            test.eq(installed.modules[1].operation_id, "keeper:" .. module)
            test.eq(installed.modules[1].version, "1.2.3")
            test.eq(#invoked.setup, 3)
            test.eq(invoked.setup[1], descriptor .. ":status")
            test.eq(invoked.setup[2], descriptor .. ":apply")
            test.eq(invoked.setup[3], descriptor .. ":status")
        end)

        local sparse = { requirements = {
            [1] = { name = "first" }, [3] = plan.requirements[1], [4] = { name = "last" },
        } }
        test.it("rejects holes in preview requirements before installing", function()
            local preview, preview_calls = fake({ env = module, plans = { [module] = sparse } })
            local rejected = assert(installer.run(preview))
            test.eq(rejected.modules[1].code, "INSTALL_PLAN_INVALID")
            test.eq(#preview_calls.install, 0)
        end)

        test.it("retains the Keeper receipt when applied requirements are sparse", function()
            local applied, applied_calls = fake({ env = module, applied_plans = { [module] = sparse } })
            local acknowledged = assert(installer.run(applied))
            test.eq(acknowledged.modules[1].code, "INSTALL_PLAN_INVALID")
            test.eq(acknowledged.modules[1].operation_id, "keeper:" .. module)
            test.eq(#applied_calls.install, 1)
            test.eq(#applied_calls.setup, 0)
        end)

        test.it("keeps the install acknowledgement when applied setup cannot be used", function()
            local options = { env = module, applied_plans = { [module] = { requirements = {
                { name = "required_setup", value = "registry:v1:invalid" },
            } } } }
            local deps, calls = fake(options)
            local result = assert(installer.run(deps))
            test.eq(result.status, "failed")
            test.eq(result.modules[1].operation_id, "keeper:" .. module)
            test.eq(#calls.setup, 0)
            local retry, replayed = fake(options)
            test.eq(assert(installer.run(retry)).status, "failed")
            test.eq(#replayed.install, 0)
        end)

        test.it("accepts the real Keeper direct and single-deployment receipt shapes", function()
            local plan_root = { component = module, version = "1.2.3", migration_policy = "none" }
            local applied_plan = { requirements = plan.requirements, install_payload = plan_root }
            for _, deployment in ipairs({ false, true }) do
                local publishes = 0
                -- Drive Keeper's install and receipt assembly through its constructor ports.
                local svc = hub_service.new({
                    planner = { plan_install = function()
                        local batch = { install_payload = { dependencies = { plan_root } }, plans = { applied_plan } }
                        return applied_plan, nil, deployment and batch or nil
                    end },
                    registry = {
                        find = function() return {} end,
                        get = function() return nil end,
                    },
                    ownership = { new = function()
                        return { module_versions = function() return {} end }
                    end },
                    gov_consts = {
                        REGISTRY_OPERATIONS = { CREATE = "create", UPDATE = "update", DELETE = "delete" },
                        is_namespace_managed = function(namespace: string) return namespace == "app.deps" end,
                    },
                    governance = {
                        current_version = function() return 41 end,
                        publish = function(changes: { { entry: { data: { component: string } } } })
                            test.eq(#changes, 1)
                            test.eq(changes[1].entry.data.component, module)
                            publishes = publishes + 1
                            return { version = 42 }
                        end,
                    },
                })
                local options = { env = module, install_reply = function(component)
                    local result, err = svc:install({ component = component, migration_policy = "up" })
                    test.is_nil(err)
                    assert(type(result) == "table")
                    local receipt = result :: installer.InstallResult
                    local dependency = assert(receipt.dependency)
                    test.is_nil(receipt.success)
                    test.eq(dependency.component, component)
                    test.eq(dependency.version, "1.2.3")
                    test.eq(receipt.plan, applied_plan)
                    return receipt, err
                end }
                local deps, calls = fake(options)
                local result, run_err = installer.run(deps)
                test.is_nil(run_err)
                local run = assert(result)
                test.eq(run.status, "completed")
                test.eq(run.modules[1].version, "1.2.3")
                test.not_nil(run.modules[1].operation_id)
                test.eq(publishes, 1)
                test.eq(calls.setup[1], descriptor .. ":status")
                test.eq(calls.setup[2], descriptor .. ":apply")
                test.eq(calls.setup[3], descriptor .. ":status")
            end
        end)

        test.it("limits descriptor visibility retries and preserves permanent setup failures", function()
            local options = { env = module, plans = { [module] = plan }, now = 1000,
                setup_reply = function() return nil, { code = "SETUP_DESCRIPTOR_NOT_FOUND" } end }
            local deps = fake(options)
            local visible = assert(installer.run(deps))
            test.eq(visible.status, "running")
            options.now = 1030
            local retry, calls = fake(options)
            test.eq(assert(installer.run(retry)).status, "failed")
            test.eq(#calls.install, 0)
            test.eq(#calls.setup, 1)
            options.state = nil
            options.setup_reply = function() return nil, { code = "SETUP_CONTRACT_MISMATCH" } end
            local bad, probes = fake(options)
            test.eq(assert(installer.run(bad)).modules[1].code, "SETUP_CONTRACT_MISMATCH")
            test.eq(#probes.setup, 1)
        end)

        test.it("keeps an ambiguous setup apply read-only on restart", function()
            local options = { env = module, plans = { [module] = plan }, setup_reply = function(_, action)
                if action == "apply" then return nil, { code = "SETUP_FAILED" }, unavailable end
                return { success = true, ready = false, status = "pending" }
            end }
            local deps, calls = fake(options)
            local result = assert(installer.run(deps))
            test.eq(result.modules[1].code, "SETUP_APPLY_UNCERTAIN")
            test.eq(#calls.setup, 3)
            local resume, replayed = fake(options)
            test.eq(assert(installer.run(resume)).status, "failed")
            test.eq(#replayed.setup, 1)
            test.eq(replayed.setup[1], descriptor .. ":status")
            test.eq(#replayed.install, 0)
        end)

        test.it("blocks a second apply of the same descriptor including across a selection change", function()
            local other = "acme/docs"
            local later = "acme/wiki"
            local verified = "acme/drive"
            local options = {
                env = module .. "," .. other,
                applied_plans = { [module] = plan, [other] = plan, [later] = plan, [verified] = plan },
                setup_reply = function(_, action)
                    if action == "apply" then return nil, { code = "SETUP_FAILED" }, unavailable end
                    return { success = true, ready = false, status = "pending" }
                end,
            }
            local deps, calls = fake(options)
            local first = assert(installer.run(deps))
            test.eq(first.modules[1].code, "SETUP_APPLY_UNCERTAIN")
            test.eq(first.modules[2].code, "SETUP_APPLY_UNCERTAIN")
            test.eq(#calls.install, 2)
            test.eq(#calls.setup, 4)
            test.eq(calls.setup[4], descriptor .. ":status")
            test.is_nil(first.modules[2].setup_attempt)

            options.env = later
            local restart, restarted = fake(options)
            local resumed = assert(installer.run(restart))
            test.eq(resumed.modules[1].code, "SETUP_APPLY_UNCERTAIN")
            test.eq(#restarted.setup, 1)
            test.eq(restarted.setup[1], descriptor .. ":status")

            options.env = verified
            options.setup_reply = function(_, action)
                test.eq(action, "status")
                return { success = true, ready = true, status = "ready" }
            end
            local ready_deps, ready_calls = fake(options)
            local settled = assert(installer.run(ready_deps))
            test.eq(settled.status, "completed")
            test.eq(#ready_calls.setup, 1)
            test.is_nil(settled.retained)

            options.env = module
            options.installed = { [module] = true }
            local owner, owner_calls = fake(options)
            test.eq(assert(installer.run(owner)).status, "completed")
            test.eq(#owner_calls.install, 0)
            test.eq(#owner_calls.setup, 0)

            local fresh = "acme/tasks"
            options.env = fresh
            options.applied_plans[fresh] = plan
            options.state, options.setup_reply = settled, nil
            local next_install, next_calls = fake(options)
            test.eq(assert(installer.run(next_install)).status, "completed")
            test.eq(#next_calls.setup, 3)
            test.eq(next_calls.setup[2], descriptor .. ":apply")
        end)

        test.it("resumes a reselected shared setup owner at its next unverified descriptor", function()
            local other = "acme/docs"
            local next_descriptor = "acme.crm:remaining"
            local options = {
                env = module,
                plans = { [module] = { requirements = { plan.requirements[1],
                    { name = "required_setup", value = "registry:v1:" .. next_descriptor },
                } }, [other] = plan },
                setup_reply = function(_, action)
                    if action == "apply" then return nil, { code = "SETUP_FAILED" }, unavailable end
                    return { success = true, ready = false, status = "pending" }
                end,
            }
            local original = fake(options)
            test.eq(assert(installer.run(original)).modules[1].code, "SETUP_APPLY_UNCERTAIN")

            options.env, options.setup_reply = other, nil
            options.setup_ready = true
            local verifying = fake(options)
            local verified = assert(installer.run(verifying))
            test.eq(verified.status, "completed")
            test.eq(verified.retained[1].status, "installing")
            test.eq(verified.retained[1].setup_index, 2)
            test.is_nil(verified.retained[1].setup_attempt)

            options.env, options.setup_ready = module, false
            local reselected, calls = fake(options)
            test.eq(assert(installer.run(reselected)).status, "completed")
            test.eq(#calls.install, 0)
            test.eq(#calls.setup, 3)
            test.eq(calls.setup[1], next_descriptor .. ":status")
            test.eq(calls.setup[2], next_descriptor .. ":apply")
        end)

        test.it("settles selected peers held on the same descriptor when status confirms readiness", function()
            local other, observer = "acme/docs", "acme/wiki"
            local probes = 0
            local options = {
                env = module .. "," .. other .. "," .. observer,
                plans = { [module] = plan, [other] = plan, [observer] = plan },
                setup_reply = function(_, action)
                    if action == "apply" then return nil, { code = "SETUP_FAILED" }, unavailable end
                    probes = probes + 1
                    return { success = true, ready = probes == 4, status = probes == 4 and "ready" or "pending" }
                end,
            }
            local deps, calls = fake(options)
            local result = assert(installer.run(deps))
            test.eq(result.status, "completed")
            test.eq(#calls.setup, 5)
            test.eq(calls.setup[2], descriptor .. ":apply")
        end)

        test.it("keeps a shared attempt protected when the ready checkpoint is interrupted", function()
            local other, later = "acme/docs", "acme/wiki"
            local options = {
                env = other,
                plans = { [other] = plan, [later] = plan },
                state = { source = module, status = "failed", modules = {
                    { component = module, status = "failed", code = "SETUP_APPLY_UNCERTAIN",
                        operation_id = "keeper:previous", descriptors = { descriptor }, setup_attempt = descriptor },
                } },
                setup_ready = true,
                write_error = function(run)
                    if run.modules[1].setup_index == 2 then return unavailable end
                end,
            }
            local observing = fake(options)
            local result, err = installer.run(observing)
            test.is_nil(result)
            test.eq(err:kind(), errors.UNAVAILABLE)
            test.eq(options.state.retained[1].setup_attempt, descriptor)

            options.env, options.setup_ready, options.write_error = later, false, nil
            local restart, calls = fake(options)
            test.eq(assert(installer.run(restart)).modules[1].code, "SETUP_APPLY_UNCERTAIN")
            test.eq(#calls.setup, 1)
            test.eq(calls.setup[1], descriptor .. ":status")
        end)

        test.it("waits for a selected module's active attempt of the same descriptor", function()
            local other = "acme/docs"
            local status_calls = 0
            local options = {
                env = module .. "," .. other,
                applied_plans = { [module] = plan, [other] = plan },
                setup_reply = function(_, action)
                    if action == "apply" then return { success = true, ready = false, status = "building" } end
                    status_calls = status_calls + 1
                    return { success = true, ready = status_calls > 2, status = status_calls > 2 and "ready" or "pending" }
                end,
            }
            local deps, calls = fake(options)
            local first = assert(installer.run(deps))
            test.eq(first.status, "running")
            test.eq(calls.setup[3], descriptor .. ":status")
            test.eq(#calls.setup, 3)

            local retry, retried = fake(options)
            test.eq(assert(installer.run(retry)).status, "completed")
            test.eq(#retried.install, 0)
            test.eq(#retried.setup, 1)
            test.eq(retried.setup[1], descriptor .. ":status")
        end)

        test.it("reports a stale building checkpoint and observes external setup completion", function()
            local options = { env = module, plans = { [module] = plan }, now = 1000 }
            local external_status = "building"
            options.setup_reply = function(_, action)
                if action == "apply" then
                    return { success = true, ready = false, status = "building" }
                end
                return { success = true, ready = external_status == "ready", status = external_status }
            end
            local deps, calls = fake(options)
            deps.read_state = read_first_boot
            deps.write_state = write_first_boot
            assert(env.set(SELECTION, module))
            put({})

            local function reporters()
                local probe = assert(funcs.call("kickside.hub.first_boot:readiness"))
                return probe, admin_status()
            end

            local ok, err = pcall(function()
                assert(installer.run(deps))
                local building, active = reporters()
                test.eq(building.reason, "installing_modules")
                test.eq(active.status, "running")

                options.now = 1599
                local still_building = assert(installer.run(deps))
                test.eq(still_building.status, "running")
                options.now = 1600
                local stale = assert(installer.run(deps))
                test.eq(stale.modules[1].code, "SETUP_BUILD_STALLED")
                local failed, review = reporters()
                test.eq(failed.reason, "setup_failed")
                test.eq(review.status, "failed")
                test.eq(review.modules[1].descriptors[1], descriptor)
                test.is_nil(review.modules[1].building_until)
                test.is_false(stale.retryable)
                test.is_true(installer.needs_review(stale))

                external_status = "ready"
                assert(installer.run(deps))
                local ready, completed = reporters()
                test.is_true(ready.ready)
                test.eq(completed.status, "completed")
                test.eq(#calls.install, 1)
                for _, call in ipairs(calls.setup) do test.eq(call, descriptor .. ":status") end
            end)
            assert(env.set(SELECTION, ""))
            put({})
            if not ok then error(err) end
        end)

        test.it("observes an external install after a failed preflight without retrying Keeper", function()
            local options = { env = module, plan_errors = { [module] = native(errors.NOT_FOUND, "PACKAGE_MISSING") } }
            local deps, calls = fake(options)
            local blocked = assert(installer.run(deps))
            test.eq(installer.readiness(module, blocked), "setup_failed")
            test.is_true(installer.needs_review(blocked))

            options.installed = { [module] = true }
            local recheck, resumed = fake(options)
            test.is_nil(installer.readiness(module, assert(installer.run(recheck))))
            test.eq(assert(installer.status(module, recheck.read_state)).status, "completed")
            test.eq(#calls.plan, 1)
            test.eq(#resumed.plan, 0)
            test.eq(#resumed.install, 0)
        end)

        test.it("prunes deselected preflight failures and verified setup checkpoints", function()
            local other = "acme/docs"
            local options = {
                env = other, installed = { [other] = true },
                state = { source = other, status = "completed", modules = { { component = other, status = "installed" } },
                    retained = {
                        { component = "acme/missing", status = "failed", code = "NOT_FOUND" },
                        { component = module, status = "installing", operation_id = "keeper:previous",
                            descriptors = { descriptor }, setup_attempt = descriptor },
                        { component = "acme/wiki", status = "failed", code = "INSTALL_UNCERTAIN", descriptors = {} },
                    },
                },
                setup_ready = true,
            }
            local deps, calls = fake(options)
            local result = assert(installer.run(deps))
            test.is_nil(installer.readiness(other, result))
            test.eq(#result.retained, 1)
            test.eq(result.retained[1].component, "acme/wiki")
            test.eq(#assert(deps.read_state()).retained, 1)
            test.is_false(installer.needs_review(result))
            test.eq(#calls.install, 0)
            test.eq(#calls.setup, 1)
            test.eq(calls.setup[1], descriptor .. ":status")
        end)

        test.it("requires a consistent setup status before applying", function()
            local states = {
                { success = true, ready = true, status = "pending" },
                { success = true, ready = false, status = "ready" },
                { success = true, status = "pending" },
                { success = true, ready = false },
            }
            for _, status in ipairs(states) do
                local deps, calls = fake({ env = module, plans = { [module] = plan },
                    setup_reply = function() return status end })
                local result = assert(installer.run(deps))
                test.eq(result.modules[1].code, "SETUP_STATUS_INVALID")
                test.eq(#calls.setup, 1)
                test.eq(calls.setup[1], descriptor .. ":status")
            end
        end)

        test.it("does not write or install when the Settings read is unavailable", function()
            local deps, calls = fake({ env = module, read_error = unavailable })
            local result, err = installer.run(deps)
            test.is_nil(result)
            test.eq(err:kind(), errors.UNAVAILABLE)
            test.eq(#calls.writes, 0)
            test.eq(#calls.install, 0)
        end)

        for _, phase in ipairs({ "install", "setup" }) do
            test.it("resumes a graceful stop before dispatching " .. phase, function()
                local options = { env = module, plans = { [module] = plan } }
                local deps, calls = fake(options)
                deps.stopping = function(): boolean
                    local stored = calls.writes[#calls.writes]
                    local item = stored and stored.modules[1]
                    if not item or item.status ~= "installing" then return false end
                    if phase == "setup" then return item.setup_attempt == descriptor end
                    return not item.operation_id
                end
                local result, err = installer.run(deps)
                test.is_nil(result)
                test.eq(err:kind(), errors.CANCELED)
                test.eq(#calls.install, phase == "install" and 0 or 1)
                test.eq(#calls.setup, phase == "install" and 0 or 1)
                if phase == "setup" then test.eq(calls.setup[1], descriptor .. ":status") end

                if phase == "install" then
                    local saved, read_err = deps.read_state()
                    test.is_nil(read_err)
                    local already_installed, skipped = fake({
                        env = module, state = saved, installed = { [module] = true },
                    })
                    local skipped_run, skip_err = installer.run(already_installed)
                    test.is_nil(skip_err)
                    test.eq(assert(skipped_run).status, "completed")
                    test.eq(#skipped.install, 0)
                end
                local restart, resumed = fake(options)
                local completed, resume_err = installer.run(restart)
                test.is_nil(resume_err)
                test.eq(assert(completed).status, "completed")
                test.eq(#resumed.install, phase == "install" and 1 or 0)
                test.eq(#resumed.setup, 3)
                test.eq(resumed.setup[2], descriptor .. ":apply")
            end)
        end

        test.it("resumes an unacknowledged install intent and a lost Keeper acknowledgement", function()
            for _, checkpoint in ipairs({ "intent", "acknowledgement" }) do
                local options = { env = module, plans = { [module] = plan }, write_error = function(state)
                    local item = state.modules[1]
                    if item.status == "installing" and (item.operation_id ~= nil) == (checkpoint == "acknowledgement") then
                        return unavailable
                    end
                end }
                local deps, calls = fake(options)
                local result, err = installer.run(deps)
                test.is_nil(result)
                test.eq(err:kind(), errors.UNAVAILABLE)
                test.eq(#calls.setup, 0)
                test.eq(#calls.install, checkpoint == "intent" and 0 or 1)
                test.is_nil(options.state.modules[1].operation_id)
                options.write_error = nil
                options.installed = checkpoint == "acknowledgement" and { [module] = true } or {}
                local restart, replayed = fake(options)
                local recovered = assert(installer.run(restart))
                test.eq(recovered.status, "completed")
                test.eq(#replayed.install, checkpoint == "intent" and 1 or 0)
                test.eq(replayed.setup[1], descriptor .. ":status")
            end
        end)

        test.it("recovers setup and completion checkpoints without installing again", function()
            for _, checkpoint in ipairs({ "apply_intent", "setup_verified", "completed" }) do
                local options = { env = module, plans = { [module] = plan }, write_error = function(state)
                    local item = state.modules[1]
                    if (checkpoint == "apply_intent" and item.setup_attempt ~= nil)
                        or (checkpoint == "setup_verified" and item.setup_index == 2)
                        or (checkpoint == "completed" and state.status == "completed") then return unavailable end
                end }
                local deps = fake(options)
                local result, err = installer.run(deps)
                test.is_nil(result)
                test.eq(err:kind(), errors.UNAVAILABLE)
                test.eq(options.state.modules[1].operation_id, "keeper:" .. module)
                options.write_error = nil
                options.setup_ready = checkpoint ~= "apply_intent"
                local restart, replayed = fake(options)
                test.eq(assert(installer.run(restart)).status, "completed")
                test.eq(#replayed.install, 0)
                test.eq(#replayed.setup, checkpoint == "apply_intent" and 3 or (checkpoint == "setup_verified" and 1 or 0))
            end
        end)

        test.it("retains an interrupted install across selection changes and resumes legacy preflight", function()
            local options = { env = "acme/docs", state = { source = module, status = "running", modules = {
                { component = module, status = "failed", descriptors = {} },
            } } }
            local deps = fake(options)
            test.eq(assert(installer.run(deps)).status, "completed")
            options.env = "acme/docs," .. module
            options.installed = { ["acme/docs"] = true }
            local reselected, calls = fake(options)
            local retained = assert(installer.run(reselected))
            test.eq(retained.modules[2].status, "installed")
            test.eq(#calls.install, 1)
            test.eq(calls.install[1], module)

            options.env, options.state = module, { source = module, status = "failed", modules = {
                { component = module, status = "failed" },
            } }
            local legacy, requests = fake(options)
            test.eq(assert(installer.run(legacy)).status, "completed")
            test.eq(#requests.plan, 1)
        end)

        test.it("rechecks legacy completed modules against inventory when the selection changes", function()
            local other = "acme/docs"
            for _, present in ipairs({ false, true }) do
                local options = {
                    env = module .. "," .. other,
                    state = { source = module, status = "completed", modules = {
                        { component = module, status = "installed" },
                    } },
                    installed = { [module] = present, [other] = true },
                }
                local deps, calls = fake(options)
                test.eq(assert(installer.run(deps)).status, "completed")
                test.eq(#calls.install, present and 0 or 1)
                if not present then test.eq(calls.install[1], module) end
            end
        end)

        test.it("rechecks acknowledged completions and clears a stale receipt before a fresh install", function()
            local other = "acme/docs"
            for _, present in ipairs({ false, true }) do
                local options = {
                    env = module .. "," .. other,
                    state = { source = module, status = "completed", modules = {
                        { component = module, status = "installed", operation_id = "keeper:old", version = "0.9.0" },
                    } },
                    installed = { [module] = present, [other] = true },
                }
                local deps, calls = fake(options)
                options.install_reply = function(component)
                    local intent = options.state.modules[1]
                    test.eq(intent.status, "installing")
                    test.is_nil(intent.operation_id)
                    test.is_nil(intent.version)
                    return { operation_id = "keeper:new", dependency = { component = component, version = "1.2.3" },
                        plan = { requirements = {} } }
                end
                local result = assert(installer.run(deps))
                test.eq(result.status, "completed")
                test.eq(#calls.install, present and 0 or 1)
                test.eq(result.modules[1].operation_id, present and "keeper:old" or "keeper:new")
            end
        end)
    end)
end

local function define_process_tests()
    test.describe("first boot retry process", function()
        local pid
        local notices
        local registered = false
        test.after_each(function()
            if pid then
                process.terminate(pid)
                pid = nil
            end
            if notices then
                process.unlisten(notices)
                notices = nil
            end
            if registered then
                process.registry.unregister(retry_fixture.OBSERVER, process.registry.CONSISTENT)
                registered = false
            end
            put({})
        end)

        local function start(scenario)
            put(scenario and { scenario = scenario } or {})
            assert(process.registry.register(retry_fixture.OBSERVER, nil, process.registry.CONSISTENT))
            registered = true
            notices = assert(process.listen(retry_fixture.BACKOFF))
            pid = assert(process.spawn_monitored("app:first_boot_retry_process", "app:processes"))
            local notice = channel.select({ notices:case_receive(), time.after("3s"):case_receive() })
            test.eq(notice.channel, notices)
            return notice.value
        end

        local function await_exit(lifecycle, timeout)
            local deadline = time.after(timeout)
            while true do
                local selected = channel.select({ lifecycle:case_receive(), deadline:case_receive() })
                test.eq(selected.channel, lifecycle, "the installer exits before the deadline")
                local event = selected.value
                if event.kind == process.event.EXIT and event.from == pid then
                    pid = nil
                    return event.result
                end
            end
        end

        for _, operation in ipairs({ "read", "write" }) do
            test.it("retries a Settings " .. operation .. " after a database outage", function()
                local lifecycle = process.events()
                test.eq(start(operation), operation)
                test.is_nil(await_exit(lifecycle, "15s").error)
                local stored = assert((state.read()))
                test.is_nil(installer.readiness("acme/crm", stored))
                test.eq(assert(installer.status("acme/crm", read_first_boot)).status, "completed")
            end)
        end

        test.it("resumes a committed install intent after a hard stop before dispatch", function()
            local lifecycle = process.events()
            test.eq(start("crash"), "intent committed")
            assert(process.terminate(pid))
            await_exit(lifecycle, "3s")

            local db = assert(sql.get("app:db"))
            local rows, query_err = db:query("SELECT value FROM kickside_settings WHERE namespace = $1 AND key = $2",
                { state.NAMESPACE, state.KEY })
            db:release()
            test.is_nil(query_err, tostring(query_err))
            local stored = assert(json.decode(tostring(assert(rows)[1].value)))
            test.eq(stored.modules[1].status, "installing")
            test.is_nil(stored.modules[1].operation_id)
            local deps, calls = fake({ env = "acme/crm" })
            deps.read_state = read_first_boot
            deps.write_state = write_first_boot
            test.eq(assert(installer.run(deps)).modules[1].status, "installed")
            test.eq(#calls.install, 1)
            test.is_nil(installer.readiness("acme/crm", assert((state.read()))))
            test.eq(assert(installer.status("acme/crm", read_first_boot)).status, "completed")
        end)

        test.it("exits during retry backoff when the supervisor cancels it", function()
            local lifecycle = process.events()
            test.eq(start(nil), 1)
            assert(process.cancel(pid, "service stopping"))
            local result = await_exit(lifecycle, "3s")
            test.is_nil(result.error)
            test.eq(result.value, 0)
        end)
    end)
end

local run_cases = test.run_cases(function()
    define_tests()
    define_readiness_tests()
    define_recovery_tests()
    define_process_tests()
end)
return { run = function(options) return run_cases(options) end }
