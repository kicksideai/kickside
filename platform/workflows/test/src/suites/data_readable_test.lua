-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- End-to-end and unit tests for kickside.workflows.data:readable
-- implementing kickside.data:readable over published Workflow outputs.

local test = require("test")
local contract = require("contract")
local security = require("security")
local funcs = require("funcs")
local json = require("json")
local uuid = require("uuid")

type Map = { [string]: any }

local SNAPSHOT_OUTPUT_SCHEMA: Map = {
    type = "object",
    properties = {
        generated_at = { type = "string", format = "date-time" },
        summary = {
            type = "object",
            title = "KPI Summary",
            description = "Top-level quality metrics",
            required = { "total_runs", "pass_rate", "open_failures" },
            properties = {
                total_runs = { type = "integer" },
                pass_rate = { type = "number" },
                open_failures = { type = "integer" },
            },
        },
        by_area = {
            type = "array",
            title = "By Area",
            items = {
                type = "object",
                required = { "area", "passed", "failed", "pass_rate" },
                properties = {
                    area = { type = "string" },
                    passed = { type = "integer" },
                    failed = { type = "integer" },
                    pass_rate = { type = "number" },
                },
            },
        },
        recent_runs = {
            type = "array",
            title = "Recent Runs",
            items = {
                type = "object",
                required = { "id", "area", "status", "duration_ms", "started_at" },
                properties = {
                    id = { type = "string" },
                    area = { type = "string" },
                    status = { type = "string" },
                    duration_ms = { type = "integer" },
                    started_at = { type = "string", format = "date-time" },
                    note = { type = "string" },
                },
            },
        },
    },
}

local function snapshot_block(_input: any): Map
    return {
        generated_at = "2026-12-23T12:00:00Z",
        summary = {
            total_runs = 42,
            pass_rate = 95.2,
            open_failures = 2,
        },
        by_area = {
            { area = "Auth", passed = 20, failed = 1, pass_rate = 95.2 },
            { area = "Billing", passed = 15, failed = 0, pass_rate = 100.0 },
            { area = "Workflows", passed = 5, failed = 1, pass_rate = 83.3 },
        },
        recent_runs = {
            { id = "run-a", area = "Auth", status = "passed", duration_ms = 1200, started_at = "2026-12-21T10:00:00Z", note = "nightly ok" },
            { id = "run-b", area = "Auth", status = "failed", duration_ms = 2400, started_at = "2026-12-22T14:30:00Z", note = "Timeout on login" },
            { id = "run-c", area = "Billing", status = "passed", duration_ms = 900, started_at = "2026-12-23T09:15:00Z" },
            { id = "run-d", area = "Workflows", status = "failed", duration_ms = 3100, started_at = "2026-12-23T11:45:00Z", note = "Retry exhausted" },
        },
    }
end

local function suite_scope(): any
    local policy, policy_err = security.policy("app:workflows_suite_policy")
    if policy_err or not policy then error("suite policy: " .. tostring(policy_err)) end
    local scope, scope_err = security.new_scope({ policy })
    if scope_err or not scope then error("suite scope: " .. tostring(scope_err)) end
    return scope
end

local function call_as(actor_id: string, args: Map): (any?, any?)
    local actor, actor_err = security.new_actor(actor_id, {})
    if actor_err or not actor then return nil, actor_err end
    return funcs.new()
        :with_actor(actor)
        :with_scope(suite_scope())
        :call("app:data_readable_actor_seam", args)
end

