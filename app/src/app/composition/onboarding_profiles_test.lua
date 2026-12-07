local test = require("test")
local registry = require("registry")

local PROFILE_TYPE = "kickside.hub:onboarding_profile"

local function value(entry: any, key: string): any
    if type(entry) ~= "table" then return nil end
    if entry[key] ~= nil then return entry[key] end
    if type(entry.data) == "table" then return entry.data[key] end
    return nil
end

local function get(id: string): any
    local entry, err = registry.get(id)
    test.is_nil(err)
    test.not_nil(entry, id .. " is missing")
    return entry
end

local function assert_packages(packages: any, expected: {string})
    test.eq(type(packages), "table")
    test.eq(#packages, #expected)
    for index, package in ipairs(packages) do
        test.eq(package.component, expected[index])
        test.is_nil(package.version)
    end
end

local function assert_parameters(package: any, expected: {{string}})
    test.eq(type(package.parameters), "table")
    test.eq(#package.parameters, #expected)
    for index, pair in ipairs(expected) do
        test.eq(package.parameters[index].name, pair[1])
        test.eq(package.parameters[index].value, pair[2])
    end
end

local function assert_package_owns_parameters(package: any)
    local owner = string.gsub(string.gsub(package.component, "/", "."), "%-", "_")
    for _, parameter in ipairs(package.parameters or {}) do
        local name = tostring(parameter.name or "")
        local owned = string.sub(name, 1, #owner + 1) == owner .. ":"
            or string.sub(name, 1, #owner + 1) == owner .. "."
        test.is_true(
            owned,
            string.format("%s cannot supply parameter owned by %s", package.component, name)
        )
    end
end

local function assert_profiles_own_parameters(profiles: {any})
    for _, profile in ipairs(profiles) do
        for _, package in ipairs(value(profile, "packages") or {}) do
            assert_package_owns_parameters(package)
        end
    end
end

local function define_tests()
    test.describe("app composition onboarding profiles", function()
        test.it("owns coherent versionless onboarding bundles", function()
            local mcp = get("app.composition:onboarding_profile.mcp")
            local knowledge = get("app.composition:onboarding_profile.knowledge")
            local workspace = get("app.composition:onboarding_profile.workspace")
            local automation = get("app.composition:onboarding_profile.automation")
            local sales = get("app.composition:onboarding_profile.sales")
            local research = get("app.composition:onboarding_profile.research")
            local gtm = get("app.composition:onboarding_profile.gtm")
            local google_workspace = get("app.composition:onboarding_profile.google_workspace")
            local connected_apps = get("app.composition:onboarding_profile.connected_apps")
            local channels = get("app.composition:onboarding_profile.channels")
            local developer = get("app.composition:onboarding_profile.developer")
            local pages = get("app.composition:onboarding_profile.pages")

            local profiles = { mcp, knowledge, workspace, automation, sales, research, gtm, google_workspace, connected_apps, channels, developer, pages }
            local folded = get("app.composition:onboarding_profile.workflows")
            test.is_nil(folded.meta.type)
            for _, entry in ipairs(profiles) do
                test.eq(entry.kind, "registry.entry")
                test.eq(entry.meta.type, PROFILE_TYPE)
            end

            -- A root may configure only requirements it declares itself. Supplying
            -- a transitive dependency's parameter makes planning look successful,
            -- but leaves the dependency unresolved when the install is linked.
            assert_profiles_own_parameters(profiles)

            test.eq(value(mcp, "profile"), "mcp")
            test.eq(value(mcp, "selected"), true)
            test.is_nil(value(mcp, "required"))
            assert_packages(value(mcp, "packages"), { "kickside/mcp" })
            assert_parameters(value(mcp, "packages")[1], {
                { "kickside.mcp:target_db", "app:db" },
                { "kickside.mcp:api_router", "app:api" },
                { "kickside.mcp:public_router", "app:api.public" },
                { "kickside.mcp:ui_server", "app:gateway" },
                { "kickside.mcp:credential_eligibility", "kickside.users.binding:credential_eligibility" },
                { "kickside.mcp.security:user_security_scope", "kickside.security.groups:members" },
            })

            test.eq(value(knowledge, "profile"), "knowledge")
            test.eq(value(knowledge, "required"), true)
            assert_packages(value(knowledge, "packages"), {
                "kickside/knowledge",
                "kickside/kb10",
                "kickside/llm-ocr",
            })
            assert_parameters(value(knowledge, "packages")[1], {
                { "kickside.knowledge:api_router", "app:api" },
                { "kickside.knowledge:ui_server", "app:gateway" },

            })
            assert_parameters(value(knowledge, "packages")[2], {
                { "kickside.kb10:api_router", "app:api" },
                { "kickside.kb10:ui_server", "app:gateway" },
                { "kickside.kb10:target_db", "app:db" },
                { "kickside.kb10:process_host", "app:processes" },
            })

            test.eq(value(workspace, "profile"), "workspace")
            test.eq(value(workspace, "title"), "Workspace & Graphs")
            assert_packages(value(workspace, "packages"), {
                "chestor/workspace",
                "chestor/graph",
                "chestor/db-schema",
            })
            assert_parameters(value(workspace, "packages")[1], {
                { "chestor.workspace:api_router", "app:api" },
                { "chestor.workspace:ui_server", "app:gateway" },
            })
            assert_parameters(value(workspace, "packages")[2], {
                { "chestor.graph:target_db", "app:db" },
                { "chestor.graph:api_router", "app:api" },
                { "chestor.graph:ui_server", "app:gateway" },
            })
            assert_parameters(value(workspace, "packages")[3], {
                { "chestor.db_schema:target_db", "app:db" },
                { "chestor.db_schema:api_router", "app:api" },
                { "chestor.db_schema:ui_server", "app:gateway" },
            })
            test.eq(value(automation, "profile"), "automation")
            test.eq(value(automation, "title"), "Automations")
            assert_packages(value(automation, "packages"), {
                "kickside/code-execution",
                "kickside/webhooks",
                "kickside/blocks",
                "kickside/workflows",
            })
            assert_parameters(value(automation, "packages")[1], {
                { "kickside.code_execution:api_router", "app:api" },
                { "kickside.code_execution:ui_server", "app:gateway" },
            })
            assert_parameters(value(automation, "packages")[2], {
                { "kickside.webhooks:target_db", "app:db" },
                { "kickside.webhooks:api_router", "app:api" },
                { "kickside.webhooks:public_router", "app:api.public" },
                { "kickside.webhooks:ui_server", "app:gateway" },
            })
            assert_parameters(value(automation, "packages")[3], {
                { "kickside.blocks:process_host", "app:processes" },
            })
            assert_parameters(value(automation, "packages")[4], {
                { "kickside.workflows:target_db", "app:db" },
                { "kickside.workflows:api_router", "app:api" },
                { "kickside.workflows:ui_server", "app:gateway" },
                { "kickside.workflows:process_host", "app:processes" },
            })

            test.eq(value(sales, "profile"), "sales")
            assert_packages(value(sales, "packages"), { "kickside/crm" })
            assert_parameters(value(sales, "packages")[1], {
                { "kickside.crm:api_router", "app:api" },
                { "kickside.crm:target_db", "app:db" },
                { "kickside.crm:ui_server", "app:gateway" },
            })

            test.eq(value(pages, "profile"), "pages")
            assert_packages(value(pages, "packages"), { "kickside/landingwizard" })
            assert_parameters(value(pages, "packages")[1], {
                { "kickside.landingwizard:api_router", "app:api" },
                { "kickside.landingwizard:target_db", "app:db" },
                { "kickside.landingwizard:ui_server", "app:gateway" },
            })

            test.eq(value(research, "profile"), "research")
            test.eq(value(research, "title"), "Web Research")
            assert_packages(value(research, "packages"), {
                "kickside/webscout",
            })
            assert_parameters(value(research, "packages")[1], {
                { "kickside.webscout:api_router", "app:api" },
                { "kickside.webscout:ui_server", "app:gateway" },
            })

            test.eq(value(gtm, "profile"), "gtm")
            assert_packages(value(gtm, "packages"), {
                "kickside/hubspot",
                "kickside/phantombuster",
                "kickside/webscout",
            })
            assert_parameters(value(gtm, "packages")[1], {
                { "kickside.hubspot:ui_server", "app:gateway" },
            })
            assert_parameters(value(gtm, "packages")[3], {
                { "kickside.webscout:api_router", "app:api" },
                { "kickside.webscout:ui_server", "app:gateway" },
            })

            test.eq(value(google_workspace, "profile"), "google_workspace")
            test.eq(value(google_workspace, "title"), "Google Workspace")
            assert_packages(value(google_workspace, "packages"), {
                "kickside/google",
            })

            test.eq(value(connected_apps, "profile"), "connected_apps")
            assert_packages(value(connected_apps, "packages"), {
                "kickside/notion", "kickside/linear", "kickside/airtable", "kickside/dropbox", "kickside/box",
            })
            for _, package in ipairs(value(connected_apps, "packages")) do
                local provider = package.component:match("/([^/]+)$")
                assert_parameters(package, {{"kickside." .. provider .. ":env_storage", "app:env_storage"}})
            end

            test.eq(value(channels, "profile"), "channels")
            assert_packages(value(channels, "packages"), {
                "kickside/slack",
                "kickside/discord",
                "kickside/telegram",
                "kickside/dm",
            })

            test.eq(value(developer, "profile"), "developer")
            assert_packages(value(developer, "packages"), {
                "kickside/github",
                "kickside/atlassian",
                "kickside/skills",
                "kickside/self-reflection",
                "kickside/transfer",
            })
            assert_parameters(value(developer, "packages")[2], {
                { "kickside.atlassian:ui_server", "app:gateway" },
            })
            assert_parameters(value(developer, "packages")[3], {
                { "kickside.skills:api_router", "app:api" },
                { "kickside.skills:ui_server", "app:gateway" },
                { "kickside.skills:upload_storage", "app:uploads" },
            })
            assert_parameters(value(developer, "packages")[4], {
                { "kickside.self_reflection.security:admin_scope", "app.security:admin" },
                { "kickside.self_reflection.security:forbid_scope", "app.security:user" },
            })
            assert_parameters(value(developer, "packages")[5], {

                { "kickside.transfer:api_router", "app:api" },
                { "kickside.transfer:ui_server", "app:gateway" },
                { "kickside.transfer:scratch_storage", "app:tmp" },
            })

            for _, profile in ipairs(profiles) do
                test.is_nil(value(profile, "capabilities"))
            end
        end)

        test.it("resolves saved workflows profile references with their original package bindings", function()
            local saved = { profile = "workflows" }
            local profile = get("app.composition:onboarding_profile." .. saved.profile)
            test.eq(value(profile, "profile"), saved.profile)
            test.is_nil(value(profile, "journey"))
            local packages = value(profile, "packages")
            assert_packages(packages, { "kickside/code-execution", "kickside/blocks", "kickside/workflows" })
            assert_parameters(packages[1], {
                { "kickside.code_execution:api_router", "app:api" },
                { "kickside.code_execution:ui_server", "app:gateway" },
            })
            assert_parameters(packages[2], {
                { "kickside.blocks:process_host", "app:processes" },
            })
            assert_parameters(packages[3], {
                { "kickside.workflows:target_db", "app:db" },
                { "kickside.workflows:api_router", "app:api" },
                { "kickside.workflows:ui_server", "app:gateway" },
                { "kickside.workflows:process_host", "app:processes" },
            })
        end)

        test.it("stays within the profile limit of the Hub menu", function()
            local entries, err = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = PROFILE_TYPE })
            test.is_nil(err)
            local count = 0
            for _, entry in ipairs(entries or {}) do
                if string.sub(entry.id, 1, #"app.composition:") == "app.composition:" then count = count + 1 end
            end
            test.eq(count, 12)
        end)

        test.it("marks the signup journey cards", function()
            local expected = {
                { "knowledge", "Knowledge base", 10, true, nil, nil },
                { "mcp", "Claude connection", 20, true, nil, nil },
                { "sales", "Run my sales pipeline", 30, nil, { "sales", "crm", "gtm" }, nil },
                { "automation", "Automate repeat work", 40, nil, { "automation", "auto", "workflows" }, nil },
                { "research", "Research companies and people", 50, nil, { "research" }, nil },
                { "google_workspace", "Work from Gmail, Calendar and Docs", 60, nil,
                    { "google", "google_workspace" }, "Sign in to Google after setup" },
                { "connected_apps", "Connect Notion, Linear and Airtable", 70, nil,
                    { "apps", "connected_apps", "integrations" }, "Connect accounts after setup" },
                { "pages", "Build landing pages", 80, nil, { "pages", "landing" }, nil },
            }
            for _, row in ipairs(expected) do
                local journey = value(get("app.composition:onboarding_profile." .. row[1]), "journey")
                test.eq(type(journey), "table", row[1])
                test.eq(journey.title, row[2])
                test.is_true(type(journey.description) == "string" and journey.description ~= "", row[1])
                test.eq(journey.order, row[3])
                test.eq(journey.included, row[4])
                test.eq(journey.note, row[6])
                if row[5] then
                    test.eq(#journey.suggested_for, #row[5])
                    for index, source in ipairs(row[5]) do test.eq(journey.suggested_for[index], source) end
                else
                    test.is_nil(journey.suggested_for)
                end
            end
            for _, id in ipairs({ "workspace", "gtm", "channels", "developer" }) do
                test.is_nil(value(get("app.composition:onboarding_profile." .. id), "journey"), id)
            end
        end)

    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
