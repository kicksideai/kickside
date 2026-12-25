local test = require("test")
local funcs = require("funcs")
local registry = require("registry")
local json = require("json")
local security = require("security")
local list_tools = require("list_tools")
local list_traits = require("list_traits")

local TRAIT_ID = "kickside.agents.traits:artifacts"
local TOOL_ID = "kickside.agents.traits:create_artifact"

local function call_tool(args)
    local actor = security.new_actor("artifact_test_user", {})
    local scope = security.named_scope("wippy.security:process")
    return funcs.new():with_actor(actor):with_scope(scope):call(TOOL_ID, args)
end

local function define_tests()
    test.describe("Artifacts capability", function()
        test.it("rejects fenced chart configuration and JSON mislabeled as HTML", function()
            for _, content in ipairs({ ' \t```chart\n{"type":"bar"}\n```', '\n{"type":"bar"}', '  [47,12]' }) do
                local result, err = call_tool({ title = "Chart", content_type = "text/html", content = content })
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID), tostring(err))
                test.contains(tostring(err), "HTML")
            end
        end)

        test.it("accepts a self-contained SVG bar chart as HTML", function()
            local html = '<!doctype html><html><body><svg viewBox="0 0 100 60"><rect width="47" height="10"/><rect y="20" width="12" height="10"/></svg></body></html>'
            local result, err = call_tool({ title = "Chart", content_type = "text/html", content = html })
            test.is_nil(err, tostring(err))
            test.eq(result._control.artifacts[1].content, html)
            test.eq(result._control.artifacts[1].content_type, "text/html")
        end)

        test.it("draws a chart spec into a Markdown artifact holding the SVG chart and its data table", function()
            local result, err = call_tool({ title = "Units", chart = { kind = "bar", labels = { "Tea", "Coffee" },
                series = { { name = "Units", values = { 120, 80 } } } } })
            test.is_nil(err, tostring(err))
            local artifact = result._control.artifacts[1]
            test.eq(artifact.content_type, "text/markdown")
            test.contains(artifact.content, '<svg xmlns="http://www.w3.org/2000/svg" width="100%"')
            test.contains(artifact.content, '<td>Tea</td><td align="right">120</td>')
        end)

        test.it("edits a chart artifact with a new chart spec", function()
            local id = "0190a1b2-c3d4-7e5f-8a9b-0c1d2e3f4a5b"
            local result, err = call_tool({ artifact_id = id, title = "Units", chart = { kind = "line", labels = { "A", "B" },
                series = { { name = "Units", values = { 1, 2 } } } } })
            test.is_nil(err, tostring(err))
            test.eq(result._control.artifacts[1].id, id)
            test.contains(result.message, "Artifact edit queued")
        end)

        test.it("refuses a chart combined with another mode, with props, or that cannot be drawn", function()
            local chart = { kind = "bar", labels = { "A" }, series = { { name = "S", values = { 1 } } } }
            for _, args in ipairs({
                { title = "C", chart = chart, content = "# x" },
                { title = "C", chart = chart, tag_name = "fixture-card" },
                { title = "C", chart = chart, props = { a = 1 } },
                { title = "C", chart = { kind = "bar", labels = { "A" }, series = { { name = "S", values = { 1, 2 } } } } },
            }) do
                local result, err = call_tool(args)
                test.is_nil(result)
                test.is_true(errors.is(err, errors.INVALID), tostring(err))
            end
        end)

        test.it("opens HTML that carries script in the side panel instead of the thread", function()
            local html = '<!doctype html><html><body><canvas id="c"></canvas><SCRIPT>draw()</SCRIPT></body></html>'
            for _, render in ipairs({ "inline", false }) do
                local result, err = call_tool({ title = "Live", content_type = "text/html", content = html, render = render or nil })
                test.is_nil(err, tostring(err))
                test.eq(result._control.artifacts[1].type, "standalone")
            end
            local framed = call_tool({ title = "Live", content_type = "text/html", content = html, render = "inline-interactive" })
            test.eq(framed._control.artifacts[1].type, "inline-interactive")
            local plain = call_tool({ title = "Static", content_type = "text/html", content = "<p>no script</p>" })
            test.is_nil(plain._control.artifacts[1].type)
            local markdown = call_tool({ title = "Note", content = "<script>x()</script> text" })
            test.is_nil(markdown._control.artifacts[1].type)
        end)

        test.it("preserves long whitespace runs in valid HTML byte for byte", function()
            local html = string.rep(" ", 128 * 1024) .. '<div>before'
                .. string.rep(" ", 512 * 1024) .. 'after</div>\t\n'
            local result, err = call_tool({ title = "Large HTML", content_type = "text/html", content = html })
            test.is_nil(err, tostring(err))
            test.eq(result._control.artifacts[1].content, html)
            test.eq(result._control.artifacts[1].content_type, "text/html")
        end)

        test.it("describes the artifact tool without exposing it as a standalone tool", function()
            local trait, trait_err = registry.get(TRAIT_ID)
            test.is_nil(trait_err, tostring(trait_err))
            test.not_nil(trait)
            test.eq(trait.kind, "registry.entry")
            test.eq(trait.meta.type, "agent.trait")
            test.is_true(trait.meta.public)
            test.eq((trait.data.tools or {})[1], TOOL_ID)

            local tool, tool_err = registry.get(TOOL_ID)
            test.is_nil(tool_err, tostring(tool_err))
            test.not_nil(tool)
            test.eq(tool.kind, "function.lua")
            test.eq(tool.meta.type, "tool")
            test.is_nil(tool.meta.public)
            test.eq(tool.meta.llm_alias, "CreateArtifact")
            local rows = list_tools.page({ tool }, { want_ids = { [TOOL_ID] = true } })
            test.eq(#rows, 0)
            local details, details_err = list_traits.declared_tools(trait.data.tools)
            test.is_nil(details_err, tostring(details_err))
            test.eq(#details, 1)
            test.eq(details[1].id, TOOL_ID)
            test.eq(details[1].llm_description, tool.meta.llm_description)
            test.is_false(details[1].public)
        end)

        test.it("the capability catalog marks the capabilities a new agent starts with", function()
            local marked = {}
            for _, id in ipairs({ TRAIT_ID, "kickside.uploads.traits:file_manager", "kickside.agents.traits:time_aware" }) do
                local entry, err = registry.get(id)
                test.is_nil(err)
                local row, row_err = list_traits.describe(entry)
                test.is_nil(row_err)
                test.eq(row.id, id)
                marked[id] = row.default
            end
            test.is_true(marked[TRAIT_ID])
            test.is_true(marked["kickside.uploads.traits:file_manager"])
            test.is_false(marked["kickside.agents.traits:time_aware"])
        end)

        test.it("emits standalone artifact control data by default", function()
            local result, err = call_tool({
                title = "Standalone notes",
                content = "# Notes",
                content_type = "text/markdown",
            })
            test.is_nil(err, tostring(err))
            test.is_true(result.success)
            local artifact = result._control.artifacts[1]
            test.eq(artifact.title, "Standalone notes")
            test.eq(artifact.content, "# Notes")
            test.eq(artifact.content_type, "text/markdown")
            test.eq(artifact.display_type, "standalone")
            test.is_false(artifact.instructions)
        end)

        test.it("defaults omitted text content types to published Markdown semantics", function()
            for _, content in ipairs({ "# Notes", '<div id="chart"></div>' }) do
                local result, err = call_tool({ title = "Typed artifact", content = content })
                test.is_nil(err, tostring(err))
                test.eq(result._control.artifacts[1].content, content)
                test.eq(result._control.artifacts[1].content_type, "text/markdown")
            end
        end)

        test.it("keeps inline mode explicit", function()
            local result, err = call_tool({
                title = "Inline notes",
                content = "Supporting detail",
                content_type = "text/markdown",
                instructions = true,
            })
            test.is_nil(err, tostring(err))
            local artifact = result._control.artifacts[1]
            test.eq(artifact.display_type, "inline")
            test.is_true(artifact.instructions)
        end)

        test.it("declares a plain object input root and keeps mode rules in the handler", function()
            local tool = registry.get(TOOL_ID)
            local schema = json.decode(tool.meta.input_schema)
            test.eq(schema.type, "object")
            for _, keyword in ipairs({ "oneOf", "anyOf", "allOf", "not", "enum", "const" }) do
                test.is_nil(schema[keyword], keyword)
            end
            test.eq(schema.required[1], "title")
            test.is_false(schema.additionalProperties)
        end)

        test.it("rejects every call that does not choose exactly one content mode", function()
            local cases = {
                { title = "None" },
                { title = "Text and tag", content = "# Notes", tag_name = "kickside-status-card" },
                { title = "Text and package", content = "# Notes", resource_kind = "page", resource_id = "app:page" },
                { title = "Tag and package", tag_name = "kickside-status-card", resource_kind = "component", resource_id = "app:card" },
                { title = "Content type with tag", content_type = "text/markdown", tag_name = "kickside-status-card" },
                { title = "Content type with package", content_type = "text/html", resource_kind = "page", resource_id = "app:page" },
            }
            for _, args in ipairs(cases) do
                local result, err = call_tool(args)
                test.is_nil(result, args.title)
                test.is_true(errors.is(err, errors.INVALID), args.title .. ": " .. tostring(err))
                test.contains(tostring(err), "choose exactly one mode", args.title)
            end
        end)

        test.it("rejects incomplete modes with a typed error naming the missing field", function()
            local cases = {
                { args = { title = "Type only", content_type = "text/markdown" }, message = "content must be a non-empty string" },
                { args = { title = "Kind only", resource_kind = "page" }, message = "resource_id must be a non-empty string" },
                { args = { title = "Id only", resource_id = "app:page" }, message = "resource_kind must be component or page" },
                { args = { title = "Props in text", content = "# Notes", props = { a = 1 } }, message = "props are only valid in component modes" },
            }
            for _, case in ipairs(cases) do
                local result, err = call_tool(case.args)
                test.is_nil(result, case.args.title)
                test.is_true(errors.is(err, errors.INVALID), case.args.title .. ": " .. tostring(err))
                test.contains(tostring(err), case.message, case.args.title)
            end
        end)

        test.it("grants both artifact metadata readers wippy.views:public_metadata_reader_runtime", function()
            for _, entry_id in ipairs({ "kickside.agents.traits:build_artifacts_catalog", TOOL_ID }) do
                local entry, err = registry.get(entry_id)
                test.is_nil(err, tostring(err))
                test.not_nil(entry, entry_id)
                local policies = entry.data and entry.data.security and entry.data.security.policies or {}
                local found = false
                for _, policy in ipairs(policies) do
                    if policy == "wippy.views:public_metadata_reader_runtime" then
                        found = true
                        break
                    end
                end
                test.is_true(found, entry_id .. " must declare wippy.views:public_metadata_reader_runtime")
            end
        end)

        test.it("rejects component tags outside the approved live catalog", function()
            local result, err = call_tool({
                title = "Status card",
                tag_name = "unregistered-example-status-card",
                props = { status = "ready" },
            })
            test.is_nil(result)
            test.not_nil(err)
            test.contains(tostring(err), "not an approved auto-registered component", tostring(err))
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

return { run = function(options) return run_cases(options) end }
