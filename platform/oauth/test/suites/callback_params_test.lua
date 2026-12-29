-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local json = require("json")
local contract = require("contract")
local security = require("security")
local registry = require("registry")
local http_client = require("http_client")
local channel = require("channel")
local process = require("process")
local token_answer = require("token_answer")
local oauth_repo = require("oauth_repo")
local oauth_read_repo = require("oauth_read_repo")
local refresh_schedule = require("refresh_schedule")
local callback_names = require("callback_names")

local NEGOTIATOR = "kickside.oauth.service:connection_negotiator"

local function execute(statement: string, params: { any }): ()
    local db = assert(sql.get("app:db"))
    local _, err = db:execute(statement, params)
    db:release()
    if err then error(tostring(err)) end
end

local function count_connections(provider_name: string): integer
    local db = assert(sql.get("app:db"))
    local rows, err = db:query("SELECT component_id FROM kickside_oauth_connections WHERE provider = $1", { provider_name })
    db:release()
    if err then error(tostring(err)) end
    return #rows
end

local function find_latest_connection_id(provider_name: string): string?
    local db = assert(sql.get("app:db"))
    local rows, err = db:query(
        "SELECT component_id FROM kickside_oauth_connections WHERE provider = $1 ORDER BY created_at DESC LIMIT 1",
        { provider_name }
    )
    db:release()
    if err then error(tostring(err)) end
    return rows[1] and tostring(rows[1].component_id) or nil
end

local function wait_negotiator_ready(state: string): string
    local name = callback_names.NEGOTIATOR_PREFIX .. state
    local deadline = time.now():add(5 * time.SECOND)
    while time.now():before(deadline) do
        local pid = process.registry.lookup(name, process.registry.CONSISTENT)
        if pid then return tostring(pid) end
        time.sleep("10ms")
    end
    error("negotiator did not register callback name for state " .. state)
end

