-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local lifecycle = require("lifecycle")

local PROFILES = {
    { data = { profile = "knowledge", required = true, packages = { { component = "kickside/knowledge" } } } },
    { data = { profile = "mcp", journey = { included = true }, packages = { { component = "kickside/mcp" } } } },
    { data = { profile = "sales", packages = { { component = "kickside/crm" } } } },
    { data = { profile = "automation", packages = { { component = "kickside/workflows" }, { component = "kickside/blocks" } } } },
}

local function keeper_error(code: string, message: string, details: any?)
    local out = { code = code, message = message }
    for key, value in pairs(details or {}) do out[key] = value end
    return { details = function() return out end, message = function() return message end }
end

-- Fake Keeper: records calls; each operation returns what the case sets.
local function fake(options: any?)
    local o = options or {}
    local calls = { plan = {}, install = {}, uninstall = {}, setup = {} }
    local deps = {
        catalog = function() return lifecycle.catalog(PROFILES) end,
        inventory = function()
            if o.inventory_err then return nil, o.inventory_err end
            return o.inventory or { dependencies = {}, modules = {} }
        end,
        plan = function(args)
            calls.plan[#calls.plan + 1] = args
            if o.plan_err then return nil, o.plan_err end
            return o.plan or { requirements = {}, missing_requirements = {} }
        end,
        install = function(args)
            calls.install[#calls.install + 1] = args
            if o.install_err then return nil, o.install_err end
            return { success = true }
        end,
        uninstall = function(args)
            calls.uninstall[#calls.uninstall + 1] = args
            if o.uninstall_err then return nil, o.uninstall_err end
            return { dependency = { component = args.component } }
        end,
        setup = function(descriptor, action)
            calls.setup[#calls.setup + 1] = descriptor .. ":" .. action
            if action == "status" then return { success = true, ready = o.setup_ready == true, status = o.setup_ready and "ready" or "pending" } end
            if o.setup_fails then return nil, { code = "SETUP_FAILED", error = "required setup failed" } end
            return { success = true, ready = true, status = "ready" }
        end,
    }
    return deps, calls
end

local function describe_tests()
    test.describe("lifecycle token", function()
        test.it("turns the API off while the token is empty", function()
            local status, body = lifecycle.authorize("", "Bearer anything")
            test.eq(status, 404)
            test.eq(body.success, false)
            status = lifecycle.authorize(nil, "Bearer anything")
            test.eq(status, 404)
        end)

        test.it("rejects a missing or wrong token", function()
            for _, header in ipairs({ "", "secret-token", "Bearer", "Bearer wrong-token", "Bearer secret-token2", "Basic secret-token" }) do
                local status, body = lifecycle.authorize("secret-token", header)
                test.eq(status, 401, header)
                test.eq(body.success, false)
                test.eq(body.code, "UNAUTHORIZED")
            end
            test.eq((lifecycle.authorize("secret-token", nil)), 401)
        end)

        test.it("lets the right token pass", function()
            local status, body = lifecycle.authorize("secret-token", "Bearer secret-token")
            test.is_nil(status)
            test.is_nil(body)
            test.is_nil((lifecycle.authorize("secret-token", "bearer secret-token")))
        end)
    end)

    test.describe("lifecycle dependencies", function()
        test.it("lists installed roots and modules once, in lower case and sorted", function()
            local deps = fake({ inventory = {
                dependencies = { { component = "kickside/CRM" }, { component = "kickside/hub" } },
                modules = { { name = "kickside/crm" }, { name = "kickside/blocks" } },
            } })
            local status, body = lifecycle.dependencies(deps)
            test.eq(status, 200)
            test.eq(body.success, true)
            test.eq(#body.components, 3)
            test.eq(body.components[1], "kickside/blocks")
            test.eq(body.components[2], "kickside/crm")
            test.eq(body.components[3], "kickside/hub")
        end)
    end)

    test.describe("lifecycle install", function()
        test.it("plans with migrations and installs with migration policy up", function()
            local deps, calls = fake()
            local status, body = lifecycle.install(deps, { component = "kickside/crm",
                parameters = { { name = "kickside.crm:api_router", value = "app:api" } } })
            test.eq(status, 200)
            test.eq(body.success, true)
            test.eq(body.status, "installed")
            test.eq(calls.plan[1].run_migrations, true)
            test.eq(calls.plan[1].parameters[1].value, "app:api")
            test.eq(calls.install[1].component, "kickside/crm")
            test.eq(calls.install[1].migration_policy, "up")
            test.eq(calls.install[1].parameters[1].name, "kickside.crm:api_router")
        end)

        test.it("reports an installed component without a new install", function()
            local deps, calls = fake({ inventory = { dependencies = { { component = "kickside/crm" } } } })
            local status, body = lifecycle.install(deps, { component = "kickside/crm" })
            test.eq(status, 200)
            test.eq(body.status, "installed")
            test.eq(#calls.plan, 0)
            test.eq(#calls.install, 0)
        end)

        test.it("does not install when the plan misses settings", function()
            local deps, calls = fake({ plan = {
                missing_requirements = { "kickside.crm:target_db" },
                requirements = { { full_id = "kickside.crm:ui_server", invalid = true }, { full_id = "kickside.crm:api_router" } },
            } })
            local status, body = lifecycle.install(deps, { component = "kickside/crm" })
            test.eq(status, 200)
            test.eq(body.success, true)
            test.eq(body.status, "needs_setup")
            test.eq(#body.missing, 2)
            test.eq(body.missing[1], "kickside.crm:target_db")
            test.eq(body.missing[2], "kickside.crm:ui_server")
            test.eq(#calls.install, 0)
        end)

        test.it("maps REQUIREMENTS_MISSING from the install to needs_setup", function()
            local deps = fake({ install_err = { success = false, code = "REQUIREMENTS_MISSING", error = "Configure required bindings",
                details = { missing_requirements_by_id = { ["kickside.crm:target_db"] = true } } } })
            local status, body = lifecycle.install(deps, { component = "kickside/crm" })
            test.eq(status, 200)
            test.eq(body.status, "needs_setup")
            test.eq(body.missing[1], "kickside.crm:target_db")
        end)

        test.it("answers BUSY while another install holds the lock", function()
            local deps = fake({ install_err = { success = false, code = "CONFLICT", error = "another Hub install is still running" } })
            local status, body = lifecycle.install(deps, { component = "kickside/crm" })
            test.eq(status, 409)
            test.eq(body.success, false)
            test.eq(body.code, "BUSY")
            status, body = lifecycle.install(fake({ plan_err = keeper_error("CONFLICT", "conflicting version constraints for kickside/notion") }), { component = "kickside/crm" })
            test.eq(status, 422)
            test.eq(body.code, "CONFLICT")
            test.eq(body.error, "conflicting version constraints for kickside/notion")
        end)

        test.it("passes any other Keeper failure as 422 with its code", function()
            local deps = fake({ install_err = { success = false, code = "MIGRATIONS_FAILED", error = "migration failed" } })
            local status, body = lifecycle.install(deps, { component = "kickside/crm" })
            test.eq(status, 422)
            test.eq(body.success, false)
            test.eq(body.code, "MIGRATIONS_FAILED")
            test.eq(body.error, "migration failed")
            status, body = lifecycle.install(fake({ plan_err = keeper_error("NOT_FOUND", "module not found") }), { component = "kickside/crm" })
            test.eq(status, 422)
            test.eq(body.code, "NOT_FOUND")
            test.eq(body.error, "module not found")
        end)

        test.it("runs the required setup that the plan names", function()
            local plan = { requirements = { { name = "required_setup", value = "registry:v1:kickside.crm:setup" } } }
            local deps, calls = fake({ plan = plan })
            local status, body = lifecycle.install(deps, { component = "kickside/crm" })
            test.eq(status, 200)
            test.eq(body.status, "installed")
            test.eq(calls.setup[1], "kickside.crm:setup:status")
            test.eq(calls.setup[2], "kickside.crm:setup:apply")
            status, body = lifecycle.install(fake({ plan = plan, setup_fails = true }), { component = "kickside/crm" })
            test.eq(status, 422)
            test.eq(body.code, "SETUP_FAILED")
        end)

        test.it("refuses components outside the onboarding profiles and bad input", function()
            local deps, calls = fake()
            local status, body = lifecycle.install(deps, { component = "keeper/keeper" })
            test.eq(status, 422)
            test.eq(body.code, "NOT_ALLOWED")
            status, body = lifecycle.install(deps, { component = "not a component" })
            test.eq(status, 422)
            test.eq(body.code, "BAD_REQUEST")
            status, body = lifecycle.install(deps, { component = "kickside/crm", parameters = { { name = "x", value = {} } } })
            test.eq(status, 422)
            test.eq(body.code, "BAD_REQUEST")
            test.eq(#calls.plan, 0)
            test.is_nil((lifecycle.decode("")))
            test.is_nil((lifecycle.decode("[")))
        end)
    end)

    test.describe("lifecycle uninstall", function()
        test.it("removes the component and keeps its data", function()
            local deps, calls = fake()
            local status, body = lifecycle.uninstall(deps, { component = "kickside/crm" })
            test.eq(status, 200)
            test.eq(body.success, true)
            test.eq(body.status, "removed")
            test.eq(calls.uninstall[1].component, "kickside/crm")
            test.eq(calls.uninstall[1].migration_policy, "leave")
        end)

        test.it("treats a component that is not installed as removed", function()
            local deps = fake({ uninstall_err = keeper_error("NOT_FOUND", "dependency not found for component: kickside/crm") })
            local status, body = lifecycle.uninstall(deps, { component = "kickside/crm" })
            test.eq(status, 200)
            test.eq(body.status, "removed")
        end)

        test.it("keeps a component another module still needs", function()
            local deps = fake({ uninstall_err = keeper_error("DEPENDENCY_REQUIRED", "still required by kickside/workflows") })
            local status, body = lifecycle.uninstall(deps, { component = "kickside/blocks" })
            test.eq(status, 200)
            test.eq(body.success, true)
            test.eq(body.status, "kept")
            deps = fake({ uninstall_err = keeper_error("NOT_FOUND", "no root"),
                inventory = { modules = { { name = "kickside/blocks" } } } })
            status, body = lifecycle.uninstall(deps, { component = "kickside/blocks" })
            test.eq(status, 200)
            test.eq(body.status, "kept")
        end)

        test.it("answers 422 with the Keeper code when an uninstall fails", function()
            local status, body = lifecycle.uninstall(fake({ uninstall_err = keeper_error("CONFLICT", "dependency destination is already occupied") }), { component = "kickside/crm" })
            test.eq(status, 422)
            test.eq(body.code, "CONFLICT")
            status, body = lifecycle.uninstall(fake({ uninstall_err = keeper_error("INTERNAL", "boom") }), { component = "kickside/crm" })
            test.eq(status, 422)
            test.eq(body.code, "INTERNAL")
            test.eq(body.error, "boom")
        end)

        test.it("never removes a component of a required or included profile", function()
            local deps, calls = fake()
            for _, component in ipairs({ "kickside/knowledge", "kickside/mcp" }) do
                local status, body = lifecycle.uninstall(deps, { component = component })
                test.eq(status, 422, component)
                test.eq(body.code, "NOT_ALLOWED")
            end
            test.eq(#calls.uninstall, 0)
        end)
    end)
end

return { run = test.run_cases(describe_tests) }
