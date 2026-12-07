-- MCP credential resolve + dispatcher authz suite. It seeds a credential row
-- directly (the mint path's actor-access validation is covered by live e2e, since it
-- drives the component service), then proves the security-critical read path:
-- token hashing/lookup, status + expiry gating, the whitelist -> path-prefix ->
-- access_filter resolution, the JSON-RPC handshake, and the two-layer tools/call
-- authz (Layer 1 = the credential's tool allowlist surface, Layer 2 = running the
-- tool as the actor the credential acts for).

local execution_identity = require("execution_identity")
local test = require("test")
local sql = require("sql")
local json = require("json")
local time = require("time")
local uuid = require("uuid")
local security = require("security")
local funcs = require("funcs")
local repo = require("mcp_repo")
local mcp_security = require("mcp_security")
local dispatcher = require("mcp_dispatcher")
local consts = require("mcp_consts")
local presets = require("mcp_presets")
local subjects = require("subjects")
local placement = require("placement")

local function identity_json(user_id: string, credential_id: string): string
    return json.encode({ version = 2, principal = { kind = "user", id = user_id },
        authorized_by = { kind = "user", id = user_id }, credential_id = credential_id,
        captured_at = "2026-09-26T00:00:00Z" }) :: string
end

local DUMMY_TOOL_ID = "app:dummy_tool"

-- The public MCP endpoint's security block (kickside.mcp.api:serve_mcp).
local ENDPOINT_ACTOR_ID = "kickside.mcp.api:serve_mcp"
local ENDPOINT_POLICIES = {
    "kickside.mcp.security:endpoint_db_access",
    "kickside.mcp.security:endpoint_actor_create",
    "kickside.mcp.security:endpoint_deferred_execution",
    "kickside.mcp.security:endpoint_identity_resolver",
    "kickside.mcp.security:endpoint_identity_call",
    "kickside.mcp.security:endpoint_identity_binding",
    "kickside.mcp.security:endpoint_runtime_exec",
    "kickside.mcp.security:endpoint_registry_read",
    "app:resolver_binding_open",
}

