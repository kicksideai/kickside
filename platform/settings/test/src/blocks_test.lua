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

local function list_blocks(policy_ids: {string})
    local policies = {}
    for _, id in ipairs(policy_ids) do policies[#policies + 1] = assert(security.policy(id)) end
    local scope = assert(security.new_scope(policies))
    local store = assert(security.token_store("app:tokens"))
    local token = assert(store:create(security.new_actor("admin", {}), scope, {expiration = "1h"}))
    local gateway = assert(system.supervisor.state("app:gateway"))
    local port = assert(gateway.details:match(":(%d+)$"))
    return http_client.get("http://127.0.0.1:" .. port .. "/api/settings/blocks",
        {headers = {Authorization = "Bearer " .. token}})
end

local function by_key(block_list: unknown): {[string]: any}
    assert(type(block_list) == "table", "expected an array of Settings blocks")
    local result: {[string]: any} = {}
    for _, block in ipairs(block_list) do result[block.key] = block end
    return result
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
            eq_namespaces({"app.fixture.primary", "app.fixture.other_literal"}, literal.config.namespaces)
            test.not_nil(other)
        end)

        test.it("uses the declared namespace field for each block sharing a selector", function()
            local ids = {"app:block.retained_field", "app:block.default_field", "app:two_namespaces"}
            local filter = {["meta.type"] = "test.settings.two_fields"}
            local changes = assert(registry.snapshot()):changes()
            changes:create({id = ids[1], kind = "registry.entry", meta = {type = "kickside.settings:block"},
                data = {key = "retained-field", select = filter, select_field = "config_namespace"}})
            changes:create({id = ids[2], kind = "registry.entry", meta = {type = "kickside.settings:block"},
                data = {key = "default-field", select = filter}})
            changes:create({id = ids[3], kind = "registry.entry", meta = {type = "test.settings.two_fields"},
                data = {config_namespace = "app.retained", settings_ns = "app.current"}})
            assert(changes:apply())
            local declared, err, diagnostics = blocks.declared({["app.retained"] = true, ["app.current"] = true})
            local cleanup = assert(registry.snapshot()):changes()
            cleanup:delete(ids)
            assert(cleanup:apply())

            test.is_nil(err)
            test.is_nil(diagnostics)
            local catalog = by_key(assert(declared))
            eq_namespaces({"app.retained"}, assert(catalog["retained-field"].namespaces))
            eq_namespaces({"app.current"}, assert(catalog["default-field"].namespaces))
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

        test.it("serves healthy blocks and diagnoses malformed selections", function()
            local invalid = {
                invalid_selector = {select = "test.settings.extension"},
                empty_selector = {select = {}},
                invalid_field = {select = {["meta.type"] = "test.settings.extension"}, select_field = false},
                orphan_field = {select_field = "config_namespace"},
                no_meta_field = {select = {[".ns"] = "app"}},
                wrong_kind = {select = {["meta.type"] = "test.settings.extension", [".kind"] = "contract.binding"}},
                definition_selector = {select = {["meta.type"] = "kickside.settings:definition"}},
                block_selector = {select = {["meta.type"] = "kickside.settings:block"}},
            }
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
            local response, request_err = list_blocks({"app:settings_admin_policy"})
            local cleanup = assert(registry.snapshot()):changes()
            for key in pairs(invalid) do cleanup:delete("app:block." .. key) end
            cleanup:delete(metadata_ids)
            assert(cleanup:apply())

            assert(not request_err, request_err)
            test.eq(200, response.status_code, response.body)
            local body = assert(json.decode(response.body))
            test.is_true(body.success)
            local catalog = by_key(body.blocks)
            test.eq("kickside-settings-about", catalog.about.component_tag)
            test.not_nil(catalog["fixture-composite"])
            test.not_nil(catalog["fixture-literal"])
            test.eq("kickside.settings.test", catalog["kickside.settings.test"].namespace)
            eq_namespaces({"app.fixture.literal", "app.fixture.extension"}, catalog["fixture-composite"].namespaces)
            test.eq(10, #body.diagnostics)
            local expected = {
                invalid_selector = "registry filter",
                empty_selector = "meta field",
                invalid_field = "descriptor field",
                orphan_field = "registry filter",
                no_meta_field = "meta field",
                wrong_kind = "registry.entry",
                definition_selector = "settings definitions or blocks",
                block_selector = "settings definitions or blocks",
                metadata_only = "data table",
                fixture_composite = "settings_ns",
            }
            for _, diagnostic in ipairs(body.diagnostics) do
                local key = assert(diagnostic.details.block_id:match("^app:block%.(.+)$"))
                if key == "fixture_composite" then
                    test.not_nil(catalog["fixture-composite"])
                    test.eq("Fixture composite", diagnostic.details.block_title)
                else
                    test.is_nil(catalog[key])
                end
                test.eq(errors.INVALID, diagnostic.kind)
                test.not_nil(diagnostic.message:find(assert(expected[key]), 1, true))
                expected[key] = nil
            end
            test.is_nil(next(expected))
        end)

        test.it("folds visible claims for a delegated administrator without descriptor access", function()
            local changes = assert(registry.snapshot()):changes()
            local id = "app:block.fixture_hidden"
            changes:create({id = id, kind = "registry.entry", meta = {type = "kickside.settings:block"}, data = {
                key = "fixture-hidden", select = {["meta.type"] = "test.settings.hidden"},
            }})
            assert(changes:apply())
            local response, err = list_blocks({"app:settings_catalog_policy", "app:settings_catalog_binding", "app:settings_reader_policy"})
            local cleanup = assert(registry.snapshot()):changes()
            cleanup:delete(id)
            assert(cleanup:apply())

            assert(not err, err)
            test.eq(200, response.status_code, response.body)
            local catalog = by_key(assert(json.decode(response.body)).blocks)
            test.is_nil(catalog.about)
            eq_namespaces({"app.fixture.literal", "app.fixture.extension"}, catalog["fixture-composite"].config.namespaces)
            test.is_nil(catalog["app.fixture.extension"])
            test.is_nil(catalog["app.fixture.hidden"])
            test.is_nil(catalog["fixture-hidden"].namespaces)
        end)

        test.it("claims a visible namespace only when the caller can open its editor", function()
            local id = "app:block.restricted_editor"
            local changes = assert(registry.snapshot()):changes()
            changes:create({id = id, kind = "registry.entry", meta = {type = "kickside.settings:block"}, data = {
                key = "restricted-editor", namespace = "kickside.settings.test", component_tag = "fixture-editor",
                access = "kickside.settings.api:get_about.endpoint",
            }})
            assert(changes:apply())
            local admin = list_blocks({"app:settings_admin_policy"})
            local delegated = list_blocks({"app:settings_catalog_policy", "app:settings_catalog_binding", "app:settings_reader_policy"})
            local cleanup = assert(registry.snapshot()):changes()
            cleanup:delete(id)
            assert(cleanup:apply())

            test.eq(200, admin.status_code)
            test.eq(200, delegated.status_code)
            local allowed = by_key(assert(json.decode(admin.body)).blocks)
            local restricted = by_key(assert(json.decode(delegated.body)).blocks)
            test.eq("fixture-editor", allowed["restricted-editor"].component_tag)
            test.is_nil(allowed["kickside.settings.test"])
            test.is_nil(restricted["restricted-editor"])
            test.eq("kickside.settings.test", restricted["kickside.settings.test"].namespace)
            test.is_nil(restricted["kickside.settings.test"].component_tag)
        end)

        test.it("rejects foreign claims and awards shared claims by block order", function()
            local changes = assert(registry.snapshot()):changes()
            local ids = {"app:block.a_second", "app:block.foreign", "app.foreign:descriptor"}
            changes:create({id = ids[1], kind = "registry.entry", meta = {type = "kickside.settings:block"}, data = {
                key = "second", order = 20,
                select = {["meta.type"] = "test.settings.extension"},
            }})
            changes:create({id = ids[2], kind = "registry.entry", meta = {type = "kickside.settings:block"}, data = {
                key = "foreign", select = {["meta.type"] = "test.settings.foreign"},
            }})
            changes:create({id = ids[3], kind = "registry.entry", meta = {type = "test.settings.foreign"},
                data = {settings_ns = "app.foreignish"}})
            assert(changes:apply())
            local declared, err, diagnostics = blocks.declared()
            local cleanup = assert(registry.snapshot()):changes()
            cleanup:delete(ids)
            assert(cleanup:apply())

            test.is_nil(err)
            local catalog = by_key(blocks.build(assert(declared), {["app.foreignish"] = true}))
            eq_namespaces({"app.fixture.literal", "app.fixture.extension"}, catalog["fixture-composite"].namespaces)
            test.is_nil(catalog.second.namespace)
            test.is_nil(catalog.second.namespaces)
            test.is_nil(catalog.foreign.namespaces)
            test.eq("app.foreignish", catalog["app.foreignish"].namespace)
            local problems = assert(diagnostics)
            test.eq(2, #problems)
            test.eq(ids[1], problems[1].details.block_id)
            test.not_nil(problems[1].message:find("Fixture composite", 1, true))
            test.eq(ids[2], problems[2].details.block_id)
            test.not_nil(problems[2].message:find("outside", 1, true))
        end)

        test.it("keeps primary namespaces when earlier blocks claim them as extras", function()
            local namespace = "app.fixture.extension"
            local ids = {"app:block.literal_claim", "app:block.primary", "app:block.other_primary"}
            local changes = assert(registry.snapshot()):changes()
            local declarations = {
                {key = "literal-claim", order = 5, namespaces = {namespace, "app.fixture.remaining"}},
                {key = "primary", order = 20, namespace = namespace},
                {key = "other-primary", order = 30, namespace = namespace},
            }
            for index, id in ipairs(ids) do
                changes:create({id = id, kind = "registry.entry", meta = {type = "kickside.settings:block"},
                    data = declarations[index]})
            end
            assert(changes:apply())
            local declared, err, diagnostics = blocks.declared()
            local cleanup = assert(registry.snapshot()):changes()
            cleanup:delete(ids)
            assert(cleanup:apply())

            test.is_nil(err)
            local catalog = by_key(blocks.build(assert(declared), {[namespace] = true}))
            test.is_nil(catalog[namespace])
            for _, key in ipairs({"primary", "other-primary"}) do
                test.eq(namespace, catalog[key].namespace)
                eq_namespaces({namespace}, catalog[key].config.namespaces)
            end
            for key, remaining in pairs({["literal-claim"] = "app.fixture.remaining",
                ["fixture-composite"] = "app.fixture.literal"}) do
                eq_namespaces({remaining}, assert(catalog[key].namespaces))
                eq_namespaces({remaining}, catalog[key].config.namespaces)
            end
            local problems = assert(diagnostics)
            test.eq(2, #problems)
            test.eq(ids[1], problems[1].details.block_id)
            test.eq("app:block.fixture_composite", problems[2].details.block_id)
            for _, problem in ipairs(problems) do
                test.not_nil(problem.message:find("already claimed by primary", 1, true))
            end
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
