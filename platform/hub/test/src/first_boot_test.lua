-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local installer = require("installer")
local funcs = require("funcs")
local security = require("security")
local state = require("state")
local channel = require("channel")
local process = require("process")
local retry_fixture = require("retry_fixture")
local time = require("time")

local function fake(options)
    local calls = { plan = {}, install = {}, setup = {}, writes = {} }
    local setup_ready = false
    local deps = {
        env_modules = function() return options.env end,
        read_state = function() return options.state end,
        write_state = function(value) calls.writes[#calls.writes + 1] = value; options.state = value end,
        installed = function() return options.installed or {} end,
        plan = function(args)
            calls.plan[#calls.plan + 1] = args.component
            return (options.plans or {})[args.component] or { requirements = {} }
        end,
        install = function(args)
            calls.install[#calls.install + 1] = args.component
            if (options.install_errors or {})[args.component] then
                return nil, { message = options.install_errors[args.component] }
            end
            return { success = true }
        end,
        setup = function(descriptor, action)
            calls.setup[#calls.setup + 1] = descriptor .. ":" .. action
            if action == "apply" then setup_ready = not options.setup_pending end
            if not setup_ready then return { success = true, ready = false, status = "pending" } end
            return { success = true, ready = true, status = "ready" }
        end,
    }
    return deps, calls
end

local function define_tests()
    test.describe("first boot module install", function()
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

        test.it("keeps a run with a failed install running so it is tried again", function()
            local deps = fake({ env = "acme/crm,acme/docs", install_errors = { ["acme/crm"] = "hub unavailable" } })
            local result = installer.run(deps)
            test.eq(result.status, "running")
            test.eq(installer.readiness("acme/crm,acme/docs", result), "installing_modules")
            test.eq(result.modules[1].status, "failed")
            test.eq(result.modules[1].message, "hub unavailable")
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

        test.it("keeps the run running when the installed module list cannot be read", function()
            local deps, calls = fake({ env = "acme/crm" })
            deps.installed = function() return nil, { message = "registry busy" } end
            local result, err = installer.run(deps)
            test.is_nil(err)
            test.eq(result.status, "running")
            test.eq(result.message, "registry busy")
            test.eq(#calls.install, 0)
        end)

        test.it("retries pending setup after installation without reinstalling the module", function()
            local deps = fake({ env = "acme/crm", setup_pending = true, plans = {
                ["acme/crm"] = { requirements = { { name = "required_setup", value = "registry:v1:acme.crm:setup" } } },
            } })
            local failed = installer.run(deps)
            test.eq(failed.status, "running")
            test.eq(installer.readiness("acme/crm", failed), "installing_modules")

            local retry, calls = fake({ env = "acme/crm", state = failed, installed = { ["acme/crm"] = true } })
            local result = installer.run(retry)
            test.eq(#calls.install, 0)
            test.eq(#calls.plan, 0)
            test.eq(calls.setup[2], "acme.crm:setup:apply")
            test.eq(calls.setup[3], "acme.crm:setup:status")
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

        test.it("reports ready through the readiness function when nothing is configured", function()
            local result = assert(funcs.call("kickside.hub.first_boot:readiness"))
            test.is_true(result.ready)
            test.is_nil(result.reason)
        end)

        test.it("reads the stored state with only the readiness policy", function()
            local value = {source = "acme/crm", status = "completed", modules = {}}
            assert(state.write(value))
            local function anonymous(id)
                return funcs.new():with_actor(security.new_actor("first-boot-anonymous"))
                    :with_scope(security.new_scope({})):call(id)
            end
            local stored = assert(anonymous("app:first_boot_state_probe"))
            local denied, denied_err = anonymous("app:first_boot_state_denied_probe")
            assert(state.write({}))
            test.is_nil(denied)
            test.not_nil(denied_err)
            test.eq(stored.source, "acme/crm")
            test.eq(stored.status, "completed")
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
        end)

        test.it("exits during retry backoff when the supervisor cancels it", function()
            local lifecycle = process.events()
            assert(process.registry.register(retry_fixture.OBSERVER, nil, process.registry.CONSISTENT))
            registered = true
            notices = assert(process.listen(retry_fixture.BACKOFF))
            pid = assert(process.spawn_monitored("app:first_boot_retry_process", "app:processes"))
            local ready = channel.select({ notices:case_receive(), time.after("3s"):case_receive() })
            test.eq(ready.channel, notices, "the first failed attempt has entered backoff")
            test.eq(ready.value, 1)
            assert(process.cancel(pid, "service stopping"))

            local deadline = time.after("3s")
            while true do
                local selected = channel.select({ lifecycle:case_receive(), deadline:case_receive() })
                test.eq(selected.channel, lifecycle, "the installer exits before its retry deadline")
                local event = selected.value
                if event.kind == process.event.EXIT and event.from == pid then
                    pid = nil
                    test.is_nil(event.result.error)
                    test.eq(event.result.value, 0)
                    break
                end
            end
        end)
    end)
end

local run_cases = test.run_cases(function()
    define_tests()
    define_readiness_tests()
    define_process_tests()
end)
return { run = function(options) return run_cases(options) end }
