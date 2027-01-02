-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The Data Sync kind on the round (design v5 §3.2, §4, A22, A27, A33): its
-- declaration, the drives a real install declares through the automation
-- engine, reconfiguration through the declaration command, and the generic
-- controls. Runs on SQLite and PostgreSQL.

local test = require("test")
local llm = require("llm")
local strategy_llm = require("strategy_llm")
local json = require("json")
local sync = require("sync_runtime")
local automations_lib = require("automations_lib")
local binding_validation = require("binding_validation")
local contract = require("contract")
local drive = require("drive")
local engine_schema = require("engine_schema")
local upgrade_engine = require("upgrade_engine")
local component_lib = require("component")
local errors = require("errors")
local funcs = require("funcs")
local registry = require("registry")
local security = require("security")
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")

type Map = { [string]: any }

local PROCESS_SCOPE = "wippy.security:process"
local MANAGE = "kickside.automation.agent:automations_manage"
local READ = "kickside.automation.agent:automations_read"
local DB = "app:db"

local function read_drive(id: string, key: string): Map?
    local d, db_err = sql.get(DB)
    if db_err or not d then error(tostring(db_err or "sync test database unavailable")) end
    local row, err = drive.get(d, id, key)
    d:release()
    if err then error(tostring(err)) end
    return row
end

-- A new drive's slot runs at creation and once more for the wake of its install
-- command. slot_rested waits until that wake is applied, the slot holds no lease
-- and its next run lies at least five seconds ahead.
local function slot_rested(id: string, key: string): ()
    local db, db_err = sql.get(DB)
    test.is_nil(db_err)
    local scheduled = assert(drive.time_sql(db, "j.scheduled_at"))
    local ahead = assert(drive.time_sql(db, "$3"))
    local rested = false
    for _ = 1, 600 do
        local rows, err = db:query("SELECT j.id FROM kickside_job j"
            .. " JOIN kickside_automation_drive d ON d.job_id = j.id WHERE d.automation_id = $1 AND d.drive_key = $2"
            .. " AND d.wake_generation = d.wake_applied_generation AND j.status = 'pending' AND j.execution_seq > 0 AND " .. scheduled .. " > " .. ahead, { id, key, drive.utc_after(5000) })
        if err then db:release(); test.is_nil(err) end
        rested = #rows == 1
        if rested then break end
        time.sleep("50ms")
    end
    db:release()
    test.is_true(rested, "the slot of " .. key .. " rests")
end

local function declaration(overrides: Map?): Map
    local input: Map = {
        title = "Records to store",
        trigger = { v = 2, source = "app.fixture:records", schedule = { type = "interval", expression = "1h" }, backfill = "all" },
        sink_port = "app.fixture:round_record",
        sink_config = {},
        transform = { kind = "none" },
        enabled = true,
    }
    for k, v in pairs(overrides or {}) do input[k] = v end
    return input
end

