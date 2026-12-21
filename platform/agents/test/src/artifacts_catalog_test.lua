local test = require("test")
local catalog = require("catalog")
local state = require("state")
local artifact = require("artifact")
return { run = test.run_cases(function()
    test.describe("Artifacts catalog failures", function()
        test.before_each(function()
            state.components = { { id = "fixture:card", announced = true, auto_register = true, tag_name = "fixture-card" } }
            state.pages = { { id = "fixture:page", announced = true, kind = "component" } }
            state.component_error, state.page_error, state.metadata_error, state.projection_error = nil, nil, nil, nil
            state.props = nil
        end)
        for _, field in ipairs({ "component_error", "page_error" }) do
            test.it("propagates " .. field .. " without a partial catalog", function()
                local failure = errors.new({ kind = errors.UNAVAILABLE, message = "catalog unavailable" })
                state[field] = failure
                local result, err = catalog.execute()
                test.is_nil(result)
                test.eq(err, failure)
            end)
        end
        for _, field in ipairs({ "component_error", "metadata_error", "projection_error" }) do
            test.it("preserves " .. field .. " when authoring an artifact", function()
                local failure = errors.new({ kind = errors.UNAVAILABLE, message = "catalog unavailable" })
                state[field] = failure
                local result, err = artifact.handler({ title = "Card", tag_name = "fixture-card", props = {} })
                test.is_nil(result)
                test.eq(err, failure)
            end)
        end
        test.it("preserves page catalog errors when authoring an artifact", function()
            local failure = errors.new({ kind = errors.UNAVAILABLE, message = "page catalog unavailable" })
            state.page_error = failure
            local result, err = artifact.handler({ title = "Page", resource_kind = "page", resource_id = "fixture:page" })
            test.is_nil(result)
            test.eq(err, failure)
        end)

        for _, field in ipairs({ "metadata_error", "projection_error" }) do
            test.it("propagates " .. field .. " of a component tag it describes", function()
                local failure = errors.new({ kind = errors.UNAVAILABLE, message = "metadata unavailable" })
                state[field] = failure
                local result, err = catalog.execute()
                test.is_nil(result)
                test.eq(err, failure)
            end)
        end

        test.it("describes each component tag with its description, its props and a tiny example", function()
            state.components[1].description = "Shows a summary card."
            state.props = { type = "object", properties = {
                heading = { type = "string", description = "Card heading" },
                count = { type = "number", description = "Items on the card" },
            } }
            local result, err = catalog.execute()
            test.is_nil(err)
            test.contains(result.prompt, "- tag_name=`fixture-card`: Shows a summary card.")
            test.contains(result.prompt, "props: `count` (number) Items on the card; `heading` (string) Card heading")
            test.contains(result.prompt, "example: `")
            test.contains(result.prompt, '"tag_name":"fixture-card"')
            test.contains(result.prompt, '"count":1')
        end)

        test.it("says when a component tag takes no props", function()
            local result = catalog.execute()
            test.contains(result.prompt, "- tag_name=`fixture-card`\n  props: none")
        end)

        test.it("keeps declared text to one bounded line without backticks", function()
            state.components[1].description = "First line\nsecond `line` " .. string.rep("x", 400)
            local result = catalog.execute()
            local line = result.prompt:match("tag_name=`fixture%-card`: ([^\n]*)") or ""
            test.is_true(line ~= "", "the component line carries its description")
            test.is_true(#line <= 160, tostring(#line))
            test.contains(line, "First line second line")
            test.is_nil((line:find("`", 1, true)))
        end)

        test.it("tells the model that components do not render in a chat protected by tool approval", function()
            local result = catalog.execute()
            test.contains(result.prompt, "do not render in a chat protected by tool approval")
        end)

        test.it("includes approved components and pages", function()
            local result, err = catalog.execute()
            test.is_nil(err)
            test.contains(result.prompt, "fixture-card")
            test.contains(result.prompt, "fixture:page")
            test.contains(result.prompt, "Never fabricate component or artifact tags")
            test.contains(result.prompt, "copy that exact tag")
        end)
    end)
end) }
