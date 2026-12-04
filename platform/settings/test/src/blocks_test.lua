local registry = require("registry")
local test = require("test")
local blocks = require("settings_blocks")

local function eq_namespaces(expected: {string}, actual: {string})
    test.eq(#expected, #actual)
    for index, namespace in ipairs(expected) do test.eq(namespace, actual[index]) end
end

local function define_tests()
    test.describe("KickSide Settings Blocks", function()
        test.it("claims selected namespaces and passes them to the editor", function()
            local declared = assert(blocks.declared())
            local repeated = assert(blocks.declared())
            for index, block in ipairs(declared) do
                test.is_true(rawequal(block, repeated[index]), "reuses the block at the same registry version")
            end
            local catalog = blocks.build(declared, {
                ["app.fixture.literal"] = true, ["app.fixture.extension"] = true, ["app.fixture.other"] = true,
            })
            local composite, literal, other
            for _, block in ipairs(catalog) do
                if block.key == "fixture-composite" then composite = block end
                if block.key == "fixture-literal" then literal = block end
                if block.namespace == "app.fixture.other" then other = block end
                test.neq("app.fixture.extension", block.namespace)
                test.neq("app.fixture.literal", block.namespace)
            end
            local claims = assert(composite.namespaces)
            eq_namespaces({"app.fixture.literal", "app.fixture.extension"}, claims)
            eq_namespaces(claims, composite.config.namespaces)
            test.eq("preserved", composite.config.label)
            eq_namespaces({"app.fixture.other_literal"}, assert(literal.namespaces))
            eq_namespaces({"untouched"}, literal.config.namespaces)
            test.not_nil(other)
        end)

        test.it("refuses a non-filter selector after a registry change", function()
            assert(blocks.declared())
            local id = "app:block.invalid_selector"
            local changes = assert(registry.snapshot()):changes()
            changes:create({id = id, kind = "registry.entry", meta = {type = "kickside.settings:block"},
                data = {key = "invalid-selector", select = "app.fixture.descriptor", select_field = "settings_ns"}})
            assert(changes:apply())
            local declared, err = blocks.declared()
            local cleanup = assert(registry.snapshot()):changes()
            cleanup:delete(id)
            assert(cleanup:apply())
            test.is_nil(declared)
            test.is_true(errors.is(err, errors.INVALID))
            test.is_true(err:message():find(id, 1, true) ~= nil)
            assert(blocks.declared())
        end)

        test.it("synthesizes an auto-block for a visible namespace with no explicit block", function()
            local out = blocks.build({}, { ["kickside.atlassian"] = true })
            test.eq(#out, 1)
            test.eq(out[1].namespace, "kickside.atlassian")
            test.eq(out[1].key, "kickside.atlassian")
            test.eq(out[1].title, "Atlassian")
            test.is_nil(out[1].component_tag)
        end)

        test.it("an explicit block suppresses the auto-block for the same namespace", function()
            local declared = { {
                key = "rasterize", title = "Rasterization",
                namespace = "kickside.uploads.rasterize", group = "Uploads",
            } }
            local out = blocks.build(declared, { ["kickside.uploads.rasterize"] = true })
            local count = 0
            for _, b in ipairs(out) do
                if b.namespace == "kickside.uploads.rasterize" then count = count + 1 end
            end
            test.eq(count, 1)
            test.eq(out[1].title, "Rasterization")
        end)

        test.it("a bespoke block claims its extra namespaces so none gets an auto-block", function()
            local declared = { {
                key = "storage", title = "Files & Uploads", group = "Uploads",
                component_tag = "kickside-settings-storage",
                namespaces = { "kickside.uploads", "kickside.uploads.documents", "kickside.uploads.rasterize" },
            } }
            local out = blocks.build(declared, {
                ["kickside.uploads"] = true,
                ["kickside.uploads.documents"] = true,
                ["kickside.uploads.rasterize"] = true,
                ["kickside.other"] = true,
            })
            -- Only the bespoke block + the one uncovered namespace's auto-block remain.
            test.eq(#out, 2)
            local has_storage, auto_other, upload_autoblocks = false, false, 0
            for _, b in ipairs(out) do
                if b.component_tag == "kickside-settings-storage" then has_storage = true end
                if b.namespace == "kickside.other" then auto_other = true end
                if type(b.namespace) == "string" and b.namespace:find("^kickside%.uploads") then
                    upload_autoblocks = upload_autoblocks + 1
                end
            end
            test.is_true(has_storage)
            test.is_true(auto_other)
            test.eq(upload_autoblocks, 0)
        end)

        test.it("keeps an explicit component block and still auto-blocks other namespaces", function()
            local declared = { {
                key = "sso", title = "Single sign-on",
                group = "Security", order = 10, component_tag = "kickside-sso-admin",
            } }
            local out = blocks.build(declared, { ["kickside.google"] = true })
            test.eq(#out, 2)
            -- Grouped explicit block leads; ungrouped auto-block trails.
            test.eq(out[1].component_tag, "kickside-sso-admin")
            test.eq(out[2].namespace, "kickside.google")
        end)

        test.it("orders by group, then order, then title", function()
            local declared = {
                { key = "b", title = "Beta", group = "Security", order = 20 },
                { key = "a", title = "Alpha", group = "Security", order = 10 },
            }
            local out = blocks.build(declared, {})
            test.eq(out[1].key, "a")
            test.eq(out[2].key, "b")
        end)

        test.it("humanizes a namespace into a readable title", function()
            test.eq(blocks.humanize("kickside.llm_ocr"), "Llm Ocr")
            test.eq(blocks.humanize("kickside.uploads.documents"), "Uploads Documents")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options)
    return run_cases(options)
end

return { run = run }