local function define_tests()
    test.describe("MCP credential mint validation", function()
        local suffix = "mint-" .. tostring(time.now():unix())
        local actor = "actor-" .. suffix
        local A = uuid.v7()  -- exists AND granted to the actor
        local D = uuid.v7()  -- exists but the actor holds NO grant

        local function db()
            local d, e = sql.get("app:db")
            if e then error(tostring(e)) end
            return d
        end

        local function seed()
            local d = db()
            local ts = time.now():format(time.RFC3339)
            local A_path = placement.build_path(d, A, nil)
            local D_path = placement.build_path(d, D, nil)
            for _, row in ipairs({ { id = A, path = A_path, grant = true }, { id = D, path = D_path, grant = false } }) do
                sql.builder.insert("kickside_components"):set_map({
                    component_id = row.id, impl_id = "kickside.test:mcp_mint", private_context = "{}",
                    created_at = ts, updated_at = ts, path = row.path,
                }):run_with(d):exec()
                if row.grant then
                    sql.builder.insert("kickside_component_access"):set_map({
                        access_id = uuid.v7(), component_id = row.id, source_component_id = row.id,
                        subject_id = actor, subject_type = "user", access_mask = 15, created_at = ts,
                    }):run_with(d):exec()
                end
            end
            d:release()
            subjects.put(actor, subjects.STATUS.ACTIVE, {})
        end

        local function cleanup()
            local d = db()
            for _, id in ipairs({ A, D }) do
                sql.builder.delete("kickside_component_access"):where("component_id = ?", id):run_with(d):exec()
                sql.builder.delete("kickside_components"):where("component_id = ?", id):run_with(d):exec()
            end
            d:execute("DELETE FROM " .. consts.TABLES.CREDENTIALS .. " WHERE actor_id = $1", { actor })
            d:release()
            subjects.remove(actor)
        end

        -- Mint under an authenticated user frame; bearer dispatch cannot mint a
        -- fresh credential through its restricted MCP scope.
        local function mint_as_actor(whitelist: any): any
            local live_actor = security.new_actor(actor, { user_id = actor, security_groups = {} })
            local policy = security.policy("app:mcp_suite_policy")
            local scope = security.new_scope({ policy })
            return funcs.new():with_actor(live_actor):with_scope(scope):call("app:mint_func",
                { whitelist_component_ids = whitelist, label = "mint-test", policy = {} })
        end

        test.before_each(function() cleanup(); seed() end)
        test.after_each(cleanup)

        test.it("captures native issuing policies and refuses stale issuing epochs", function()
            subjects.put(actor, subjects.STATUS.ACTIVE, {}, nil, { delegation = 0 })
            local native_actor = security.new_actor(actor, { user_id = actor, security_groups = {},
                authority_epochs = { delegation = 0 } })
            local native_scope = security.new_scope({ security.policy("app:mcp_suite_policy") })
            local builder = funcs.new():with_actor(native_actor):with_scope(native_scope)
            local issued = builder:call("app:mint_func", { policy = { allowed_tool_ids = { DUMMY_TOOL_ID } } })
            test.is_nil(issued.error)
            local stored, stored_err = repo.restriction_get(issued.result.credential_id)
            test.is_nil(stored_err)
            test.not_nil(stored.authority)
            test.eq(stored.authority.policy_ids[1], "app:mcp_suite_policy")
            test.eq(stored.authority.epochs.delegation, 0)
            subjects.put(actor, subjects.STATUS.ACTIVE, {}, nil, { delegation = 1 })
            local stale = builder:call("app:mint_func", { policy = {} })
            test.is_nil(stale.result)
            test.not_nil(stale.error)
            local principal = assert(repo.resolve_token(issued.result.token))
            local frame, revoked_err = mcp_security.authorize(principal)
            test.is_nil(frame)
            test.not_nil(revoked_err)
            native_actor = security.new_actor(actor, { user_id = actor, security_groups = {},
                authority_epochs = { delegation = 1 } })
            local fresh = funcs.new():with_actor(native_actor):with_scope(native_scope):call("app:mint_func", { policy = {} })
            test.is_nil(fresh.error)
            test.not_nil((mcp_security.authorize(assert(repo.resolve_token(fresh.result.token)))))
            subjects.put(actor, subjects.STATUS.ACTIVE, {})
            local omitted, omitted_err = mcp_security.authorize(assert(repo.resolve_token(fresh.result.token)))
            test.is_nil(omitted)
            test.not_nil(omitted_err)
        end)

        test.it("runs the admitted workload after its real setup key is deleted", function()
            local issued = mint_as_actor({A})
            test.is_nil(issued.error)
            local principal, frame, auth_err = mcp_security.authorize_bearer(issued.result.token)
            test.is_nil(auth_err)
            local row, capture_err = funcs.new():with_actor(frame.actor):with_scope(frame.scope)
                :call("app:scope_probe", {capture_workload = true})
            test.is_nil(capture_err)
            local deleted, delete_err = repo.delete(principal.credential_id, actor)
            test.is_nil(delete_err)
            test.is_true(deleted)
            test.is_nil((repo.resolve_token(issued.result.token)))
            local saved = assert(execution_identity.from_row(row.actor_id, row.actor_context))
            test.is_nil(saved.credential_id)
            local resumed, resume_err = execution_identity.resolve(saved, {deferred_owner = consts.DEFERRED_OWNER})
            test.is_nil(resume_err)
            test.eq(resumed.actor:id(), actor)
            test.eq(resumed.actor:meta().access_filter.prefixes[1], principal.whitelist_prefixes[1])
            local observed, invoke_err = funcs.new():with_actor(resumed.actor):with_scope(resumed.scope)
                :call("app:scope_probe", {scope_id = "kickside.mcp.security:session"})
            test.is_nil(invoke_err)
            test.is_true(observed.can_ordinary)
            test.is_false(observed.can_registry_apply)
            subjects.remove(actor)
            local disabled, denied = execution_identity.resolve(saved, {deferred_owner = consts.DEFERRED_OWNER})
            test.is_nil(disabled)
            test.is_true(errors.is(denied, errors.PERMISSION_DENIED))
        end)

        test.it("upgrades existing components once under the recorded owner and surviving subtree restrictions", function()
            local retained = assert(mint_as_actor({A}).result)
            local gone = assert(mint_as_actor({A}).result)
            assert(repo.delete(gone.credential_id, actor))
            local d = db()
            for _, candidate in ipairs({{A, retained}, {D, gone}}) do
                local prior = assert(json.decode(identity_json(actor, candidate[2].credential_id)))
                prior.component_id = candidate[1]
                local document = {unchanged = "kept", _execution_identity = prior}
                assert(d:execute("UPDATE kickside_components SET private_context=$1 WHERE component_id=$2",
                    {assert(json.encode(document)), candidate[1]}))
            end
            assert(d:release())
            for pass = 1, 2 do
                local result = assert(funcs.call("kickside.component.migrations:21_workload_identity",
                    {database_id = "app:db", id = "test:component-workload:" .. uuid.v7()}))
                test.eq(result.status, "complete", tostring(result.error))
            end
            d = db()
            for _, id in ipairs({A, D}) do
                local row = assert(d:query("SELECT private_context,identity_generation,path FROM kickside_components WHERE component_id=$1", {id}))[1]
                local document = type(row.private_context) == "string" and assert(json.decode(row.private_context)) or row.private_context
                test.eq(document.unchanged, "kept")
                test.eq(tonumber(row.identity_generation), 1)
                local saved = document._execution_identity
                test.eq(saved.version, id == A and 3 or 2)
                test.eq(saved.principal.id, actor)
                test.eq(saved.authorized_by.id, actor)
                test.eq(saved.component_id, id)
                test.is_nil(saved.credential_id)
                if id == A then test.eq(saved.workload_scope.prefixes[1], row.path)
                else test.is_nil(saved.workload_scope) end
                local audit = assert(d:query("SELECT identity_generation FROM kickside_execution_identity_audit WHERE component_id=$1", {id}))
                test.eq(#audit, 1)
                test.eq(tonumber(audit[1].identity_generation), 1)
                assert(d:execute("DELETE FROM kickside_execution_identity_audit WHERE component_id=$1", {id}))
            end
            assert(d:release())
        end)

        test.it("preserves the live subtree restriction across an in-progress root deletion", function()
            local issued = assert(mint_as_actor({A}).result)
            local d = db()
            local prior = assert(json.decode(identity_json(actor, issued.credential_id)))
            prior.component_id = D
            assert(d:execute("UPDATE kickside_components SET private_context=$1 WHERE component_id=$2",
                {assert(json.encode({_execution_identity=prior})),D}))
            assert(d:execute("UPDATE kickside_components SET deleting_at=created_at WHERE component_id=$1",{A}))
            assert(d:release())
            local live = assert(repo.restriction_get(issued.credential_id))
            test.eq(#live.whitelist_prefixes,1)
            local migration = assert(funcs.call("kickside.component.migrations:21_workload_identity",
                {database_id="app:db",id="test:deleting-root:" .. uuid.v7()}))
            test.eq(migration.status,"complete",tostring(migration.error))
            d = db()
            local row = assert(d:query("SELECT private_context FROM kickside_components WHERE component_id=$1",{D}))[1]
            assert(d:execute("DELETE FROM kickside_execution_identity_audit WHERE component_id=$1",{D}))
            assert(d:release())
            local context = type(row.private_context) == "string" and assert(json.decode(row.private_context)) or row.private_context
            local saved = context._execution_identity.workload_scope
            test.eq(#saved.prefixes,#live.whitelist_prefixes)
            test.eq(saved.prefixes[1],live.whitelist_prefixes[1])
        end)

        test.it("restores a stopped projection at sequence 736 and catches up its 19 pending events", function()
            local issued = assert(mint_as_actor({A}).result)
            local captured = assert(json.decode(identity_json(actor, issued.credential_id)))
            captured.component_id = A
            local d = db()
            assert(d:execute("INSERT INTO kickside_thread(id,component_id,event_count) VALUES ($1,$2,736)", {A, A}))
            local params = {kind = "workload-count", worker_ref = "func://app:workload_count",
                execution_identity = captured, start_seq = 736}
            local cursor = assert(require("projections").register_projection(d, A, params))
            params.kind = "workload-manually-paused"
            params.registered_checkpoint_principal = true
            local paused = assert(require("projections").register_projection(d, A, params))
            assert(d:execute("UPDATE kickside_projection_cursor SET status='paused' WHERE id=$1", {paused.cursor_id}))
            local events = {}
            for i = 1, 19 do events[i] = {type = "app:workload_change", body = {index = i}} end
            assert(require("threads").append_system(d, A, events))
            assert(d:release())
            assert(repo.delete(issued.credential_id, actor))

            local function run_slot()
                local connection = db()
                local engine = assert(connection:type())
                local tx = assert(connection:begin())
                local token = uuid.v7()
                local clock = require("clock")
                local leased = assert(require("claim").lease_row(tx, engine, cursor.job_id, token,
                    clock.format(time.now():add("1m"), engine), clock.now(engine)))
                assert(tx:commit())
                assert(connection:release())
                return assert(require("invoke").run({job = {id = cursor.job_id, lease_token = token,
                    execution_seq = tonumber(leased.execution_seq)}, payload = {cursor_id = cursor.cursor_id}}))
            end

            test.is_true(run_slot().invalid)
            local function read_cursor()
                local connection = db()
                local row = assert(connection:query([[SELECT c.status,c.last_error,c.generation,c.last_seq,c.job_id,
                    p.actor_context,c.execution_identity_json,p.body FROM kickside_projection_cursor c
                    JOIN kickside_projection p ON p.id=c.projection_id WHERE c.id=$1]], {cursor.cursor_id}))[1]
                assert(connection:release())
                return row
            end
            local stopped = read_cursor()
            test.eq(stopped.last_error, "credential not found")
            test.eq(tonumber(stopped.last_seq), 736)
            local function upgrade()
                local result = assert(funcs.call("kickside.core.migrations:24_workload_identity",
                    {database_id = "app:db", id = "test:projection-workload:" .. uuid.v7()}))
                test.eq(result.status, "complete", tostring(result.error))
            end
            upgrade()
            local resumed = read_cursor()
            test.eq(resumed.status, "active")
            test.eq(resumed.job_id, stopped.job_id)
            test.eq(tonumber(resumed.generation), tonumber(stopped.generation) + 1)
            test.eq(tonumber(resumed.last_seq), 736)
            test.is_nil(assert(json.decode(resumed.actor_context)).credential_id)
            test.is_nil(assert(json.decode(resumed.execution_identity_json)).credential_id)
            run_slot()
            upgrade()
            local completed = read_cursor()
            test.eq(tonumber(completed.last_seq), 755)
            test.eq(tonumber(completed.generation), tonumber(resumed.generation))
            local body = type(completed.body) == "table" and completed.body or assert(json.decode(completed.body))
            test.eq(body.count, 19)
            test.eq(body.owner, actor)
            d = db()
            local held = assert(d:query("SELECT status,last_seq,execution_identity_json FROM kickside_projection_cursor WHERE id=$1",
                {paused.cursor_id}))[1]
            test.eq(held.status, "paused")
            test.eq(tonumber(held.last_seq), 736)
            local stored_paused = assert(json.decode(held.execution_identity_json))
            test.is_nil(stored_paused.credential_id)
            test.is_true(stored_paused.registered_checkpoint_principal)
            assert(require("projections").remove_projection(d, A, {projection_id = paused.projection_id}))
            assert(require("projections").remove_projection(d, A, {projection_id = cursor.projection_id}))
            assert(d:execute("DELETE FROM kickside_thread WHERE id=$1", {A}))
            assert(d:release())
        end)

        test.it("mints when the actor can see every whitelisted component", function()
            local out = mint_as_actor({ A })
            test.is_nil((out :: any).error)
            test.not_nil((out :: any).result)
            test.not_nil((out :: any).result.token)
            test.eq((out :: any).result.whitelist_component_ids[1], A)
        end)

        test.it("refuses a whitelist naming a component the actor cannot see", function()
            local out = mint_as_actor({ D })
            test.is_nil((out :: any).result)
            test.not_nil((out :: any).error)
            test.is_true(tostring((out :: any).error):find("not accessible", 1, true) ~= nil)
        end)

        test.it("refuses malformed mint restrictions without persisting a credential", function()
            local live_actor = security.new_actor(actor, { user_id = actor, security_groups = {} })
            local scope = security.new_scope({ security.policy("app:mcp_suite_policy") })
            for _, args in ipairs({
                { whitelist_component_ids = "scope" }, { whitelist_component_ids = { scope = A } },
                { whitelist_component_ids = { false } }, { whitelist_component_ids = { "" } },
                { policy = "limited" }, { policy = { allowed_tool_ids = "limited" } },
                { policy = { allowed_tool_ids = { true } } }, { policy = { allowed_trait_ids = { trait = "limited" } } },
                { policy = { allowed_trait_ids = { "" } } }, { policy = { default_active_trait_ids = { false } } },
                { policy = { agent_profile = "profile" } }, { expires_at = "123" },
            }) do
                local out = funcs.new():with_actor(live_actor):with_scope(scope):call("app:mint_func", args)
                test.is_nil(out.result)
                test.not_nil(out.error)
                local rows, list_err = repo.list(actor)
                test.is_nil(list_err)
                test.eq(#rows, 0)
            end
        end)
        test.it("common mint expands presets and seals finite trait activation", function()
            local live_actor = security.new_actor(actor, { user_id = actor, security_groups = {} })
            local scope = security.new_scope({ security.policy("app:mcp_suite_policy") })
            for _, policy in ipairs({ { preset = "kickside.mcp:preset.reader" },
                { preset = "app:preset_limited", allowed_tool_ids = { "app:probe_tool" },
                  default_active_trait_ids = { "app:trait_wildcard" } } }) do
                local out = funcs.new():with_actor(live_actor):with_scope(scope):call("app:mint_func", { policy = policy })
                test.is_nil(out.error)
                test.not_nil(out.result)
                local principal, resolve_err = repo.resolve_token(out.result.token)
                test.is_nil(resolve_err)
                test.is_true(principal.restrict_traits)
                local response, status = dispatcher.handle(json.encode({ jsonrpc = "2.0", id = 1, method = "tools/call",
                    params = { name = "list_traits", arguments = table.create(0, 1) } }), "Bearer " .. out.result.token, "preset-guard")
                test.eq(status, 200)
                local listed = json.decode(response.result.content[1].text)
                test.eq(#listed.traits, 0)
                response, status = dispatcher.handle(json.encode({ jsonrpc = "2.0", id = 2, method = "tools/call",
                    params = { name = "set_traits", arguments = { ids = { "app:trait_dummy", "app:trait_wildcard" } } } }),
                    "Bearer " .. out.result.token, "preset-guard")
                test.eq(status, 200)
                test.is_false(response.result.isError)
                principal, resolve_err = repo.resolve_token(out.result.token)
                test.is_nil(resolve_err)
                test.eq(#principal.active_trait_ids, 0)
                if policy.preset == "app:preset_limited" then
                    test.is_true(principal.allowed_tool_ids["app:dummy_tool"])
                    test.is_true(principal.allowed_tool_ids["app:probe_tool"])
                else
                    test.is_nil(next(principal.allowed_tool_ids))
                end
            end
        end)
        test.it("supports finite trait ceilings and preserves absent ceiling behavior", function()
            local live_actor = security.new_actor(actor, { user_id = actor, security_groups = {} })
            local scope = security.new_scope({ security.policy("app:mcp_suite_policy") })
            for _, restricted in ipairs({ true, false }) do
                local out = funcs.new():with_actor(live_actor):with_scope(scope):call("app:mint_func", {
                    policy = { restrict_traits = restricted, allowed_trait_ids = restricted and { "app:trait_dummy" } or {} } })
                test.is_nil(out.error)
                local response, status = dispatcher.handle(json.encode({ jsonrpc = "2.0", id = 1, method = "tools/call",
                    params = { name = "list_traits", arguments = table.create(0, 1) } }), "Bearer " .. out.result.token, "finite-guard")
                test.eq(status, 200)
                local listed = json.decode(response.result.content[1].text)
                if restricted then
                    test.eq(#listed.traits, 1)
                    test.eq(listed.traits[1].id, "app:trait_dummy")
                else
                    test.is_true(#listed.traits > 1)
                end
            end
        end)
        test.it("rejects unknown presets at the common mint boundary", function()
            local live_actor = security.new_actor(actor, { user_id = actor, security_groups = {} })
            local scope = security.new_scope({ security.policy("app:mcp_suite_policy") })
            local out = funcs.new():with_actor(live_actor):with_scope(scope):call("app:mint_func", {
                policy = { preset = "unknown:preset" } })
            test.is_nil(out.result)
            test.not_nil(out.error)
        end)
        test.it("an empty whitelist mints without a visibility check (whole actor tree)", function()
            local out = mint_as_actor({})
            test.is_nil((out :: any).error)
            test.not_nil((out :: any).result.token)
        end)
    end)
end
local run_cases = test.run_cases(define_tests)
return { run = function(o) return run_cases(o) end }
