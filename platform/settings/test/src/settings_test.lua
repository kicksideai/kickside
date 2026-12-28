local test = require("test")
local contract = require("contract")
local env = require("env")
local registry = require("registry")
local security = require("security")
local sql = require("sql")
local time = require("time")
local store = require("store")
local events = require("events")
local channel = require("channel")
local system = require("system")
local writer = require("settings_writer")
local cache = require("settings_cache")

-- The harness declares fixture settings in this namespace
-- (max_items: int, default 50; api_token: secret, default "").
local NS = "kickside.settings.test"

-- A deterministic 64-hex (32-byte) key so the secret suite has an ENCRYPTION_KEY.
local TEST_KEY = string.rep("ab", 32)

local function scope(policy_id: string): any
    local policy, policy_err = security.policy(policy_id)
    if policy_err or not policy then error("policy " .. policy_id .. ": " .. tostring(policy_err)) end
    return security.new_scope({ policy })
end

local function open_settings_as(actor_id: string, policy_id: string): any
    local def, derr = contract.get("kickside.settings:settings")
    if derr or not def then error("settings contract: " .. tostring(derr)) end
    local inst, oerr = (def :: any)
        :with_actor(security.new_actor(actor_id, {}))
        :with_scope(scope(policy_id))
        :open()
    if oerr or not inst then error("settings open: " .. tostring(oerr)) end
    return inst
end

local function open_settings(): any
    return open_settings_as("admin", "app:settings_admin_policy")
end

local function change_keeper_state(action: string, status: string)
    local id = "kickside.settings.service:keeper.service"
    local updates = assert(events.subscribe("supervisor", "service.update"))
    local inbox = updates:channel()
    local deadline = time.after("5s")
    local ok, err = pcall(function()
        assert(events.send("supervisor", "service." .. action, id))
        while true do
            local state = assert(system.supervisor.state(id))
            local reached = state.status == status or (status == "stopped" and state.status == "exited")
            if reached and state.desired == status then return end
            test.is_true(state.status ~= "failed", tostring(state.details))
            local result = channel.select({ inbox:case_receive(), deadline:case_receive() })
            test.is_true(result.ok and result.channel == inbox, "settings keeper does not reach " .. status .. ": " .. state.status .. "/" .. state.desired)
        end
    end)
    updates:close()
    if not ok then error(err, 0) end
end

