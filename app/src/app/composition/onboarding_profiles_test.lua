-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local registry = require("registry")

local PROFILE_TYPE = "kickside.hub:onboarding_profile"
local PREFIX = "app.composition:onboarding_profile."

local function profile(id: string): any
    local entry, err = registry.get(PREFIX .. id)
    test.is_nil(err)
    test.not_nil(entry, id)
    return entry
end

local function assert_packages(entry: any, expected: string)
    local actual = {}
    for _, package in ipairs(entry.data.packages) do
        actual[#actual + 1] = package.component
        test.is_nil(package.version, package.component)
        local requirements = {}
        for _, parameter in ipairs(package.parameters or {}) do
            test.is_nil(requirements[parameter.name], parameter.name)
            test.not_nil(parameter.value, parameter.name)
            requirements[parameter.name] = parameter.value
        end
    end
    test.eq(table.concat(actual, " "), expected, entry.id)
end

local function parameter(entry: any, component: string, name: string): any
    for _, package in ipairs(entry.data.packages) do
        if package.component == component then
            for _, binding in ipairs(package.parameters or {}) do
                if binding.name == name then return binding.value end
            end
        end
    end
    return nil
end

local function define_tests()
    test.describe("app composition onboarding profiles", function()
        test.it("declares the public job bundles in dependency order", function()
            local expected = {
                knowledge = "kickside/knowledge kickside/kb10 kickside/llm-ocr",
                mcp = "kickside/mcp",
                automation = "kickside/agents kickside/inbox kickside/automation kickside/blocks kickside/code-execution kickside/webhooks kickside/workflows",
                work = "kickside/work kickside/work-kanban kickside/work-planning kickside/work-time kickside/work-templates kickside/work-search kickside/work-agent-queue",
                sales = "kickside/crm",
                mail = "kickside/mail",
                memory = "kickside/memory",
                research = "kickside/webscout kickside/docscout kickside/research",
                workspace = "chestor/workspace chestor/graph chestor/db-schema chestor/roadmap",
                google_workspace = "kickside/google",
                gtm = "kickside/hubspot kickside/phantombuster",
                connected_apps = "kickside/notion kickside/linear kickside/airtable kickside/dropbox kickside/box kickside/fireflies kickside/simplefin",
                channels = "kickside/slack kickside/discord kickside/telegram kickside/dm",
                developer = "kickside/github kickside/gitlab kickside/atlassian kickside/bitbucket kickside/skills kickside/transfer",
                sign_in = "kickside/sso kickside/sso-google kickside/sso-github kickside/sso-microsoft kickside/sso-oidc",
                web_search = "kickside/webscout-brave kickside/webscout-tavily kickside/webscout-serper",
            }
            local entries, err = registry.find({ [".ns"] = "app.composition", ["meta.type"] = PROFILE_TYPE })
            test.is_nil(err)
            test.eq(#entries, 16)
            for id, components in pairs(expected) do
                local entry = profile(id)
                test.eq(entry.meta.type, PROFILE_TYPE)
                test.eq(entry.data.profile, id)
                test.eq(entry.data.public_only, true)
                assert_packages(entry, components)
            end
        end)

        test.it("defaults to Knowledge and MCP and labels account-bound choices", function()
            local account = {google_workspace = true, gtm = true, connected_apps = true, channels = true,
                developer = true, sign_in = true, web_search = true}
            local entries, err = registry.find({ [".ns"] = "app.composition", ["meta.type"] = PROFILE_TYPE })
            test.is_nil(err)
            for _, entry in ipairs(entries) do
                local data = entry.data
                test.eq(data.required == true, data.profile == "knowledge", entry.id)
                test.eq(data.selected == true, data.profile == "mcp", entry.id)
                test.not_nil(data.journey, entry.id)
                test.eq(data.journey.order, data.order, entry.id)
                test.eq(data.journey.included == true, data.required == true or data.selected == true, entry.id)
                test.is_true(data.journey.title ~= "" and data.journey.description ~= "", entry.id)
                if account[data.profile] then
                    test.not_nil(data.title:find("(needs an account)", 1, true), entry.id)
                    test.eq(data.journey.note, "Needs an account", entry.id)
                end
            end
        end)

        test.it("binds Work and Mail administrator grants as objects", function()
            local work = parameter(profile("work"), "kickside/work", "kickside.work:registry_admin_grant")
            local mail = parameter(profile("mail"), "kickside/mail", "kickside.mail:library_editor_grant")
            for _, grant in ipairs({ work, mail }) do
                test.eq(grant.subject_id, "app.security:admin")
                test.eq(grant.subject_type, "group")
                test.eq(grant.access_mask, 3)
            end
            test.not_nil(work)
            test.not_nil(mail)
        end)

        test.it("preserves saved workflows profile references", function()
            local saved = profile("workflows")
            test.is_nil(saved.meta.type)
            test.is_nil(saved.data.journey)
            assert_packages(saved, "kickside/code-execution kickside/blocks kickside/workflows")
            local team = profile("automation")
            for _, package in ipairs(saved.data.packages) do
                for _, binding in ipairs(package.parameters or {}) do
                    test.eq(parameter(team, package.component, binding.name), binding.value, binding.name)
                end
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
