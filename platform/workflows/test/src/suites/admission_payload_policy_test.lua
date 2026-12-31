local test = require("test")
local uuid = require("uuid")
local json = require("json")
local registry = require("registry")
local security = require("security")
local funcs = require("funcs")
local admission = require("admission")
local store = require("store")
local policy_config = require("policy_config")
local run_time = require("run_time")
local launch_budget = require("launch_budget")
local runs_debug = require("runs_debug")
local wait_answers = require("wait_answers")

local function fake_stamp(wall_ns: number, monotonic_ns: number): any
    local stamp: any = { wall_ns = wall_ns, monotonic_ns = monotonic_ns }
    function stamp:add(delta_ns: number): any
        return fake_stamp(self.wall_ns + delta_ns, self.monotonic_ns + delta_ns)
    end
    function stamp:sub(other: any): any
        local elapsed_ns = self.monotonic_ns - other.monotonic_ns
        return { nanoseconds = function(): number return elapsed_ns end }
    end
    return stamp
end

local function define_tests()
    test.describe("workflow run creation payload policy", function()
        test.it("refuses an over-limit payload before inserting a run", function()
            local run_id, dataflow_id = uuid.v4(), uuid.v4()
            local payload, encode_err = json.encode({
                version = 1,
                input = { oversized = string.rep("x", 1048576) },
                commands = {},
                options = { dataflow_id = dataflow_id, metadata = { run_id = run_id } },
                start_options = {},
            })
            test.is_nil(encode_err)
            test.is_true(#payload > 1048576)
            local row, admission_err = admission.reserve({
                run_id = run_id, dataflow_id = dataflow_id, workflow_id = uuid.v4(),
                version = 1, trigger_kind = "manual", origin = "published",
                execution_identity_json = "fixture-identity",
                creation_payload_json = payload,
            })
            test.is_nil(row)
            test.is_true(errors.is(admission_err, errors.INVALID), tostring(admission_err))
            test.contains(tostring(admission_err), "creation payload")
            local db, open_err = store.open_db()
            test.is_nil(open_err)
            local rows, query_err = db:query("SELECT run_id FROM workflow_runs WHERE run_id=$1", { run_id })
            db:release()
            test.is_nil(query_err)
            test.eq(#rows, 0)
            local policy, policy_err = registry.get("kickside.workflows:policy")
            test.is_nil(policy_err)
            test.eq(policy.meta.limits.creation_payload_bytes, 1048576)
            test.eq(policy.meta.limits.max_inflight_runs, 25)
            test.eq(policy.meta.limits.document_bytes, 262144)
            test.eq(policy.meta.limits.command_bytes, 65536)
            test.eq(policy.meta.launch.admission_timeout, "5m")
            test.eq(policy.meta.launch.completion_check.initial, "30s")
            test.eq(policy.meta.launch.completion_check.max, "5m")
            test.eq(policy.meta.launch.completion_check.batch, 100)
            test.eq(policy.meta.retention.runs, "3d")
            test.eq(policy.meta.retention.max_runs_per_workflow, 200)
            test.eq(policy.meta.retention.count_cap_min_age, "15m")
            local duplicate_policy = registry.get("kickside.workflows.runs:retention_policy")
            test.is_nil(duplicate_policy)

            local settings, settings_err = policy_config.policy()
            test.is_nil(settings_err)
            test.eq(settings.creation_payload_bytes, 1048576)
            test.eq(settings.max_inflight_runs, 25)
            test.eq(settings.document_bytes, 262144)
            test.eq(settings.command_bytes, 65536)
            test.eq(settings.admission_timeout_ms, 300000)
            local wall_now, monotonic_now = 7000000000, 1000000
            local fake_clock = { now = function(): any return fake_stamp(wall_now, monotonic_now) end }
            local deadline = launch_budget.deadline(fake_clock.now(), settings.admission_timeout_ms)
            test.eq(deadline.monotonic_ns, 300001000000)
            test.is_false(launch_budget.expired(fake_stamp(wall_now, 300000999999), deadline))
            test.is_true(launch_budget.expired(fake_stamp(wall_now, 300001000000), deadline))
            local calls = 0
            local admitted, _, expired = launch_budget.invoke(fake_clock, deadline, function(): (any, nil)
                calls = calls + 1
                monotonic_now = deadline.monotonic_ns
                return { state = "activated" }, nil
            end)
            test.is_true(expired)
            test.is_nil(admitted)
            test.eq(calls, 1)
            local _, _, already_expired = launch_budget.invoke(fake_clock, deadline, function(): (any, nil)
                calls = calls + 1
                return { state = "activated" }, nil
            end)
            test.is_true(already_expired)
            test.eq(calls, 1)

            monotonic_now = 5000000000
            wall_now = 1000000
            local adjusted_deadline = launch_budget.deadline(fake_clock.now(), 1000)
            wall_now = wall_now + 1000000000000
            monotonic_now = monotonic_now + 999000000
            test.is_false(launch_budget.expired(fake_clock.now(), adjusted_deadline),
                "a forward wall-clock adjustment expired the admission budget")
            wall_now = wall_now - 2000000000000
            monotonic_now = monotonic_now + 1000000
            test.is_true(launch_budget.expired(fake_clock.now(), adjusted_deadline),
                "a backward wall-clock adjustment extended the admission budget")
            test.eq(settings.completion_batch, 100)
            test.eq(settings.retention_runs_days, 3)
            test.eq(settings.retention_runs_ms, 3 * 24 * 60 * 60 * 1000)
            test.eq(settings.retention_max_runs_per_workflow, 200)
            test.eq(settings.retention_count_cap_min_age_ms, 15 * 60 * 1000)

            test.is_true(policy_config.editable("retention.runs"))
            test.is_true(policy_config.editable("retention.max_runs_per_workflow"))
            test.is_true(policy_config.editable("retention.count_cap_min_age"))
            test.is_false(policy_config.editable("limits.max_inflight_runs"))
            local overridden, override_err = policy_config.runtime({
                ["retention.runs"] = "7d",
                ["retention.max_runs_per_workflow"] = 50,
                ["retention.count_cap_min_age"] = "30m",
            })
            test.is_nil(override_err, tostring(override_err))
            test.eq(overridden.retention_runs_days, 7)
            test.eq(overridden.retention_max_runs_per_workflow, 50)
            test.eq(overridden.retention_count_cap_min_age_ms, 30 * 60 * 1000)
            local disabled_cap, disabled_err = policy_config.runtime({ ["retention.max_runs_per_workflow"] = 0 })
            test.is_nil(disabled_err, tostring(disabled_err))
            test.eq(disabled_cap.retention_max_runs_per_workflow, 0)
            for _, bad_override in ipairs({
                { ["retention.runs"] = "0d" },
                { ["retention.runs"] = "12h" },
                { ["retention.max_runs_per_workflow"] = -1 },
                { ["retention.max_runs_per_workflow"] = 100001 },
                { ["retention.count_cap_min_age"] = "30s" },
                { ["retention.count_cap_min_age"] = "48h" },
                { ["limits.max_inflight_runs"] = 5 },
            }) do
                local rejected, rej_err = policy_config.runtime(bad_override)
                test.is_nil(rejected)
                test.not_nil(rej_err)
            end
            local block = assert(registry.get("kickside.workflows.policy.settings:block"))
            test.eq(block.data.namespace, "kickside.workflows")
            local runs_def = assert(registry.get("kickside.workflows.policy.settings:retention_runs"))
            test.eq(runs_def.data.default, "3d")
            test.eq(runs_def.data.confirm_decrease, true)
            local cap_def = assert(registry.get("kickside.workflows.policy.settings:retention_max_runs_per_workflow"))
            test.eq(cap_def.data.default, 200)
            local grace_def = assert(registry.get("kickside.workflows.policy.settings:retention_count_cap_min_age"))
            test.eq(grace_def.data.default, "15m")

            local admission_entry = registry.get("kickside.workflows.runs:admission")
            local has_time_module = false
            for _, name in ipairs(admission_entry.modules or {}) do
                if name == "time" then has_time_module = true end
            end
            test.is_false(has_time_module, "production admission must not depend on the test race delay clock")
            test.eq(policy_config.next_completion_delay(settings, 0), 30000)
            test.eq(policy_config.next_completion_delay(settings, 30000), 60000)
            test.eq(policy_config.next_completion_delay(settings, 90000), 120000)
            test.eq(policy_config.next_completion_delay(settings, 450000), 300000)
            test.eq(run_time.duration_ms("2026-01-01T00:00:00.000Z", "2026-01-01T00:00:01.250Z"), 1250)
            test.is_nil(run_time.duration_ms("invalid", "2026-01-01T00:00:01.250Z"))
            test.is_nil(run_time.duration_ms(nil, "2026-01-01T00:00:01.250Z"))
            test.is_nil(run_time.duration_ms("2026-01-01T00:00:01.250Z", nil))
            test.eq(run_time.duration_ms("2026-01-01T00:00:02.000Z", "2026-01-01T00:00:01.250Z"), 0)
        end)

        test.it("fails closed on PERMISSION_DENIED for Settings overrides and succeeds when settings_overrides_call is attached", function()
            local actor = assert(security.new_actor("policy-probe-actor", {}))
            local reg_only = assert(security.policy("app:workflows_policy_registry_only"))
            local denied_scope = assert(security.new_scope({ reg_only }))

            local res, err = funcs.new():with_actor(actor):with_scope(denied_scope)
                :call("app:workflows_policy_probe")
            test.is_nil(res, "unauthorized caller must not silently fall back to default policy")
            test.not_nil(err, "unauthorized caller must fail closed with PERMISSION_DENIED")
            test.is_true(errors.is(err, errors.PERMISSION_DENIED),
                "expected PERMISSION_DENIED, got: " .. tostring(err))

            local overrides_pol = assert(security.policy("kickside.workflows.policy:settings_overrides_call"))
            local allowed_scope = assert(security.new_scope({ reg_only, overrides_pol }))
            local allowed_res, allowed_err = funcs.new():with_actor(actor):with_scope(allowed_scope)
                :call("app:workflows_policy_probe")
            test.is_nil(allowed_err, tostring(allowed_err))
            test.not_nil(allowed_res)
            test.eq((allowed_res :: any).retention_runs_days, 3)
        end)

        test.it("makes retried node input_at deterministic, tolerates NOT_FOUND/PERMISSION_DENIED wait arms, and propagates unexpected registry errors", function()
            local function make_debug_fixture(data_rows: { any }, node_rows: { any }, reg_override: any?): any
                local M: { [string]: any } = {}
                local priv = {
                    registry = reg_override,
                    read_run = function(_wf: any, _rid: any): (any, any, boolean)
                        return {
                            run_id = "run-1",
                            workflow_id = "wf-1",
                            dataflow_id = "df-1",
                            status = "completed",
                            started_at = "2026-01-01T00:00:00Z",
                            finished_at = "2026-01-01T00:00:20Z",
                        }, nil, true
                    end,
                    dataflow_get = function(_id: string): (any, any)
                        return { dataflow_id = "df-1", status = "completed", metadata = {}, actor_id = assert(security.actor()):id() }, nil
                    end,
                    apply_live_status = function(_run: any, _flow: any): () end,
                    decode_json = function(s: string): (any, any) return json.decode(s) end,
                    node_reader = function(): any
                        return {
                            with_dataflow = function(_id: string): (any, any)
                                return {
                                    fetch_options = function(_self: any, _opts: any): any
                                        return { all = function(): (any, any) return node_rows, nil end }
                                    end,
                                }, nil
                            end,
                        }
                    end,
                    data_reader = function(): any
                        return {
                            with_dataflow = function(_id: string): any
                                return {
                                    fetch_options = function(_self: any, _opts: any): any
                                        return {
                                            order_by = function(_self2: any, _col: string, _dir: string): any
                                                return { all = function(): (any, any) return data_rows, nil end }
                                            end,
                                        }
                                    end,
                                }
                            end,
                        }
                    end,
                }
                runs_debug.attach(M, priv)
                return M
            end

            local node_row = {
                node_id = "eng-1",
                type = "func",
                status = "completed",
                created_at = "2026-01-01T00:00:00Z",
                updated_at = "2026-01-01T00:00:12Z",
                metadata = { def_node_id = "step-a", title = "Step A" },
                config = {},
            }
            local asc_data = {
                { type = "node.input", node_id = "eng-1", created_at = "2026-01-01T00:00:01Z" },
                { type = "node.input", node_id = "eng-1", created_at = "2026-01-01T00:00:01.500Z" },
            }
            local desc_data = {
                { type = "node.input", node_id = "eng-1", created_at = "2026-01-01T00:00:01.500Z" },
                { type = "node.input", node_id = "eng-1", created_at = "2026-01-01T00:00:01Z" },
            }
            local detail_asc, err_asc = make_debug_fixture(asc_data, { node_row }).debug_detail("wf-1", "run-1")
            test.is_nil(err_asc, tostring(err_asc))
            test.eq((detail_asc :: any).nodes[1].started_at, "2026-01-01T00:00:01.500Z",
                "fractional seconds must compare as parsed instants, not raw strings where 'Z' > '.'")

            local detail_desc, err_desc = make_debug_fixture(desc_data, { node_row }).debug_detail("wf-1", "run-1")
            test.is_nil(err_desc, tostring(err_desc))
            test.eq((detail_desc :: any).nodes[1].started_at, "2026-01-01T00:00:01.500Z")

            -- Differing timezone offsets: 2026-01-01T01:00:00+02:00 is 2025-12-31T23:00:00Z (earlier than 2026-01-01T00:00:00Z).
            local tz_asc = {
                { type = "node.input", node_id = "eng-1", created_at = "2026-01-01T01:00:00+02:00" },
                { type = "node.input", node_id = "eng-1", created_at = "2026-01-01T00:00:00Z" },
            }
            local tz_desc = {
                { type = "node.input", node_id = "eng-1", created_at = "2026-01-01T00:00:00Z" },
                { type = "node.input", node_id = "eng-1", created_at = "2026-01-01T01:00:00+02:00" },
            }
            local detail_tz1, err_tz1 = make_debug_fixture(tz_asc, { node_row }).debug_detail("wf-1", "run-1")
            test.is_nil(err_tz1, tostring(err_tz1))
            test.eq((detail_tz1 :: any).nodes[1].started_at, "2026-01-01T00:00:00Z")

            local detail_tz2, err_tz2 = make_debug_fixture(tz_desc, { node_row }).debug_detail("wf-1", "run-1")
            test.is_nil(err_tz2, tostring(err_tz2))
            test.eq((detail_tz2 :: any).nodes[1].started_at, "2026-01-01T00:00:00Z")

            -- Missing arm (NOT_FOUND) yields nil answer_route without failing debug_detail.
            local missing_arm_node = {
                node_id = "eng-wait",
                type = "kickside.blocks:await",
                status = "waiting",
                created_at = "2026-01-01T00:00:00Z",
                updated_at = "2026-01-01T00:00:05Z",
                metadata = { def_node_id = "wait-a", title = "Wait A" },
                config = { arm_id = "nonexistent.ns:missing_arm", signal_id = "sig-1" },
            }
            local detail_missing, err_missing = make_debug_fixture({}, { missing_arm_node }).debug_detail("wf-1", "run-1")
            test.is_nil(err_missing, tostring(err_missing))
            test.is_nil((detail_missing :: any).nodes[1].answer_route)

            -- Restricted-namespace wait arm (PERMISSION_DENIED) tolerates nil answer_route
            -- consistently with wait_answers.ended_by_person instead of crashing debug_detail.
            local actor = assert(security.new_actor("debug-route-probe-actor", {}))
            local retention_only = assert(security.policy("app:workflows_debug_retention_only"))
            local restricted_scope = assert(security.new_scope({ retention_only }))
            local probe_res, probe_err = funcs.new():with_actor(actor):with_scope(restricted_scope)
                :call("app:workflows_debug_route_probe", { arm_id = "kickside.workflows:policy" })
            test.is_nil(probe_err, tostring(probe_err))
            test.not_nil(probe_res)
            test.is_nil((probe_res :: any).nodes[1].answer_route)

            -- Unexpected registry errors (e.g. UNAVAILABLE / INTERNAL) MUST propagate out of
            -- both wait_answers.route_for_node and runs_debug.debug_detail instead of being swallowed.
            local unavailable_reg = {
                get = function(_id: string): (nil, error)
                    return nil, errors.new({ kind = errors.UNAVAILABLE, message = "registry temporarily unavailable" })
                end,
            }
            local route_unavail, err_unavail = wait_answers.route_for_node(missing_arm_node, "df-1", unavailable_reg)
            test.is_nil(route_unavail)
            test.not_nil(err_unavail)
            test.is_true(errors.is(err_unavail, errors.UNAVAILABLE),
                "route_for_node must propagate UNAVAILABLE registry errors, got: " .. tostring(err_unavail))

            -- A step carries its answer route once the engine marks it waiting; its arm still
            -- opens the place it is answered at while it is running.
            local answered_at = {
                get = function(_id: string): (any, any)
                    return { meta = { answer_route = "/answers/{dataflow_id}/{signal_id}" } }, nil
                end,
            }
            for _, expected in ipairs({ { status = "pending" }, { status = "running" },
                { status = "waiting", route = "/answers/df-1/sig-1" }, { status = "completed" } }) do
                local wait_node = { node_id = "eng-wait", type = "kickside.blocks:await", status = expected.status,
                    metadata = { def_node_id = "wait-a" }, config = missing_arm_node.config }
                local route, route_err = wait_answers.route_for_node(wait_node, "df-1", answered_at)
                test.is_nil(route_err, tostring(route_err))
                test.eq(route, expected.route, expected.status)
                local detail, detail_err = make_debug_fixture({}, { wait_node }, answered_at).debug_detail("wf-1", "run-1")
                test.is_nil(detail_err, tostring(detail_err))
                test.eq((detail :: any).nodes[1].status, expected.status)
                test.eq((detail :: any).nodes[1].answer_route, expected.route, expected.status)
            end

            local internal_reg = {
                get = function(_id: string): (nil, error)
                    return nil, errors.new({ kind = errors.INTERNAL, message = "registry internal failure" })
                end,
            }
            local detail_internal, err_internal = make_debug_fixture({}, { missing_arm_node }, internal_reg)
                .debug_detail("wf-1", "run-1")
            test.is_nil(detail_internal)
            test.not_nil(err_internal)
            test.is_true(errors.is(err_internal, errors.INTERNAL),
                "debug_detail must propagate INTERNAL registry errors, got: " .. tostring(err_internal))
        end)
    end)
end

local runner = test.run_cases(define_tests)

local function policy_probe(): (any?, error?)
    return policy_config.policy()
end

local function debug_route_probe(args: any): (any?, error?)
    local arm_id = type(args) == "table" and tostring(args.arm_id or "") or ""
    local M: { [string]: any } = {}
    local priv = {
        read_run = function(_wf: any, _rid: any): (any, any, boolean)
            return {
                run_id = "run-1",
                workflow_id = "wf-1",
                dataflow_id = "df-1",
                status = "running",
                started_at = "2026-01-01T00:00:00Z",
            }, nil, true
        end,
        dataflow_get = function(_id: string): (any, any)
            return { dataflow_id = "df-1", status = "running", metadata = {}, actor_id = assert(security.actor()):id() }, nil
        end,
        apply_live_status = function(_run: any, _flow: any): () end,
        decode_json = function(s: string): (any, any) return json.decode(s) end,
        node_reader = function(): any
            return {
                with_dataflow = function(_id: string): (any, any)
                    return {
                        fetch_options = function(_self: any, _opts: any): any
                            return {
                                all = function(): (any, any)
                                    return {
                                        {
                                            node_id = "eng-wait",
                                            type = "kickside.blocks:await",
                                            status = "waiting",
                                            created_at = "2026-01-01T00:00:00Z",
                                            updated_at = "2026-01-01T00:00:05Z",
                                            metadata = { def_node_id = "wait-a", title = "Wait A" },
                                            config = { arm_id = arm_id, signal_id = "sig-1" },
                                        },
                                    }, nil
                                end,
                            }
                        end,
                    }, nil
                end,
            }
        end,
        data_reader = function(): any
            return {
                with_dataflow = function(_id: string): any
                    return {
                        fetch_options = function(_self: any, _opts: any): any
                            return {
                                order_by = function(_self2: any, _col: string, _dir: string): any
                                    return { all = function(): (any, any) return {}, nil end }
                                end,
                            }
                        end,
                    }
                end,
            }
        end,
    }
    runs_debug.attach(M, priv)
    return M.debug_detail("wf-1", "run-1")
end

return {
    run = runner,
    policy_probe = policy_probe,
    debug_route_probe = debug_route_probe,
}
