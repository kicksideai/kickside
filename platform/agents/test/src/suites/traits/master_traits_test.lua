-- Unit tests for the master-trait decision logic: the namespace allow-list matching
-- that bounds what a master can reach, and the id-set math the curator uses to build
-- the recompiled trait set. These are the pure cores; the tool/build-func glue around
-- them is covered by the integration harness.

local test = require("test")
local registry = require("registry")
local funcs = require("funcs")
local security = require("security")
local master_ns = require("master_ns")
local id_set = require("id_set")
local curator_specs = require("curator_specs")
local capability_context = require("capability_context")

local CURATOR = "kickside.agents.traits:trait_curator"
local MASTER = "kickside.agents.traits:trait_master"
local ROSTER = "kickside.agents.traits:agent_roster"
local FILE_MANAGER = "kickside.uploads.traits:file_manager"
local KB_READER = "kickside.knowledge.traits:kb_reader"
local PROMPT_FUNC = "kickside.agents.traits:active_traits_prompt"
local TOOL_FUNC = "kickside.agents.traits:trait_curator_tool"
local VALIDATE_CONTEXT_FUNC = "kickside.agents.traits:validate_trait_context"
local PROC_SCOPE = "wippy.security:process"

local function executor(context: any?): any
    local actor: any = security.new_actor("master_traits_test_user", {})
    local scope: any = security.named_scope(PROC_SCOPE)
    local e = funcs.new():with_actor(actor):with_scope(scope)
    if context then e = e:with_context(context) end
    return e
end

local function find_spec(specs: { any }, id: string): any
    for _, s in ipairs(specs) do if (s :: any).id == id then return s end end
    return nil
end

local function capability_ids(listed: any): { [string]: any }
    local out: { [string]: any } = {}
    for _, row in ipairs(listed.capabilities) do out[row.id] = row end
    return out
end

