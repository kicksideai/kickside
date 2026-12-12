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

        test.it("preserves the copy, order, and suggestions for each signup journey card", function()
            local expected = {
                { id = "knowledge", order = 10, included = true, title = "Knowledge base",
                    description = "Search your documents, images, and scans." },
                { id = "mcp", order = 20, included = true, title = "Claude connection",
                    description = "Use this workspace from Claude and other MCP clients." },
                { id = "sales", order = 30, title = "Run my sales pipeline",
                    description = "Deals, contacts and follow-ups in one board.",
                    suggested_for = { "sales", "crm", "gtm" } },
                { id = "automation", order = 40, title = "Automate repeat work",
                    description = "Run steps on a schedule, on a webhook, or as a visual workflow.",
                    suggested_for = { "automation", "auto", "workflows" } },
                { id = "research", order = 50, title = "Research companies and people",
                    description = "Search the web with sources for every answer.",
                    suggested_for = { "research" } },
                { id = "google_workspace", order = 60, title = "Work from Gmail, Calendar and Docs",
                    description = "Read and draft email, and use your calendar and files.",
                    note = "Sign in to Google after setup", suggested_for = { "google", "google_workspace" } },
                { id = "connected_apps", order = 70, title = "Connect Notion, Linear and Airtable",
                    description = "Use Notion, Linear, Airtable, Dropbox, and Box from one place.",
                    note = "Connect accounts after setup", suggested_for = { "apps", "connected_apps", "integrations" } },
                { id = "work", order = 90, title = "Plan and track work",
                    description = "Track issues on Kanban boards, plan sprints, log time, and let agents claim tasks.",
                    suggested_for = { "work", "projects", "planning" } },
                { id = "mail", order = 100, title = "Send email from templates",
                    description = "Set up email templates and delivery, then choose a transport when you are ready to send.",
                    note = "Choose one delivery provider after setup", suggested_for = { "mail", "email" } },
                { id = "memory", order = 110, title = "Let agents remember",
                    description = "Give agents a place to save and recall what they learn across conversations.",
                    suggested_for = { "memory" } },
                { id = "workspace", order = 120, title = "Map and plan shared work",
                    description = "Keep project materials together and map roadmaps, relationships, and database schemas.",
                    suggested_for = { "workspace", "roadmap" } },
                { id = "gtm", order = 130, title = "Bring in contacts and prospect research",
                    description = "Bring contacts and prospect research in from HubSpot and PhantomBuster.",
                    note = "Connect accounts after setup" },
                { id = "channels", order = 140, title = "Let agents reply in team channels",
                    description = "Let agents reply in Slack, Discord, and Telegram channels and direct messages.",
                    note = "Connect accounts after setup" },
                { id = "developer", order = 150, title = "Connect my development tools",
                    description = "Connect GitHub, GitLab, Jira, Confluence, or Bitbucket and move reusable skills between workspaces.",
                    note = "Connect accounts after setup" },
                { id = "sign_in", order = 160, title = "Let my team sign in with existing accounts",
                    description = "Let people sign in through Google, GitHub, Microsoft, or your own identity provider.",
                    note = "Connect sign-in providers after setup" },
                { id = "web_search", order = 170, title = "Search the web in Research",
                    description = "Enable web search in Research with a key from Brave, Tavily, or Serper.",
                    note = "Add a search provider key after setup" },
            }
            local account = {google_workspace = true, gtm = true, connected_apps = true, channels = true,
                developer = true, sign_in = true, web_search = true}
            local entries, err = registry.find({ [".ns"] = "app.composition", ["meta.type"] = PROFILE_TYPE })
            test.is_nil(err)
            test.eq(#entries, #expected)
            for _, row in ipairs(expected) do
                local data = profile(row.id).data
                local journey = data.journey
                test.eq(data.required == true, row.id == "knowledge", row.id)
                test.eq(data.selected == true, row.id == "mcp", row.id)
                test.eq(type(journey), "table", row.id)
                test.eq(journey.title, row.title, row.id)
                test.eq(journey.description, row.description, row.id)
                test.eq(journey.order, row.order, row.id)
                test.eq(journey.included, row.included, row.id)
                test.eq(journey.note, row.note, row.id)
                if row.suggested_for then
                    test.eq(type(journey.suggested_for), "table", row.id)
                    test.eq(#journey.suggested_for, #row.suggested_for, row.id)
                    for index, source in ipairs(row.suggested_for) do
                        test.eq(journey.suggested_for[index], source, row.id)
                    end
                else
                    test.is_nil(journey.suggested_for, row.id)
                end
                if account[row.id] then
                    test.not_nil(data.title:find("(needs an account)", 1, true), row.id)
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
