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

local function components(rows: any, label: string): string
    local actual = {}
    for _, package in ipairs(rows or {}) do
        actual[#actual + 1] = package.component
        test.is_nil(package.version, package.component)
        test.eq(type(package.title), "string", label .. " " .. package.component)
        local seen = {}
        for _, parameter in ipairs(package.parameters or {}) do
            test.is_nil(seen[parameter.name], parameter.name)
            test.not_nil(parameter.value, parameter.name)
            seen[parameter.name] = true
        end
    end
    return table.concat(actual, " ")
end

local function choices(entry: any): string
    local groups = {}
    for _, group in ipairs(entry.data.choose_one or {}) do
        test.eq(type(group.id), "string", entry.id)
        test.eq(type(group.title), "string", entry.id)
        groups[#groups + 1] = group.id .. "=" .. components(group.options, entry.id)
    end
    return table.concat(groups, ";")
end

local function binding(rows: any, component: string, name: string): any
    for _, package in ipairs(rows or {}) do
        if package.component == component then
            for _, parameter in ipairs(package.parameters or {}) do
                if parameter.name == name then return parameter.value end
            end
        end
    end
    return nil
end

local function profile_binding(entry: any, component: string, name: string): any
    local value = binding(entry.data.packages, component, name)
    if value ~= nil then return value end
    return binding(entry.data.addons, component, name)
end

local function define_tests()
    test.describe("app composition onboarding profiles", function()
        test.it("declares offers with their add-ons and provider choices", function()
            local expected = {
                { id = "mcp", packages = "kickside/mcp" },
                { id = "documents", packages = "kickside/kb10",
                    addons = "kickside/llm-ocr kickside/docscout" },
                { id = "work", packages = "kickside/work kickside/work-kanban",
                    addons = "kickside/work-search kickside/work-planning kickside/work-time kickside/work-templates kickside/work-agent-queue" },
                { id = "automation", packages = "kickside/workflows",
                    addons = "kickside/webhooks kickside/code-execution" },
                { id = "research", packages = "kickside/webscout", addons = "kickside/research",
                    choose_one = "search_provider=kickside/webscout-brave kickside/webscout-tavily kickside/webscout-serper" },
                { id = "sales", packages = "kickside/crm" },
                { id = "mail", packages = "kickside/mail",
                    choose_one = "delivery_service=kickside/mail-mailgun kickside/mail-ses kickside/mail-sendgrid kickside/mail-resend" },
                { id = "workspace", packages = "chestor/workspace",
                    addons = "chestor/graph chestor/roadmap chestor/db-schema chestor/journal" },
            }
            for index, row in ipairs(expected) do
                local entry = profile(row.id)
                test.eq(entry.meta.type, PROFILE_TYPE)
                test.eq(entry.data.profile, row.id)
                test.eq(entry.data.placement, "offer", row.id)
                test.eq(entry.data.public_only, true, row.id)
                test.eq(entry.data.order, index * 10, row.id)
                test.is_nil(entry.data.required, row.id)
                test.eq(entry.data.selected == true, row.id == "mcp", row.id)
                test.eq(components(entry.data.packages, row.id), row.packages, row.id)
                test.eq(components(entry.data.addons, row.id), row.addons or "", row.id)
                test.eq(choices(entry), row.choose_one or "", row.id)
            end
        end)

        test.it("offers scan reading only as an add-on that needs a vision model", function()
            local documents = profile("documents")
            local found = false
            for _, addon in ipairs(documents.data.addons) do
                if addon.component == "kickside/llm-ocr" then
                    found = true
                    test.eq(addon.needs_model, "vision")
                else
                    test.is_nil(addon.needs_model, addon.component)
                end
            end
            test.is_true(found)
            local entries, err = registry.find({ [".ns"] = "app.composition", ["meta.type"] = PROFILE_TYPE })
            test.is_nil(err)
            for _, entry in ipairs(entries) do
                for _, package in ipairs(entry.data.packages or {}) do
                    test.is_true(package.component ~= "kickside/llm-ocr", entry.id)
                end
            end
        end)

        test.it("shows the base install as already included", function()
            local expected = {
                knowledge = "kickside/knowledge",
                memory = "kickside/memory",
                foundation = "kickside/agents kickside/inbox kickside/automation kickside/blocks",
                sign_in = "kickside/sso kickside/sso-google",
            }
            for id, packages in pairs(expected) do
                local entry = profile(id)
                test.eq(entry.data.placement, "included", id)
                test.is_nil(entry.data.selected, id)
                test.is_nil(entry.data.addons, id)
                test.eq(components(entry.data.packages, id), packages, id)
            end
        end)

        test.it("groups account-bound apps as connections that are never preselected", function()
            local expected = {
                { id = "channels", group = "Team chat",
                    packages = "kickside/slack kickside/discord kickside/telegram" },
                { id = "google_workspace", group = "Work apps", packages = "kickside/google" },
                { id = "connected_apps", group = "Work apps",
                    packages = "kickside/notion kickside/linear kickside/airtable kickside/dropbox kickside/box" },
                { id = "gtm", group = "Sales tools", packages = "kickside/hubspot kickside/phantombuster" },
                { id = "meetings_finance", group = "Meetings and finance",
                    packages = "kickside/fireflies kickside/simplefin" },
                { id = "developer", group = "Code and tickets",
                    packages = "kickside/github kickside/gitlab kickside/bitbucket kickside/atlassian" },
            }
            for _, row in ipairs(expected) do
                local entry = profile(row.id)
                test.eq(entry.data.placement, "connection", row.id)
                test.eq(entry.data.needs_account, true, row.id)
                test.eq(entry.data.group, row.group, row.id)
                test.is_nil(entry.data.selected, row.id)
                test.eq(components(entry.data.packages, row.id), row.packages, row.id)
                for _, package in ipairs(entry.data.packages) do
                    test.eq(type(package.description), "string", package.component)
                end
            end
        end)

        test.it("maps the web search journey onto the research provider choice", function()
            local web_search = profile("web_search")
            test.eq(web_search.data.within, "research")
            test.is_nil(web_search.data.placement)
            local research = profile("research")
            test.eq("search_provider=" .. components(web_search.data.packages, "web_search"), choices(research))
        end)

        test.it("keeps administrator settings out of setup", function()
            local entry = profile("administrator")
            test.eq(entry.data.placement, "administrator")
            test.eq(components(entry.data.packages, "administrator"), "kickside/self-reflection")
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
            local entries, err = registry.find({ [".ns"] = "app.composition", ["meta.type"] = PROFILE_TYPE })
            test.is_nil(err)
            local journeys = 0
            for _, entry in ipairs(entries) do
                if entry.data.journey ~= nil then journeys = journeys + 1 end
            end
            test.eq(journeys, #expected)
            for _, row in ipairs(expected) do
                local journey = profile(row.id).data.journey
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
            end
        end)

        test.it("binds Work and Mail administrator grants as objects", function()
            local work = profile_binding(profile("work"), "kickside/work", "kickside.work:registry_admin_grant")
            local mail = profile_binding(profile("mail"), "kickside/mail", "kickside.mail:library_editor_grant")
            test.not_nil(work)
            test.not_nil(mail)
            for _, grant in ipairs({ work, mail }) do
                test.eq(grant.subject_id, "app.security:admin")
                test.eq(grant.subject_type, "group")
                test.eq(grant.access_mask, 3)
            end
        end)

        test.it("preserves saved workflows profile references", function()
            local saved = profile("workflows")
            test.is_nil(saved.meta.type)
            test.is_nil(saved.data.journey)
            test.eq(components(saved.data.packages, "workflows"), "kickside/code-execution kickside/blocks kickside/workflows")
            local owners = { profile("automation"), profile("foundation") }
            for _, package in ipairs(saved.data.packages) do
                for _, parameter in ipairs(package.parameters or {}) do
                    local value = nil
                    for _, owner in ipairs(owners) do
                        value = value or profile_binding(owner, package.component, parameter.name)
                    end
                    test.eq(value, parameter.value, parameter.name)
                end
            end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