local function actor_seam(args: Map): Map
    local op = tostring(args.op or "")
    local repo = require("workflow_repo")
    local workflow = require("workflow")
    local version_publish = require("version_publish")
    local version_read = require("version_read")
    local store = require("store")
    local dataflow = require("dataflow")
    local admission = require("admission")
    local compiler = require("compiler")

    if op == "discover" then
        local impls, err = contract.find_implementations("kickside.data:readable")
        return { ok = err == nil, impls = impls, err = err and tostring(err) or nil }
    elseif op == "create_and_publish" then
        local created, cerr = repo.create(args.title or "AQA Health Snapshot")
        if cerr or not created then return { ok = false, err = tostring(cerr) } end
        local wid = tostring(created.id)
        local commands: { Map } = {
            { type = "node.add", body = { id = "start", kind = "start", title = "Start", config = { input_schema = { type = "object" } } } },
            { type = "node.add", body = { id = "snap", kind = "block", title = "Snapshot", ref = "app:block.dashboard_snapshot" } },
            { type = "node.add", body = { id = "finish", kind = "finish", title = "Finish", config = { output_schema = args.output_schema or SNAPSHOT_OUTPUT_SCHEMA } } },
            { type = "edge.add", body = { id = "e1", source_id = "start", target_id = "snap" } },
            { type = "edge.add", body = { id = "e2", source_id = "snap", target_id = "finish" } },
        }
        local _, aerr = workflow.apply(wid, commands, security.actor():id())
        if aerr then return { ok = false, err = tostring(aerr) } end
        if args.description then
            local _, derr = repo.set_workflow_description(wid, args.description)
            if derr then return { ok = false, err = tostring(derr) } end
        end
        if args.draft_only then
            return { ok = true, id = wid }
        end
        local pub, perr = version_publish.publish(wid, security.actor():id())
        if perr or not pub or pub.ok ~= true then
            return { ok = false, err = tostring(perr or (pub and json.encode(pub.errors)) or "publish failed") }
        end
        return { ok = true, id = wid, version = pub.version }
    elseif op == "run_to_completion" then
        local wid = tostring(args.workflow_id)
        local version_num = tonumber(args.version) or 1
        local ver, verr = version_read.get(wid, version_num)
        if verr or not ver then return { ok = false, err = tostring(verr or "version missing") } end
        local run_id = uuid.v4()
        local dataflow_id = uuid.v4()
        local commands, _, remint_err = compiler.remint(ver.compiled_commands, uuid.v4, {}, {
            run_id = run_id, dataflow_id = dataflow_id, version = version_num,
            workflow_stack = { wid }, depth = 0,
        })
        if remint_err or not commands then return { ok = false, err = tostring(remint_err) } end
        local cli, cli_err = dataflow.new()
        if cli_err or not cli then return { ok = false, err = tostring(cli_err) } end
        local _, create_err = cli:create_workflow(commands, {
            dataflow_id = dataflow_id,
            type = "workflow",
            metadata = { run_id = run_id, origin = "published", flow_ref = { kind = "flow", id = wid, version = version_num } },
        })
        if create_err then return { ok = false, err = tostring(create_err) } end
        local exec_res, exec_err = cli:execute(dataflow_id, {})
        if exec_err or not exec_res or exec_res.success ~= true then
            return { ok = false, err = tostring(exec_err or "execute failed") }
        end
        local db, db_err = store.open_db()
        if db_err or not db then return { ok = false, err = tostring(db_err) } end
        local started = "2026-12-23T11:59:00Z"
        local finished = "2026-12-23T12:00:00Z"
        local _, ins_err = db:execute(
            [[INSERT INTO workflow_runs (run_id, workflow_id, version, dataflow_id, trigger_kind, origin, status, started_at, finished_at, admission_state)
              VALUES ($1, $2, $3, $4, 'manual', 'published', 'completed', $5, $6, 'admitted')]],
            { run_id, wid, version_num, dataflow_id, started, finished }
        )
        db:release()
        if ins_err then return { ok = false, err = tostring(ins_err) } end
        return { ok = true, run_id = run_id, dataflow_id = dataflow_id }
    elseif op == "grant_access" then
        local db, db_err = store.open_db()
        if db_err or not db then return { ok = false, err = tostring(db_err) } end
        local _, gerr = db:execute(
            [[INSERT INTO kickside_component_access (id, component_id, subject_id, subject_type, access_mask, granted_by, granted_at)
              VALUES ($1, $2, $3, 'user', $4, $5, '2026-12-23T12:00:00Z')]],
            { uuid.v4(), tostring(args.workflow_id), tostring(args.subject_id), tonumber(args.mask) or 1, security.actor():id() }
        )
        db:release()
        if gerr then return { ok = false, err = tostring(gerr) } end
        return { ok = true }
    elseif op == "call_readable" then
        local def, derr = contract.get("kickside.data:readable")
        if derr or not def then return { ok = false, err = tostring(derr or "contract missing") } end
        local inst, oerr = (def :: any):open("kickside.workflows.data:readable")
        if oerr or not inst then return { ok = false, err = tostring(oerr or "open failed") } end
        local method = tostring(args.method)
        local res, cerr = (inst :: any)[method](inst, args.payload or {})
        if cerr then return { ok = false, err = tostring(cerr) } end
        return { ok = true, result = res }
    end
    return { ok = false, err = "unknown op: " .. op }