local function define_tests()
    test.describe("KickSide Settings", function()
        test.it("lists a value control and preserves type validation and reset", function()
            local s = open_settings()
            local function row(): any
                for _, item in ipairs(s:list({ namespace = NS }).settings) do
                    if item.key == "picker" then return item end
                end
                error("picker setting is missing")
            end
            test.not_nil(row().control)
            test.eq(row().control.tag, "wc-model-picker")
            test.eq(row().control.props.capability, "vision")
            test.eq(s:set({ namespace = NS, key = "picker", value = false }).success, false)
            test.eq(s:set({ namespace = NS, key = "picker", value = "model-one" }).success, true)
            test.eq(row().value, "model-one")
            test.eq(row().updated_by, "admin")
            test.eq(row().is_default, false)
            test.eq(s:unset({ namespace = NS, key = "picker" }).success, true)
            test.eq(row().value, "class:fast")
            test.eq(row().is_default, true)
        end)

        test.it("get returns the declared default when there is no override", function()
            local r = open_settings():get({ namespace = NS, key = "max_items" })
            test.eq(r.success, true)
            test.eq(r.value, 50)
        end)

        test.it("set overrides and get returns the override", function()
            local s = open_settings()
            local sr = s:set({ namespace = NS, key = "max_items", value = 7 })
            test.eq(sr.success, true)
            test.eq(s:get({ namespace = NS, key = "max_items" }).value, 7)
            s:unset({ namespace = NS, key = "max_items" })
        end)

        test.it("get_namespace names the keys whose value comes from a stored override", function()
            local s = open_settings()
            test.eq(#s:get_namespace({ namespace = NS }).overridden, 0)
            test.eq(s:set({ namespace = NS, key = "max_items", value = 50 }).success, true)
            local r = s:get_namespace({ namespace = NS })
            test.eq(r.values.max_items, 50)
            test.eq(#r.overridden, 1)
            test.eq(r.overridden[1], "max_items")
            s:unset({ namespace = NS, key = "max_items" })
            test.eq(#s:get_namespace({ namespace = NS }).overridden, 0)
        end)

        test.it("reports revision 0 for a default and the write revision for an override", function()
            local s = open_settings()
            test.eq(s:get({ namespace = NS, key = "max_items" }).revision, 0)
            local first = s:set({ namespace = NS, key = "max_items", value = 11 })
            test.eq(first.success, true)
            test.is_true(first.revision > 0)
            test.eq(s:get({ namespace = NS, key = "max_items" }).revision, first.revision)
            local second = s:set({ namespace = NS, key = "max_items", value = 12 })
            test.is_true(second.revision > first.revision)
            test.eq(s:unset({ namespace = NS, key = "max_items" }).revision, 0)
            test.eq(s:get({ namespace = NS, key = "max_items" }).revision, 0)
        end)

        test.it("a write at the expected revision applies and answers the new revision", function()
            local s = open_settings()
            local created = s:set({ namespace = NS, key = "max_items", value = 21, expected_revision = 0 })
            test.eq(created.success, true)
            local updated = s:set({ namespace = NS, key = "max_items", value = 22, expected_revision = created.revision })
            test.eq(updated.success, true)
            test.is_true(updated.revision > created.revision)
            test.eq(s:get({ namespace = NS, key = "max_items" }).value, 22)
            test.eq(s:unset({ namespace = NS, key = "max_items", expected_revision = updated.revision }).success, true)
            test.eq(s:get({ namespace = NS, key = "max_items" }).value, 50)
        end)

        test.it("a stale write is refused with a conflict carrying the current revision", function()
            local s = open_settings()
            local seen = s:set({ namespace = NS, key = "max_items", value = 31 })
            local other = s:set({ namespace = NS, key = "max_items", value = 32 })
            local stale = s:set({ namespace = NS, key = "max_items", value = 33, expected_revision = seen.revision })
            test.eq(stale.success, false)
            test.eq(stale.conflict, true)
            test.eq(stale.revision, other.revision)
            local got = s:get({ namespace = NS, key = "max_items" })
            test.eq(got.value, 32)
            test.eq(got.revision, other.revision)
            local absent = s:set({ namespace = NS, key = "max_items", value = 34, expected_revision = 0 })
            test.eq(absent.conflict, true)
            test.eq(absent.revision, other.revision)
            s:unset({ namespace = NS, key = "max_items" })
        end)

        test.it("a stale unset is refused and keeps the override", function()
            local s = open_settings()
            local seen = s:set({ namespace = NS, key = "max_items", value = 41 })
            local other = s:set({ namespace = NS, key = "max_items", value = 42 })
            local stale = s:unset({ namespace = NS, key = "max_items", expected_revision = seen.revision })
            test.eq(stale.success, false)
            test.eq(stale.conflict, true)
            test.eq(stale.revision, other.revision)
            test.eq(s:get({ namespace = NS, key = "max_items" }).value, 42)
            s:unset({ namespace = NS, key = "max_items" })
        end)

        test.it("a write to another key leaves this key's revision unchanged", function()
            local s = open_settings()
            local mine = s:set({ namespace = NS, key = "max_items", value = 51 })
            test.eq(s:set({ namespace = NS, key = "picker", value = "model-one" }).success, true)
            test.eq(s:get({ namespace = NS, key = "max_items" }).revision, mine.revision)
            test.eq(s:set({ namespace = NS, key = "max_items", value = 52, expected_revision = mine.revision }).success, true)
            s:unset({ namespace = NS, key = "max_items" })
            s:unset({ namespace = NS, key = "picker" })
        end)

        test.it("rejects an expected revision that is not a non-negative integer", function()
            for _, bad in ipairs({ -1, 1.5 }) do
                local ok, err = writer.set(NS, "max_items", 61, "admin", bad)
                test.eq(ok, false)
                test.contains(tostring(err), "expected_revision")
            end
            test.eq(open_settings():get({ namespace = NS, key = "max_items" }).value, 50)
        end)

        test.it("unset reverts to the declared default", function()
            local s = open_settings()
            s:set({ namespace = NS, key = "max_items", value = 9 })
            s:unset({ namespace = NS, key = "max_items" })
            test.eq(s:get({ namespace = NS, key = "max_items" }).value, 50)
        end)

        test.it("rejects an undeclared setting", function()
            test.eq(open_settings():get({ namespace = NS, key = "nope" }).success, false)
        end)

        test.it("validates declared enum values before writing an override", function()
            local s = open_settings()
            for _, value in ipairs({"sparse", "all"}) do
                test.is_true(s:set({ namespace = NS, key = "mode", value = value }).success)
                test.eq(s:get({ namespace = NS, key = "mode" }).value, value)
            end
            local revision = assert(writer.stored_revision())
            local rejected = s:set({ namespace = NS, key = "mode", value = "other" })
            test.is_false(rejected.success)
            test.eq(rejected.error, "value is not in the declared enum")
            test.eq(writer.stored_revision(), revision)
            test.eq(s:get({ namespace = NS, key = "mode" }).value, "all")
            test.is_true(s:unset({ namespace = NS, key = "mode" }).success)
            test.is_true(s:set({ namespace = NS, key = "picker", value = "arbitrary string" }).success)
            test.eq(s:get({ namespace = NS, key = "picker" }).value, "arbitrary string")
            test.is_true(s:unset({ namespace = NS, key = "picker" }).success)
        end)

        test.it("compares structured enum values by content", function()
            local s = open_settings()
            test.is_true(s:set({ namespace = NS, key = "profile", value = {labels = {"chosen"}, enabled = false} }).success)
            test.is_false(s:set({ namespace = NS, key = "profile", value = {labels = {"other"}, enabled = false} }).success)
            test.is_false(s:set({ namespace = NS, key = "profile", value = {enabled = true, extra = true} }).success)
            test.is_false(s:set({ namespace = NS, key = "profile", value = {} }).success)
            test.is_true(s:unset({ namespace = NS, key = "profile" }).success)
        end)

        test.it("keeps stored values readable when a declaration adds an enum", function()
            local s = open_settings()
            test.is_true(s:set({ namespace = NS, key = "mode", value = "all" }).success)
            local db = assert(sql.get("app:db"))
            local _, err = db:execute("UPDATE kickside_settings SET value = $1 WHERE namespace = $2 AND key = $3",
                {'"earlier-value"', NS, "mode"})
            db:release()
            test.is_nil(err)
            assert(writer.reload())
            test.eq(s:get({ namespace = NS, key = "mode" }).value, "earlier-value")
            test.eq(s:get_namespace({ namespace = NS }).values.mode, "earlier-value")
            for _, row in ipairs(s:list({ namespace = NS }).settings) do
                if row.key == "mode" then test.eq(row.value, "earlier-value") end
            end
            test.is_false(s:set({ namespace = NS, key = "mode", value = "earlier-value" }).success)
            test.eq(s:get({ namespace = NS, key = "mode" }).value, "earlier-value")
            test.is_true(s:unset({ namespace = NS, key = "mode" }).success)
        end)

        test.it("rejects a wrong-typed value on set", function()
            local r = open_settings():set({ namespace = NS, key = "max_items", value = "notanint" })
            test.eq(r.success, false)
        end)

        test.it("coerces Go and day-shorthand durations and rejects zero or malformed day values", function()
            local s = open_settings()
            test.eq(s:get({ namespace = NS, key = "retention_window" }).value, "3d")
            for _, valid in ipairs({ "1d", "7d", "106751d", "72h", "15m", "1h30m", "500ms", "0", "2562047h47m16.854775807s" }) do
                local ok = s:set({ namespace = NS, key = "retention_window", value = valid })
                test.eq(ok.success, true, tostring(ok.error))
                test.eq(s:get({ namespace = NS, key = "retention_window" }).value, valid)
            end
            for _, bad in ipairs({ "0d", "00d", "-3d", "+3d", "0.5d", "3.5d", "1d12h", "12h1d", "106752d", "99999999999999999999d", "3000000h", "2562047h47m16.854775808s", "abc", "" }) do
                local rejected = s:set({ namespace = NS, key = "retention_window", value = bad })
                test.eq(rejected.success, false, "expected invalid duration to be rejected: " .. bad)
            end
            test.eq(s:unset({ namespace = NS, key = "retention_window" }).success, true)
            test.eq(s:get({ namespace = NS, key = "retention_window" }).value, "3d")
        end)

        test.it("lists declared presentation hints with the effective setting value", function()
            local response = open_settings():list({ namespace = NS })
            test.is_true(response.success)
            local found: any = nil
            for _, row in ipairs(response.settings) do
                if row.key == "max_items" then found = row end
            end
            test.not_nil(found)
            test.eq(found.confirm_decrease, true)
            test.eq(found.title, "Page size")
            test.eq(found.category, "Rendering")
            test.eq(found.order, 7)
            test.eq(found.ui, "test-page-size")
            test.eq(found.owner, "test-renderer")
            test.eq(found.value_type, "int")
        end)

        test.it("list merges declarations with overrides + provenance", function()
            local s = open_settings()
            s:set({ namespace = NS, key = "max_items", value = 3, actor_id = "spoofed" })
            local r = s:list({ namespace = NS })
            test.eq(r.success, true)
            local found = nil
            for _, e in ipairs(r.settings) do
                if e.key == "max_items" then found = e end
            end
            test.not_nil(found)
            test.eq(found.value, 3)
            test.eq(found.is_default, false)
            test.eq(found.updated_by, "admin")
            s:unset({ namespace = NS, key = "max_items" })
        end)

        test.it("secret round-trips: get returns plaintext", function()
            env.set("ENCRYPTION_KEY", TEST_KEY)
            local s = open_settings()
            local sr = s:set({ namespace = NS, key = "api_token", value = "s3cr3t-value" })
            test.eq(sr.success, true)
            test.eq(s:get({ namespace = NS, key = "api_token" }).value, "s3cr3t-value")
            s:unset({ namespace = NS, key = "api_token" })
        end)

        test.it("secret is stored encrypted at rest, not as plaintext", function()
            env.set("ENCRYPTION_KEY", TEST_KEY)
            open_settings():set({ namespace = NS, key = "api_token", value = "plaintext-marker" })
            local db = sql.get("app:db")
            test.not_nil(db)
            local dbh = db :: any
            local rows = dbh:query(
                "SELECT value FROM kickside_settings WHERE namespace = $1 AND key = $2",
                { NS, "api_token" })
            dbh:release()
            test.eq(#rows, 1)
            -- The stored column must not contain the plaintext.
            test.eq(string.find(tostring(rows[1].value), "plaintext-marker", 1, true), nil)
            open_settings():unset({ namespace = NS, key = "api_token" })
        end)

        test.it("isolates an unreadable secret from valid overrides and unrelated writes", function()
            env.set("ENCRYPTION_KEY", TEST_KEY)
            local s = open_settings()
            test.eq(s:set({ namespace = NS, key = "api_token", value = "preserve-me" }).success, true)
            test.eq(s:set({ namespace = NS, key = "max_items", value = 7 }).success, true)
            env.set("ENCRYPTION_KEY", string.rep("cd", 32))
            local ok, test_err = pcall(function()
                local map, err = writer.reload()
                test.is_nil(err)
                test.not_nil(map)
                local expected = map[NS .. "\0api_token"].error
                test.not_nil(expected)
                local bad = s:get({ namespace = NS, key = "api_token" })
                test.eq(bad.success, false)
                test.is_nil(bad.value)
                test.eq(bad.error, expected)
                local namespace = s:get_namespace({ namespace = NS })
                test.eq(namespace.success, false)
                test.eq(namespace.error, expected)
                test.eq(s:get({ namespace = NS, key = "max_items" }).value, 7)
                local listed = s:list({ namespace = NS })
                test.eq(listed.success, true)
                for _, row in ipairs(listed.settings) do
                    if row.key == "api_token" then
                        test.eq(row.error, expected)
                        test.eq(row.is_default, false)
                        test.is_nil(row.value)
                    elseif row.key == "max_items" then test.eq(row.value, 7) end
                end
                local handle = store.get("kickside.settings:cache")
                handle:set("snapshot-v2", "null", 0)
                handle:release()
                test.eq(s:set({ namespace = NS, key = "max_items", value = 8 }).success, true)
                test.eq(s:get({ namespace = NS, key = "max_items" }).value, 8)
                test.eq(s:get({ namespace = NS, key = "api_token" }).error, expected)
                local same_key = s:set({ namespace = NS, key = "api_token", value = "replacement" })
                test.eq(same_key.success, false)
                test.eq(same_key.error, expected)
                handle = store.get("kickside.settings:cache")
                handle:set("snapshot-v2", "null", 0)
                handle:release()
                test.eq(s:unset({ namespace = NS, key = "max_items" }).success, true)
                test.eq(s:get({ namespace = NS, key = "max_items" }).value, 50)
                test.eq(s:get({ namespace = NS, key = "api_token" }).error, expected)
            end)
            env.set("ENCRYPTION_KEY", TEST_KEY)
            local _, reload_err = writer.reload()
            test.is_nil(reload_err)
            test.eq(s:get({ namespace = NS, key = "api_token" }).value, "preserve-me")
            s:unset({ namespace = NS, key = "api_token" })
            s:unset({ namespace = NS, key = "max_items" })
            if not ok then error(test_err, 0) end
        end)

        test.it("isolates malformed stored JSON from other settings", function()
            local s = open_settings()
            test.eq(s:set({ namespace = NS, key = "max_items", value = 7 }).success, true)
            local db = assert(sql.get("app:db"))
            local _, write_err = db:execute(
                "UPDATE kickside_settings SET value = $1 WHERE namespace = $2 AND key = $3",
                { "not-json", NS, "max_items" })
            db:release()
            test.is_nil(write_err)
            local ok, test_err = pcall(function()
                local map, err = writer.reload()
                test.is_nil(err)
                local expected = map[NS .. "\0max_items"].error
                test.not_nil(expected)
                local bad = s:get({ namespace = NS, key = "max_items" })
                test.eq(bad.success, false)
                test.is_nil(bad.value)
                test.eq(bad.error, expected)
                test.eq(s:set({ namespace = NS, key = "internal_flag", value = true }).success, true)
                test.eq(s:get({ namespace = NS, key = "internal_flag" }).value, true)
                test.eq(s:get({ namespace = NS, key = "max_items" }).error, expected)
                local listed = s:list({ namespace = NS })
                test.eq(listed.success, true)
                for _, row in ipairs(listed.settings) do
                    if row.key == "max_items" then
                        test.eq(row.error, expected)
                        test.is_nil(row.value)
                        test.eq(row.is_default, false)
                    end
                end
            end)
            s:unset({ namespace = NS, key = "max_items" })
            s:unset({ namespace = NS, key = "internal_flag" })
            if not ok then error(test_err, 0) end
        end)

        test.it("passes a stored false override to transition validation", function()
            local s = open_settings()
            test.eq(s:set({ namespace = NS, key = "transition_flag", value = false }).success, true)
            local result = s:set({ namespace = NS, key = "transition_flag", value = true })
            test.eq(result.success, true)
            s:unset({ namespace = NS, key = "transition_flag" })
        end)

        test.it("a non-visible setting is excluded from list but settable via the contract", function()
            local s = open_settings()
            local listed = nil
            for _, e in ipairs(s:list({ namespace = NS }).settings) do
                if e.key == "internal_flag" then listed = e end
            end
            test.eq(listed, nil)
            -- Still writable + readable through the contract (backend-manageable).
            test.eq(s:set({ namespace = NS, key = "internal_flag", value = true }).success, true)
            test.eq(s:get({ namespace = NS, key = "internal_flag" }).value, true)
            s:unset({ namespace = NS, key = "internal_flag" })
        end)

        test.it("definitions answers backend-only and admin-only declarations as metadata without values", function()
            local s = open_settings()
            test.eq(s:set({ namespace = NS, key = "internal_flag", value = true }).success, true)
            test.eq(s:set({ namespace = NS, key = "api_token", value = "definitions-secret" }).success, true)
            local r = s:definitions({ namespace = NS })
            test.eq(r.success, true, tostring(r.error))
            local by_key = {}
            for _, d in ipairs(r.definitions) do
                test.eq(d.namespace, NS)
                test.is_nil(d.value)
                by_key[d.key] = d
            end
            test.not_nil(by_key.internal_flag)
            test.eq(by_key.internal_flag.visible, false)
            test.eq(by_key.internal_flag.value_type, "bool")
            test.eq(by_key.internal_flag.default, false)
            test.not_nil(by_key.admin_state)
            test.eq(by_key.admin_state.read_access, "admin")
            test.eq(by_key.max_items.default, 50)
            test.eq(by_key.api_token.value_type, "secret")
            test.is_nil(by_key.api_token.default)
            test.is_nil(by_key.other_ns)
            test.eq(#s:definitions({ namespace = "kickside.settings.unknown" }).definitions, 0)
            s:unset({ namespace = NS, key = "internal_flag" })
            s:unset({ namespace = NS, key = "api_token" })
        end)

        test.it("definitions requires a namespace", function()
            local r = open_settings():definitions({})
            test.eq(r.success, false)
            test.eq(r.error, "namespace is required")
        end)

        test.it("definitions answers only declarations the caller's registry policy grants", function()
            local def, derr = contract.get("kickside.settings:settings")
            test.is_nil(derr)
            local module_scope = security.new_scope({
                assert(security.policy("app:settings_definitions_policy")),
                assert(security.policy("app:settings_definitions_registry_policy")),
            })
            local caller = (def :: any):with_actor(security.new_actor("module", {})):with_scope(module_scope):open()
            local r = caller:definitions({ namespace = NS })
            test.eq(r.success, true, tostring(r.error))
            local keys = {}
            for _, d in ipairs(r.definitions) do keys[#keys + 1] = d.key end
            table.sort(keys)
            test.eq(table.concat(keys, ","), "internal_flag,max_items")
        end)

        test.it("definitions answers nothing to a caller with no registry grant", function()
            local def = assert(contract.get("kickside.settings:settings"))
            local caller = (def :: any):with_actor(security.new_actor("nobody", {}))
                :with_scope(scope("app:settings_definitions_policy")):open()
            local r = caller:definitions({ namespace = NS })
            test.eq(r.success, true, tostring(r.error))
            test.eq(#r.definitions, 0)
            local ordinary = open_settings_as("user", "app:settings_user_runtime_policy"):definitions({ namespace = NS })
            test.eq(#(ordinary.definitions or {}), 0)
        end)

        test.it("list surfaces a declared per-setting schema", function()
            local found = nil
            for _, e in ipairs(open_settings():list({ namespace = NS }).settings) do
                if e.key == "page_size" then found = e end
            end
            test.not_nil(found)
            test.not_nil(found.schema)
            test.eq(found.schema.type, "integer")
            test.eq(found.schema.minimum, 1)
            test.eq(found.schema.maximum, 100)
        end)

        test.it("validate_func rejects an invalid change before persisting", function()
            local s = open_settings()
            local r = s:set({ namespace = NS, key = "positive_quota", value = -1 })
            test.eq(r.success, false)
            test.eq(r.error, "must be non-negative")
            -- The rejected write never persisted: the value stays the default.
            test.eq(s:get({ namespace = NS, key = "positive_quota" }).value, 5)
        end)

        test.it("validate_func accepts a valid change", function()
            local s = open_settings()
            local r = s:set({ namespace = NS, key = "positive_quota", value = 12 })
            test.eq(r.success, true)
            test.eq(s:get({ namespace = NS, key = "positive_quota" }).value, 12)
            s:unset({ namespace = NS, key = "positive_quota" })
        end)

        test.it("secret value is masked in list, only presence reported", function()
            env.set("ENCRYPTION_KEY", TEST_KEY)
            local s = open_settings()
            s:set({ namespace = NS, key = "api_token", value = "do-not-leak" })
            local found = nil
            for _, e in ipairs(s:list({ namespace = NS }).settings) do
                if e.key == "api_token" then found = e end
            end
            test.not_nil(found)
            test.eq(found.is_secret, true)
            test.eq(found.value, nil)
            test.eq(found.has_value, true)
            s:unset({ namespace = NS, key = "api_token" })
        end)

        test.it("persists updated_at as a Z-suffixed RFC3339 UTC string", function()
            local s = open_settings()
            s:set({ namespace = NS, key = "max_items", value = 4 })
            local db = sql.get("app:db")
            test.not_nil(db)
            local dbh = db :: any
            local rows = dbh:query(
                "SELECT updated_at FROM kickside_settings WHERE namespace = $1 AND key = $2",
                { NS, "max_items" })
            dbh:release()
            test.eq(#rows, 1)
            local raw = tostring(rows[1].updated_at)
            test.eq(raw:sub(-1), "Z")
            local parsed, perr = time.parse(time.RFC3339, raw)
            test.is_nil(perr)
            test.not_nil(parsed)
            s:unset({ namespace = NS, key = "max_items" })
        end)

        local function empty_cache()
            local handle = assert(store.get("kickside.settings:cache"))
            local _, err = handle:delete("snapshot-v2")
            handle:release()
            test.is_nil(err)
            test.is_nil(cache.read())
            test.is_nil(cache.revision())
        end

        local function without_keeper(check: () -> ())
            change_keeper_state("stop", "stopped")
            local ok, err = pcall(check)
            local admin = open_settings()
            test.eq(admin:unset({ namespace = NS, key = "max_items" }).success, true)
            test.eq(admin:unset({ namespace = NS, key = "api_token" }).success, true)
            local _, reload_err = writer.reload()
            local restarted, restart_err = pcall(change_keeper_state, "start", "running")
            if not ok then error(err, 0) end
            test.is_nil(reload_err)
            if not restarted then error(restart_err, 0) end
        end

        test.it("validates a conditional transition against its committed predecessor", function()
            without_keeper(function()
                local s = open_settings()
                local key = "transition_flag"
                local ok, err = pcall(function()
                    local initial = assert(cache.read())
                    local initial_revision = assert(cache.revision())
                    local prior = s:set({ namespace = NS, key = key, value = false })
                    test.eq(prior.success, true)
                    local older = assert(cache.read())
                    test.eq(cache.replace(initial, initial_revision), true)

                    local accepted = s:set({ namespace = NS, key = key, value = true, expected_revision = prior.revision })
                    test.eq(accepted.success, true)
                    test.eq(cache.replace(older, prior.revision), true)

                    local rejected = s:set({ namespace = NS, key = key, value = true, expected_revision = accepted.revision })
                    test.eq(rejected.success, false)
                    test.eq(rejected.error, "true requires a previous false value")
                    test.eq(s:get({ namespace = NS, key = key }).revision, accepted.revision)
                end)
                s:unset({ namespace = NS, key = key })
                if not ok then error(err, 0) end
            end)
        end)

        test.it("recovers every admin read from an empty cache without changing the revision", function()
            without_keeper(function()
                local s = open_settings()
                test.eq(s:set({ namespace = NS, key = "max_items", value = 17 }).success, true)
                local revision = assert(writer.stored_revision())
                empty_cache()
                local one = s:get({ namespace = NS, key = "max_items" })
                test.eq(one.success, true, tostring(one.error))
                test.eq(one.value, 17)
                test.eq(cache.revision(), revision)
                empty_cache()
                local namespace = s:get_namespace({ namespace = NS })
                test.eq(namespace.success, true, tostring(namespace.error))
                test.eq(namespace.values.max_items, 17)
                test.eq(namespace.overridden[1], "max_items")
                empty_cache()
                local listed = s:list({ namespace = NS })
                test.eq(listed.success, true, tostring(listed.error))
                local found = false
                for _, row in ipairs(listed.settings) do
                    if row.key == "max_items" then
                        test.eq(row.value, 17)
                        test.eq(row.updated_by, "admin")
                        found = true
                    end
                end
                test.is_true(found)
                test.eq(cache.revision(), revision)
                test.eq(writer.stored_revision(), revision)
                test.eq(s:set({ namespace = NS, key = "max_items", value = 18 }).success, true)
                test.eq(cache.revision(), revision + 1)
                test.eq(writer.stored_revision(), revision + 1)
                test.eq(s:get({ namespace = NS, key = "max_items" }).value, 18)
                test.eq(s:unset({ namespace = NS, key = "max_items" }).success, true)
            end)
        end)

        test.it("secret is stored with v2 AAD prefix and not as plaintext", function()
            env.set("ENCRYPTION_KEY", TEST_KEY)
            local s = open_settings()
            test.eq(s:set({ namespace = NS, key = "api_token", value = "aad-bound-secret" }).success, true)
            local db = assert(sql.get("app:db"))
            local rows = db:query(
                "SELECT value FROM kickside_settings WHERE namespace = $1 AND key = $2",
                { NS, "api_token" })
            db:release()
            test.eq(#rows, 1)
            local v2_cipher = tostring(rows[1].value)
            test.eq(v2_cipher:sub(1, 3), "v2:")
            test.is_nil((v2_cipher:find("aad-bound-secret", 1, true)))
            s:unset({ namespace = NS, key = "api_token" })
        end)

        test.it("recovers restricted reads and decrypts secrets without granting the caller resource access", function()
            without_keeper(function()
                env.set("ENCRYPTION_KEY", TEST_KEY)
                local admin = open_settings()
                test.eq(admin:set({ namespace = NS, key = "api_token", value = "cold-secret" }).success, true)
                local member = open_settings_as("user", "app:settings_reader_policy")
                empty_cache()
                local denied = member:get({ namespace = NS, key = "api_token" })
                test.eq(denied.success, false)
                test.is_nil(denied.value)
                local member_ns = member:get_namespace({ namespace = NS })
                test.eq(member_ns.success, true, tostring(member_ns.error))
                test.is_nil(member_ns.values.api_token)
                test.eq(member_ns.values.max_items, 50)
                test.is_nil(member_ns.values.admin_state)
                test.eq(member:get({ namespace = NS, key = "admin_state" }).success, false)
                test.eq(member:list({ namespace = NS }).success, false)
                test.eq(member:set({ namespace = NS, key = "max_items", value = 1 }).success, false)
                empty_cache()
                local one = admin:get({ namespace = NS, key = "api_token" })
                test.eq(one.success, true, tostring(one.error))
                test.eq(one.value, "cold-secret")
                empty_cache()
                local namespace = admin:get_namespace({ namespace = NS })
                test.eq(namespace.success, true, tostring(namespace.error))
                test.eq(namespace.values.api_token, "cold-secret")
                test.eq(namespace.values.max_items, 50)
                local actor = security.new_actor("user", {})
                local caller_scope = scope("app:settings_reader_policy")
                for _, resource in ipairs({ "app:db", "kickside.settings:cache", "ENCRYPTION_KEY" }) do
                    for _, action in ipairs({ "db.get", "store.get", "store.key.set", "env.get" }) do
                        test.eq(caller_scope:evaluate(actor, action, resource), "undefined")
                    end
                end
                test.eq(admin:unset({ namespace = NS, key = "api_token" }).success, true)
            end)
        end)

        test.it("returns typed read failures without partial data when a cold DB load fails", function()
            without_keeper(function()
                local db = assert(sql.get("app:db"))
                assert(db:execute("ALTER TABLE kickside_settings RENAME TO unavailable_settings", {}))
                local ok, err = pcall(function()
                    local _, query_err = db:query(
                        "SELECT namespace, key, value, value_type, updated_by, updated_at, revision FROM kickside_settings", {})
                    local message = "settings cache reload failed: " .. tostring(assert(query_err))
                    local function check_error(value: any)
                        test.is_true(errors.is(value, errors.UNAVAILABLE))
                        test.is_true((value :: error):retryable())
                        test.eq(tostring(value), message)
                    end
                    for _, reader in ipairs({ open_settings(), open_settings_as("user", "app:settings_reader_policy") }) do
                        empty_cache()
                        local one = reader:get({ namespace = NS, key = "max_items" })
                        test.eq(one.success, false)
                        test.is_nil(one.value)
                        check_error(one.error)
                        local namespace = reader:get_namespace({ namespace = NS })
                        test.eq(namespace.success, false)
                        check_error(namespace.error)
                        test.is_nil(namespace.values)
                        test.is_nil(namespace.overridden)
                        test.is_nil(cache.read())
                    end
                    local listed = open_settings():list({ namespace = NS })
                    test.eq(listed.success, false)
                    check_error(listed.error)
                    test.is_nil(listed.settings)
                end)
                assert(db:execute("ALTER TABLE unavailable_settings RENAME TO kickside_settings", {}))
                db:release()
                if not ok then error(err, 0) end
            end)
        end)

        test.it("admin-only settings are denied by get and omitted by get_namespace for non-admins", function()
            local member = open_settings_as("user", "app:settings_user_runtime_policy")
            test.eq(member:get({ namespace = NS, key = "max_items" }).success, true)
            local r = member:get({ namespace = NS, key = "admin_state" })
            test.eq(r.success, false)
            test.is_nil(r.value)
            local ns = member:get_namespace({ namespace = NS })
            test.eq(ns.success, true)
            test.is_nil(ns.values.admin_state)
            test.eq(ns.values.max_items, 50)
            test.eq(open_settings():get({ namespace = NS, key = "admin_state" }).success, true)
        end)

        test.it("non-admin runtime cannot mutate or list settings through the contract", function()
            local s = open_settings_as("user", "app:settings_user_runtime_policy")
            local set_result = s:set({ namespace = NS, key = "max_items", value = 11 })
            test.eq(set_result.success, false)
            test.eq(set_result.error, "admin settings write access is required")

            local unset_result = s:unset({ namespace = NS, key = "max_items" })
            test.eq(unset_result.success, false)
            test.eq(unset_result.error, "admin settings write access is required")

            local list_result = s:list({ namespace = NS })
            test.eq(list_result.success, false)
            test.eq(list_result.error, "admin settings list access is required")
        end)

        test.it("declared component-backed settings blocks resolve to view components", function()
            local views = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = "view.component" }) or {}
            local by_tag: { [string]: boolean } = {}
            for _, entry in ipairs(views) do
                local meta = (entry :: any).meta or {}
                if type(meta.tag_name) == "string" and meta.tag_name ~= "" then
                    by_tag[meta.tag_name] = true
                end
            end

            local blocks = registry.find({ [".kind"] = "registry.entry", ["meta.type"] = "kickside.settings:block" }) or {}
            local checked = 0
            for _, entry in ipairs(blocks) do
                local data = (entry :: any).data or {}
                local tag = data.component_tag
                if type(tag) == "string" and tag ~= "" then
                    checked = checked + 1
                    test.is_true(by_tag[tag], "settings block component_tag must resolve as view.component: " .. tag)
                end
            end
            test.is_true(checked > 0, "test harness should include at least one component-backed settings block")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)

local function run(options)
    return run_cases(options)
end

return { run = run }
