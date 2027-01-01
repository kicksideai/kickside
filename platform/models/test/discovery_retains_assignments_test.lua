local test = require("test")
local sql = require("sql")
local json = require("json")
local funcs = require("funcs")
local fake_http = require("fake_http")
local save_handler = require("save_handler")

local function save(input)
    fake_http.prepare(json.encode(input))
    save_handler.handler()
    test.eq(fake_http.status(), 200, json.encode(fake_http.payload()))
    return fake_http.payload().model
end
local repo = require("models_repo")
local discovery = require("model_discovery")
local reference_registry = require("reference_registry")
local card_policy = require("card_policy")
local mapper = require("discovery_mapper")

local function define_tests()
    test.describe("provider rediscovery", function()
        test.it("enables an ID-only model with unknown limits and retains explicit edits", function()
            local profile, profile_err = repo.create_profile({
                name = "Unknown limits",
                provider_id = "wippy.llm.openai_compat:provider",
                config = { base_url = "https://example.invalid/v1" },
            })
            test.is_nil(profile_err)
            local original_adapter, original_lookup = discovery.adapter_for, reference_registry.lookup
            local item = { id = "unknown-limits" }
            discovery.adapter_for = function() return {
                fetch = function() return { item }, nil end,
            } end
            reference_registry.lookup = function() return nil end
            local ok, err = pcall(function()
                local function refresh()
                    local result, discovery_err = discovery.discover(profile.id)
                    test.is_nil(discovery_err)
                    test.eq(result.count, 1)
                    return result.models[1]
                end
                local function assert_unknown_storage(name)
                    local db, db_err = sql.get("app:db")
                    test.is_nil(db_err)
                    db = assert(db)
                    local rows, query_err = db:query([[SELECT name FROM kickside_model_cards
                        WHERE name = $1 AND max_tokens IS NULL AND output_tokens IS NULL AND dimensions IS NULL]], { name })
                    db:release()
                    test.is_nil(query_err)
                    test.eq(#rows, 1, "unknown limits stay NULL in storage")
                end

                local card = refresh()
                test.is_true(card.enabled)
                test.eq(table.concat(card.capabilities, ","), "generate")
                test.is_nil(card.max_tokens)
                test.is_nil(card.output_tokens)
                test.is_nil(card.dimensions)
                assert_unknown_storage(card.name)
                local assigned = save({ name = card.name, classes = { "fast" }, enabled = true })
                test.is_true(assigned.enabled)
                assert_unknown_storage(card.name)

                item.max_model_len = 65536
                item.pricing = { prompt = "0" }
                reference_registry.lookup = function() return { output_tokens = 8192 } end
                card = refresh()
                test.eq(card.max_tokens, 65536)
                test.eq(card.output_tokens, 8192)
                test.eq(card.metadata.discovered.max_model_len, 65536)
                item.max_model_len = 49152
                item.max_output_tokens = 16384
                card = refresh()
                test.eq(card.max_tokens, 49152, "provider-owned context can change")
                test.eq(card.output_tokens, 16384, "provider output takes precedence over reference data")

                local configured = save({ name = card.name, max_tokens = 32768, output_tokens = 4096 })
                test.eq(configured.max_tokens, 32768)
                test.eq(configured.output_tokens, 4096)
                item.max_model_len, item.max_output_tokens = 32768, 4096
                refresh()
                item.max_model_len, item.max_output_tokens = 65536, 16384
                card = refresh()
                test.eq(card.max_tokens, 32768)
                test.eq(card.output_tokens, 4096)
                test.is_true(card.enabled)
                test.eq(table.concat(card.class, ","), "fast")
                item.max_model_len, item.max_output_tokens = nil, nil
                card = refresh()
                test.eq(card.max_tokens, 32768)
                test.eq(card.output_tokens, 4096)
            end)
            discovery.adapter_for, reference_registry.lookup = original_adapter, original_lookup
            local _, delete_err = repo.delete_profile(profile.id)
            test.is_nil(delete_err)
            if not ok then error(err, 0) end
        end)

        test.it("leaves unadvertised embedding dimensions unset and keeps explicit dimensions on rediscovery", function()
            local profile, profile_err = repo.create_profile({
                name = "Embedding limits",
                provider_id = "wippy.llm.openai_compat:provider",
                config = { base_url = "https://example.invalid/v1" },
            })
            test.is_nil(profile_err)
            local original_adapter, original_lookup = discovery.adapter_for, reference_registry.lookup
            local item = { id = "sample-embedding" }
            discovery.adapter_for = function() return {
                fetch = function() return { item }, nil end,
            } end
            reference_registry.lookup = function() return nil end
            local ok, err = pcall(function()
                local function refresh()
                    local result, discovery_err = discovery.discover(profile.id)
                    test.is_nil(discovery_err)
                    test.eq(result.count, 1)
                    return result.models[1]
                end
                local card = refresh()
                test.is_true(card.enabled)
                test.eq(table.concat(card.capabilities, ","), "embed")
                test.is_nil(card.dimensions)
                local db, db_err = sql.get("app:db")
                test.is_nil(db_err)
                local rows, query_err = db:query("SELECT name FROM kickside_model_cards WHERE name = $1 AND dimensions IS NULL",
                    { card.name })
                db:release()
                test.is_nil(query_err)
                test.eq(#rows, 1)

                item.dimensions = 1536
                test.eq(refresh().dimensions, 1536)
                item.dimensions = 3072
                test.eq(refresh().dimensions, 3072)
                test.eq(save({ name = card.name, dimensions = 768 }).dimensions, 768)
                test.eq(refresh().dimensions, 768)
                item.dimensions = nil
                test.eq(refresh().dimensions, 768)
            end)
            discovery.adapter_for, reference_registry.lookup = original_adapter, original_lookup
            local _, delete_err = repo.delete_profile(profile.id)
            test.is_nil(delete_err)
            if not ok then error(err, 0) end
        end)

        local function assert_discovery_during_reference_failure(failure)
            local profile, profile_err = repo.create_profile({
                name = "Reference source failure",
                provider_id = "wippy.llm.openai_compat:provider",
                config = { base_url = "https://example.invalid/v1" },
            })
            test.is_nil(profile_err)
            local original_adapter, original_lookup = discovery.adapter_for, reference_registry.lookup
            discovery.adapter_for = function() return {
                fetch = function()
                    return {
                        { id = "id-only" },
                        { id = "advertised-context", max_model_len = 8192, pricing = { prompt = "0" } },
                    }, nil
                end,
            } end
            local lookup_calls = 0
            reference_registry.lookup = function()
                lookup_calls = lookup_calls + 1
                return nil, failure
            end
            local ok, err = pcall(function()
                local result, discovery_err = discovery.discover(profile.id)
                test.is_nil(discovery_err)
                test.eq(result.count, 2)
                test.eq(lookup_calls, 1, "an unavailable catalog is contacted once per discovery")
                test.eq(repo.get_profile(profile.id).status, "healthy")
                local stored_cards, read_err = repo.list_cards_public()
                test.is_nil(read_err)
                local by_model = {}
                for _, stored in ipairs(stored_cards) do
                    if stored.provider_profile_id == profile.id then
                        test.is_true(stored.enabled)
                        test.is_nil(stored.output_tokens)
                        test.is_nil(stored.dimensions)
                        local assigned = save({ name = stored.name, classes = { "fast" } })
                        test.is_true(assigned.enabled)
                        test.eq(table.concat(assigned.class, ","), "fast")
                        test.is_nil(assigned.output_tokens)
                        by_model[stored.provider_model] = stored
                    end
                end
                test.is_nil(by_model["id-only"].max_tokens)
                test.eq(by_model["advertised-context"].max_tokens, 8192)
            end)
            discovery.adapter_for, reference_registry.lookup = original_adapter, original_lookup
            local _, delete_err = repo.delete_profile(profile.id)
            test.is_nil(delete_err)
            if not ok then error(err, 0) end
        end

        -- A card discovered on one profile, changed by `change`, after its profile is discovered
        -- again with other facts; `check` gets the card and both profile ids, and
        -- `change_profile` edits the first profile before it is discovered again.
        local function rediscover_changed(change, check, change_profile)
            local ids = {}
            for _, name in ipairs({ "Route first", "Route second" }) do
                local profile = assert(repo.create_profile({ name = name,
                    provider_id = "wippy.llm.openai_compat:provider",
                    config = { base_url = "https://example.invalid/v1" } }))
                ids[#ids + 1] = profile.id
            end
            local original_adapter, original_lookup = discovery.adapter_for, reference_registry.lookup
            local item = { id = "routed-model", context_length = 8192, max_output_tokens = 1024,
                pricing = { prompt = "1" }, display_name = "First title" }
            discovery.adapter_for = function() return { fetch = function() return { item } end } end
            reference_registry.lookup = function() return nil end
            local ok, err = pcall(function()
                local name = assert(discovery.discover(ids[1])).models[1].name
                local input = change(ids[2])
                input.name = name
                save(input)
                if change_profile then change_profile(ids[1]) end
                item.context_length, item.pricing, item.display_name = 16384, { prompt = "2" }, "Second title"
                item.capabilities = { "generate", "vision" }
                test.eq(assert(discovery.discover(ids[1])).count, 1)
                local card = nil
                for _, stored in ipairs(assert(repo.list_card_overlays())) do
                    if stored.name == name then card = stored end
                end
                test.not_nil(card, "the card stays stored under its name")
                test.eq(card.metadata.discovery_profile_id, ids[1])
                test.eq(card.metadata.discovered.context_length, 16384, "discovery refreshes its own facts")
                check(card, ids)
            end)
            discovery.adapter_for, reference_registry.lookup = original_adapter, original_lookup
            for _, id in ipairs(ids) do
                local _, delete_err = repo.delete_profile(id)
                test.is_nil(delete_err)
            end
            if not ok then error(err, 0) end
        end

        test.it("keeps the profile a person moved a card to when its first profile is discovered again", function()
            rediscover_changed(function(second) return { provider_profile_id = second } end, function(card, ids)
                test.eq(card.provider_profile_id, ids[2])
                test.eq(card.providers[1].provider_model, "routed-model")
                test.eq(card.title, "First title")
                test.eq(card.pricing.prompt, "1")
                test.eq(table.concat(card.capabilities, ","), "generate")
                test.is_nil(card.max_tokens, "the second profile has not described the model")
            end)
        end)

        test.it("keeps the model a person changed a card to when its profile is discovered again", function()
            rediscover_changed(function() return { provider_model = "chosen-model" } end, function(card, ids)
                test.eq(card.provider_profile_id, ids[1])
                test.eq(card.providers[1].provider_model, "chosen-model")
                test.eq(card.pricing.prompt, "1")
            end)
        end)

        test.it("keeps the metadata stored beside its own facts", function()
            local train = { weights_digest = "sha256:0123456789abcdef", manifest_sha256 = "fedcba9876543210" }
            for _, moved in ipairs({ false, true }) do
                rediscover_changed(function(second)
                    return { metadata = { note = "kept", train = train,
                            discovered = { id = "routed-model", context_length = 8192, owned_by = "former" },
                            discovery_provider = "wippy.llm.openai_compat:provider", discovery_profile_id = "route-first" },
                        provider_profile_id = moved and second or nil }
                end, function(card)
                    test.eq(card.metadata.note, "kept")
                    test.eq(card.metadata.train.weights_digest, train.weights_digest)
                    test.is_nil(card.metadata.discovered.owned_by, "discovery replaces its own facts whole")
                end)
            end
        end)

        test.it("refreshes the cards of a profile whose provider changed", function()
            rediscover_changed(function() return { classes = { "fast" } } end, function(card, ids)
                test.eq(card.providers[1].id, "wippy.llm.openai:provider")
                test.eq(card.title, "Second title")
            end, function(id)
                assert(repo.update_profile(id, { provider_id = "wippy.llm.openai:provider" }))
            end)
        end)

        test.it("refreshes a card whose route nobody changed", function()
            rediscover_changed(function() return { classes = { "fast" } } end, function(card, ids)
                test.eq(card.provider_profile_id, ids[1])
                test.eq(card.title, "Second title")
                test.eq(card.pricing.prompt, "2")
                test.eq(card.max_tokens, 16384)
                test.eq(table.concat(card.capabilities, ","), "generate,vision")
                test.eq(table.concat(card.class, ","), "fast")
            end)
        end)

        test.it("saves selectable cards when the reference catalog fails", function()
            assert_discovery_during_reference_failure("reference source unavailable")
        end)

        test.it("saves selectable cards when the reference catalog times out", function()
            assert_discovery_during_reference_failure("reference source timed out")
        end)

        test.it("returns a persistence failure instead of marking incomplete discovery healthy", function()
            local profile, profile_err = repo.create_profile({
                name = "Discovery persistence failure",
                provider_id = "wippy.llm.openai_compat:provider",
                config = { base_url = "https://example.invalid/v1" },
            })
            test.is_nil(profile_err)
            local original_adapter, original_save = discovery.adapter_for, repo.upsert_card
            discovery.adapter_for = function() return {
                fetch = function() return { { id = "fixture-model", context_length = 8192, pricing = { prompt = "0" } } }, nil end,
            } end
            repo.upsert_card = function() return nil, "fixture storage failure" end
            local ok, err = pcall(function()
                local result, discovery_err = discovery.discover(profile.id)
                test.is_nil(result)
                test.eq(discovery_err, "fixture storage failure")
                test.eq(repo.get_profile(profile.id).status, "unknown")
            end)
            discovery.adapter_for, repo.upsert_card = original_adapter, original_save
            local _, delete_err = repo.delete_profile(profile.id)
            test.is_nil(delete_err)
            if not ok then error(err, 0) end
        end)
        test.it("keeps administrator additions on rediscovery and infers new cards", function()
            local profile, perr = repo.create_profile({
                name = "Capability retention",
                provider_id = "wippy.llm.openai_compat:provider",
                config = { base_url = "https://example.invalid/v1" },
            })
            test.is_nil(perr)
            local original_adapter, original_lookup = discovery.adapter_for, reference_registry.lookup
            local rows = { { id = "example-model", context_length = 8192 } }
            discovery.adapter_for = function() return {
                fetch = function() return rows, nil end,
            } end
            reference_registry.lookup = function() return nil end
            local ok, err = pcall(function()
                local first, first_err = discovery.discover(profile.id)
                test.is_nil(first_err)
                local name = first.models[1].name
                test.eq(table.concat(first.models[1].capabilities, ","), "generate")
                local _, save_err = repo.upsert_card({ name = name, capabilities = { "generate", "structured_output" } })
                test.is_nil(save_err)

                rows = { { id = "example-model", context_length = 8192 }, { id = "example-model-2", context_length = 8192 } }
                local again, again_err = discovery.discover(profile.id)
                test.is_nil(again_err)
                test.eq(again.count, 2)
                for _, card in ipairs(again.models) do
                    if card.name == name then
                        test.eq(table.concat(card.capabilities, ","), "generate,structured_output")
                    else
                        test.eq(table.concat(card.capabilities, ","), "generate")
                    end
                end
            end)
            discovery.adapter_for, reference_registry.lookup = original_adapter, original_lookup
            local _, delete_err = repo.delete_profile(profile.id)
            test.is_nil(delete_err)
            if not ok then error(err, 0) end
        end)

        local function capability_case(check)
            local profile, profile_err = repo.create_profile({
                name = "Capability ownership", provider_id = "wippy.llm.openai_compat:provider",
                config = { base_url = "https://example.invalid/v1" },
            })
            test.is_nil(profile_err)
            local original_adapter = discovery.adapter_for
            local inferred = { "generate" }
            discovery.adapter_for = function() return {
                fetch = function() return { { id = "mutable-model", context_length = 8192,
                    max_output_tokens = 1024, pricing = { prompt = "0" } } }, nil end,
                capabilities = function() return inferred end,
            } end
            local function discover(capabilities)
                inferred = capabilities
                local result, err = discovery.discover(profile.id)
                test.is_nil(err)
                return result.models[1]
            end
            local ok, err = pcall(function() check(discover) end)
            discovery.adapter_for = original_adapter
            local _, delete_err = repo.delete_profile(profile.id)
            test.is_nil(delete_err)
            if not ok then error(err, 0) end
        end

        test.it("refreshes discovery-owned additions, removals and reused identities", function()
            capability_case(function(discover)
                local card = discover({ "generate" })
                local name = card.name
                card = discover({ "generate", "vision" })
                test.eq(table.concat(card.capabilities, ","), "generate,vision")
                card = discover({ "generate" })
                test.eq(table.concat(card.capabilities, ","), "generate")
                card = discover({ "embed" })
                test.eq(card.name, name)
                test.eq(table.concat(card.capabilities, ","), "embed")
            end)
        end)

        test.it("keeps explicit additions and removals until each override resets", function()
            capability_case(function(discover)
                local card = discover({ "generate", "vision" })
                local saved = save({ name = card.name,
                    capabilities = { "generate", "structured_output" } })
                card = discover({ "generate", "vision", "tool_use" })
                test.eq(table.concat(card.capabilities, ","), "generate,tool_use,structured_output")
                -- Matching upstream values do not erase administrator ownership.
                discover({ "generate", "structured_output" })
                card = discover({ "generate", "vision" })
                test.eq(table.concat(card.capabilities, ","), "generate,structured_output")
                saved = save({ name = card.name, reset_capabilities = { "vision" } })
                test.eq(table.concat(saved.capabilities, ","), "generate,vision,structured_output")
                saved = save({ name = card.name, reset_capabilities = { "structured_output" } })
                test.eq(table.concat(saved.capabilities, ","), "generate,vision")
                card = discover({ "generate", "structured_output" })
                test.eq(table.concat(card.capabilities, ","), "generate,structured_output")
            end)
        end)

        test.it("reuses the resolved ownership without copying the catalog before a save", function()
            capability_case(function(discover)
                local card = discover({ "generate", "vision" })
                save({ name = card.name, capabilities = { "generate", "structured_output" } })
                local original_save, original_list, original_reload = repo.upsert_card, repo.list_card_overlays, repo.reload
                local lookup_calls, copied_cards = 0, 0
                local saving, reloading = false, false
                repo.upsert_card = function(input, base, inferred)
                    test.not_nil(base.capability_ownership)
                    test.eq(base.capability_ownership.overrides.vision, false)
                    test.eq(base.capability_ownership.overrides.structured_output, true)
                    saving = true
                    return original_save(input, base, inferred)
                end
                repo.list_card_overlays = function()
                    local cards, err = original_list()
                    if saving and not reloading then
                        lookup_calls = lookup_calls + 1
                        copied_cards = copied_cards + #(cards or {})
                    end
                    return cards, err
                end
                repo.reload = function()
                    reloading = true
                    return original_reload()
                end
                local ok, err = pcall(function()
                    local saved = save({ name = card.name, title = "Edited title" })
                    test.eq(lookup_calls, 0, "resolved saves perform no additional catalog lookup")
                    test.eq(copied_cards, 0, "resolved saves copy no catalog entries")
                    test.eq(saved.capability_ownership.overrides.vision, false)
                    test.eq(saved.capability_ownership.overrides.structured_output, true)
                end)
                repo.upsert_card, repo.list_card_overlays, repo.reload = original_save, original_list, original_reload
                if not ok then error(err, 0) end
                card = discover({ "generate", "vision", "tool_use" })
                test.eq(table.concat(card.capabilities, ","), "generate,tool_use,structured_output")
            end)
        end)

        test.it("preserves legacy choices across populated upgrades and complete rediscovery", function()
            local db, db_err = sql.get("app:ownership_upgrade_db")
            test.is_nil(db_err)
            local function migrate(entry, suffix)
                local result, err = funcs.call("kickside.models.migrations:" .. entry, {
                    database_id = "app:ownership_upgrade_db", id = entry .. (suffix or ""), direction = "up", force = true,
                })
                test.is_nil(err)
                test.eq(result.failed, 0, json.encode(result))
            end
            local ok, err = pcall(function()
                migrate("01_models_schema")
                migrate("02_discovered_capabilities")
                local fixtures = {}
                for _, form in ipairs({ "capability", "capabilities", "missing" }) do
                    local item = { id = "legacy-model" }
                    if form ~= "missing" then item[form] = { "generate", "vision" } end
                    fixtures[#fixtures + 1] = { name = "upgrade/" .. form,
                        metadata = { discovered = mapper.discovered_metadata(item) } }
                end
                -- More rows than an upgrade batch.
                for i = 0, 450 do
                    fixtures[#fixtures + 1] = { name = string.format("upgrade/row-%04d", i), metadata = {} }
                end
                for _, fixture in ipairs(fixtures) do
                    local _, insert_err = db:execute([[INSERT INTO kickside_model_cards
                        (name, title, provider_id, provider_model, capabilities_json, source, metadata_json, max_tokens, output_tokens, created_at, updated_at)
                        VALUES ($1, 'Saved title', 'wippy.llm.openai_compat:provider', 'legacy-model',
                                '["generate","structured_output"]', 'discovered', $2, 8192, 1024, 1, 2)]],
                        { fixture.name, json.encode(fixture.metadata) })
                    test.is_nil(insert_err)
                end
                local before, before_err = db:query("SELECT * FROM kickside_model_cards ORDER BY name")
                test.is_nil(before_err)
                migrate("03_capability_ownership")
                local rows, read_err = db:query("SELECT * FROM kickside_model_cards ORDER BY name")
                test.is_nil(read_err)
                test.eq(#rows, #fixtures)
                for i, row in ipairs(rows) do
                    for key, value in pairs(before[i]) do test.eq(row[key], value, row.name .. ":" .. key) end
                    local card = card_policy.build_card(row)
                    test.eq(card.capability_ownership.overrides.generate, true)
                    test.eq(card.capability_ownership.overrides.structured_output, true)
                    -- Neither a title edit nor a full inference may restore a legacy exclusion.
                    local pending_reset, reset_err = card_policy.clean_card_input({ name = card.name,
                        reset_capabilities = { "structured_output" } }, card)
                    test.is_nil(pending_reset)
                    test.eq(reset_err, "discover capabilities before resetting overrides")
                    local preedited = card_policy.clean_card_input({ name = card.name,
                        capabilities = { "structured_output", "tool_use" } }, card)
                    local prerefreshed = card_policy.clean_card_input({ name = card.name }, preedited, { "generate", "vision" })
                    test.eq(table.concat(prerefreshed.capabilities, ","), "structured_output,tool_use")
                    local edited = card_policy.clean_card_input({ name = card.name, title = "Edited" }, card)
                    test.eq(table.concat(edited.capabilities, ","), "generate,structured_output")
                    local rediscovered = card_policy.clean_card_input({ name = card.name }, edited, { "generate", "vision" })
                    test.eq(table.concat(rediscovered.capabilities, ","), "generate,structured_output", row.name)
                    test.eq(rediscovered.capability_ownership.overrides.vision, false)
                    local later = card_policy.clean_card_input({ name = card.name }, rediscovered, { "vision", "tool_use" })
                    test.eq(table.concat(later.capabilities, ","), "tool_use,generate,structured_output")
                    local reset = card_policy.clean_card_input({ name = card.name,
                        reset_capabilities = { "generate", "structured_output", "vision" } }, later)
                    test.eq(table.concat(reset.capabilities, ","), "vision,tool_use")
                end
                -- Resume a partial backfill without replacing existing ownership.
                local _, partial_err = db:execute([[INSERT INTO kickside_model_cards
                    (name, title, provider_id, provider_model, capabilities_json, created_at, updated_at)
                    VALUES ('upgrade/zz-pending', 'Pending', 'wippy.llm.openai_compat:provider',
                            'pending-model', '["embed"]', 1, 2)]])
                test.is_nil(partial_err)
                migrate("03_capability_ownership", "-resume")
                local resumed, resumed_err = db:query("SELECT * FROM kickside_model_cards ORDER BY name")
                test.is_nil(resumed_err)
                test.eq(#resumed, #rows + 1)
                for i, row in ipairs(rows) do
                    for key, value in pairs(row) do test.eq(resumed[i][key], value, row.name .. ":" .. key) end
                end
                test.eq(json.decode(resumed[#resumed].capability_ownership_json).overrides.embed, true)
                migrate("03_capability_ownership", "-replay")
                local replay, replay_err = db:query("SELECT * FROM kickside_model_cards ORDER BY name")
                test.is_nil(replay_err)
                test.eq(#replay, #resumed)
                for i, row in ipairs(replay) do
                    for key, value in pairs(resumed[i]) do test.eq(row[key], value, row.name .. ":" .. key) end
                end
                migrate("04_encrypt_legacy_headers")
                migrate("05_optional_model_limits")
                local upgraded, upgrade_err = db:query("SELECT * FROM kickside_model_cards ORDER BY name")
                test.is_nil(upgrade_err)
                test.eq(#upgraded, #replay)
                for i, row in ipairs(upgraded) do
                    for key, value in pairs(replay[i]) do
                        if key == "max_tokens" or key == "output_tokens" or key == "dimensions" then
                            if value == 0 then
                                test.is_nil(row[key], row.name .. ":" .. key)
                            else
                                test.eq(row[key], value, row.name .. ":" .. key)
                            end
                        else
                            test.eq(row[key], value, row.name .. ":" .. key)
                        end
                    end
                end
                migrate("05_optional_model_limits", "-replay")
            end)
            if db then db:release() end
            if not ok then error(err, 0) end
        end)

        test.it("retains administrator classes and enabled state while refreshing provider metadata", function()
            local profile, perr = repo.create_profile({
                name = "Northwind discovery regression",
                provider_id = "wippy.llm.openai_compat:provider",
                config = { base_url = "https://example.invalid/v1" },
            })
            test.is_nil(perr)
            local original_adapter, original_lookup = discovery.adapter_for, reference_registry.lookup
            discovery.adapter_for = function() return {
                fetch = function() return { { id = "gemma-4-26b", context_length = 8192 } }, nil end,
            } end
            reference_registry.lookup = function() return nil end
            local ok, err = pcall(function()
                local first, first_err = discovery.discover(profile.id)
                test.is_nil(first_err)
                test.eq(first.count, 1)
                local name = first.models[1].name
                local card, save_err = repo.upsert_card({ name = name, classes = { "nano", "fast", "balanced", "premium" }, enabled = false })
                test.is_nil(save_err)
                local again, again_err = discovery.discover(profile.id)
                test.is_nil(again_err)
                test.eq(again.count, 1)
                test.eq(table.concat(again.models[1].class, ","), "nano,fast,balanced,premium")
                test.is_false(again.models[1].enabled)
                test.eq(again.models[1].max_tokens, 8192)
            end)
            discovery.adapter_for, reference_registry.lookup = original_adapter, original_lookup
            local _, delete_err = repo.delete_profile(profile.id)
            test.is_nil(delete_err)
            if not ok then error(err) end
        end)
    end)
end

return { run = test.run_cases(define_tests) }