local function define_tests()
    test.describe("Declarative oauth_callback_params", function()
        local probe = assert(registry.get("app:callback_params_test"))
        local callback_endpoint = tostring(probe.meta.callback_endpoint)
        local owner = "cb-params-owner-" .. uuid.v7()
        local created_ids: { string } = {}
        local spawned_pids: { string } = {}

        local function track_id(id: string?): ()
            if not id or id == "" then return end
            for _, existing in ipairs(created_ids) do
                if existing == id then return end
            end
            created_ids[#created_ids + 1] = id
        end

        local function open_runtime(actor_id: string): any
            local def = assert(contract.get("kickside.oauth.runtime:connection"))
            local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
            local inst, err = def:with_actor(assert(security.new_actor(actor_id, {}))):with_scope(scope):open()
            test.is_nil(err, tostring(err))
            return inst
        end

        local function open_connection(component_id: string): any
            local def = assert(contract.get("kickside.oauth:oauth_connection_contract"))
            local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
            local inst, err = def:with_actor(assert(security.new_actor(owner, {}))):with_scope(scope)
                :open("kickside.oauth:oauth_connection", { component_id = component_id })
            test.is_nil(err, tostring(err))
            return inst
        end

        local function spawn_negotiator(provider_entry_id: string, opts: any?): string
            opts = opts or {}
            local entry = assert(registry.get(provider_entry_id))
            local state = "cb-state-" .. uuid.v4()
            local scope = assert(security.new_scope({ assert(security.policy("app:user")) }))
            local spawner = assert(process.with_context({}))
                :with_actor(assert(security.new_actor(owner, {})))
                :with_scope(scope)
            local pid, spawn_err = spawner:spawn_monitored(NEGOTIATOR, "app:processes", {
                state_token = state,
                connection_data = {
                    provider_name = assert(entry.meta.oauth_provider),
                    connection_name = opts.connection_name or "Callback Params Test",
                    connection_description = opts.connection_description or "Callback params fixture",
                    component_id = opts.component_id,
                    oauth_data = {
                        redirect_uri = "https://app.example/callback",
                        scopes = { "accounting" },
                    },
                },
                connector_info = {
                    implementation_id = entry.data.connector_contract.implementation_id,
                    context_values = entry.data.connector_contract.context_values,
                },
            })
            test.is_nil(spawn_err, tostring(spawn_err))
            test.not_nil(pid)
            spawned_pids[#spawned_pids + 1] = tostring(pid)
            wait_negotiator_ready(state)
            return state
        end

        test.after_all(function()
            for _, pid in ipairs(spawned_pids) do
                pcall(function() process.terminate(pid) end)
            end
            for _, id in ipairs(created_ids) do
                refresh_schedule.cancel(id)
                oauth_repo.delete_connection(id)
                execute("DELETE FROM kickside_component_access WHERE component_id = $1", { id })
                execute("DELETE FROM kickside_component_meta WHERE component_id = $1", { id })
                execute("DELETE FROM kickside_components WHERE component_id = $1", { id })
            end
        end)

        test.it("captures allowlisted callback params and ignores undeclared params in unit helper", function()
            local kept, err = token_answer.callback_params(
                { realmId = "1234567890", evil = "1", extra = "drop" },
                { "realmId" }
            )
            test.is_nil(err, tostring(err))
            test.eq(kept.realmId, "1234567890")
            test.is_nil(kept.evil)
            test.is_nil(kept.extra)

            -- Omitting oauth_callback_params keeps full backwards compatibility.
            local omitted, omitted_err = token_answer.callback_params({ realmId = "1234567890", evil = "1" }, nil)
            test.is_nil(omitted_err)
            test.is_nil(omitted)
        end)

        test.it("rejects reserved OAuth protocol and secret-like parameter names", function()
            local reserved = {
                "code", "state", "error", "error_description", "error_uri",
                "iss", "session_state", "provider", "access_token", "refresh_token",
                "id_token", "client_secret", "token", "ACCESS_TOKEN", "PROVIDER", "Code", "State",
            }
            for _, name in ipairs(reserved) do
                local kept, err = token_answer.callback_params({ [name] = "val" }, { name })
                test.is_nil(kept, "expected rejection for reserved param: " .. name)
                test.not_nil(err)
                test.contains(tostring(err), "reserved")
                test.is_true(token_answer.is_reserved_callback_param(name))
            end

            -- Non-list, sparse-array, or invalid name declarations are also rejected.
            local sparse: { [number]: string } = {}
            sparse[1] = "a"
            sparse[3] = "c"
            sparse[5] = "e"
            for _, bad_decl in ipairs({
                "realmId",
                { realmId = true },
                sparse,
                { "" },
                { "bad\nname" },
                { ("k"):rep(129) },
            }) do
                local kept, err = token_answer.callback_params({}, bad_decl)
                test.is_nil(kept)
                test.not_nil(err)
            end
        end)

        test.it("enforces strict value bounds and blocks control characters and NUL bytes", function()
            -- Exact 512-byte value is accepted.
            local ok_val = ("a"):rep(512)
            local ok_kept, ok_err = token_answer.callback_params({ realmId = ok_val }, { "realmId" })
            test.is_nil(ok_err, tostring(ok_err))
            test.eq(ok_kept.realmId, ok_val)

            -- Oversized, empty, non-string, NUL, and control characters are rejected.
            local bad_values: { any } = {
                "",
                12345,
                { nested = true },
                ("a"):rep(513),
                "123\000456",
                "123\n456",
                "123\r456",
                "123\t456",
                "123\127456",
            }
            for _, bad in ipairs(bad_values) do
                local kept, err = token_answer.callback_params({ realmId = bad }, { "realmId" })
                test.is_nil(kept)
                test.not_nil(err)
            end
        end)

        test.it("gives oauth_token_fields strict precedence over oauth_callback_params", function()
            -- Token response value wins over untrusted callback query param.
            local merged, err = token_answer.provider_specific(
                { instance_url = "https://auth-server.example", extra_tok = "drop" },
                { "instance_url" },
                { instance_url = "https://spoofed.example", realmId = "1234567890", evil = "1" },
                { "instance_url", "realmId" }
            )
            test.is_nil(err, tostring(err))
            test.eq(merged.instance_url, "https://auth-server.example")
            test.eq(merged.realmId, "1234567890")
            test.is_nil(merged.evil)
            test.is_nil(merged.extra_tok)

            -- Even when the token server omits a declared token field, callback query params cannot spoof it.
            local omitted_tok, err2 = token_answer.provider_specific(
                {},
                { "instance_url" },
                { instance_url = "https://spoofed.example", realmId = "1234567890" },
                { "instance_url", "realmId" }
            )
            test.is_nil(err2, tostring(err2))
            test.is_nil(omitted_tok.instance_url)
            test.eq(omitted_tok.realmId, "1234567890")
        end)

        test.it("captures allowlisted query param end-to-end, reads via get_config, survives refresh, and updates on reconnect", function()
            local provider_id = "app:cb_quickbooks_provider"
            local provider_name = "cb-quickbooks-test"
            local state = spawn_negotiator(provider_id)

            -- Direct callback URL query string (e.g. QuickBooks redirect with realmId + untrusted evil=1).
            local resp, err = http_client.post(
                callback_endpoint .. "?code=demo-code&state=" .. state .. "&realmId=1234567890&evil=1",
                {}
            )
            test.is_nil(err, tostring(err))
            test.eq(resp.status_code, 200, tostring(resp.body))
            local body = json.decode(resp.body or "")
            test.is_true(body.success)

            local component_id = assert(find_latest_connection_id(provider_name))
            track_id(component_id)

            -- Read back via kickside.oauth.runtime:connection:get_config (actor-validated).
            local cfg, cfg_err = open_runtime(owner):get_config({ component_id = component_id })
            test.is_nil(cfg_err, tostring(cfg_err))
            test.eq(cfg.provider, provider_name)
            test.eq(cfg.connection_state, "connected")
            test.eq(cfg.config.realmId, "1234567890")
            test.is_nil(cfg.config.evil)

            -- Token refresh preserves callback-captured realmId in provider_specific.
            local conn = open_connection(component_id)
            local refreshed, refresh_err = conn:get_access_token({ rejected_access_token = "protocol-access" })
            test.is_nil(refresh_err, tostring(refresh_err))
            test.is_true(refreshed.success, tostring(refreshed.error))
            local after_refresh, ar_err = open_runtime(owner):get_config({ component_id = component_id })
            test.is_nil(ar_err, tostring(ar_err))
            test.eq(after_refresh.config.realmId, "1234567890")

            -- Re-authorization (reconnect) updates realmId cleanly via JSON callback body.
            local reauth_state = spawn_negotiator(provider_id, { component_id = component_id })
            local reauth_resp, reauth_err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({
                    code = "demo-code",
                    state = reauth_state,
                    callback_params = { realmId = "9876543210", evil = "still-ignored" },
                }),
            })
            test.is_nil(reauth_err, tostring(reauth_err))
            test.eq(reauth_resp.status_code, 200, tostring(reauth_resp.body))
            local after_reauth, re_err = open_runtime(owner):get_config({ component_id = component_id })
            test.is_nil(re_err, tostring(re_err))
            test.eq(after_reauth.config.realmId, "9876543210")
            test.is_nil(after_reauth.config.evil)

            -- Re-authorization with invalid empty or non-string realmId fails cleanly and preserves existing realmId.
            local bad_empty_state = spawn_negotiator(provider_id, { component_id = component_id })
            local bad_empty_resp, bad_empty_err = http_client.post(
                callback_endpoint .. "?code=demo-code&state=" .. bad_empty_state .. "&realmId=",
                {}
            )
            test.is_nil(bad_empty_err, tostring(bad_empty_err))
            test.eq(bad_empty_resp.status_code, 400, tostring(bad_empty_resp.body))
            local after_bad_empty, be_err = open_runtime(owner):get_config({ component_id = component_id })
            test.is_nil(be_err, tostring(be_err))
            test.eq(after_bad_empty.config.realmId, "9876543210")

            local bad_num_state = spawn_negotiator(provider_id, { component_id = component_id })
            local bad_num_resp, bad_num_err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({
                    code = "demo-code",
                    state = bad_num_state,
                    callback_params = { realmId = 12345 },
                }),
            })
            test.is_nil(bad_num_err, tostring(bad_num_err))
            test.eq(bad_num_resp.status_code, 400, tostring(bad_num_resp.body))
            local after_bad_num, bn_err = open_runtime(owner):get_config({ component_id = component_id })
            test.is_nil(bn_err, tostring(bn_err))
            test.eq(after_bad_num.config.realmId, "9876543210")

            -- Re-authorization without realmId clears the previous value instead of leaving stale tenant data.
            local clear_state = spawn_negotiator(provider_id, { component_id = component_id })
            local clear_resp, clear_err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({ code = "demo-code", state = clear_state }),
            })
            test.is_nil(clear_err, tostring(clear_err))
            test.eq(clear_resp.status_code, 200, tostring(clear_resp.body))
            local after_clear, cl_err = open_runtime(owner):get_config({ component_id = component_id })
            test.is_nil(cl_err, tostring(cl_err))
            test.is_nil(after_clear.config.realmId)
        end)

        test.it("preserves token-response oauth_token_fields over callback query params end-to-end", function()
            local provider_id = "app:cb_precedence_provider"
            local provider_name = "cb-precedence-test"
            local state = spawn_negotiator(provider_id)

            local resp, err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({
                    code = "precedence-code",
                    state = state,
                    callback_params = {
                        instance_url = "https://spoofed.example",
                        realmId = "7777777777",
                        evil = "1",
                    },
                }),
            })
            test.is_nil(err, tostring(err))
            test.eq(resp.status_code, 200, tostring(resp.body))

            local component_id = assert(find_latest_connection_id(provider_name))
            track_id(component_id)

            local cfg, cfg_err = open_runtime(owner):get_config({ component_id = component_id })
            test.is_nil(cfg_err, tostring(cfg_err))
            test.eq(cfg.config.instance_url, "https://tenant-0.example")
            test.eq(cfg.config.realmId, "7777777777")
            test.is_nil(cfg.config.evil)
            test.is_nil(cfg.config.signature)
        end)

        test.it("persists nothing when state validation, token exchange, or callback param validation fails", function()
            local provider_id = "app:cb_failure_provider"
            local provider_name = "cb-failure-test"
            local before = count_connections(provider_name)

            -- 1. Unknown state over HTTP -> 404, zero persistence.
            local missing_resp, missing_err = http_client.post(
                callback_endpoint .. "?code=demo-code&state=unknown-state-xyz&realmId=1234567890",
                {}
            )
            test.is_nil(missing_err, tostring(missing_err))
            test.eq(missing_resp.status_code, 404)
            test.eq(count_connections(provider_name), before)

            -- 2. Mismatched state delivered directly to negotiator -> rejected, zero persistence.
            local mismatch_state = spawn_negotiator(provider_id)
            local neg_pid = wait_negotiator_ready(mismatch_state)
            local replies = process.listen("oauth_callback_response")
            local sent = process.send(neg_pid, "oauth_callback", {
                code = "demo-code",
                state = "wrong-state-token",
                callback_params = { realmId = "1234567890" },
            })
            test.is_true(sent)
            local selected = channel.select({ replies:case_receive(), time.after("5s"):case_receive() })
            process.unlisten(replies)
            test.eq(selected.channel, replies)
            test.is_false(selected.value.success)
            test.eq(selected.value.error, "State token mismatch")
            test.eq(count_connections(provider_name), before)

            -- 3. Token exchange failure (HTTP 400 invalid_grant) -> rejected, zero persistence.
            local fail_state = spawn_negotiator(provider_id)
            local fail_resp, fail_err = http_client.post(
                callback_endpoint .. "?code=reporter-rejection&state=" .. fail_state .. "&realmId=1234567890",
                {}
            )
            test.is_nil(fail_err, tostring(fail_err))
            test.eq(fail_resp.status_code, 400, tostring(fail_resp.body))
            test.is_false(json.decode(fail_resp.body or "").success)
            test.eq(count_connections(provider_name), before)

            -- 4. Oversized callback param (> 512 bytes) -> rejected, zero persistence.
            local long_state = spawn_negotiator(provider_id)
            local long_resp, long_err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({
                    code = "demo-code",
                    state = long_state,
                    callback_params = { realmId = ("9"):rep(600) },
                }),
            })
            test.is_nil(long_err, tostring(long_err))
            test.eq(long_resp.status_code, 400, tostring(long_resp.body))
            local long_body = json.decode(long_resp.body or "")
            test.is_false(long_body.success)
            test.contains(tostring(long_body.error), "maximum length")
            test.eq(count_connections(provider_name), before)

            -- 5. Control-character callback param -> rejected, zero persistence.
            local ctrl_state = spawn_negotiator(provider_id)
            local ctrl_resp, ctrl_err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({
                    code = "demo-code",
                    state = ctrl_state,
                    callback_params = { realmId = "123\n456" },
                }),
            })
            test.is_nil(ctrl_err, tostring(ctrl_err))
            test.eq(ctrl_resp.status_code, 400, tostring(ctrl_resp.body))
            local ctrl_body = json.decode(ctrl_resp.body or "")
            test.is_false(ctrl_body.success)
            test.contains(tostring(ctrl_body.error), "control characters")
            test.eq(count_connections(provider_name), before)

            -- 6. Misconfigured provider declaring reserved param name fails BEFORE token exchange (does not burn code).
            -- Using code=reporter-rejection proves the token endpoint (which would return invalid_grant) was never called.
            local reserved_provider = "cb-reserved-test"
            local reserved_before = count_connections(reserved_provider)
            local res_state = spawn_negotiator("app:cb_reserved_provider")
            local res_resp, res_err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({ code = "reporter-rejection", state = res_state }),
            })
            test.is_nil(res_err, tostring(res_err))
            test.eq(res_resp.status_code, 400, tostring(res_resp.body))
            local res_body = json.decode(res_resp.body or "")
            test.is_false(res_body.success)
            test.contains(tostring(res_body.error), "reserved")
            test.eq(count_connections(reserved_provider), reserved_before)

            -- 7. Duplicate query parameters (HPP), empty query param, non-string JSON param, and excess params fail cleanly with zero persistence.
            for _, dup_query in ipairs({
                "&realmId=111&realmId=222",
                "&realmId=&realmId=222",
            }) do
                local dup_state = spawn_negotiator(provider_id)
                local dup_resp, dup_err = http_client.post(
                    callback_endpoint .. "?code=demo-code&state=" .. dup_state .. dup_query,
                    {}
                )
                test.is_nil(dup_err, tostring(dup_err))
                test.eq(dup_resp.status_code, 400, tostring(dup_resp.body))
                local dup_body = json.decode(dup_resp.body or "")
                test.is_false(dup_body.success)
                test.contains(tostring(dup_body.error), "Duplicate")
                test.eq(count_connections(provider_name), before)
            end

            local empty_state = spawn_negotiator(provider_id)
            local empty_resp, empty_err = http_client.post(
                callback_endpoint .. "?code=demo-code&state=" .. empty_state .. "&realmId=",
                {}
            )
            test.is_nil(empty_err, tostring(empty_err))
            test.eq(empty_resp.status_code, 400, tostring(empty_resp.body))
            test.is_false(json.decode(empty_resp.body or "").success)
            test.eq(count_connections(provider_name), before)

            local nonstr_state = spawn_negotiator(provider_id)
            local nonstr_resp, nonstr_err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({
                    code = "demo-code",
                    state = nonstr_state,
                    callback_params = { realmId = 12345 },
                }),
            })
            test.is_nil(nonstr_err, tostring(nonstr_err))
            test.eq(nonstr_resp.status_code, 400, tostring(nonstr_resp.body))
            test.is_false(json.decode(nonstr_resp.body or "").success)
            test.eq(count_connections(provider_name), before)

            local flood: { [string]: string } = {}
            for i = 1, 65 do flood["p" .. tostring(i)] = "v" .. tostring(i) end
            local flood_state = spawn_negotiator(provider_id)
            local flood_resp, flood_err = http_client.post(callback_endpoint, {
                headers = { ["Content-Type"] = "application/json" },
                body = json.encode({
                    code = "demo-code",
                    state = flood_state,
                    callback_params = flood,
                }),
            })
            test.is_nil(flood_err, tostring(flood_err))
            test.eq(flood_resp.status_code, 400, tostring(flood_resp.body))
            test.contains(tostring(json.decode(flood_resp.body or "").error), "Too many")
            test.eq(count_connections(provider_name), before)
        end)

        test.it("remains fully backwards compatible when oauth_callback_params is omitted", function()
            local provider_id = "app:cb_legacy_provider"
            local provider_name = "cb-legacy-test"
            local state = spawn_negotiator(provider_id)

            local resp, err = http_client.post(
                callback_endpoint .. "?code=demo-code&state=" .. state .. "&realmId=1234567890&evil=1",
                {}
            )
            test.is_nil(err, tostring(err))
            test.eq(resp.status_code, 200, tostring(resp.body))

            local component_id = assert(find_latest_connection_id(provider_name))
            track_id(component_id)

            local cfg, cfg_err = open_runtime(owner):get_config({ component_id = component_id })
            test.is_nil(cfg_err, tostring(cfg_err))
            test.is_nil(next(cfg.config))
            local stored = assert(oauth_read_repo.get_connection(component_id))
            test.is_nil(next(stored.provider_specific))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
