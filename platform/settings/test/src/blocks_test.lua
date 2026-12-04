local http_client = require("http_client")
local json = require("json")
local registry = require("registry")
local security = require("security")
local system = require("system")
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

        test.it("reads an updated overlay namespace at the same registry version", function()
            local owner = "app:block_catalog_test"
            local entry = {id = "app:overlay_extension", kind = "registry.entry",
                meta = {type = "test.settings.extension"}, data = {settings_ns = "app.fixture.before"}}
            local function catalog()
                return blocks.build(assert(blocks.declared()), {
                    ["app.fixture.before"] = true, ["app.fixture.after"] = true,
                })
            end
            local add = assert(registry.overlay(owner)):changes()
            add:create(entry)
            assert(add:apply())
            local version = assert(registry.snapshot()):version():id()
            local before = catalog()
            entry.data.settings_ns = "app.fixture.after"
            local update = assert(registry.overlay(owner)):changes()
            update:update(entry)
            assert(update:apply())
            local current_version = assert(registry.snapshot()):version():id()
            local after = catalog()
            local cleanup = assert(registry.overlay(owner)):changes()
            cleanup:delete(entry.id)
            assert(cleanup:apply())

            test.eq(version, current_version)
            local function check(catalog, claimed, unclaimed)
                local by_key = {}
                for _, block in ipairs(catalog) do by_key[block.key] = block end
                local expected = {"app.fixture.literal", claimed, "app.fixture.extension"}
                eq_namespaces(expected, assert(by_key["fixture-composite"].namespaces))
                eq_namespaces(expected, by_key["fixture-composite"].config.namespaces)
                test.is_nil(by_key[claimed])
                test.not_nil(by_key[unclaimed])
            end
            check(before, "app.fixture.before", "app.fixture.after")
            check(after, "app.fixture.after", "app.fixture.before")
        end)

        test.it("omits malformed blocks and serves healthy blocks and auto-blocks", function()
            local invalid = {
                invalid_selector = {select = "test.settings.extension", select_field = "settings_ns"},
                empty_selector = {select = {}, select_field = "settings_ns"},
                no_meta_field = {select = {[".ns"] = "app"}, select_field = "settings_ns"},
                invalid_field = {select = {["meta.type"] = "test.settings.extension"}, select_field = false},
            }
            local scope = assert(security.new_scope({assert(security.policy("app:settings_admin_policy"))}))
            local store = assert(security.token_store("app:tokens"))
            local token = assert(store:create(security.new_actor("admin", {}), scope, {expiration = "1h"}))
            local gateway = assert(system.supervisor.state("app:gateway"))
            local port = assert(gateway.details:match(":(%d+)$"))
            local changes = assert(registry.snapshot()):changes()
            for key, data in pairs(invalid) do
                data.key = key
                data.namespace = "kickside.settings.test"
                changes:create({id = "app:block." .. key, kind = "registry.entry",
                    meta = {type = "kickside.settings:block"}, data = data})
            end
            local metadata_ids = {"app:block.metadata_only", "app:metadata_only_extension"}
            changes:create({id = metadata_ids[1], kind = "registry.entry", meta = {type = "kickside.settings:block"}})
            changes:create({id = metadata_ids[2], kind = "registry.entry", meta = {type = "test.settings.extension"}})
            assert(changes:apply())
            local response, request_err = http_client.get("http://127.0.0.1:" .. port .. "/api/settings/blocks",
                {headers = {Authorization = "Bearer " .. token}})
            local cleanup = assert(registry.snapshot()):changes()
            for key in pairs(invalid) do cleanup:delete("app:block." .. key) end
            cleanup:delete(metadata_ids)
            assert(cleanup:apply())

            assert(not request_err, request_err)
            test.eq(200, response.status_code, response.body)
            local body = assert(json.decode(response.body))
            test.is_true(body.success)
            local by_key = {}
            for _, block in ipairs(body.blocks) do by_key[block.key] = block end
            test.not_nil(by_key["fixture-composite"])
            test.not_nil(by_key["fixture-literal"])
            test.eq("kickside.settings.test", by_key["kickside.settings.test"].namespace)
            eq_namespaces({"app.fixture.literal", "app.fixture.extension"}, by_key["fixture-composite"].namespaces)
            test.eq(6, #body.diagnostics)
            local expected = {
                invalid_selector = "registry filter",
                empty_selector = "meta field",
                no_meta_field = "meta field",
                invalid_field = "descriptor field",
                metadata_only = "data table",
                fixture_composite = "app:metadata_only_extension",
            }
            for _, diagnostic in ipairs(body.diagnostics) do
                local key = assert(diagnostic.details.block_id:match("^app:block%.(.+)$"))
                test.is_nil(by_key[key])
                test.eq(errors.INVALID, diagnostic.kind)
                test.not_nil(diagnostic.message:find(assert(expected[key]), 1, true))
                expected[key] = nil
            end
            test.is_nil(next(expected))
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