local function define_tests()
  test.describe("kickside.sync kind", function()
    local owner_id = ""
    local owner: any = nil
    local exec: any = nil

    local function install(input: Map): (Map?, any)
        return exec:call("app.fixture:install_as_user", { type_id = "kickside.sync:sync", input = input,
            grantee = security.actor():id() })
    end

    local function install_ok(input: Map): Map
        local installed, err = install(input)
        test.is_nil(err, tostring(err))
        test.not_nil(installed)
        return installed :: Map
    end

    local function manage(args: Map): Map
        local out, err = exec:call(MANAGE, args)
        if err then error(tostring(err)) end
        return out :: Map
    end

    local function read_tool(args: Map): Map
        local out, err = exec:call(READ, args)
        if err then error(tostring(err)) end
        return out :: Map
    end

    test.before_all(function()
        owner_id = "sync-kind-" .. uuid.v4():sub(1, 8)
        owner = security.new_actor(owner_id, { security_groups = { "automation_test" } })
        exec = funcs.new():with_actor(owner):with_scope(security.named_scope(PROCESS_SCOPE))
    end)

    test.it("rejects a selected component of another source kind through install", function()
        local threads = (contract.get("kickside.core:threads") :: any):with_actor(owner):with_scope(security.named_scope(PROCESS_SCOPE)):open()
        local wrong, create_err = threads:upsert({ thread_class = "fixture", impl_id = "app.fixture:schema_record_feed",
            external_ref = "wrong-source:" .. uuid.v4(), title = "Other feed kind" })
        test.is_nil(create_err, tostring(create_err))
        local result, err = install(declaration({ trigger = { v = 2, source = "app.fixture:record_arrived",
            config = { thread_id = wrong.thread_id }, backfill = "none" } }))
        test.is_nil(result)
        test.is_true(errors.is(err, errors.INVALID), tostring(err))
        test.eq(err:details().code, "source_kind_mismatch")
        test.eq(err:details().field, "trigger.config.thread_id")
    end)

    test.describe("prepared selected installation", function()
        local PREPARE = "kickside.sync:sync_prepare_install"
        local CREATE = "kickside.automation:declaration_writer_create_selected"

        local function query(statement: string, params: {any}?): any
            local db, db_err = sql.get(DB)
            if db_err or not db then error(tostring(db_err or "sync test database unavailable")) end
            local rows, err = db:query(statement, params or {})
            db:release()
            if err then error(tostring(err)) end
            return rows
        end

        local function fixture(failure: string?): (any, Map, Map)
            local id = uuid.v4()
            local args: Map = {component_id = id, request_id = "sync-selected:" .. id,
                principal = {kind = "user", id = security.actor():id()}}
            local observed: Map = {prepares = 0, creates = 0, failure = failure}
            local function wrap(real: any): any
                return {
                    with_context = function(_: any, context: Map): (any, any)
                        local contextual, err = real:with_context(context)
                        if err then return nil, err end
                        return wrap(contextual), nil
                    end,
                    call = function(_: any, target: string, input: any): (any, any)
                        if target == PREPARE then observed.prepares = observed.prepares + 1 end
                        if target == CREATE then observed.creates = observed.creates + 1 end
                        local result, err = real:call(target, input)
                        if not err and target == observed.failure then
                            observed.failure = nil
                            return nil, errors.new({kind = errors.UNAVAILABLE, retryable = true,
                                message = "test loses acknowledgement after target commit"})
                        end
                        return result, err
                    end,
                }
            end
            local engine = upgrade_engine.new({funcs = {new = function(): (any, any)
                local real, err = funcs.new()
                if err then return nil, err end
                return wrap(real), nil
            end}})
            return engine, args, observed
        end

        local function assert_installed(id: string): ()
            local row = read_drive(id, "main") :: Map
            test.not_nil(row)
            test.eq(row.applied.declaration.title, "Records to store")
            test.is_true(row.enabled)
            test.eq(#query("SELECT automation_id FROM kickside_automation_command WHERE automation_id=$1 AND pending_request_id IS NOT NULL", {id}), 0)
            local receipt, err = component_lib.get_identity_receipt(id)
            test.is_nil(err, tostring(err))
            test.eq(receipt.principal.id, security.actor():id())
            test.eq(receipt.identity_generation, 1)
        end

        test.it("prepares the existing install plan without writes, jobs or delivery", function()
            local entry = registry.get("kickside.sync:sync") :: any
            local prepared: any = nil
            for _, binding in ipairs(entry.data.contracts) do
                if binding.contract == "kickside.automation:prepared_installable" then prepared = binding.methods.prepare_install end
            end
            test.eq(prepared, PREPARE)
            local tables = {"kickside_components", "kickside_automation_drive", "kickside_automation_command",
                "kickside_automation_op", "kickside_job", "kickside_event"}
            local before: Map = {}
            for _, name in ipairs(tables) do before[name] = query("SELECT COUNT(*) AS n FROM " .. name)[1].n end
            local result, err = funcs.call(PREPARE, declaration())
            test.is_nil(err, tostring(err))
            test.eq(result.state.title, "Records to store")
            test.eq(result.source.source_kind, "collection")
            test.eq(result.source.schedule.expression, "1h")
            test.is_true(result.enabled)
            for _, name in ipairs(tables) do test.eq(query("SELECT COUNT(*) AS n FROM " .. name)[1].n, before[name], name) end
            local refused, refusal = funcs.call(PREPARE, declaration({enabled = "yes"}))
            test.is_nil(refused)
            test.is_true(errors.is(refusal, errors.INVALID), tostring(refusal))
        end)

        test.it("replays a selected Sync install without preparation or another creation", function()
            local engine, args, observed = fixture()
            local first, err = engine.install_type_selected("kickside.sync:sync", declaration(), args)
            test.is_nil(err, tostring(err))
            test.eq(first.id, args.component_id)
            local again, replay_err = engine.install_type_selected("kickside.sync:sync", declaration(), args)
            test.is_nil(replay_err, tostring(replay_err))
            test.eq(again.id, first.id)
            test.eq(observed.prepares, 1)
            test.eq(observed.creates, 1)
            assert_installed(first.id)
        end)

        test.it("refuses changed input on the same selected Sync request", function()
            local engine, args, observed = fixture()
            local first, err = engine.install_type_selected("kickside.sync:sync", declaration(), args)
            test.is_nil(err, tostring(err))
            test.not_nil(first)
            local changed, conflict = engine.install_type_selected("kickside.sync:sync", declaration({title = "Changed"}), args)
            test.is_nil(changed)
            test.is_true(errors.is(conflict, errors.CONFLICT), tostring(conflict))
            test.eq(observed.prepares, 1)
            test.eq(observed.creates, 1)
            assert_installed(args.component_id)
        end)

        test.it("recovers a selected Sync after creation commits without replaying preparation", function()
            local engine, args, observed = fixture(CREATE)
            local result, err = engine.install_type_selected("kickside.sync:sync", declaration(), args)
            test.is_nil(result)
            test.not_nil(err)
            test.eq(observed.prepares, 1)
            test.eq(observed.creates, 1)
            test.is_false((read_drive(args.component_id, "main") :: Map).enabled)
            local recovered, recovery_err = upgrade_engine.new().recover_command(args.component_id)
            test.is_nil(recovery_err, tostring(recovery_err))
            test.eq(recovered.state, "succeeded")
            test.eq(observed.prepares, 1)
            assert_installed(args.component_id)
        end)
    end)

    test.describe("kickside.sync declarations", function()
        test.it("remains a native Data Sync Automation with its own create surface", function()
            local entry = registry.get("kickside.sync:sync") :: any
            test.eq(entry.meta.type, "kickside.automation")
            test.eq(entry.meta.class, "automation")
            test.eq(entry.meta.component.create.view, "kickside.sync:sync_create_view")
            local properties = ((entry.meta.inputs or {}).properties or {}) :: any
            test.is_nil(properties.flow_ref)
        end)

        test.it("passes the shared automation binding + port validator", function()
            local failures = binding_validation.validate_bindings({ registry.get("kickside.sync:sync") })
            test.eq(#failures, 0, table.concat(failures, "; "))
        end)

        test.it("delivers through the round consumer and binds no legacy trigger contract or control", function()
            local entry = registry.get("kickside.sync:sync") :: any
            local bound: Map = {}
            for _, c in ipairs(entry.data.contracts or {}) do bound[tostring(c.contract)] = c.methods end
            test.eq((bound["kickside.trigger:round_consumer"] :: Map).deliver, "kickside.sync:round_deliver")
            test.is_nil(bound["kickside.trigger:consumer"])
            test.is_nil(bound["kickside.trigger:scheduled"])
            local contract_methods = bound["kickside.sync:sync_contract"] :: Map
            test.eq(contract_methods.reconfigure, "kickside.sync:sync_reconfigure")
            for _, control in ipairs({ "status", "pause", "resume", "resync", "replay", "reconcile" }) do
                test.is_nil(contract_methods[control], control .. " is the engine's generic control")
            end
            test.is_nil((registry.get("kickside.sync:sync_resync_contract")))
            test.is_nil((registry.get("kickside.sync:sync_replay_contract")))
        end)
    end)

    test.describe("kickside.sync install onto the round", function()
        test.it("resolves a personal event source before requesting its instance schema", function()
            local result, err = exec:call("kickside.sync:sync_install", declaration({
                trigger = { v = 2, source = "app.fixture:personal_record_arrived", backfill = "none" },
            }))
            test.is_nil(err, tostring(err))
            test.not_nil(result)
            test.not_nil(result.source.source_thread_id)
        end)

        test.it("uses the normalized selected instance for its schema and event source", function()
            local threads = (contract.get("kickside.core:threads") :: any):with_actor(owner):with_scope(security.named_scope(PROCESS_SCOPE)):open()
            local created, create_err = threads:upsert({ thread_class = "fixture", impl_id = "app.fixture:schema_record_feed",
                external_ref = "normalized-source:" .. uuid.v4(), title = "Schema feed" })
            test.is_nil(create_err, tostring(create_err))
            local result, err = exec:call("kickside.sync:sync_install", declaration({
                trigger = { v = 2, source = "app.fixture:selected_schema_record", backfill = "none",
                    config = { thread_id = "  " .. created.thread_id .. "  " } },
            }))
            test.is_nil(err, tostring(err))
            test.eq(result.source.source_thread_id, created.thread_id)
        end)

        test.it("keeps destination-configured content in expression mapping validation", function()
            local installed, err = install(declaration({ trigger = { v = 2, source = "app.fixture:titled_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all" },
                sink_port = "app.fixture:mapped_content", sink_config = { content = "Configured receipt" },
                transform = { kind = "expr", expr = "{title: input.title}" } }))
            test.is_nil(err, tostring(err))
            test.not_nil(installed)
        end)
        test.it("refuses an expression mapping that reads an undeclared source field", function()
            local _, err = install(declaration({ trigger = { v = 2, source = "app.fixture:titled_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all" },
                sink_port = "app.fixture:mapped_record", transform = { kind = "expr", expr = "{title: input.email}" } }))
            test.not_nil(err)
            test.contains(tostring(err), "title")
        end)

        test.it("sets declared source defaults on install and preserves explicit values", function()
            local trigger: Map = { v = 2, source = "app.fixture:records",
                schedule = { type = "interval", expression = "2h" }, backfill = "all" }
            local installed = install_ok(declaration({trigger = trigger}))
            test.eq((read_drive(installed.id, "main") :: Map).action.config.propagate, true)
            trigger.config = {propagate = false}
            local explicit = install_ok(declaration({trigger = trigger}))
            test.eq((read_drive(explicit.id, "main") :: Map).action.config.propagate, false)
        end)

        test.it("declares a collection main drive with its schedule, pull config and policy overrides", function()
            local input = declaration({
                trigger = { v = 2, source = "app.fixture:records", config = { folder = "a" },
                    schedule = { type = "interval", expression = "2h" }, backfill = "all",
                    poll = { page_size = 25, max_pages_per_run = 4, max_items_per_run = 60 },
                    delivery = { retry_after_ms = 1500 } },
            })
            local installed, err = install(input)
            test.is_nil(err, tostring(err))
            local main = read_drive((installed :: Map).id, "main") :: Map
            test.eq(main.source_kind, "collection")
            test.eq(main.action.source_ref, "app.fixture:records")
            test.eq(main.action.schedule.expression, "2h")
            test.eq(main.action.config.folder, "a")
            test.is_nil(main.action.config.backfill_since)
            test.eq(main.applied.policy.round.page_size, 25)
            test.eq(main.applied.policy.round.max_pages, 4)
            test.eq(main.applied.policy.round.max_items, 60)
            test.eq(main.applied.policy.delivery.retry_after_ms, 1500)
            test.eq(main.enabled, true)
            test.is_nil(read_drive((installed :: Map).id, "reconcile"))
            local d, db_err = sql.get(DB)
            if db_err or not d then error(tostring(db_err or "sync test database unavailable")) end
            local rows = d:query("SELECT id FROM kickside_cron_schedules WHERE task_args LIKE $1", { "%" .. (installed :: Map).id .. "%" })
            d:release()
            test.eq(#(rows or {}), 0)
        end)

        test.it("applies installed LLM settings through the native LLM owner and preserves poll bounds", function()
            local original_generate = llm.generate
            local requests = {}
            llm.generate = function(prompt_input, options)
                requests[#requests + 1] = { messages = prompt_input:get_messages(), options = options }
                return { result = "bounded output", tokens = {} }, nil
            end
            local ok, failure = pcall(function()
                local cases = {
                    { config = {kind = "llm"}, model = "class:fast", temperature = 0,
                        prompt = "Summarize the item as concise plain text." },
                    { config = {kind = "llm", temperature = 0.7}, model = "class:fast", temperature = 0.7,
                        prompt = "Summarize the item as concise plain text." },
                    { config = {kind = "llm", max_tokens = 41}, model = "class:fast", temperature = 0, max_tokens = 41,
                        prompt = "Summarize the item as concise plain text." },
                    { config = {kind = "llm", generation_policy = {
                        type = "kickside.transform.generation_policy", version = 1,
                        model = {selector = "policy-model"}, sampling = {temperature = 0.25},
                        budgets = {runtime = 29}, prompts = {runtime = "Policy prompt."},
                    }}, model = "policy-model", temperature = 0.25, max_tokens = 29, prompt = "Policy prompt." },
                }
                for _, case in ipairs(cases) do
                    local input = declaration({transform = case.config})
                    input.trigger.poll = {page_size = 25, max_pages_per_run = 4, max_items_per_run = 60}
                    local installed = install_ok(input)
                    local main = read_drive(installed.id, "main")
                    test.eq(main.applied.policy.round.page_size, 25)
                    test.eq(main.applied.policy.round.max_pages, 4)
                    test.eq(main.applied.policy.round.max_items, 60)
                    local result, err = strategy_llm.apply(main.applied.declaration.transform, {payload = {title = "hello"}},
                        {operator_grants = {}, principal_grants = {}})
                    test.is_nil(err, tostring(err))
                    test.eq(result, "bounded output")
                    local request = requests[#requests]
                    test.eq(request.options.model, case.model)
                    test.eq(request.options.temperature, case.temperature)
                    test.eq(request.options.max_tokens, case.max_tokens)
                    test.eq(request.messages[1].content[1].text, case.prompt)
                end
            end)
            llm.generate = original_generate
            if not ok then error(failure) end
        end)

        test.it("refuses invalid LLM options at install before generation", function()
            for _, config in ipairs({
                {kind = "llm", temperature = "0.5"},
                {kind = "llm", max_tokens = 0},
                {kind = "llm", max_tokens = 2.5},
                {kind = "llm", generation_policy = {sampling = {temperature = false}}},
                {kind = "llm", temperature = 0.1, generation_policy = {sampling = {temperature = 0.2}}},
            }) do
                local _, err = install(declaration({transform = config}))
                test.not_nil(err)
            end
        end)

        test.it("refuses the trigger fields the round gives no meaning", function()
            local base = { v = 2, source = "app.fixture:records", schedule = { type = "interval", expression = "2h" }, backfill = "all" }
            local cases: { { field: string, value: Map } } = {
                { field = "max_attempts", value = { delivery = { max_attempts = 3 } } },
                { field = "on_exhausted", value = { delivery = { on_exhausted = "skip" } } },
                { field = "continue_after_ms", value = { poll = { continue_after_ms = 1000 } } },
                { field = "delivery", value = { poll = { delivery = { retry_after_ms = 1000 } } } },
                { field = "timeout_seconds", value = { schedule = { type = "interval", expression = "2h", timeout_seconds = 30 } } },
                { field = "max_retries", value = { schedule = { type = "interval", expression = "2h", max_retries = 2 } } },
                { field = "trace_context", value = { trace_context = { trace_id = "t" } } },
            }
            for _, case in ipairs(cases) do
                local trigger: Map = {}
                for k, v in pairs(base) do trigger[k] = v end
                for k, v in pairs(case.value) do trigger[k] = v end
                local _, err = install(declaration({ trigger = trigger }))
                test.not_nil(err, case.field .. " must be refused")
                test.contains(tostring(err), case.field)
            end
        end)

        test.it("freezes the backfill boundary a fresh collection install declares", function()
            local before = time.now():utc():format(time.RFC3339)
            local none = install_ok(declaration({ trigger = { v = 2, source = "app.fixture:records",
                schedule = { type = "interval", expression = "1h" }, backfill = "none" } })) :: Map
            local since_none = tostring((read_drive(none.id, "main") :: Map).action.config.backfill_since)
            test.is_true(since_none >= string.sub(before, 1, 10), since_none)
            local since = install_ok(declaration({ trigger = { v = 2, source = "app.fixture:records",
                schedule = { type = "interval", expression = "1h" }, backfill = { since = "2026-01-02T03:04:05Z" } } })) :: Map
            test.eq((read_drive(since.id, "main") :: Map).action.config.backfill_since, "2026-01-02T03:04:05Z")
            local days = install_ok(declaration({ trigger = { v = 2, source = "app.fixture:records",
                schedule = { type = "interval", expression = "1h" }, backfill = { last_days = 3 } } })) :: Map
            local expected = time.unix(time.now():unix() - 3 * 86400, 0):utc():format(time.RFC3339)
            test.eq(string.sub(tostring((read_drive(days.id, "main") :: Map).action.config.backfill_since), 1, 13),
                string.sub(expected, 1, 13))
        end)

        test.it("declares reconciliation as a reconcile drive over the source's pull_keys, with no schedule row", function()
            local installed, err = install(declaration({ trigger = { v = 2, source = "app.fixture:keyed_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all" }, reconcile = true }))
            test.is_nil(err, tostring(err))
            local rd = read_drive((installed :: Map).id, "reconcile") :: Map
            test.eq(rd.source_kind, "reconcile")
            test.eq(rd.action.pull_keys, "app.fixture:record_keys")
            test.not_nil(rd.reconcile_next_at)
            local state = automations_lib.read_state((installed :: Map).id) :: Map
            test.is_nil(state.reconcile_schedule_id)
            test.is_nil(state.schedule_ids)
        end)

        test.it("refuses reconcile over a source that cannot list its keys", function()
            local _, err = install(declaration({ reconcile = true }))
            test.contains(tostring(err), "pull_keys")
        end)

        test.it("installs a disabled sync with its drives paused", function()
            local installed = install_ok(declaration({ enabled = false })) :: Map
            local main = read_drive(installed.id, "main") :: Map
            test.eq(main.enabled, false)
            test.eq(main.phase, drive.PHASE.PAUSED)
        end)

        test.it("installs backfill all at a pruned thread's boundary and replays retained events", function()
            local threads = (contract.get("kickside.core:threads") :: any):with_actor(owner):with_scope(security.named_scope(PROCESS_SCOPE)):open()
            local created, create_err = threads:upsert({ thread_class = "fixture", impl_id = "app.fixture:record_feed",
                external_ref = "sync-backfill:" .. uuid.v4(), title = "Event source" })
            test.is_nil(create_err, tostring(create_err))
            local thread_id = tostring(created.thread_id)
            local handle, db_err = sql.get(DB)
            test.is_nil(db_err, tostring(db_err))
            local db = handle :: sql.DB
            -- Model a pruned sequence 1. Keep sequence 2 ahead of the sweeper's age cutoff.
            local _, insert_err = db:execute([[INSERT INTO kickside_event (id, thread_id, type, body, seq, created_at)
                VALUES ($1, $2, $3, $4, 2, $5)]],
                { uuid.v7(), thread_id, "app.fixture.events:record.arrived", json.encode({ title = "Retained" }), "2099-01-01T00:00:00Z" })
            local _, boundary_err = db:execute("UPDATE kickside_thread SET event_count = 2, max_pruned_seq = 1 WHERE id = $1", { thread_id })
            db:release()
            test.is_nil(insert_err, tostring(insert_err))
            test.is_nil(boundary_err, tostring(boundary_err))

            local installed = install_ok(declaration({ enabled = false, trigger = { v = 2, source = "app.fixture:record_arrived",
                config = { thread_id = thread_id }, backfill = "all" } }))
            local main = read_drive(installed.id, "main") :: Map
            test.eq(main.event_seq, 1)
            local page, pull_err = exec:call("kickside.automation:round_acquire", {
                source_kind = main.source_kind, source_thread_id = main.source_thread_id, event_type = main.action.event_type,
                event_seq = main.event_seq, limit = 1, idempotency_key = uuid.v4(),
            })
            test.is_nil(pull_err, tostring(pull_err))
            test.is_true(page.success, tostring(page.error))
            test.is_nil(page.source_gap)
            test.eq(#page.items, 1)
            test.eq(page.items[1].payload.title, "Retained")
            test.eq(page.next_cursor, 2)
        end)

        test.it("declares an events source as an event drive on its thread from its history boundary", function()
            local threads = (contract.get("kickside.core:threads") :: any):with_actor(owner):with_scope(security.named_scope(PROCESS_SCOPE)):open()
            local created, created_err = threads:upsert({ thread_class = "fixture", impl_id = "app.fixture:record_feed", external_ref = "sync-kind:" .. uuid.v4(), title = "Upstream" })
            test.is_nil(created_err, tostring(created_err))
            local thread_id = tostring(created.thread_id)
            local input = declaration({ trigger = { v = 2, source = "app.fixture:record_arrived",
                config = { thread_id = thread_id }, backfill = "none", poll = { page_size = 1, max_unresolved = 1 } } })
            local installed, err = install(input)
            test.is_nil(err, tostring(err))
            local main = read_drive((installed :: Map).id, "main") :: Map
            test.eq(main.source_kind, "event")
            test.eq(main.source_thread_id, thread_id)
            test.eq(main.action.event_type, "app.fixture.events:record.arrived")
            test.eq(main.applied.policy.round.page_size, 1)
            test.eq(main.applied.policy.round.max_unresolved, 1)
            input.trigger.poll.max_unresolved = nil
            local edited, edit_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id, input = input })
            test.is_nil(edit_err, tostring(edit_err))
            test.is_true(edited.success)
            local reconfigured = read_drive(installed.id, "main") :: Map
            test.eq(reconfigured.applied.policy.round.max_unresolved, 1000)
            test.eq(reconfigured.event_seq, main.event_seq)
            local _, scheduled_err = install(declaration({ trigger = { v = 2, source = "app.fixture:record_arrived",
                config = { thread_id = thread_id }, backfill = "all", schedule = { type = "interval", expression = "1h" } } }))
            test.contains(tostring(scheduled_err), "schedule does not apply")
        end)

        test.it("rejects a one-shot trigger schedule and a pass-through gap", function()
            local _, once_err = install(declaration({ trigger = { v = 2, source = "app.fixture:records",
                schedule = { type = "once", expression = "2026-01-01T00:00:00Z" }, backfill = "all" } }))
            test.contains(tostring(once_err), "schedule.type")
            local _, gap_err = install(declaration({ trigger = { v = 2, source = "app.fixture:titled_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "none" }, sink_port = "app.fixture:content_store" }))
            test.ok(errors.is(gap_err, errors.INVALID), tostring(gap_err))
            test.contains(tostring(gap_err), "content")
        end)

        test.it("refuses a transform whose resource use cannot be enforced at install and reconfigure", function()
            local opaque = { kind = "func", ["function"] = "app.fixture:round_transform" }
            local refused, install_err = install(declaration({ transform = opaque }))
            test.is_nil(refused)
            test.ok(errors.is(install_err, errors.INVALID), tostring(install_err))
            test.contains(tostring(install_err), "declares no enforceable resources")
            local installed = install_ok(declaration()) :: Map
            local moved, reconfigure_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ transform = opaque }) })
            test.is_nil(moved)
            test.contains(tostring(reconfigure_err), "declares no enforceable resources")
            test.eq((read_drive(installed.id, "main") :: Map).applied.declaration.transform.kind, "none")

            local resource = uuid.v7()
            local declared = install_ok(declaration({ transform = { kind = "func", ["function"] = "app.fixture:round_transform",
                resource_id = resource } })) :: Map
            local applied = (read_drive(declared.id, "main") :: Map).applied.declaration.transform
            test.eq(applied.kind, "func")
            test.eq(applied.resource_id, resource)
        end)
    end)

    test.describe("kickside.sync reconfigure", function()
        local function scope_settings(include: boolean): Map
            return declaration({reconcile = true, sink_port = "app.fixture:round_record",
                trigger = {v = 2, source = "app.fixture.scope:records", backfill = "all",
                    schedule = {type = "interval", expression = "1h"}, config = {include_nested = include}}})
        end

        test.it("requires confirmation and an inspected revision for narrowing", function()
            local installed = install_ok(scope_settings(true))
            local observed = assert(automations_lib.read_config(installed.id))
            local revision = assert(observed._context_revision)
            local input = scope_settings(false)
            local function edit(expected: integer?)
                return exec:call(MANAGE, {action = "call", id = installed.id, method = "reconfigure",
                    args = {declaration = input, expected_revision = expected}})
            end

            local refused, err = edit(revision)
            test.is_nil(refused)
            test.contains(tostring(err), "Confirm removal")
            -- Omitting the field uses the source's declared default.
            input.trigger.config.include_nested = nil
            local omitted, omitted_err = edit(revision)
            test.is_nil(omitted)
            test.contains(tostring(omitted_err), "Confirm removal")
            input.trigger.config.include_nested = "false"
            local malformed, malformed_err = edit(revision)
            test.is_nil(malformed)
            test.contains(tostring(malformed_err), "must be a boolean")
            input.trigger.config.include_nested = false
            input.confirm_scope_narrowing = true
            local missing, missing_err = edit(nil)
            test.is_nil(missing)
            test.contains(tostring(missing_err), "config revision")
            local stale, stale_err = edit(revision - 1)
            test.is_nil(stale)
            test.is_true(errors.is(stale_err, errors.CONFLICT), tostring(stale_err))
            test.is_true(automations_lib.read_state(installed.id).source.config.include_nested)

            local applied, apply_err = edit(revision)
            test.is_nil(apply_err, tostring(apply_err))
            test.not_nil(applied)
            local saved = assert(automations_lib.read_config(installed.id))
            test.is_false(saved.source.config.include_nested)
            test.is_nil(saved._portable_input.confirm_scope_narrowing)
            test.eq(saved._context_revision, revision + 1)
        end)

        test.it("requires confirmation when a declared selection is replaced", function()
            local input = scope_settings(true)
            input.trigger.config.selection = {kind = "folder", id = "old"}
            local installed = install_ok(input)
            local original = assert(read_drive(installed.id, "main"))
            local revision = assert(automations_lib.read_config(installed.id))._context_revision
            local function edit()
                return exec:call(MANAGE, {action = "call", id = installed.id, method = "reconfigure",
                    args = {declaration = input, expected_revision = revision}})
            end
            input.trigger.config.legacy_selection = "legacy replacement"
            local legacy, legacy_err = edit()
            test.is_nil(legacy)
            test.contains(tostring(legacy_err), "Confirm removal")
            input.trigger.config.legacy_selection = nil

            input.trigger.config.selection = {kind = "file", id = "new"}
            local refused, refusal = edit()
            test.is_nil(refused)
            test.contains(tostring(refusal), "Confirm removal")
            input.confirm_scope_narrowing = true
            local saved, save_err = edit()
            test.is_nil(save_err, tostring(save_err))
            test.not_nil(saved)
            test.eq(automations_lib.read_state(installed.id).source.config.selection.id, "new")
            local drive = assert(read_drive(installed.id, "main"))
            test.eq(drive.rewind_generation, original.rewind_generation + 1)
        end)

        test.it("edits a field freely when the source declares no narrowing rule", function()
            local initial = scope_settings(true)
            initial.trigger.source = "app.fixture:keyed_records"
            local installed = install_ok(initial)
            initial.trigger.config.include_nested = false
            local applied, err = exec:call(MANAGE, {action = "reconfigure", id = installed.id, input = initial})
            test.is_nil(err, tostring(err))
            test.not_nil(applied)
            test.is_false(automations_lib.read_state(installed.id).source.config.include_nested)
        end)

        test.it("fences an ordinary unconfirmed edit if another edit expands the scope", function()
            local installed = install_ok(scope_settings(false))
            -- Source schema resolution runs after reading the stored configuration.
            -- Its fixture commits the competing edit through the ordinary action.
            local attempted = scope_settings(false)
            attempted.trigger.config.fixture_competing_edit = installed.id
            attempted.title = "Unconfirmed stale edit"
            local refused, err = exec:call(MANAGE, {action = "reconfigure", id = installed.id, input = attempted})
            test.is_nil(refused)
            test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
            local saved = assert(automations_lib.read_state(installed.id))
            test.eq(saved.title, "Concurrent recursive edit")
            test.is_true(saved.source.config.include_nested)
            local main = assert(read_drive(installed.id, "main"))
            test.is_true(main.action.config.include_nested)
            test.eq(main.applied.declaration.title, "Concurrent recursive edit")
        end)

        test.it("cannot use a future caller revision to bypass the inspected config revision", function()
            local installed = install_ok(scope_settings(false))
            local observed = assert(component_lib.get_context_snapshot(installed.id, component_lib.ACCESS.READ, true))
            local revision = assert(observed.context_revision)
            local attempted = scope_settings(false)
            attempted.trigger.config.fixture_competing_edit = installed.id
            local refused, err = exec:call(MANAGE, {action = "call", id = installed.id, method = "reconfigure", args = {
                declaration = attempted, expected_revision = revision + 1}})
            test.is_nil(refused)
            test.is_true(errors.is(err, errors.CONFLICT), tostring(err))
            test.eq(err:details().reason, "version_mismatch")
            local saved = assert(component_lib.get_context_snapshot(installed.id, component_lib.ACCESS.READ, true))
            test.eq(saved.context_revision, revision + 1)
            test.eq(saved.context.title, "Concurrent recursive edit")
            test.is_true(saved.context.source.config.include_nested)
        end)

        test.it("keeps the Data Sync declaration and source unchanged on a stale revision", function()
            local installed = install_ok(declaration())
            local db = assert(sql.get(DB))
            local rows = assert(db:query("SELECT context_revision FROM kickside_components WHERE component_id=$1", {installed.id}))
            local revision = assert(tonumber(rows[1].context_revision))
            db:release()
            local observed = assert(automations_lib.read_config(installed.id))
            test.eq(observed._context_revision, revision)
            local function edit(title, expression)
                return exec:call(MANAGE, {action = "call", id = installed.id, method = "reconfigure", args = {
                    declaration = declaration({title = title, trigger = {v = 2, source = "app.fixture:records",
                        schedule = {type = "interval", expression = expression}, backfill = "all"}}),
                    expected_revision = revision}})
            end
            local matched, matched_err = edit("Accepted revision", "3h")
            test.is_nil(matched_err, tostring(matched_err))
            test.not_nil(matched)
            local refused, stale_err = edit("Stale revision", "9h")
            test.is_nil(refused)
            test.is_true(errors.is(stale_err, errors.CONFLICT), tostring(stale_err))
            local main = read_drive(installed.id, "main") :: Map
            test.eq(main.action.schedule.expression, "3h")
            test.eq(main.applied.declaration.title, "Accepted revision")
            test.eq(automations_lib.read_state(installed.id).title, "Accepted revision")
            test.eq(automations_lib.read_public_state(installed.id).schedule_expression, "3h")
        end)

        test.it("edits a legacy sync with no stored reconcile flag", function()
            local installed = install_ok(declaration({ enabled = false }))
            local db, db_err = sql.get(DB)
            test.is_nil(db_err)
            local rows, read_err = db:query("SELECT private_context FROM kickside_components WHERE component_id = $1", { installed.id })
            test.is_nil(read_err)
            local state = rows[1].private_context
            if type(state) == "string" then state = json.decode(state) end
            state.reconcile = nil
            local _, write_err = db:execute("UPDATE kickside_components SET private_context = $1, context_revision = context_revision + 1 WHERE component_id = $2", { json.encode(state), installed.id })
            db:release()
            test.is_nil(write_err)
            local result, err = exec:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ title = "Legacy sync edited", enabled = false }) })
            test.is_nil(err, tostring(err))
            test.not_nil(result)
            local saved, saved_err = automations_lib.read_state(installed.id)
            test.is_nil(saved_err)
            test.eq(saved.title, "Legacy sync edited")
            test.eq(saved.reconcile, false)
            test.is_nil(read_drive(installed.id, "reconcile"))
            test.eq((read_drive(installed.id, "main") :: Map).enabled, false)
        end)

        test.it("refuses opaque edits without holding a source change pending", function()
            local transform = { kind = "func", ["function"] = "app.fixture:round_transform",
                resource_id = uuid.v7(), config = { resource = "first" } }
            local installed = install_ok(declaration({ transform = transform }))
            local threads = (contract.get("kickside.core:threads") :: any):with_actor(owner):with_scope(security.named_scope(PROCESS_SCOPE)):open()
            local created, create_err = threads:upsert({ thread_class = "fixture", impl_id = "app.fixture:record_feed",
                external_ref = "source-change:" .. uuid.v4(), title = "Source" })
            test.is_nil(create_err, tostring(create_err))
            local service = (contract.get("kickside.component:component_service") :: any):with_actor(owner):with_scope(security.named_scope(PROCESS_SCOPE)):open()
            local granted, grant_err = service:grant_subtree({ root_component_id = tostring(created.thread_id),
                subject = { subject_id = security.actor():id(), subject_type = "user" }, access_mask = 1 })
            test.is_nil(grant_err, tostring(grant_err))
            test.is_true(granted.success)
            manage({ action = "pause", id = installed.id })
            manage({ action = "resume", id = installed.id })
            local before = read_drive(installed.id, "main") :: Map
            test.eq(before.phase, "active")
            local changed = declaration({ trigger = { v = 2, source = "app.fixture:record_arrived",
                config = { thread_id = tostring(created.thread_id) }, backfill = "none" },
                transform = { kind = transform.kind, ["function"] = transform["function"],
                    resource_id = transform.resource_id, config = { resource = "second" } } })
            local result, err = funcs.new():call(MANAGE, { action = "reconfigure", id = installed.id, input = changed })
            test.is_nil(result)
            test.not_nil(err)
            test.ok(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            test.contains(tostring(err), "execution subject")
            local after = read_drive(installed.id, "main") :: Map
            test.is_nil(after.pending_command_id)
            test.eq(after.phase, before.phase)
            test.eq(after.source_kind, before.source_kind)
            test.eq(after.applied.declaration.transform.config.resource, "first")
            manage({ action = "uninstall", id = installed.id })
        end)

        test.it("keeps shared pure edits and refuses opaque configuration edits", function()
            local transform = { kind = "func", ["function"] = "app.fixture:round_transform",
                resource_id = uuid.v7(), config = { nested = { resource = "first" } } }
            local installed = install_ok(declaration({ transform = transform }))
            local shared = funcs.new()
            local pure, pure_err = shared:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ title = "Renamed", transform = transform }) })
            test.is_nil(pure_err, tostring(pure_err))
            test.not_nil(pure)
            manage({ action = "pause", id = installed.id })
            manage({ action = "resume", id = installed.id })
            local before = read_drive(installed.id, "main") :: Map
            test.eq(before.phase, "active")
            local changed = { kind = transform.kind, ["function"] = transform["function"],
                resource_id = transform.resource_id, config = { nested = { resource = "second" } } }
            local result, err = shared:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ transform = changed }) })
            test.is_nil(result)
            test.not_nil(err)
            test.ok(errors.is(err, errors.PERMISSION_DENIED), tostring(err))
            test.contains(tostring(err), "execution subject")
            local main = read_drive(installed.id, "main") :: Map
            test.eq(main.applied.declaration.transform.config.nested.resource, "first")
            test.is_true(main.enabled)
            test.eq(main.phase, before.phase)
            test.is_nil(main.pending_command_id)
            local accepted, subject_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ transform = changed }) })
            test.is_nil(subject_err, tostring(subject_err))
            test.not_nil(accepted)
            test.eq((read_drive(installed.id, "main") :: Map).applied.declaration.transform.config.nested.resource, "second")
            manage({ action = "uninstall", id = installed.id })
        end)

        test.it("accepts an unchanged event source when editing title and transform, and refuses an invalid source change", function()
            local threads = (contract.get("kickside.core:threads") :: any):with_actor(owner):with_scope(security.named_scope(PROCESS_SCOPE)):open()
            local created, create_err = threads:upsert({ thread_class = "fixture", impl_id = "app.fixture:record_feed", external_ref = "sync-edit:" .. uuid.v4(), title = "Source" })
            test.is_nil(create_err, tostring(create_err))
            local trigger = { v = 2, source = "app.fixture:record_arrived",
                config = { thread_id = tostring(created.thread_id) }, backfill = "none" }
            local input = declaration({ trigger = trigger, enabled = false })
            local installed = install_ok(input)
            local original = read_drive(installed.id, "main") :: Map
            local appended, append_err = threads:append_event({ thread_id = tostring(created.thread_id),
                event = { type = "app.fixture.events:record.arrived", role = "user", body = { title = "Pending record" } } })
            test.is_nil(append_err, tostring(append_err))
            test.not_nil(appended)
            local changed = declaration({ trigger = trigger, enabled = false, title = "Edited event sync",
                transform = { kind = "expr", expr = "{ title: payload.title }" } })
            for _ = 1, 2 do
                local applied = manage({ action = "reconfigure", id = installed.id, input = changed })
                test.is_true(applied.success, tostring(applied.error))
                local current = read_drive(installed.id, "main") :: Map
                test.eq(current.source_kind, "event")
                test.eq(current.source_thread_id, original.source_thread_id)
                test.eq(current.action.event_type, original.action.event_type)
                test.eq(current.action.source_ref, original.action.source_ref)
                test.eq(current.event_seq, original.event_seq)
                test.eq(current.applied.declaration.title, "Edited event sync")
                test.eq(current.applied.declaration.transform.expr, "{ title: payload.title }")
            end
            local invalid_trigger = { v = 2, source = trigger.source, config = trigger.config,
                backfill = "none", schedule = { type = "interval", expression = "1h" } }
            local refused, change_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ trigger = invalid_trigger, enabled = false }) })
            test.is_nil(refused)
            test.contains(tostring(change_err), "schedule does not apply")
            test.eq((read_drive(installed.id, "main") :: Map).applied.declaration.title, "Edited event sync")
        end)

        test.it("carries the new source through the declaration command and follows the declared enablement", function()
            local installed = install_ok(declaration()) :: Map
            local changed = declaration({ trigger = { v = 2, source = "app.fixture:records", config = { folder = "b" },
                schedule = { type = "interval", expression = "3h" }, backfill = "all", poll = { page_size = 7 } }, enabled = false })
            local result = manage({ action = "reconfigure", id = installed.id, input = changed })
            test.is_true(result.success, tostring(result.error))
            local main = read_drive(installed.id, "main") :: Map
            test.eq(main.action.schedule.expression, "3h")
            test.eq(main.action.config.folder, "b")
            test.eq(main.applied.declaration.trigger.schedule.expression, "3h")
            test.eq(main.enabled, false)
            test.eq(main.phase, drive.PHASE.PAUSED)
            test.eq(main.command_generation, 2)
            local state = automations_lib.read_state(installed.id) :: Map
            test.eq(state.source.config.folder, "b")
            test.eq(state.enabled, false)
            local public = automations_lib.read_public_state(installed.id) :: Map
            test.eq(public.schedule_expression, "3h")
            test.eq(public.status, "paused")
        end)

        -- The settings page sends the stored declaration with the config's
        -- enabled state; an agent sends the stored declaration as it reads it.
        for _, editor in ipairs({ "page", "agent" }) do
            test.it("keeps a paused and a resumed sync as they are when the " .. editor .. " saves its config", function()
                local keyed = { v = 2, source = "app.fixture:keyed_records",
                    schedule = { type = "interval", expression = "1h" }, backfill = "all" }
                local installed = install_ok(declaration({ trigger = keyed, reconcile = true }))
                local function save(title: string): ()
                    local config = read_tool({ action = "read_config", id = installed.id }).config :: Map
                    local input = config._portable_input :: Map
                    input.title = title
                    if editor == "page" then input.enabled = config.enabled end
                    test.is_true(manage({ action = "reconfigure", id = installed.id, input = input }).success)
                end
                local function expect(title: string, enabled: boolean, phase: string): ()
                    for _, key in ipairs({ "main", "reconcile" }) do
                        local row = read_drive(installed.id, key) :: Map
                        test.eq(row.applied.declaration.title, title)
                        test.eq(row.enabled, enabled, key)
                        test.eq(row.phase, phase, key)
                    end
                end

                save("Running")
                expect("Running", true, drive.PHASE.ACTIVE)
                manage({ action = "pause", id = installed.id })
                local exported = read_tool({ action = "export", id = installed.id }).artifact :: Map
                test.is_true(exported.spec.input.enabled, "an export carries the stored declaration")
                save("Paused")
                expect("Paused", false, drive.PHASE.PAUSED)
                manage({ action = "resume", id = installed.id })
                save("Resumed")
                expect("Resumed", true, drive.PHASE.ACTIVE)
            end)
        end

        test.it("persists source and sink editor values through install and reconfigure", function()
            local input = declaration({ sink_config = { location = "first", category = "initial" } })
            input.trigger.config = { folder = "first", category = "initial" }
            local installed = install_ok(input)
            local state = automations_lib.read_state(installed.id) :: Map
            test.eq(state.source.config.folder, "first")
            test.eq(state.sink.config.location, "first")

            input.trigger.config.folder = "second"
            input.sink_config.location = "second"
            local result = manage({ action = "reconfigure", id = installed.id, input = input })
            test.is_true(result.success, tostring(result.error))
            state = automations_lib.read_state(installed.id) :: Map
            test.eq(state.source.config.folder, "second")
            test.eq(state.source.config.category, "initial")
            test.eq(state.sink.config.location, "second")
            test.eq(state.sink.config.category, "initial")
        end)

        test.it("refuses a destination or reconcile change", function()
            local installed = install_ok(declaration()) :: Map
            local moved, move_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ sink_port = "app.fixture:store" }) })
            test.is_nil(moved)
            test.not_nil(move_err)
            test.contains(tostring(move_err), "destination")

            local keyed = { v = 2, source = "app.fixture:keyed_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all" }
            local plain = install_ok(declaration({ trigger = keyed })) :: Map
            local added, add_err = exec:call(MANAGE, { action = "reconfigure", id = plain.id,
                input = declaration({ trigger = keyed, reconcile = true }) })
            test.is_nil(added)
            test.contains(tostring(add_err), "reconcile")
            test.is_nil(read_drive(plain.id, "reconcile"))

            local reconciled = install_ok(declaration({ trigger = keyed, reconcile = true })) :: Map
            local dropped, drop_err = exec:call(MANAGE, { action = "reconfigure", id = reconciled.id,
                input = declaration({ trigger = keyed, title = "Dropped reconcile" }) })
            test.is_nil(dropped)
            test.contains(tostring(drop_err), "reconcile")
            test.not_nil(read_drive(reconciled.id, "reconcile"))
            test.eq((read_drive(reconciled.id, "main") :: Map).applied.declaration.title, "Records to store")
        end)

        test.it("edits a sync whose source withdrew its key listing and keeps the cleanup choice", function()
            local port = "app.fixture:keyed_records"
            local offered = (assert(registry.get(port)) :: Map).data.reconcile
            local function offer_keys(reconcile: Map?): ()
                local entry = assert(registry.get(port)) :: any
                entry.data.reconcile = reconcile
                local changes = assert(registry.snapshot()):changes()
                changes:update(entry)
                assert(changes:apply())
            end
            local function keyed(expression: string): Map
                return { v = 2, source = port, schedule = { type = "interval", expression = expression }, backfill = "all" }
            end
            local reconciled = install_ok(declaration({ trigger = keyed("1h"), reconcile = true })) :: Map
            local plain = install_ok(declaration({ trigger = keyed("1h") })) :: Map
            local other = { v = 2, source = "app.fixture:records", schedule = { type = "interval", expression = "1h" }, backfill = "all" }
            local function edit(id: string, overrides: Map): (any, any)
                return exec:call(MANAGE, { action = "reconfigure", id = id, input = declaration(overrides) })
            end
            local cleanup = read_drive(reconciled.id, "reconcile") :: Map
            local function set_cleanup(assignment: string, value: any): ()
                local db, db_err = sql.get(DB)
                test.is_nil(db_err)
                local _, update_err = db:execute("UPDATE kickside_automation_drive SET " .. assignment
                    .. " WHERE automation_id = $2 AND drive_key = 'reconcile'", { value, reconciled.id })
                db:release()
                test.is_nil(update_err)
            end
            set_cleanup("phase = $1", drive.PHASE.BLOCKED_DECLARATION)
            set_cleanup("last_error_json = $1", json.encode({ message = "no listing" }))

            offer_keys(nil)
            local edited, edit_err = edit(reconciled.id, { trigger = keyed("3h"), reconcile = true, title = "Edited" })
            local dropped, drop_err = edit(reconciled.id, { trigger = other, title = "Dropped" })
            local added, add_err = edit(plain.id, { trigger = keyed("1h"), reconcile = true })
            local moved, move_err = edit(reconciled.id, { trigger = other, reconcile = true })
            local installed, install_err = exec:call(MANAGE, { action = "install", type = "kickside.sync:sync",
                input = declaration({ trigger = keyed("1h"), reconcile = true }) })
            local parked = read_drive(reconciled.id, "reconcile") :: Map
            local _, pause_err = edit(reconciled.id, { trigger = keyed("3h"), reconcile = true, enabled = false })
            local paused = read_drive(reconciled.id, "reconcile") :: Map
            set_cleanup("last_error_json = $1", json.encode({ message = "an earlier failure" }))
            set_cleanup("next_run_at = $1", "2026-01-01T00:00:00.000Z")
            local _, resume_err = edit(reconciled.id, { trigger = keyed("3h"), reconcile = true })
            local resumed = read_drive(reconciled.id, "reconcile") :: Map
            offer_keys(offered)
            local again, again_err = edit(reconciled.id, { trigger = keyed("3h"), reconcile = true, title = "Edited" })

            test.is_nil(edit_err, tostring(edit_err))
            test.is_true((edited :: Map).success)
            test.is_nil(pause_err, tostring(pause_err))
            test.eq(paused.phase, drive.PHASE.PAUSED)
            test.is_nil(resume_err, tostring(resume_err))
            test.eq(resumed.phase, drive.PHASE.BLOCKED_DECLARATION)
            test.is_nil(resumed.last_error_json)
            test.is_nil(resumed.next_run_at)
            local main = read_drive(reconciled.id, "main") :: Map
            test.eq(main.phase, drive.PHASE.ACTIVE)
            test.eq(main.action.source_ref, port)
            test.eq(main.action.schedule.expression, "3h")
            test.eq(main.applied.declaration.title, "Edited")
            test.is_true(main.applied.declaration.reconcile)
            test.is_true((automations_lib.read_state(reconciled.id) :: Map).reconcile)
            test.eq(parked.action.pull_keys, cleanup.action.pull_keys)
            test.eq(parked.action.source_ref, port)
            test.eq(parked.phase, drive.PHASE.BLOCKED_DECLARATION, "an edit does not restart a cleanup without a listing")
            test.contains(tostring(parked.last_error_json), "no listing")
            test.is_nil(again_err, tostring(again_err))
            test.is_true((again :: Map).success)
            test.eq((read_drive(reconciled.id, "reconcile") :: Map).phase, drive.PHASE.ACTIVE, "an edit restarts it once the listing is back")

            test.is_nil(dropped)
            test.contains(tostring(drop_err), "reconcile")
            test.is_nil(added)
            test.contains(tostring(add_err), "reconcile")
            test.is_nil(read_drive(plain.id, "reconcile"))
            test.is_nil(moved)
            test.contains(tostring(move_err), "reconcile")
            test.is_true(type(installed) ~= "table" or (installed :: Map).success ~= true)
            test.contains(tostring(install_err or (installed :: Map).error), "reconcile")
        end)

        test.it("turns the cleanup off once the source offers no key listing and stays editable", function()
            local port = "app.fixture:keyed_records"
            local offered = (assert(registry.get(port)) :: Map).data.reconcile
            local function change_port(change: (any, any) -> ()): ()
                local entry = assert(registry.get(port)) :: any
                local changes = assert(registry.snapshot()):changes()
                change(changes, entry)
                assert(changes:apply())
            end
            local function offer_keys(reconcile: Map?): ()
                change_port(function(changes: any, entry: any): ()
                    entry.data.reconcile = reconcile
                    changes:update(entry)
                end)
            end
            local trigger = { v = 2, source = port, schedule = { type = "interval", expression = "1h" }, backfill = "all" }
            local installed = install_ok(declaration({ trigger = trigger, reconcile = true })) :: Map
            local function edit(overrides: Map?): (any, any)
                local input = declaration({ trigger = trigger })
                for k, v in pairs(overrides or {}) do input[k] = v end
                return exec:call(MANAGE, { action = "reconfigure", id = installed.id, input = input })
            end
            local function public_choice(): any
                local rows, err = component_lib.query({ component_ids = { installed.id }, include = { meta = true } })
                test.is_nil(err, tostring(err))
                return rows[1].meta.reconcile_enabled
            end
            local function drive_keys(): string
                local status, err = exec:call(READ, { action = "status", id = installed.id })
                test.is_nil(err, tostring(err))
                local keys: { string } = {}
                for _, d in ipairs(status.drives) do keys[#keys + 1] = d.drive_key end
                return table.concat(keys, ",")
            end
            test.eq(public_choice(), "true")
            test.eq(drive_keys(), "main,reconcile")
            slot_rested(installed.id, "reconcile")

            local source_entry = assert(registry.get(port)) :: any
            change_port(function(changes: any): () changes:delete(port) end)
            local _, missing_err = edit()
            local held = read_drive(installed.id, "reconcile")
            local restore = assert(registry.snapshot()):changes()
            restore:create(source_entry)
            assert(restore:apply())
            offer_keys(nil)
            local off, off_err = edit({ title = "Without cleanup" })
            local removed = read_drive(installed.id, "reconcile")
            local choice, keys = public_choice(), drive_keys()
            local again, again_err = edit({ title = "Edited afterwards" })
            local paused, pause_err = exec:call(MANAGE, { action = "pause", id = installed.id })
            local stopped = read_drive(installed.id, "main") :: Map
            local resumed, resume_err = exec:call(MANAGE, { action = "resume", id = installed.id })
            local running = read_drive(installed.id, "main") :: Map
            local _, withdrawn_err = edit({ reconcile = true })
            offer_keys(offered)
            local _, on_err = edit({ reconcile = true })

            test.not_nil(missing_err, "a source that is not installed proves nothing about its listing")
            test.not_nil(held)
            test.is_nil(off_err, tostring(off_err))
            test.is_true((off :: Map).success)
            test.is_nil(removed)
            test.eq(choice, "false")
            test.eq(keys, "main")
            test.is_false((automations_lib.read_state(installed.id) :: Map).reconcile)
            test.is_nil(again_err, tostring(again_err))
            test.is_true((again :: Map).success)
            test.is_nil(pause_err, tostring(pause_err))
            test.is_true((paused :: Map).success)
            test.eq(stopped.phase, drive.PHASE.PAUSED)
            test.is_nil(resume_err, tostring(resume_err))
            test.is_true((resumed :: Map).success)
            test.eq(running.phase, drive.PHASE.ACTIVE)
            test.eq(running.applied.declaration.title, "Edited afterwards")
            test.is_nil(running.applied.declaration.reconcile)
            test.contains(tostring(withdrawn_err), "reconcile")
            test.contains(tostring(on_err), "reconcile")
            test.is_nil(read_drive(installed.id, "reconcile"))
        end)

        test.it("reconfigures the read_config declaration of a reconcile sync with only a transform change", function()
            local transform = { kind = "func", ["function"] = "app.fixture:round_transform",
                resource_id = uuid.v7(), config = { step = "first" } }
            local installed = install_ok(declaration({ trigger = { v = 2, source = "app.fixture:keyed_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all",
                delivery = { retry_after_ms = 5000 }, poll = { page_size = 50, max_pages_per_run = 4, max_items_per_run = 200 } },
                transform = transform, reconcile = true })) :: Map
            local function portable(): Map
                local read, read_err = exec:call(READ, { action = "read_config", id = installed.id })
                test.is_nil(read_err, tostring(read_err))
                return (read :: Map).config._portable_input :: Map
            end

            local unchanged, unchanged_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id, input = portable() })
            test.is_nil(unchanged_err, tostring(unchanged_err))
            test.is_true((unchanged :: Map).success)

            local edited = portable()
            edited.transform = { kind = transform.kind, ["function"] = transform["function"],
                resource_id = transform.resource_id, config = { step = "second" } }
            local result, err = exec:call(MANAGE, { action = "reconfigure", id = installed.id, input = edited })
            test.is_nil(err, tostring(err))
            test.is_true((result :: Map).success)
            test.eq((read_drive(installed.id, "main") :: Map).applied.declaration.transform.config.step, "second")
            test.not_nil(read_drive(installed.id, "reconcile"))
            local stored = portable()
            test.is_true(stored.reconcile)
            test.eq(stored.trigger.delivery.retry_after_ms, 5000)
            test.eq(stored.trigger.poll.page_size, 50)
        end)

        test.it("edits a reconcile sync whose stored state holds the reconcile pass record instead of the flag", function()
            local keyed = { v = 2, source = "app.fixture:keyed_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all" }
            local installed = install_ok(declaration({ trigger = keyed, reconcile = true })) :: Map
            local db, db_err = sql.get(DB)
            test.is_nil(db_err)
            local rows, read_err = db:query("SELECT private_context FROM kickside_components WHERE component_id = $1", { installed.id })
            test.is_nil(read_err)
            local state = rows[1].private_context
            if type(state) == "string" then state = json.decode(state) end
            state.reconcile = { phase = "idle", keys = {}, coverage = { final = false, pages_seen = 0 } }
            local _, write_err = db:execute("UPDATE kickside_components SET private_context = $1, context_revision = context_revision + 1 WHERE component_id = $2", { json.encode(state), installed.id })
            db:release()
            test.is_nil(write_err)

            local result, err = exec:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ trigger = keyed, reconcile = true, transform = { kind = "func",
                    ["function"] = "app.fixture:round_transform", resource_id = uuid.v7(), config = { step = "edited" } } }) })
            test.is_nil(err, tostring(err))
            test.is_true((result :: Map).success)
            test.eq((read_drive(installed.id, "main") :: Map).applied.declaration.transform.config.step, "edited")
            test.not_nil(read_drive(installed.id, "reconcile"))
            test.is_true((automations_lib.read_state(installed.id) :: Map).reconcile)

            local dropped, drop_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id,
                input = declaration({ trigger = keyed }) })
            test.is_nil(dropped)
            test.contains(tostring(drop_err), "reconcile")
        end)

        test.it("turns the cleanup off for a sync whose stored state holds the reconcile pass record", function()
            local port = "app.fixture:keyed_records"
            local keyed = { v = 2, source = port, schedule = { type = "interval", expression = "1h" }, backfill = "all" }
            local installed = install_ok(declaration({ trigger = keyed, reconcile = true })) :: Map
            local db, db_err = sql.get(DB)
            test.is_nil(db_err)
            local stored, read_err = db:query("SELECT private_context FROM kickside_components WHERE component_id = $1", { installed.id })
            test.is_nil(read_err)
            local state = stored[1].private_context
            if type(state) == "string" then state = json.decode(state) end
            state.reconcile = { phase = "idle", keys = {}, coverage = { final = false, pages_seen = 0 } }
            local _, write_err = db:execute("UPDATE kickside_components SET private_context = $1, context_revision = context_revision + 1 WHERE component_id = $2", { json.encode(state), installed.id })
            db:release()
            test.is_nil(write_err)
            local offered = (assert(registry.get(port)) :: Map).data.reconcile
            local function offer_keys(reconcile: Map?): ()
                local entry = assert(registry.get(port)) :: any
                entry.data.reconcile = reconcile
                local changes = assert(registry.snapshot()):changes()
                changes:update(entry)
                assert(changes:apply())
            end

            slot_rested(installed.id, "reconcile")
            offer_keys(nil)
            local off, off_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id, input = declaration({ trigger = keyed }) })
            offer_keys(offered)

            test.is_nil(off_err, tostring(off_err))
            test.is_true((off :: Map).success)
            test.is_nil(read_drive(installed.id, "reconcile"))
            local rows, meta_err = component_lib.query({ component_ids = { installed.id }, include = { meta = true } })
            test.is_nil(meta_err, tostring(meta_err))
            test.eq(rows[1].meta.reconcile_enabled, "false")
        end)
    end)

    test.describe("kickside.sync stored declaration upgrade", function()
        local UPGRADE = "kickside.sync:declaration_upgrade"
        local REMOVED = { "trigger.poll.continue_after_ms", "trigger.poll.delivery",
            "trigger.schedule.max_retries", "trigger.schedule.timeout_seconds" }
        local LEGACY_RETRY_MS = 7000

        local function query(statement: string, params: { any }): { Map }
            local db, db_err = sql.get(DB)
            if db_err or not db then error(tostring(db_err or "sync test database unavailable")) end
            local rows, err = db:query(statement, params)
            db:release()
            if err then error(tostring(err)) end
            return rows :: { Map }
        end

        local function execute(statement: string, params: { any })
            local db, db_err = sql.get(DB)
            if db_err or not db then error(tostring(db_err or "sync test database unavailable")) end
            local _, err = db:execute(statement, params)
            db:release()
            if err then error(tostring(err)) end
        end

        local function decoded(raw: any): Map
            if type(raw) == "table" then return raw :: Map end
            return json.decode(tostring(raw)) :: Map
        end

        -- legacy_trigger(trigger) -> the trigger as Syncs stored it before the
        -- current Trigger Spec v2: poll pacing and delivery attempts, schedule
        -- retries and timeout.
        local function legacy_trigger(trigger: Map): Map
            local raw, encode_err = json.encode(trigger)
            test.is_nil(encode_err)
            local decoded_trigger, decode_err = json.decode(raw)
            test.is_nil(decode_err)
            local out = decoded_trigger :: Map
            out.poll = out.poll or {}
            out.poll.continue_after_ms = 10000
            out.poll.delivery = { max_attempts = 3, retry_after_ms = LEGACY_RETRY_MS, on_exhausted = "skip" }
            out.schedule.max_retries = 3
            out.schedule.timeout_seconds = 3600
            return out
        end

        -- store_legacy(id) rewrites the sync's stored declaration and every
        -- drive's applied declaration to the legacy trigger shape.
        local function store_legacy(id: string)
            local context = decoded(query("SELECT private_context FROM kickside_components WHERE component_id = $1", { id })[1].private_context)
            context._portable_input.trigger = legacy_trigger(context._portable_input.trigger)
            execute("UPDATE kickside_components SET private_context = $1, context_revision = context_revision + 1 WHERE component_id = $2",
                { json.encode(context), id })
            for _, row in ipairs(query("SELECT drive_key, applied_json FROM kickside_automation_drive WHERE automation_id = $1", { id })) do
                local applied = decoded(row.applied_json)
                applied.declaration.trigger = legacy_trigger(applied.declaration.trigger)
                execute("UPDATE kickside_automation_drive SET applied_json = $1 WHERE automation_id = $2 AND drive_key = $3",
                    { json.encode(applied), id, row.drive_key })
            end
        end

        local function same(a: any, b: any): boolean
            if type(a) ~= "table" or type(b) ~= "table" then return a == b end
            for k, v in pairs(a :: Map) do if not same(v, (b :: Map)[k]) then return false end end
            for k in pairs(b :: Map) do if (a :: Map)[k] == nil then return false end end
            return true
        end

        local function versions(id: string): Map
            local fence = query("SELECT applied_command_generation FROM kickside_component_declaration_fence WHERE component_id = $1", { id })[1]
            local component = query("SELECT context_revision FROM kickside_components WHERE component_id = $1", { id })[1]
            return { fence = tonumber(fence.applied_command_generation) :: number,
                context = tonumber(component.context_revision) :: number,
                command = (read_drive(id, "main") :: Map).command_generation :: number }
        end

        local function stored_declaration(id: string): Map
            return decoded(query("SELECT private_context FROM kickside_components WHERE component_id = $1", { id })[1].private_context)._portable_input :: Map
        end

        local function portable(id: string): Map
            local read, read_err = exec:call(READ, { action = "read_config", id = id })
            test.is_nil(read_err, tostring(read_err))
            return (read :: Map).config._portable_input :: Map
        end

        local function run_upgrade(): Map
            local result, err = funcs.new():call(UPGRADE)
            test.is_nil(err, tostring(err))
            test.eq((result :: Map).status, "success", tostring((result :: Map).message))
            return (result :: Map).details :: Map
        end

        local function upgraded_entry(report: Map, id: string): Map?
            for _, entry in ipairs(report.upgraded) do
                if entry.id == id then return entry :: Map end
            end
            return nil
        end

        local function refused_entry(report: Map, id: string): Map?
            for _, entry in ipairs(report.failed) do
                if entry.id == id then return entry :: Map end
            end
            return nil
        end

        local function install_reconciled(): Map
            return install_ok(declaration({ trigger = { v = 2, source = "app.fixture:keyed_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all",
                poll = { page_size = 50, max_pages_per_run = 4, max_items_per_run = 200 } },
                transform = { kind = "func", ["function"] = "app.fixture:round_transform",
                    resource_id = uuid.v7(), config = { step = "first" } }, reconcile = true })) :: Map
        end

        test.it("upgrades a sync whose stored declaration predates the current trigger spec, so it reconfigures again", function()
            local installed = install_reconciled()
            local policy_before = (read_drive(installed.id, "main") :: Map).applied.policy
            store_legacy(installed.id)

            local refused, refused_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id, input = portable(installed.id) })
            test.is_nil(refused)
            test.contains(tostring(refused_err), "undeclared field")

            local before = versions(installed.id)
            local report = run_upgrade()
            test.is_nil(refused_entry(report, installed.id))
            local entry = upgraded_entry(report, installed.id)
            test.not_nil(entry, "the legacy sync is upgraded")
            local removed = (entry :: Map).removed :: { string }
            table.sort(removed)
            test.eq(table.concat(removed, ","), table.concat(REMOVED, ","))

            local stored = portable(installed.id)
            local inputs = (registry.get("kickside.sync:sync") :: any).meta.inputs
            local schema_err = engine_schema.validate_install_input(inputs, stored)
            test.is_nil(schema_err, tostring(schema_err))
            test.eq(stored.trigger.delivery.retry_after_ms, LEGACY_RETRY_MS)
            test.eq((entry :: Map).retry_after_ms, LEGACY_RETRY_MS)
            test.eq(stored.trigger.poll.page_size, 50)
            test.eq(stored.trigger.poll.max_pages_per_run, 4)
            test.eq(stored.trigger.poll.max_items_per_run, 200)
            test.is_nil(stored.trigger.poll.continue_after_ms)
            test.is_nil(stored.trigger.poll.delivery)
            test.is_nil(stored.trigger.schedule.max_retries)
            test.is_nil(stored.trigger.schedule.timeout_seconds)
            test.eq(stored.trigger.schedule.type, "interval")
            test.eq(stored.trigger.schedule.expression, "1h")

            local after = versions(installed.id)
            test.eq(after.fence, before.fence + 1)
            test.eq(after.command, before.command + 1)
            test.is_true(after.context > before.context)
            local main = read_drive(installed.id, "main") :: Map
            for _, key in ipairs({ "main", "reconcile" }) do
                local applied = (read_drive(installed.id, key) :: Map).applied.declaration.trigger
                test.is_true(same(applied, stored.trigger), key .. " applies the upgraded declaration")
            end
            test.is_true(policy_before.delivery.retry_after_ms ~= LEGACY_RETRY_MS)
            test.eq(main.applied.policy.delivery.retry_after_ms, LEGACY_RETRY_MS)
            test.eq(main.action.delivery.retry_after_ms, LEGACY_RETRY_MS)
            test.eq((read_drive(installed.id, "reconcile") :: Map).applied.policy.delivery.retry_after_ms, LEGACY_RETRY_MS)
            test.eq(main.applied.policy.round.page_size, policy_before.round.page_size)
            test.eq(main.applied.policy.round.max_pages, policy_before.round.max_pages)
            test.eq(main.applied.policy.round.max_items, policy_before.round.max_items)

            local edited = portable(installed.id)
            edited.transform.config = { step = "second" }
            local result, err = exec:call(MANAGE, { action = "reconfigure", id = installed.id, input = edited })
            test.is_nil(err, tostring(err))
            test.is_true((result :: Map).success)
            local reconfigured = read_drive(installed.id, "main") :: Map
            test.eq(reconfigured.applied.declaration.transform.config.step, "second")
            test.eq(reconfigured.applied.policy.delivery.retry_after_ms, LEGACY_RETRY_MS)
            test.not_nil(read_drive(installed.id, "reconcile"))
        end)

        test.it("leaves a sync with a current declaration untouched", function()
            local installed = install_reconciled()
            local before = versions(installed.id)
            local stored_before = portable(installed.id)
            local report = run_upgrade()
            test.is_nil(upgraded_entry(report, installed.id))
            test.is_nil(refused_entry(report, installed.id))
            local after = versions(installed.id)
            test.eq(after.fence, before.fence)
            test.eq(after.command, before.command)
            test.eq(after.context, before.context)
            test.is_true(same(portable(installed.id), stored_before))
        end)

        test.it("upgrades a legacy declaration once across repeated runs", function()
            local installed = install_reconciled()
            store_legacy(installed.id)
            test.not_nil(upgraded_entry(run_upgrade(), installed.id))
            local once = versions(installed.id)
            local stored_once = portable(installed.id)
            local again = run_upgrade()
            test.is_nil(upgraded_entry(again, installed.id))
            test.is_nil(refused_entry(again, installed.id))
            local twice = versions(installed.id)
            test.eq(twice.fence, once.fence)
            test.eq(twice.command, once.command)
            test.eq(twice.context, once.context)
            test.is_true(same(portable(installed.id), stored_once))
        end)

        test.it("keeps a declared delivery retry delay over the legacy one", function()
            local installed = install_ok(declaration({ trigger = { v = 2, source = "app.fixture:records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all",
                delivery = { retry_after_ms = 1500 } } })) :: Map
            store_legacy(installed.id)
            local entry = upgraded_entry(run_upgrade(), installed.id)
            test.not_nil(entry)
            test.is_nil((entry :: Map).retry_after_ms)
            test.eq((entry :: Map).superseded_retry_after_ms, LEGACY_RETRY_MS)
            local stored = portable(installed.id)
            test.eq(stored.trigger.delivery.retry_after_ms, 1500)
            test.is_nil(stored.trigger.poll)
            local main = read_drive(installed.id, "main") :: Map
            test.eq(main.applied.policy.delivery.retry_after_ms, 1500)
            test.eq(main.action.delivery.retry_after_ms, 1500)
        end)

        test.it("leaves a reconfigure that lands during the upgrade in place and upgrades from it next", function()
            local installed = install_ok(declaration({ title = "Before the edit" })) :: Map
            store_legacy(installed.id)
            local before = versions(installed.id)
            local edited = false
            local real = component_lib
            local component: Map = {}
            for name, value in pairs(real :: Map) do component[name] = value end
            component.get_private_context = function(id: string): (any, any)
                local context, context_err = real.get_private_context(id)
                if id == installed.id and not edited then
                    edited = true
                    local applied, apply_err = exec:call(MANAGE, { action = "reconfigure", id = installed.id,
                        input = declaration({ title = "Edited by the owner" }) })
                    test.is_nil(apply_err, tostring(apply_err))
                    test.is_true((applied :: Map).success)
                end
                return context, context_err
            end
            local engine = upgrade_engine.new({ component = component })
            local report, err = engine.upgrade_declarations("kickside.sync:sync")
            test.is_nil(err, tostring(err))
            test.is_true(edited)
            test.is_nil(upgraded_entry(report :: Map, installed.id))
            local refused = refused_entry(report :: Map, installed.id)
            test.not_nil(refused, "the upgrade over a moved baseline is refused")
            test.contains(tostring((refused :: Map).error), "baseline")
            local after = versions(installed.id)
            test.eq(after.command, before.command + 1)
            test.eq(after.fence, before.fence + 1)
            local stored = portable(installed.id)
            test.eq(stored.title, "Edited by the owner")
            test.eq((read_drive(installed.id, "main") :: Map).applied.declaration.title, "Edited by the owner")

            local next_run = run_upgrade()
            test.is_nil(upgraded_entry(next_run, installed.id))
            test.is_nil(refused_entry(next_run, installed.id))
            test.eq(portable(installed.id).title, "Edited by the owner")
            test.eq(versions(installed.id).command, after.command)
        end)

        test.it("upgrades on a later run once a refused subject's grant is restored", function()
            local installed = install_ok(declaration()) :: Map
            store_legacy(installed.id)
            local grants = query("SELECT * FROM kickside_component_access WHERE component_id = $1 AND subject_id = $2",
                { installed.id, owner_id })
            test.is_true(#grants > 0, "the installing owner holds a grant on its sync")
            execute("DELETE FROM kickside_component_access WHERE component_id = $1 AND subject_id = $2", { installed.id, owner_id })
            local before = versions(installed.id)
            local refused_report = run_upgrade()
            test.is_nil(upgraded_entry(refused_report, installed.id))
            test.not_nil(refused_entry(refused_report, installed.id), "the subject without its grant is refused")
            local refused_versions = versions(installed.id)
            test.eq(refused_versions.fence, before.fence)
            test.eq(refused_versions.command, before.command + 1)
            test.not_nil(stored_declaration(installed.id).trigger.poll.delivery)

            for _, grant in ipairs(grants) do
                local columns: { string } = {}
                local marks: { string } = {}
                local values: { any } = {}
                for column, value in pairs(grant) do
                    columns[#columns + 1] = column
                    values[#values + 1] = value
                    marks[#marks + 1] = "$" .. tostring(#values)
                end
                execute("INSERT INTO kickside_component_access (" .. table.concat(columns, ",") .. ") VALUES ("
                    .. table.concat(marks, ",") .. ")", values)
            end
            local restored = upgraded_entry(run_upgrade(), installed.id)
            test.not_nil(restored, "the restored subject's sync is upgraded")
            local stored = stored_declaration(installed.id)
            test.is_nil(stored.trigger.poll)
            test.eq(stored.trigger.delivery.retry_after_ms, LEGACY_RETRY_MS)
            local after = versions(installed.id)
            test.eq(after.command, before.command + 2, "the refused attempt and the upgrade each take a generation")
            test.eq(after.fence, after.command)
        end)
    end)

    test.describe("kickside.sync generic controls", function()
        test.it("pauses and resumes every drive through the engine", function()
            local installed = install_ok(declaration({ trigger = { v = 2, source = "app.fixture:keyed_records",
                schedule = { type = "interval", expression = "1h" }, backfill = "all" }, reconcile = true })) :: Map
            test.is_true(manage({ action = "pause", id = installed.id }).success)
            test.eq((read_drive(installed.id, "main") :: Map).phase, drive.PHASE.PAUSED)
            test.eq((read_drive(installed.id, "reconcile") :: Map).phase, drive.PHASE.PAUSED)
            test.is_true(manage({ action = "resume", id = installed.id }).success)
            test.eq((read_drive(installed.id, "main") :: Map).enabled, true)
            test.eq((read_drive(installed.id, "reconcile") :: Map).enabled, true)
        end)
    end)

    test.describe("kickside.sync:pass-through requirements", function()
        local SOURCE = { id = "ns:records", output_schema = { type = "object", properties = { title = { type = "string" } } } }
        local SINK = {
            id = "ns:store",
            input_schema = { type = "object", required = { "content" }, properties = { content = { type = "string" } } },
            config_schema = { content = { type = "string", supplies = "content" } },
        }

        test.it("refuses a pass-through whose items cannot carry what the destination requires", function()
            test.contains(tostring(sync.passthrough_gap(SOURCE, SINK, { kind = "none" }, {})), "content")
        end)

        test.it("accepts it once the destination configuration supplies the field", function()
            test.is_nil(sync.passthrough_gap(SOURCE, SINK, { kind = "none" }, { content = "Uploaded" }))
        end)

        test.it("accepts a source that carries the field, a mapping transform, and an undeclared source face", function()
            local carrying = { id = "ns:records", output_schema = { type = "object", properties = { content = { type = "string" } } } }
            test.is_nil(sync.passthrough_gap(carrying, SINK, { kind = "none" }, {}))
            test.is_nil(sync.passthrough_gap(SOURCE, SINK, { kind = "expr", expr = "{ content: payload.title }" }, {}))
            test.is_nil(sync.passthrough_gap({ id = "ns:records" }, SINK, { kind = "none" }, {}))
        end)
    end)

    test.describe("kickside.sync:when label", function()
        test.it("reads an events source as what it waits for", function()
            test.eq(sync.when_label({ v = 2, source = "kickside.uploads:upload_completed" }, "Upload Completed"), "On upload completed")
        end)

        test.it("reads a cadence in words", function()
            for _, case in ipairs({
                { "interval", "15m", "Every 15 min" },
                { "ticker", "1h", "Every 1 hour" },
                { "interval", "2h", "Every 2 hours" },
                { "interval", "30s", "Every 30 sec" },
                { "interval", "1d", "Every 1 day" },
                { "cron", "0 9 * * *", "On schedule (0 9 * * *)" },
            }) do
                local label = sync.when_label({ v = 2, source = "ns:records", schedule = { type = case[1], expression = case[2] } }, "Records")
                test.eq(label, case[3], case[1] .. " " .. case[2])
            end
        end)
    end)
  end)
end

return test.run_cases(define_tests)
