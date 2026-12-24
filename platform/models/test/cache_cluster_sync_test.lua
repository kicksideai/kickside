-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Verifies cross-node models catalog cache synchronization:
-- 1. keeper.service attaches wippy.migration:await_caller, boots cleanly under
--    its constrained security boundary, and joins kickside.models.keepers.
-- 2. Every committed write atomically bumps kickside_models_revision.
-- 3. Peer broadcast (cache_changed_signal) reloads a stale local cache via
--    keeper.service without swallowing errors.
-- 4. Miss-triggered sync_if_stale heals 0ms races / dropped broadcasts on the
--    very first model_resolver_func call while avoiding reloads on true misses.
-- 5. member.joined triggers keeper catch-up for updates/disables after heal.

local test = require("test")
local sql = require("sql")
local pg = require("pg")
local funcs = require("funcs")
local process = require("process")
local channel = require("channel")
local time = require("time")
local registry = require("registry")
local security = require("security")
local models_repo = require("models_repo")
local models_cache = require("models_cache")
local model_catalog = require("model_catalog")

local SCOPE = "kickside.models:changes"
local KEEPERS = "kickside.models.keepers"
local PREFIX = "cluster-sync-test-"

local function wait_until(predicate: () -> boolean, timeout_ms: number): boolean
    local deadline = time.now():unix_nano() + timeout_ms * 1000000
    while true do
        if predicate() then return true end
        if time.now():unix_nano() >= deadline then return false end
        time.sleep("25ms")
    end
end

local function cleanup_rows(): ()
    local db, err = sql.get("app:db")
    if err or not db then return end
    db:execute("DELETE FROM kickside_model_cards WHERE name LIKE $1", { PREFIX .. "%" })
    db:execute("DELETE FROM kickside_model_provider_profiles WHERE id LIKE $1", { PREFIX .. "%" })
    db:release()
    models_repo.reload()
end

-- Simulates a committed profile+card insert on a peer node in shared SQL
-- (including the atomic revision bump) without touching this node's cache.
local function commit_peer_card(profile_id: string, card_name: string, title: string): number
    local db = assert(sql.get("app:db"))
    local tx = assert(db:begin())
    local _, perr = tx:execute([[
        INSERT INTO kickside_model_provider_profiles
            (id, name, provider_id, config_json, secret_json, enabled, status, message, created_at, updated_at)
        VALUES ($1, $2, 'wippy.llm.openai_compat:provider', '{"base_url":"http://127.0.0.1:1/v1"}', '', 1, 'healthy', '', 1, 1)
    ]], { profile_id, title })
    assert(perr == nil, tostring(perr))
    local _, cerr = tx:execute([[
        INSERT INTO kickside_model_cards
            (name, title, description, provider_id, provider_profile_id, provider_model,
             capabilities_json, classes_json, priority, max_tokens, output_tokens,
             pricing_json, options_json, source, enabled, metadata_json, created_at, updated_at)
        VALUES ($1, $2, '', 'wippy.llm.openai_compat:provider', $3, $1,
                '["embed","generate"]', '[]', 10, 8192, 1024, '{}', '{}', 'manual', 1, '{}', 1, 1)
    ]], { card_name, title, profile_id })
    assert(cerr == nil, tostring(cerr))
    local _, rerr = tx:execute("UPDATE kickside_models_revision SET revision = revision + 1 WHERE id = 1", {})
    assert(rerr == nil, tostring(rerr))
    local rows, qerr = tx:query("SELECT revision FROM kickside_models_revision WHERE id = 1", {})
    assert(qerr == nil, tostring(qerr))
    assert(tx:commit())
    db:release()
    return tonumber(rows[1].revision) :: number
end

local function update_peer_card_title(card_name: string, title: string): number
    local db = assert(sql.get("app:db"))
    local tx = assert(db:begin())
    local _, cerr = tx:execute("UPDATE kickside_model_cards SET title = $1, updated_at = 2 WHERE name = $2", { title, card_name })
    assert(cerr == nil, tostring(cerr))
    local _, rerr = tx:execute("UPDATE kickside_models_revision SET revision = revision + 1 WHERE id = 1", {})
    assert(rerr == nil, tostring(rerr))
    local rows, qerr = tx:query("SELECT revision FROM kickside_models_revision WHERE id = 1", {})
    assert(qerr == nil, tostring(qerr))
    assert(tx:commit())
    db:release()
    return tonumber(rows[1].revision) :: number
end

local function has_policy(list: any, expected: string): boolean
    if type(list) ~= "table" then return false end
    for _, id in ipairs(list) do
        if id == expected then return true end
    end
    return false
end