local function define_tests()
    test.describe("capability discovery", function()
        test.it("searches string tags and preserves unfiltered discovery", function()
            local listed, err = executor():call(TOOL_FUNC, { action = "list", q = "discoverystringtag" })
            test.is_nil(err)
            test.not_nil(capability_ids(listed)["app:public_trait_probe"])
            local all, all_err = executor():call(TOOL_FUNC, { action = "list", limit = 100 })
            test.is_nil(all_err)
            local probe = capability_ids(all)["app:public_trait_probe"]
            test.not_nil(probe)
            test.eq(probe.state, "available")
            test.is_nil(probe.description)
            test.is_true(all.success)

            local detailed, detailed_err = executor():call(TOOL_FUNC, {
                action = "list", q = "discoverystringtag", fields = { "description" },
            })
            test.is_nil(detailed_err)
            test.eq(type(capability_ids(detailed)["app:public_trait_probe"].description), "string")
        end)
        test.it("filters by title without bypassing namespace scope", function()
            local listed, err = executor():call(TOOL_FUNC, { action = "list", q = "Artifacts" })
            test.is_nil(err)
            local ids = capability_ids(listed)
            test.not_nil(ids["kickside.agents.traits:artifacts"])
            test.is_nil(ids["kickside.agents.traits:platform_manager"])
            local scoped, scope_err = executor({ namespaces = { "unavailable.namespace" } }):call(
                TOOL_FUNC, { action = "list", q = "Artifacts" })
            test.is_nil(scope_err)
            test.is_nil(capability_ids(scoped)["kickside.agents.traits:artifacts"])
        end)
        test.it("finds Knowledge Base Reader when the query words occur in different catalog fields", function()
            local args = { action = "list", q = "Query Knowledge Base", fields = { "description" } }
            local listed, err = executor():call(TOOL_FUNC, args)
            test.is_nil(err)
            local reader = capability_ids(listed)[KB_READER]
            test.not_nil(reader)
            test.eq(reader.title, "Knowledge Base Reader")
            test.eq(type(reader.description), "string")

            for _, context in ipairs({ { namespaces = { "app" } }, { trait_ids = { FILE_MANAGER } } }) do
                local scoped, scope_err = executor(context):call(TOOL_FUNC, args)
                test.is_nil(scope_err)
                test.is_nil(capability_ids(scoped)[KB_READER])
            end
        end)
        test.it("finds the capability for reading a named knowledge base", function()
            local listed, err = executor():call(TOOL_FUNC, {
                action = "list", q = "read a named knowledge base", fields = { "description" },
            })
            test.is_nil(err)
            local ids = capability_ids(listed)
            local explorer = ids["kickside.knowledge.traits:kb_explorer"]
            test.not_nil(explorer)
            test.is_nil(ids[KB_READER])
            test.contains(explorer.description, "Activate without context")
            test.contains(explorer.description, "FindKnowledgeBases")
            test.contains(explorer.description, "AskKB or SearchKB")
        end)
        test.it("uses word matches only when there is no literal phrase and keeps keyset order", function()
            local first_id = "app:public_trait_probe"
            local last_id = "app:reordered_trait_probe"
            local exec = executor({ trait_ids = { first_id, last_id } })
            local exact, exact_err = exec:call(TOOL_FUNC, { action = "list", q = "Public Trait Probe", limit = 1 })
            test.is_nil(exact_err)
            test.eq(exact.count, 1)
            test.eq(exact.capabilities[1].id, first_id)
            test.is_nil(exact.next_cursor)

            local args = { action = "list", q = "Probe   Public Trait", limit = 1 }
            local first, first_err = exec:call(TOOL_FUNC, args)
            test.is_nil(first_err)
            test.eq(first.count, 1)
            test.eq(first.capabilities[1].id, first_id)
            test.eq(first.next_cursor, first_id)
            args.cursor = first.next_cursor
            local last, last_err = exec:call(TOOL_FUNC, args)
            test.is_nil(last_err)
            test.eq(last.count, 1)
            test.eq(last.capabilities[1].id, last_id)
            test.is_nil(last.next_cursor)
        end)
        test.it("pages capabilities in id order with a cursor", function()
            local seen: { string } = {}
            local cursor: string? = nil
            repeat
                local page, err = executor():call(TOOL_FUNC, { action = "list", limit = 2, cursor = cursor })
                test.is_nil(err)
                test.is_true(#page.capabilities <= 2)
                for _, row in ipairs(page.capabilities) do seen[#seen + 1] = row.id end
                cursor = page.next_cursor
            until cursor == nil
            local all = executor():call(TOOL_FUNC, { action = "list", limit = 100 })
            test.eq(#seen, #all.capabilities)
            for index = 2, #seen do test.is_true(seen[index] > seen[index - 1]) end
        end)
    end)

    test.describe("master_ns.namespace_of", function()
        test.it("takes everything before the last colon", function()
            test.eq(master_ns.namespace_of("kickside.agents.traits:trait_curator"), "kickside.agents.traits")
            test.eq(master_ns.namespace_of("wippy.agent.research:agent"), "wippy.agent.research")
        end)
        test.it("maps a user agent to the synthetic user_agent namespace", function()
            test.eq(master_ns.namespace_of("user_agent:abc-123"), "user_agent")
        end)
        test.it("is empty for an id with no namespace", function()
            test.eq(master_ns.namespace_of("bare"), "")
            test.eq(master_ns.namespace_of(""), "")
        end)
    end)

    test.describe("master_ns.allowed", function()
        test.it("allows everything when unconfigured or wildcard", function()
            test.is_true(master_ns.allowed(nil, "anything:here"))
            test.is_true(master_ns.allowed({}, "user_agent:x"))
            test.is_true(master_ns.allowed({ "*" }, "wippy.agent.research:agent"))
        end)
        test.it("matches a namespace exactly", function()
            test.is_true(master_ns.allowed({ "user_agent" }, "user_agent:x"))
            test.is_true(master_ns.allowed({ "wippy.agent.research" }, "wippy.agent.research:agent"))
        end)
        test.it("matches under an entry as a dotted prefix", function()
            test.is_true(master_ns.allowed({ "wippy.agent" }, "wippy.agent.research:agent"))
            test.is_true(master_ns.allowed({ "kickside" }, "kickside.knowledge.traits:kb_reader"))
        end)
        test.it("rejects a namespace outside the list", function()
            test.is_false(master_ns.allowed({ "user_agent" }, "wippy.agent.research:agent"))
            test.is_false(master_ns.allowed({ "wippy.agent" }, "user_agent:x"))
            -- a prefix must be dotted: "wippy.age" must not match "wippy.agent.x"
            test.is_false(master_ns.allowed({ "wippy.age" }, "wippy.agent:agent"))
        end)
        test.it("rejects an id with no namespace under a real list", function()
            test.is_false(master_ns.allowed({ "user_agent" }, "bare"))
        end)
    end)

    -- test.eq compares tables by reference, so assert list contents through their
    -- joined form.
    local function joined(list: { string }): string
        return table.concat(list, ",")
    end

    test.describe("id_set", function()
        test.it("parses arrays and delimited strings into clean id lists", function()
            test.eq(joined(id_set.parse({ "a", "b", "a", "" })), "a,b")
            test.eq(joined(id_set.parse("a, b a")), "a,b")
            test.eq(joined(id_set.parse(nil)), "")
        end)
        test.it("add/remove/has are pure set ops", function()
            local base = { "a", "b" }
            test.eq(joined(id_set.add(base, "c")), "a,b,c")
            test.eq(joined(id_set.add(base, "a")), "a,b")
            test.eq(joined(base), "a,b")
            test.eq(joined(id_set.remove({ "a", "b", "c" }, "b")), "a,c")
            test.is_true(id_set.has(base, "a"))
            test.is_false(id_set.has(base, "z"))
        end)
        test.it("union keeps base ids first and de-duplicates the additions", function()
            -- the curator's full set = base traits + dynamic activations, no dupes
            test.eq(joined(id_set.union({ "curator", "roster" }, { "kb_reader", "roster" })),
                "curator,roster,kb_reader")
            test.eq(joined(id_set.union({}, { "x" })), "x")
        end)
    end)

    -- The curator emits config.traits as {id, context} specs (not plain ids) so the
    -- per-trait context survives the active-traits recompile. The critical property:
    -- the curator re-seeds its own base_traits, so a SECOND activation still unions onto
    -- the full base instead of an empty one (the bug a plain-id list caused).
    test.describe("curator_specs.build", function()
        test.it("carries each trait's config + seeds the curator and roster", function()
            local tc = { [ROSTER] = { namespaces = { "user_agent" } } }
            local specs = curator_specs.build({ CURATOR, ROSTER }, { "kb_reader" }, tc, "user_agent:a")
            test.eq(#specs, 3)
            local cur = find_spec(specs, CURATOR)
            test.not_nil(cur)
            test.eq((cur :: any).context.self_id, "user_agent:a")
            test.is_true(id_set.has(id_set.parse((cur :: any).context.base_traits), ROSTER))
            test.not_nil((cur :: any).context.trait_contexts)
            -- the dynamic set rides the curator's own context, not a separate session key
            test.is_true(id_set.has(id_set.parse((cur :: any).context.master_active), "kb_reader"))
            local ros = find_spec(specs, ROSTER)
            test.eq((ros :: any).context.self_id, "user_agent:a")
            test.eq(((ros :: any).context.namespaces or {})[1], "user_agent")
        end)

        test.it("does not feed curator runtime fields back into trait_contexts", function()
            local tc = {
                [CURATOR] = {
                    namespaces = { "test.agent" },
                    base_traits = { "bad" },
                    master_active = { "bad" },
                    master_contexts = { bad = true },
                    self_id = "bad",
                    trait_contexts = {},
                },
            }
            local specs = curator_specs.build({ CURATOR }, {}, tc, "user_agent:a")
            local cur = find_spec(specs, CURATOR)
            test.not_nil(cur)
            test.eq(((cur :: any).context.namespaces or {})[1], "test.agent")
            test.not_nil((cur :: any).context.trait_contexts)
            test.is_false((cur :: any).context.trait_contexts[CURATOR] == (cur :: any).context)
            test.eq((cur :: any).context.trait_contexts[CURATOR].base_traits, nil)
            test.eq((cur :: any).context.trait_contexts[CURATOR].master_active, nil)
            test.eq((cur :: any).context.trait_contexts[CURATOR].master_contexts, nil)
            test.eq((cur :: any).context.trait_contexts[CURATOR].self_id, nil)
            test.eq((cur :: any).context.trait_contexts[CURATOR].trait_contexts, nil)
        end)

        test.it("carries activation-time context for dynamic traits", function()
            local specs = curator_specs.build({ CURATOR }, { "kickside.knowledge.traits:kb_reader" }, {}, "user_agent:a", {
                ["kickside.knowledge.traits:kb_reader"] = { kb_ids = { "kb-1" } },
            })
            local kb = find_spec(specs, "kickside.knowledge.traits:kb_reader")
            test.not_nil(kb)
            test.eq((kb :: any).context.kb_ids[1], "kb-1")

            local cur = find_spec(specs, CURATOR)
            test.not_nil(cur)
            test.eq((cur :: any).context.master_contexts["kickside.knowledge.traits:kb_reader"].kb_ids[1], "kb-1")
        end)

        test.it("re-seeds base so a second activation keeps the base traits", function()
            local tc = {}
            -- first activation: base = the two master traits, add kb_reader
            local first = curator_specs.build({ CURATOR, ROSTER }, { "kb_reader" }, tc, "user_agent:a")
            -- simulate the recompile: the curator now reads base from its own re-seeded spec
            local cur = find_spec(first, CURATOR)
            local recompiled_base = id_set.parse((cur :: any).context.base_traits)
            -- second activation off that base: add skills
            local second = curator_specs.build(recompiled_base, { "kb_reader", "skills" }, tc, "user_agent:a")
            local ids = {}
            for _, s in ipairs(second) do ids[#ids + 1] = (s :: any).id end
            -- base traits are still present (not dropped) alongside the activations
            test.is_true(id_set.has(ids, CURATOR))
            test.is_true(id_set.has(ids, ROSTER))
            test.is_true(id_set.has(ids, "kb_reader"))
            test.is_true(id_set.has(ids, "skills"))
        end)

        test.it("re-seeds the unrestricted master trait as well as the scoped curator", function()
            local first = curator_specs.build({ MASTER }, { "kickside.fireflies.traits:reader" }, {}, "user_agent:a")
            local master = find_spec(first, MASTER)
            test.not_nil(master)
            test.is_true(id_set.has(id_set.parse((master :: any).context.base_traits), MASTER))
            test.is_true(id_set.has(id_set.parse((master :: any).context.master_active),
                "kickside.fireflies.traits:reader"))

            local second_base = id_set.parse((master :: any).context.base_traits)
            local second = curator_specs.build(second_base, {
                "kickside.fireflies.traits:reader",
                "kickside.uploads.traits:file_manager",
            }, {}, "user_agent:a")
            local ids = {}
            for _, s in ipairs(second) do ids[#ids + 1] = (s :: any).id end
            test.is_true(id_set.has(ids, MASTER))
            test.is_true(id_set.has(ids, "kickside.fireflies.traits:reader"))
            test.is_true(id_set.has(ids, "kickside.uploads.traits:file_manager"))
        end)
    end)

    test.describe("trait_curator_tool", function()
        test.it("validates activation context against the target trait schema", function()
            local result, err = executor({
                base_traits = { CURATOR },
                trait_contexts = {},
                self_id = "user_agent:a",
                namespaces = { "kickside.agents.traits" },
                trait_ids = { ROSTER },
            }):call(TOOL_FUNC, {
                action = "activate",
                trait_id = ROSTER,
                context = { namespaces = "not-a-list" },
            })

            test.is_nil(result)
            test.not_nil(err)
            test.is_true(string.find(tostring(err), "capability context invalid", 1, true) ~= nil, tostring(err))
            test.is_true(string.find(tostring(err), "namespaces expected array", 1, true) ~= nil, tostring(err))
        end)

        test.it("activates an allowed trait and carries activation context through config.traits", function()
            local result: any = executor({
                base_traits = { CURATOR },
                trait_contexts = {},
                self_id = "user_agent:a",
                namespaces = { "kickside.agents.traits" },
                trait_ids = { ROSTER },
            }):call(TOOL_FUNC, {
                action = "activate",
                trait_id = ROSTER,
                context = { namespaces = { "user_agent" } },
            })

            test.not_nil(result)
            local traits = (result._control.config.traits :: { any })
            test.not_nil(traits)

            local roster = find_spec(traits, ROSTER)
            test.not_nil(roster)
            test.eq((roster :: any).context.namespaces[1], "user_agent")
            test.eq((roster :: any).context.self_id, "user_agent:a")

            local curator = find_spec(traits, CURATOR)
            test.not_nil(curator)
            test.eq((curator :: any).context.master_contexts[ROSTER].namespaces[1], "user_agent")
        end)

        test.it("rejects a trait outside the configured trait picker", function()
            local result, err = executor({
                base_traits = { CURATOR },
                trait_contexts = {},
                self_id = "user_agent:a",
                namespaces = { "kickside.agents.traits" },
                trait_ids = { CURATOR },
            }):call(TOOL_FUNC, {
                action = "activate",
                trait_id = ROSTER,
            })

            test.is_nil(result)
            test.not_nil(err)
            test.is_true(string.find(tostring(err), "outside this agent's selected capability scope", 1, true) ~= nil, tostring(err))
            test.is_true(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
        end)

        test.it("describes file management as directly activatable", function()
            local result = executor({
                base_traits = { CURATOR },
                trait_contexts = {},
                self_id = "user_agent:a",
                namespaces = { "kickside.uploads.traits" },
                trait_ids = { FILE_MANAGER },
            }):call(TOOL_FUNC, {
                action = "list",
                fields = { "description" },
            })

            local manager = capability_ids(result)[FILE_MANAGER]
            test.not_nil(manager)
            test.contains(manager.description, "activate it directly")
        end)

        test.it("guides discovery of recurring schedules in master and curator descriptions", function()
            local master = registry.get(MASTER)
            test.not_nil(master)
            local prompt = string.lower(tostring((master :: any).data.prompt or ""))
            test.contains(prompt, "every minute")
            test.contains(prompt, "recurring")

            local curator_tool = registry.get(TOOL_FUNC)
            test.not_nil(curator_tool)
            local description = string.lower(tostring((curator_tool :: any).meta.llm_description or ""))
            test.contains(description, "schedules")
        end)

        test.it("preserves single trait_id activate and deactivate return shape", function()
            local activated: any, act_err = executor({
                base_traits = { CURATOR },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "activate",
                trait_id = "app:public_trait_probe",
            })
            test.is_nil(act_err)
            test.not_nil(activated)
            test.contains(activated.message, "Activated **Public trait probe** `app:public_trait_probe`")
            test.is_nil(activated.activated)
            test.not_nil(activated._control.config.traits)

            local already: any, already_err = executor({
                base_traits = { CURATOR },
                master_active = { "app:public_trait_probe" },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "activate",
                trait_id = "app:public_trait_probe",
            })
            test.is_nil(already_err)
            test.eq(already.message, "Capability `app:public_trait_probe` is already active.")
            test.is_nil(already._control)

            local deactivated: any, deact_err = executor({
                base_traits = { CURATOR },
                master_active = { "app:public_trait_probe" },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "deactivate",
                trait_id = "app:public_trait_probe",
            })
            test.is_nil(deact_err)
            test.not_nil(deactivated)
            test.contains(deactivated.message, "Deactivated capability `app:public_trait_probe`")
            test.is_nil(deactivated.deactivated)
            local cur = find_spec(deactivated._control.config.traits, CURATOR)
            test.not_nil(cur)
            test.eq(#id_set.parse((cur :: any).context.master_active), 0)
        end)

        test.it("batch activates multiple allowed trait_ids in one recompile, deduplicating without duplicating raw prompts", function()
            local artifacts = "kickside.agents.traits:artifacts"
            local probe = "app:public_trait_probe"
            local reordered = "app:reordered_trait_probe"

            local result: any, err = executor({
                base_traits = { CURATOR },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "activate",
                trait_ids = { probe, artifacts, probe, reordered },
            })

            test.is_nil(err)
            test.not_nil(result)
            test.not_nil(result._control)
            local traits = (result._control.config.traits :: { any })
            test.eq(#traits, 4)
            test.not_nil(find_spec(traits, CURATOR))
            test.not_nil(find_spec(traits, probe))
            test.not_nil(find_spec(traits, artifacts))
            test.not_nil(find_spec(traits, reordered))

            local cur = find_spec(traits, CURATOR)
            test.not_nil(cur)
            test.eq(table.concat(id_set.parse((cur :: any).context.master_active), ","),
                probe .. "," .. artifacts .. "," .. reordered)

            test.eq(#result.activated, 3)
            test.eq(result.activated[1].id, probe)
            test.eq(result.activated[1].title, "Public trait probe")
            test.contains(result.activated[1].description, "Test-only public capability fixture.")
            test.is_nil(result.activated[1].prompt)
            test.eq(result.activated[2].id, artifacts)
            test.is_nil(result.activated[2].prompt)
            test.eq(result.activated[3].id, reordered)
            test.is_nil(result.activated[3].prompt)
            test.is_nil(result.already_active)
            test.contains(result.message, probe)
            test.contains(result.message, artifacts)
            test.contains(result.message, reordered)
        end)

        test.it("supports single-element trait_ids with valid context and rejects invalid context", function()
            local target = "app:context_required_trait_probe"
            local exec = executor({
                base_traits = { CURATOR },
                trait_contexts = {},
                self_id = "user_agent:a",
            })

            local bad, bad_err = exec:call(TOOL_FUNC, {
                action = "activate",
                trait_ids = { target },
                context = { target_id = 123 },
            })
            test.is_nil(bad)
            test.not_nil(bad_err)
            test.is_true(errors.is(bad_err, errors.INVALID), tostring(bad_err))
            test.contains(tostring(bad_err), "capability context invalid")

            local good: any, good_err = exec:call(TOOL_FUNC, {
                action = "activate",
                trait_ids = { target },
                context = { target_id = "ctx-1" },
            })
            test.is_nil(good_err)
            test.not_nil(good)
            test.not_nil(good._control)
            test.eq(#good.activated, 1)
            test.eq(good.activated[1].id, target)
            test.is_nil(good.activated[1].prompt)
            local traits = (good._control.config.traits :: { any })
            local spec = find_spec(traits, target)
            test.not_nil(spec)
            test.eq((spec :: any).context.target_id, "ctx-1")
            local cur = find_spec(traits, CURATOR)
            test.not_nil(cur)
            test.eq((cur :: any).context.master_contexts[target].target_id, "ctx-1")
        end)

        test.it("batch activate skips already-active traits cleanly without unnecessary recompile", function()
            local probe = "app:public_trait_probe"
            local reordered = "app:reordered_trait_probe"

            local mixed: any, mixed_err = executor({
                base_traits = { CURATOR },
                master_active = { probe },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "activate",
                trait_ids = { probe, reordered },
            })
            test.is_nil(mixed_err)
            test.not_nil(mixed._control)
            test.eq(#mixed.activated, 1)
            test.eq(mixed.activated[1].id, reordered)
            test.eq(table.concat(mixed.already_active, ","), probe)

            local noop: any, noop_err = executor({
                base_traits = { CURATOR },
                master_active = { probe, reordered },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "activate",
                trait_ids = { probe, reordered },
            })
            test.is_nil(noop_err)
            test.is_nil(noop._control)
            test.eq(#noop.activated, 0)
            test.eq(table.concat(noop.already_active, ","), probe .. "," .. reordered)
        end)

        test.it("batch activate fails closed atomically with zero partial activation on any invalid or disallowed trait", function()
            local cases = {
                {
                    label = "unknown trait",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" },
                    ids = { "app:public_trait_probe", "app:does_not_exist" },
                    kind = errors.NOT_FOUND,
                },
                {
                    label = "non-public internal trait",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" },
                    ids = { "app:public_trait_probe", "app:internal_trait_probe" },
                    kind = errors.PERMISSION_DENIED,
                },
                {
                    label = "private trait even with public=true",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" },
                    ids = { "app:public_trait_probe", "app:private_trait_probe" },
                    kind = errors.PERMISSION_DENIED,
                },
                {
                    label = "string truthy non-boolean meta.public",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" },
                    ids = { "app:public_trait_probe", "app:malformed_public_trait_probe" },
                    kind = errors.PERMISSION_DENIED,
                },
                {
                    label = "numeric truthy non-boolean meta.public",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" },
                    ids = { "app:public_trait_probe", "app:numeric_public_trait_probe" },
                    kind = errors.PERMISSION_DENIED,
                },
                {
                    label = "outside namespace scope",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a", namespaces = { "app" } },
                    ids = { "app:public_trait_probe", FILE_MANAGER },
                    kind = errors.PERMISSION_DENIED,
                },
                {
                    label = "outside selected trait_ids scope",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a", trait_ids = { "app:public_trait_probe" } },
                    ids = { "app:public_trait_probe", "app:reordered_trait_probe" },
                    kind = errors.PERMISSION_DENIED,
                },
                {
                    label = "non-trait registry entry",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" },
                    ids = { "app:public_trait_probe", "app:public_tool_probe" },
                    kind = errors.INVALID,
                },
                {
                    label = "missing required context on one trait in batch",
                    ctx = { base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" },
                    ids = { "app:public_trait_probe", "app:context_required_trait_probe" },
                    kind = errors.INVALID,
                },
            }

            for _, c in ipairs(cases) do
                local result, err = executor(c.ctx):call(TOOL_FUNC, {
                    action = "activate",
                    trait_ids = c.ids,
                })
                test.is_nil(result, c.label .. ": must fail closed without returning _control")
                test.not_nil(err, c.label .. ": expected error")
                test.is_true(errors.is(err, c.kind), c.label .. ": " .. tostring(err))
            end
        end)

        test.it("rejects truthy non-boolean meta.public in both list and single activate", function()
            local exec = executor({ base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" })
            local listed, list_err = exec:call(TOOL_FUNC, { action = "list", limit = 100 })
            test.is_nil(list_err)
            local ids = capability_ids(listed)
            test.is_nil(ids["app:malformed_public_trait_probe"])
            test.is_nil(ids["app:numeric_public_trait_probe"])

            for _, bad_id in ipairs({ "app:malformed_public_trait_probe", "app:numeric_public_trait_probe" }) do
                local res, err = exec:call(TOOL_FUNC, { action = "activate", trait_id = bad_id })
                test.is_nil(res, bad_id)
                test.not_nil(err, bad_id)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), bad_id .. ": " .. tostring(err))
            end
        end)

        test.it("enforces batch input validation limits and rejects ambiguous arguments", function()
            local exec = executor({ base_traits = { CURATOR }, trait_contexts = {}, self_id = "user_agent:a" })

            local too_many: { string } = {}
            for i = 1, 21 do too_many[i] = "app:public_trait_probe" end
            local invalid_cases = {
                { label = "over max batch", args = { action = "activate", trait_ids = too_many } },
                {
                    label = "both trait_id and non-empty trait_ids",
                    args = {
                        action = "activate",
                        trait_id = "app:public_trait_probe",
                        trait_ids = { "app:reordered_trait_probe" },
                    },
                },
                {
                    label = "both trait_id and empty trait_ids",
                    args = {
                        action = "activate",
                        trait_id = "app:public_trait_probe",
                        trait_ids = {},
                    },
                },
                {
                    label = "empty trait_id and non-empty trait_ids",
                    args = {
                        action = "activate",
                        trait_id = "",
                        trait_ids = { "app:public_trait_probe" },
                    },
                },
                {
                    label = "multiple distinct trait_ids with context",
                    args = {
                        action = "activate",
                        trait_ids = { "app:public_trait_probe", "app:reordered_trait_probe" },
                        context = { target_id = "x" },
                    },
                },
                {
                    label = "duplicate trait_ids with context rejected before deduplication",
                    args = {
                        action = "activate",
                        trait_ids = { "app:context_required_trait_probe", "app:context_required_trait_probe" },
                        context = { target_id = "x" },
                    },
                },
                { label = "empty string in trait_ids", args = { action = "activate", trait_ids = { "app:public_trait_probe", "" } } },
                { label = "empty trait_ids array", args = { action = "activate", trait_ids = {} } },
                { label = "non-table trait_ids string", args = { action = "activate", trait_ids = "app:public_trait_probe" } },
                { label = "non-array map trait_ids", args = { action = "activate", trait_ids = { a = "app:public_trait_probe" } } },
                { label = "mixed map and array trait_ids", args = { action = "activate", trait_ids = { [1] = "app:public_trait_probe", extra = "x" } } },
                { label = "sparse trait_ids gap", args = { action = "activate", trait_ids = { [1] = "app:public_trait_probe", [3] = "app:reordered_trait_probe" } } },
                { label = "sparse trait_ids starting at 2", args = { action = "activate", trait_ids = { [2] = "app:public_trait_probe" } } },
                { label = "zero-indexed trait_ids", args = { action = "activate", trait_ids = { [0] = "app:public_trait_probe" } } },
                { label = "non-string number element in trait_ids", args = { action = "activate", trait_ids = { 123 } } },
                { label = "non-string boolean element in trait_ids", args = { action = "activate", trait_ids = { "app:public_trait_probe", true } } },
                { label = "deactivate empty trait_ids", args = { action = "deactivate", trait_ids = {} } },
                {
                    label = "deactivate both trait_id and empty trait_ids",
                    args = { action = "deactivate", trait_id = "app:public_trait_probe", trait_ids = {} },
                },
            }

            for _, c in ipairs(invalid_cases) do
                local res, err = exec:call(TOOL_FUNC, c.args)
                test.is_nil(res, c.label .. ": expected nil result")
                test.not_nil(err, c.label .. ": expected error")
                test.is_true(errors.is(err, errors.INVALID), c.label .. ": " .. tostring(err))
            end
        end)

        test.it("batch deactivates multiple active traits in one recompile and fails closed on base traits", function()
            local probe = "app:public_trait_probe"
            local reordered = "app:reordered_trait_probe"
            local artifacts = "kickside.agents.traits:artifacts"

            -- Atomic fail-closed: 1 active + 1 base trait must reject the entire batch with zero deactivation.
            local denied, deny_err = executor({
                base_traits = { CURATOR },
                master_active = { probe, reordered },
                master_contexts = { [probe] = { k = "v" } },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "deactivate",
                trait_ids = { probe, CURATOR },
            })
            test.is_nil(denied)
            test.not_nil(deny_err)
            test.is_true(errors.is(deny_err, errors.PERMISSION_DENIED), tostring(deny_err))

            -- Trait present in BOTH base and stale master_active cannot be deactivated in single or batch mode.
            local stale_exec = executor({
                base_traits = { CURATOR, probe },
                master_active = { probe, reordered },
                trait_contexts = {},
                self_id = "user_agent:a",
            })
            local single_stale, single_stale_err = stale_exec:call(TOOL_FUNC, {
                action = "deactivate",
                trait_id = probe,
            })
            test.is_nil(single_stale)
            test.not_nil(single_stale_err)
            test.is_true(errors.is(single_stale_err, errors.PERMISSION_DENIED), tostring(single_stale_err))

            local batch_stale, batch_stale_err = stale_exec:call(TOOL_FUNC, {
                action = "deactivate",
                trait_ids = { reordered, probe },
            })
            test.is_nil(batch_stale)
            test.not_nil(batch_stale_err)
            test.is_true(errors.is(batch_stale_err, errors.PERMISSION_DENIED), tostring(batch_stale_err))

            -- Batch deactivate noop emits no _control and returns empty deactivated list.
            local noop: any, noop_err = executor({
                base_traits = { CURATOR },
                master_active = { artifacts },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "deactivate",
                trait_ids = { probe, reordered },
            })
            test.is_nil(noop_err)
            test.not_nil(noop)
            test.is_nil(noop._control)
            test.eq(#noop.deactivated, 0)
            test.eq(table.concat(noop.not_active, ","), probe .. "," .. reordered)

            -- Valid batch deactivate removes both requested active traits, clears their contexts, and keeps unrelated active traits.
            local result: any, err = executor({
                base_traits = { CURATOR },
                master_active = { probe, reordered, artifacts },
                master_contexts = { [probe] = { k = "v" }, [artifacts] = { keep = true } },
                trait_contexts = {},
                self_id = "user_agent:a",
            }):call(TOOL_FUNC, {
                action = "deactivate",
                trait_ids = { probe, reordered, probe, FILE_MANAGER },
            })
            test.is_nil(err)
            test.not_nil(result)
            test.eq(table.concat(result.deactivated, ","), probe .. "," .. reordered)
            test.eq(table.concat(result.not_active, ","), FILE_MANAGER)

            local traits = (result._control.config.traits :: { any })
            test.is_nil(find_spec(traits, probe))
            test.is_nil(find_spec(traits, reordered))
            test.not_nil(find_spec(traits, artifacts))
            local cur = find_spec(traits, CURATOR)
            test.not_nil(cur)
            test.eq(table.concat(id_set.parse((cur :: any).context.master_active), ","), artifacts)
            test.is_nil((cur :: any).context.master_contexts[probe])
            test.eq((cur :: any).context.master_contexts[artifacts].keep, true)
        end)
    end)

    test.describe("capability_context", function()
        test.it("retains field guidance when a context field also has a title", function()
            local summary = capability_context.summary({ properties = {
                root_ids = { type = "array", title = "Roots", role = "picker",
                    description = "Use CollectionFind ids, never names.", items = { type = "string" } },
                limit = { type = "integer", title = "Limit", description = "Maximum result count." },
            } })
            test.contains(summary, "Roots")
            test.contains(summary, "Use CollectionFind ids, never names.")
            test.contains(summary, "Limit")
            test.contains(summary, "Maximum result count.")
        end)

        test.it("preserves absent-description output and the existing summary budget", function()
            test.eq(capability_context.summary({ properties = {
                root_ids = { type = "array", title = "Roots", role = "picker" },
            } }), "Context: root_ids (optional, picker) - Roots")
            local summary = capability_context.summary({ properties = {
                root_ids = { type = "array", title = "Roots", role = "picker",
                    description = string.rep("Resolve ids. ", 50) },
            } })
            test.contains(summary, "Roots")
            test.contains(summary, "Resolve ids.")
            test.is_true(#summary < 260, summary)
            test.contains(summary, "...")
        end)

        test.it("exposes a callable trait context validator", function()
            local bad: any = executor():call(VALIDATE_CONTEXT_FUNC, {
                trait_id = ROSTER,
                context = { namespaces = "wrong" },
            })
            test.eq(bad.ok, false)
            test.ok((tostring(bad.error):find("namespaces expected array", 1, true)))

            local good: any = executor():call(VALIDATE_CONTEXT_FUNC, {
                trait_id = ROSTER,
                context = { namespaces = { "user_agent" } },
            })
            test.eq(good.ok, true)
            test.eq(#good.missing, 0)
            test.eq(#good.mismatched, 0)
        end)

        test.it("validates required fields, extra fields, and array item types", function()
            local schema: any = {
                type = "object",
                required = { "kb_ids" },
                additionalProperties = false,
                properties = {
                    kb_ids = { type = "array", items = { type = "string" } },
                    write_enabled = { type = "boolean" },
                },
            }
            local bad = capability_context.validate(schema, { kb_ids = { "kb", 10 }, extra = true })
            test.is_false(bad.ok)
            test.eq(#bad.missing, 0)
            test.eq(#bad.mismatched, 2)

            local not_object = capability_context.validate(schema, "wrong")
            test.is_false(not_object.ok)
            test.eq(not_object.mismatched[1].field, "context")

            local missing = capability_context.validate(schema, { write_enabled = true })
            test.is_false(missing.ok)
            test.eq(missing.missing[1], "kb_ids")

            local good = capability_context.validate(schema, { kb_ids = { "kb" }, write_enabled = false })
            test.is_true(good.ok)
        end)

        test.it("preserves empty object schemas and contexts at the JSON boundary", function()
            test.is_true(capability_context.validate({ type = "object", properties = {}, additionalProperties = false }, {}).ok)
            test.is_true(capability_context.validate({ type = "object" }, {}).ok)
        end)

        test.it("enforces nested requirements and JSON Schema value constraints", function()
            local schema = { type = "object", properties = {
                settings = { type = "object", required = { "mode" }, additionalProperties = false,
                    properties = { mode = { enum = { "read", "write" } } } },
                count = { type = "integer", minimum = 1, maximum = 10 },
                name = { type = "string", pattern = "^[a-z]+$", maxLength = 4 },
            } }
            for _, context in ipairs({ { settings = {} }, { settings = { mode = "unknown" } },
                { settings = { mode = "read", extra = true } }, { count = 0 }, { count = 11 },
                { name = "INVALID" }, { name = "longname" } }) do
                test.is_false(capability_context.validate(schema, context).ok)
            end
            test.is_true(capability_context.validate(schema, {
                settings = { mode = "read" }, count = 3, name = "name" }).ok)
        end)

        test.it("bounds context size, depth, and summary length", function()
            local schema: any = {
                type = "object",
                properties = {
                    prompt = { type = "string", title = string.rep("x", 220) },
                    ids = { type = "array", items = { type = "string" } },
                    nested = { type = "object" },
                },
                additionalProperties = false,
            }

            local function checked(label: string, context: any): any
                local out: any = nil
                local ok, err = pcall(function()
                    out = capability_context.validate(schema, context)
                end)
                test.is_true(ok, label .. ": " .. tostring(err))
                return out
            end

            local function checked_schema(label: string, s: any, context: any): any
                local out: any = nil
                local ok, err = pcall(function()
                    out = capability_context.validate(s, context)
                end)
                test.is_true(ok, label .. ": " .. tostring(err))
                return out
            end

            checked_schema("minimal string", {
                type = "object",
                properties = { prompt = { type = "string" } },
                additionalProperties = false,
            }, { prompt = "ok" })
            checked_schema("minimal max string", {
                type = "object",
                properties = { prompt = { type = "string" } },
                additionalProperties = false,
            }, { prompt = string.rep("x", 8193) })

            local many_ids: { string } = {}
            for i = 1, 201 do many_ids[#many_ids + 1] = "id-" .. tostring(i) end

            checked("prompt", { prompt = string.rep("x", 8193) })
            checked("ids", { ids = many_ids })
            checked("nested", { nested = { a = { b = { c = { d = true } } } } })
            checked("extra", { extra = true })

            local bad = checked("combined", {
                prompt = string.rep("x", 8193),
                ids = many_ids,
                nested = { a = { b = { c = { d = true } } } },
                extra = true,
            })

            test.is_false(bad.ok)
            local message = capability_context.error_message(bad)
            test.ok(message:find("prompt expected length <= 8192", 1, true), message)
            test.ok(message:find("ids expected at most 200 items", 1, true), message)
            test.ok(message:find("nested.a.b.c.d expected depth <= 4", 1, true), message)
            test.ok(message:find("extra expected declared context field", 1, true), message)

            local summary = capability_context.summary(schema)
            test.is_true(#summary < 260, summary)
            test.ok(summary:find("...", 1, true), summary)
        end)

        test.it("preserves registry denial and read failure causes", function()
            for _, kind in ipairs({errors.PERMISSION_DENIED, errors.UNAVAILABLE}) do
                local cause = errors.new({kind = kind, message = "capability registry read refused: trait:public"})
                local result, err = capability_context.validate_trait_contexts({"trait:public"}, {}, function(_id)
                    return nil, cause
                end)
                test.not_nil(err)
                test.is_false(result.ok)
                test.is_true(errors.is(err, kind), tostring(err))
                test.contains(tostring(err), "trait:public")
                test.contains(tostring(err), "capability registry read refused")
                test.contains(capability_context.error_message(result), "capability registry read refused")
                test.eq(#result.mismatched, 0)
            end
        end)

        test.it("reports an absent capability separately from registry read failures", function()
            for _, cause in ipairs({false, errors.new({kind = errors.NOT_FOUND, message = "entry absent"})}) do
                local result, err = capability_context.validate_trait_contexts({"trait:absent"}, {}, function(_id)
                    return nil, cause or nil
                end)
                test.is_nil(err)
                test.is_false(result.ok)
                test.contains(capability_context.error_message(result), "trait:absent expected agent.trait, got missing")
            end
        end)

        test.it("validates selected trait contexts against each trait schema", function()
            local function get_entry(id: string): any
                if id == "trait:kb" then
                    return {
                        id = id,
                        meta = {
                            type = "agent.trait",
                            context_schema = {
                                type = "object",
                                required = { "kb_id" },
                                properties = {
                                    kb_id = { type = "string" },
                                },
                                additionalProperties = false,
                            },
                        },
                    }, nil
                end
                return nil, "not found"
            end

            local bad = capability_context.validate_trait_contexts(
                { "trait:kb" },
                { ["trait:kb"] = { kb_id = 9 }, ["trait:extra"] = {} },
                get_entry
            )
            test.is_false(bad.ok)
            test.ok((capability_context.error_message(bad):find("trait:extra expected selected capability", 1, true)))
            test.ok((capability_context.error_message(bad):find("trait:kb.kb_id expected string", 1, true)))

            local good = capability_context.validate_trait_contexts(
                { "trait:kb" },
                { ["trait:kb"] = { kb_id = "kb-1" } },
                get_entry
            )
            test.is_true(good.ok)
        end)
    end)

    test.describe("active_traits_prompt", function()
        test.it("injects a selected stable trait catalog only when enabled and excludes non-boolean public traits", function()
            local out = tostring(executor({
                inject_trait_catalog = true,
                trait_ids = { CURATOR, "app:malformed_public_trait_probe", "app:numeric_public_trait_probe" },
            }):call(PROMPT_FUNC))
            test.is_true(string.find(out, "## Capabilities you can activate", 1, true) ~= nil, out)
            test.is_true(string.find(out, "`trait_ids`", 1, true) ~= nil, out)
            test.is_true(string.find(out, CURATOR, 1, true) ~= nil, out)
            test.is_false(string.find(out, ROSTER, 1, true) ~= nil, out)
            test.is_false(string.find(out, "app:malformed_public_trait_probe", 1, true) ~= nil, out)
            test.is_false(string.find(out, "app:numeric_public_trait_probe", 1, true) ~= nil, out)
        end)

        test.it("mentions batch trait_ids in the activated capabilities reminder", function()
            local out = tostring(executor({
                master_active = { "app:public_trait_probe" },
            }):call(PROMPT_FUNC))
            test.contains(out, "## Capabilities you activated")
            test.contains(out, "`trait_ids`")
            test.contains(out, "app:public_trait_probe")
        end)

        test.it("is empty when no traits are active and catalog injection is disabled", function()
            local out = tostring(executor({}):call(PROMPT_FUNC))
            test.eq(out, "")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(o) return run_cases(o) end }