end

local function define_tests()
    local schema_extract = require("schema_extract")
    local query_engine = require("query_engine")
    local readable = require("readable")

    test.describe("kickside.workflows.data:readable", function()
        test.it("discovers kickside.workflows.data:readable via contract.find_implementations", function()
            local owner = "readable-disc-" .. uuid.v4()
            local res, err = call_as(owner, { op = "discover" })
            test.is_nil(err)
            test.is_true((res :: Map).ok, tostring((res :: Map).err))
            local found = false
            for _, id in ipairs((res :: Map).impls or {}) do
                if id == "kickside.workflows.data:readable" then found = true; break end
            end
            test.is_true(found, "kickside.workflows.data:readable must be discovered")
        end)

        test.it("exposes published workflow targets, enforces ACL visibility, and runs live queries across actors", function()
            local owner = "readable-owner-" .. uuid.v4()
            local reader_user = "readable-viewer-" .. uuid.v4()
            local write_only_user = "readable-writer-" .. uuid.v4()
            local stranger = "readable-stranger-" .. uuid.v4()

            local pub = call_as(owner, {
                op = "create_and_publish",
                title = "AQA Health Snapshot",
                description = "Daily quality snapshot across test areas",
            }) :: Map
            test.is_true(pub.ok, tostring(pub.err))
            local wid = tostring(pub.id)

            local draft = call_as(owner, {
                op = "create_and_publish",
                title = "Unpublished Draft Workflow",
                draft_only = true,
            }) :: Map
            test.is_true(draft.ok, tostring(draft.err))
            local draft_id = tostring(draft.id)

            -- 1. list before any run: published root + sub-targets visible, draft excluded
            local listed = call_as(owner, { op = "call_readable", method = "list", payload = { query = "AQA Health" } }) :: Map
            test.is_true(listed.ok, tostring(listed.err))
            local lr = listed.result :: Map
            test.is_true(lr.success)
            local by_id: { [string]: Map } = {}
            for _, t in ipairs(lr.targets :: { Map }) do
                test.eq(t.loadable, false)
                by_id[tostring(t.id)] = t
            end
            test.not_nil(by_id["workflow:" .. wid])
            test.not_nil(by_id["workflow:" .. wid .. ".summary"])
            test.not_nil(by_id["workflow:" .. wid .. ".by_area"])
            test.not_nil(by_id["workflow:" .. wid .. ".recent_runs"])
            test.is_nil(by_id["workflow:" .. draft_id])

            -- 2. describe before any run: data_version == "none", declared columns intact
            local pre_desc = call_as(owner, {
                op = "call_readable", method = "describe", payload = { target = "workflow:" .. wid .. ".by_area" },
            }) :: Map
            test.is_true(pre_desc.ok, tostring(pre_desc.err))
            local pd = pre_desc.result :: Map
            test.is_true(pd.success)
            test.eq(pd.data_version, "none")
            test.eq(pd.loadable, false)
            test.eq(pd.capabilities.aggregate, true)
            test.eq(pd.capabilities.filtered_aggregates, true)
            test.eq(pd.capabilities.derived, true)
            test.eq(pd.capabilities.join, "none")
            test.eq(#(pd.columns :: { any }), 4)

            -- 3. query before any run: 0 rows, data_version == "none"
            local pre_q = call_as(owner, {
                op = "call_readable",
                method = "query",
                payload = {
                    from = { target = "workflow:" .. wid .. ".by_area" },
                    select = { { expr = { col = "area" } }, { expr = { col = "passed" } } },
                },
            }) :: Map
            test.is_true(pre_q.ok, tostring(pre_q.err))
            local pq = pre_q.result :: Map
            test.is_true(pq.success)
            test.eq(#(pq.rows :: { any }), 0)
            test.eq(pq.page.total, 0)
            test.eq(pq.data_versions["workflow:" .. wid .. ".by_area"], "none")

            -- 4. Run the real workflow through the Dataflow engine
            local ran = call_as(owner, { op = "run_to_completion", workflow_id = wid, version = pub.version }) :: Map
            test.is_true(ran.ok, tostring(ran.err))
            local run_id = tostring(ran.run_id)

            -- 5. describe after run: data_version == run_id, key detected on recent_runs
            local post_desc = call_as(owner, {
                op = "call_readable", method = "describe", payload = { target = "workflow:" .. wid .. ".recent_runs" },
            }) :: Map
            test.is_true(post_desc.ok, tostring(post_desc.err))
            local d_runs = post_desc.result :: Map
            test.is_true(d_runs.success)
            test.eq(d_runs.data_version, run_id)
            test.eq((d_runs.key :: { string })[1], "id")

            -- 6. KPI summary single-object query
            local sum_q = call_as(owner, {
                op = "call_readable",
                method = "query",
                payload = {
                    from = { target = "workflow:" .. wid .. ".summary" },
                    select = {
                        { expr = { col = "total_runs" } },
                        { expr = { col = "pass_rate" } },
                        { expr = { col = "open_failures" } },
                    },
                },
            }) :: Map
            test.is_true(sum_q.ok, tostring(sum_q.err))
            local sr = sum_q.result :: Map
            test.is_true(sr.success)
            test.eq(#(sr.rows :: { any }), 1)
            test.eq((sr.rows :: { Map })[1].total_runs, 42)
            test.eq((sr.rows :: { Map })[1].pass_rate, 95.2)
            test.eq((sr.rows :: { Map })[1].open_failures, 2)

            -- 7. Grouped aggregate + filtered aggregate + derived ratio + bucket + order_by
            local agg_q = call_as(owner, {
                op = "call_readable",
                method = "query",
                payload = {
                    from = { target = "workflow:" .. wid .. ".recent_runs" },
                    select = {
                        { expr = { col = "area" } },
                        { expr = { fn = "count" }, as = "runs" },
                        {
                            expr = {
                                fn = "count",
                                filter = { op = "eq", args = { { col = "status" }, { value = "failed" } } },
                            },
                            as = "failed_runs",
                        },
                        {
                            expr = { fn = "round", args = { { fn = "div", args = { { ref = "failed_runs" }, { ref = "runs" } } }, { value = 2 } } },
                            as = "fail_ratio",
                        },
                    },
                    group_by = { { col = "area" } },
                    order_by = { { expr = { ref = "failed_runs" }, dir = "desc" }, { expr = { col = "area" }, dir = "asc" } },
                },
            }) :: Map
            test.is_true(agg_q.ok, tostring(agg_q.err))
            local ar = agg_q.result :: Map
            test.is_true(ar.success, tostring(ar.error and ar.error.message))
            test.eq(#(ar.rows :: { any }), 3)
            test.eq((ar.rows :: { Map })[1].area, "Auth")
            test.eq((ar.rows :: { Map })[1].runs, 2)
            test.eq((ar.rows :: { Map })[1].failed_runs, 1)
            test.eq((ar.rows :: { Map })[1].fail_ratio, 0.5)
            test.eq((ar.rows :: { Map })[2].area, "Workflows")
            test.eq((ar.rows :: { Map })[2].fail_ratio, 1.0)
            test.eq((ar.rows :: { Map })[3].area, "Billing")
            test.eq((ar.rows :: { Map })[3].failed_runs, 0)

            -- 8. Bucket query on datetime column
            local bkt_q = call_as(owner, {
                op = "call_readable",
                method = "query",
                payload = {
                    from = { target = "workflow:" .. wid .. ".recent_runs" },
                    select = {
                        { expr = { fn = "bucket", args = { { col = "started_at" }, { value = "day" } } }, as = "day" },
                        { expr = { fn = "count" }, as = "runs" },
                    },
                    group_by = { { fn = "bucket", args = { { col = "started_at" }, { value = "day" } } } },
                    order_by = { { expr = { ref = "day" }, dir = "asc" } },
                },
            }) :: Map
            test.is_true(bkt_q.ok, tostring(bkt_q.err))
            local br = bkt_q.result :: Map
            test.is_true(br.success, tostring(br.error and br.error.message))
            test.eq(#(br.rows :: { any }), 3)
            test.eq((br.rows :: { Map })[1].day, "2026-12-21")
            test.eq((br.rows :: { Map })[3].day, "2026-12-23")
            test.eq((br.rows :: { Map })[3].runs, 2)

            -- 9. Keyed lookup on recent_runs
            local lk = call_as(owner, {
                op = "call_readable",
                method = "lookup",
                payload = {
                    target = "workflow:" .. wid .. ".recent_runs",
                    keys = { { id = "run-b" }, { id = "run-missing" } },
                    columns = { "area", "status" },
                },
            }) :: Map
            test.is_true(lk.ok, tostring(lk.err))
            local lkr = lk.result :: Map
            test.is_true(lkr.success)
            test.eq(#(lkr.found :: { any }), 1)
            test.eq((lkr.found :: { Map })[1].key.id, "run-b")
            test.eq((lkr.found :: { Map })[1].run_id, run_id)
            test.eq((lkr.found :: { Map })[1].columns.status, "failed")
            test.eq(#(lkr.missing :: { any }), 1)
            test.eq((lkr.missing :: { Map })[1].id, "run-missing")

            -- 10. Stranger gets empty list & not_found on describe/plan/query/lookup
            local s_list = call_as(stranger, { op = "call_readable", method = "list", payload = { query = wid } }) :: Map
            test.is_true(s_list.ok)
            test.eq(#((s_list.result :: Map).targets :: { any }), 0)

            local s_desc = call_as(stranger, { op = "call_readable", method = "describe", payload = { target = "workflow:" .. wid .. ".summary" } }) :: Map
            test.is_true(s_desc.ok)
            test.eq((s_desc.result :: Map).success, false)
            test.eq(((s_desc.result :: Map).error :: Map).code, "not_found")

            -- 11. WRITE-only grant without READ must NOT reveal the target
            local gw = call_as(owner, { op = "grant_access", workflow_id = wid, subject_id = write_only_user, mask = 2 }) :: Map
            test.is_true(gw.ok, tostring(gw.err))
            local w_desc = call_as(write_only_user, { op = "call_readable", method = "describe", payload = { target = "workflow:" .. wid .. ".summary" } }) :: Map
            test.is_true(w_desc.ok)
            test.eq((w_desc.result :: Map).success, false)
            test.eq(((w_desc.result :: Map).error :: Map).code, "not_found")

            -- 12. Second actor with READ grant CAN read Actor A's latest completed workflow output
            local gr = call_as(owner, { op = "grant_access", workflow_id = wid, subject_id = reader_user, mask = 1 }) :: Map
            test.is_true(gr.ok, tostring(gr.err))
            local r_q = call_as(reader_user, {
                op = "call_readable",
                method = "query",
                payload = {
                    from = { target = "workflow:" .. wid .. ".by_area" },
                    select = { { expr = { col = "area" } }, { expr = { col = "passed" } } },
                    where = { op = "gte", args = { { col = "passed" }, { param = "min_passed" } } },
                    params = { min_passed = 15 },
                    order_by = { { expr = { col = "passed" }, dir = "desc" } },
                },
            }) :: Map
            test.is_true(r_q.ok, tostring(r_q.err))
            local rq = r_q.result :: Map
            test.is_true(rq.success, tostring(rq.error and rq.error.message))
            test.eq(#(rq.rows :: { any }), 2)
            test.eq((rq.rows :: { Map })[1].area, "Auth")
            test.eq((rq.rows :: { Map })[2].area, "Billing")
        end)

        test.it("validates query AST thoroughly in plan and collects all problems at once", function()
            local columns = {
                { name = "area", type = "string", nullable = false },
                { name = "passed", type = "integer", nullable = false },
                { name = "started_at", type = "datetime", nullable = true },
            }
            local target: Map = {
                target = "workflow:wf-1",
                columns = columns,
                rows = {},
                key = {},
                columns_version = "cols_abc",
                data_version = "run-1",
            }

            local planned, problems = query_engine.plan({
                from = { target = "workflow:wf-1" },
                joins = { { target = "workflow:wf-2", as = "j", via = "rel" } },
                select = {
                    { expr = { col = "does_not_exist" } },
                    { expr = { fn = "add", args = { { col = "passed" }, { value = 1 } } } }, -- missing alias
                },
                where = { op = "eq", args = { { col = "passed" }, { param = "missing_p" } } },
                limit = 5000,
                render = true,
            }, target)

            test.is_nil(planned)
            test.not_nil(problems)
            local codes: { [string]: boolean } = {}
            for _, p in ipairs(problems :: { Map }) do codes[tostring(p.code)] = true end
            test.is_true(codes.unsupported_capability, "joins/render rejected")
            test.is_true(codes.unknown_column, "unknown column reported")
            test.is_true(codes.alias_required, "alias_required reported")
            test.is_true(codes.missing_param, "missing_param reported")
            test.is_true(codes.limit_exceeded, "limit_exceeded reported")
        end)

        test.it("supports text operators, pagination, distinct, case, and reports division by zero cleanly", function()
            local raw_rows = {
                { id = "1", name = "Alpha Service", env = "prod", score = 10, denom = 2 },
                { id = "2", name = "beta_api", env = "prod", score = 20, denom = 0 },
                { id = "3", name = "Gamma_API", env = "staging", score = 30, denom = 5 },
            }
            local cols = schema_extract.extract_columns(nil, raw_rows)
            local rows = schema_extract.normalize_rows(raw_rows, cols, "run-9")
            local target: Map = {
                target = "workflow:wf-text",
                columns = cols,
                rows = rows,
                key = { "id" },
                columns_version = "cols_1",
                data_version = "run-9",
            }

            -- LIKE with case-insensitive match and escaped underscore
            local p1, err1 = query_engine.plan({
                from = { target = "workflow:wf-text" },
                select = { { expr = { col = "name" } }, { expr = { fn = "lower", args = { { col = "name" } } }, as = "lname" } },
                where = { op = "like", args = { { col = "name" }, { value = "%\\_api" } } },
                order_by = { { expr = { col = "id" }, dir = "asc" } },
            }, target)
            test.is_nil(err1)
            local r1, e1 = query_engine.execute(p1 :: Map, target)
            test.is_nil(e1)
            test.eq(#((r1 :: Map).rows :: { any }), 2)
            test.eq(((r1 :: Map).rows :: { Map })[1].lname, "beta_api")
            test.eq(((r1 :: Map).rows :: { Map })[2].lname, "gamma_api")

            -- Distinct + pagination
            local p2, err2 = query_engine.plan({
                from = { target = "workflow:wf-text" },
                select = { { expr = { col = "env" } } },
                distinct = true,
                order_by = { { expr = { ref = "env" }, dir = "asc" } },
                limit = 1,
                offset = 1,
            }, target)
            test.is_nil(err2)
            local r2, e2 = query_engine.execute(p2 :: Map, target)
            test.is_nil(e2)
            test.eq(((r2 :: Map).page :: Map).total, 3)
            test.eq(((r2 :: Map).page :: Map).filtered, 2)
            test.eq(((r2 :: Map).page :: Map).returned, 1)
            test.eq(((r2 :: Map).rows :: { Map })[1].env, "staging")

            -- Division by zero fails cleanly with query_failed
            local p3, err3 = query_engine.plan({
                from = { target = "workflow:wf-text" },
                select = { { expr = { fn = "div", args = { { col = "score" }, { col = "denom" } } }, as = "ratio" } },
            }, target)
            test.is_nil(err3)
            local r3, e3 = query_engine.execute(p3 :: Map, target)
            test.is_nil(r3)
            test.not_nil(e3)

            -- Unkeyed lookup rejected with keys_invalid
            local unkeyed = {
                target = "workflow:wf-nokey",
                columns = cols,
                rows = rows,
                key = {},
                data_version = "run-9",
            }
            local lres, lerr = query_engine.execute_lookup({ target = "workflow:wf-nokey", keys = { { id = "1" } } }, unkeyed)
            test.is_nil(lres)
            test.eq((lerr :: Map).code, "invalid_request")
            test.eq(((lerr :: Map).details :: Map).reason, "keys_invalid")

            -- Never-run unschematized fallback column guarantees minItems >= 1
            local fallback_cols = schema_extract.extract_columns({ type = "object" }, {})
            test.eq(#fallback_cols, 1)
            test.eq(fallback_cols[1].name, "value")
            test.eq(fallback_cols[1].type, "string")

            -- Mocked readable_lib instance handles flat array Finish output cleanly
            local fake_readable = readable.new({
                security_actor = function() return { id = function() return "u1" end } end,
                workflow_repo = {
                    ACCESS = { READ = 1 },
                    require_access = function() return nil end,
                    list = function() return {}, nil, nil end,
                },
                version_read = {
                    get_source = function()
                        return { version = 1, interface = { output_schema = { type = "array" } } }, nil
                    end,
                },
                store = {
                    open_db = function()
                        return {
                            query = function(_self: any, sql_text: string)
                                if sql_text:find("workflow_runs", 1, true) then
                                    return { { run_id = "r-flat", dataflow_id = "df-flat", status = "completed" } }, nil
                                end
                                return { { description = "Flat rows" } }, nil
                            end,
                            release = function() end,
                        }, nil
                    end,
                },
                component_query = function()
                    return { { component_id = "wf-flat", meta = { title = "Flat Rows Flow" } } }, nil
                end,
                data_reader = {
                    with_dataflow = function()
                        local chain: Map = {}
                        function chain:with_data_types() return self end
                        function chain:fetch_options() return self end
                        function chain:order_by() return self end
                        function chain:all()
                            return {
                                {
                                    key = "result",
                                    content = { { k = "a", v = 10 }, { k = "b", v = 25 } },
                                },
                            }, nil
                        end
                        return chain, nil
                    end,
                },
            })
            local fq = fake_readable.query({
                from = { target = "workflow:wf-flat" },
                select = { { expr = { fn = "sum", args = { { col = "v" } } }, as = "total_v" } },
            })
            test.is_true(fq.success, tostring(fq.error and fq.error.message))
            test.eq((fq.rows :: { Map })[1].total_v, 35)
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return {
    run = function(options: any): any return run_cases(options) end,
    snapshot_block = snapshot_block,
    actor_seam = actor_seam,
}