local function define_tests()
    test.describe("models cluster cache synchronization", function()
        test.before_all(cleanup_rows)
        test.after_each(cleanup_rows)

        test.it("attaches wippy.migration:await_caller and starts keeper.service in the change group", function()
            local service, serr = registry.get("kickside.models.service:keeper.service")
            test.is_nil(serr)
            test.not_nil(service)
            local policies = service.data and service.data.lifecycle and service.data.lifecycle.security and service.data.lifecycle.security.policies
            test.is_true(has_policy(policies, "wippy.migration:await_caller"),
                "keeper.service must attach wippy.migration:await_caller so await.wait succeeds under its actor")

            local joined = wait_until(function()
                local scope, oerr = pg.open(SCOPE)
                if oerr or not scope then return false end
                local membership, members, merr = scope:monitor(KEEPERS)
                if membership then membership:close() end
                scope:release()
                return merr == nil and type(members) == "table" and #members >= 1
            end, 5000)
            test.is_true(joined, "keeper.service did not join kickside.models.keepers")
        end)

        test.it("atomically advances kickside_models_revision on profile and card mutations", function()
            local rev0, err0 = models_repo.stored_revision()
            test.is_nil(err0, tostring(err0))
            test.not_nil(rev0)

            local profile_id = PREFIX .. "rev-profile"
            local card_name = PREFIX .. "rev-card"
            local _, perr = models_repo.create_profile({
                id = profile_id,
                name = "Rev Profile",
                provider_id = "wippy.llm.openai_compat:provider",
                config = { base_url = "http://127.0.0.1:1/v1" },
            })
            test.is_nil(perr, tostring(perr))
            local rev1 = assert(models_repo.stored_revision())
            test.eq(rev1, (rev0 :: number) + 1)
            test.eq(models_cache.revision(), rev1)

            local _, cerr = models_repo.upsert_card({
                name = card_name,
                title = "Rev Card",
                provider_id = "wippy.llm.openai_compat:provider",
                provider_profile_id = profile_id,
                provider_model = card_name,
                capabilities = { "embed" },
            })
            test.is_nil(cerr, tostring(cerr))
            local rev2 = assert(models_repo.stored_revision())
            test.eq(rev2, rev1 + 1)
            test.eq(models_cache.revision(), rev2)

            local _, derr = models_repo.delete_card(card_name)
            test.is_nil(derr, tostring(derr))
            local rev3 = assert(models_repo.stored_revision())
            test.eq(rev3, rev2 + 1)
            test.eq(models_cache.revision(), rev3)
        end)

        test.it("reloads stale local cache via keeper.service when a peer broadcasts a change", function()
            local profile_id = PREFIX .. "broadcast-profile"
            local card_name = PREFIX .. "broadcast-card"
            local rev = commit_peer_card(profile_id, card_name, "Peer Broadcast Model")

            -- Local cache is still at the older revision before broadcast arrives.
            local snap_before = models_cache.read()
            test.not_nil(snap_before)
            test.is_true((models_cache.revision() or 0) < rev)

            local sent, berr = funcs.call("kickside.models.persist:cache_changed_signal", {
                revision = rev,
                origin_node = "peer-node-remote",
            })
            test.is_nil(berr, tostring(berr))
            test.eq(sent, true)

            local synced = wait_until(function()
                return (models_cache.revision() or 0) >= rev
            end, 5000)
            test.is_true(synced, "keeper.service did not reload local cache after peer broadcast")

            local card, rerr = model_catalog.resolve(card_name)
            test.is_nil(rerr, tostring(rerr))
            test.not_nil(card)
            test.eq(card.name, card_name)
        end)

        test.it("heals a 0ms race or dropped broadcast on the very first model_resolver_func miss", function()
            local profile_id = PREFIX .. "miss-heal-profile"
            local card_name = PREFIX .. "miss-heal-card"
            local rev = commit_peer_card(profile_id, card_name, "Dropped Broadcast Model")

            -- Deliberately do NOT broadcast; simulates 0ms cross-node race or
            -- gossip drop during peer SIGKILL.
            test.is_true((models_cache.revision() or 0) < rev)

            -- Resolve through the real contract function under a constrained
            -- caller (no direct db/cache access, matching a normal search call).
            local constrained = assert(security.policy("app:profile_change_constrained"))
            local card, rerr = funcs.new()
                :with_actor(security.new_actor("member:peer-search", {}))
                :with_scope(security.new_scope({ constrained }))
                :call("kickside.models.catalog:model_resolver_func", { model = card_name })
            test.is_nil(rerr, tostring(rerr))
            test.not_nil(card)
            test.eq(card.name, card_name)
            test.eq(models_cache.revision(), rev)

            -- A genuinely absent model does not fail or loop and returns NOT_FOUND.
            local missing, merr = funcs.new()
                :with_actor(security.new_actor("member:peer-search", {}))
                :with_scope(security.new_scope({ constrained }))
                :call("kickside.models.catalog:model_resolver_func", { model = PREFIX .. "does-not-exist" })
            test.is_nil(missing)
            test.is_true(errors.is(merr, errors.NOT_FOUND), tostring(merr))
        end)

        test.it("rechecks stored revision and reloads on keeper member.joined", function()
            local profile_id = PREFIX .. "join-profile"
            local card_name = PREFIX .. "join-card"
            commit_peer_card(profile_id, card_name, "Before Heal")
            local _, rerr = models_repo.reload()
            test.is_nil(rerr, tostring(rerr))
            test.eq(assert(model_catalog.resolve(card_name)).title, "Before Heal")

            local rev_after = update_peer_card_title(card_name, "After Partition Heal")
            test.eq(assert(model_catalog.resolve(card_name)).title, "Before Heal")

            local joined_ch = process.listen("models.keeper.peer.joined")
            local peer, perr = process.spawn_monitored("app:models_keeper_peer", "app:processes", tostring(process.pid()))
            test.is_nil(perr, tostring(perr))
            local res = channel.select({ joined_ch:case_receive(), time.after("5s"):case_receive() })
            process.unlisten(joined_ch)
            test.eq(res.channel, joined_ch, "peer keeper did not join group")

            local synced = wait_until(function()
                return (models_cache.revision() or 0) >= rev_after
            end, 5000)
            process.cancel(peer, "1s")
            test.is_true(synced, "keeper.service did not reload on member.joined")
            test.eq(assert(model_catalog.resolve(card_name)).title, "After Partition Heal")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
