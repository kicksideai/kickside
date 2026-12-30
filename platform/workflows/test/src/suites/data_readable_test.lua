-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- End-to-end and unit tests for kickside.workflows.data:readable
-- implementing kickside.data:readable over published Workflow outputs.

local test = require("test")
local security = require("security")
local funcs = require("funcs")
local uuid = require("uuid")
local schema_extract = require("schema_extract")
local query_engine = require("query_engine")
local readable = require("readable")

type Map = { [string]: any }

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

local function define_tests()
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

            -- 7. Grouped aggregate + filtered aggregate + derived ratio + order_by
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

            -- 10. Stranger gets empty list & not_found on describe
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
                    { expr = { fn = "add", args = { { col = "passed" }, { value = 1 } } } },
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

        test.it("lists every page, reads the latest runs of a page in one query, and reports store errors", function()
            -- One run lookup per page, one output read per workflow with a completed run.
            local list_calls = 0
            local sql_queries = 0
            local output_reads = 0
            local paged_readable = readable.new({
                security_actor = function() return { id = function() return "u-perf" end } end,
                workflow_repo = {
                    ACCESS = { READ = 1 },
                    require_access = function() return nil end,
                    list = function(opts: Map)
                        list_calls = list_calls + 1
                        test.eq(opts.include_runs, false)
                        local rows: { Map } = {}
                        for i = 1, 5 do
                            local wid = string.format("wf-p%d-%d", list_calls, i)
                            rows[i] = {
                                id = wid,
                                title = "Untyped " .. wid,
                                published_interface = { output_schema = { type = "object" } },
                            }
                        end
                        local offset = tonumber(opts.offset) or 0
                        return rows, nil, offset < 200 and offset + 100 or nil
                    end,
                },
                store = {
                    open_db = function()
                        return {
                            query = function(_self: any, sql_text: string)
                                sql_queries = sql_queries + 1
                                test.not_nil((sql_text:find("ROW_NUMBER()", 1, true)))
                                return {
                                    { run_id = "r1", workflow_id = "wf-p1-1", version = 1, dataflow_id = "df-1", status = "completed" },
                                    { run_id = "r2", workflow_id = "wf-p1-2", version = 1, dataflow_id = "df-2", status = "completed" },
                                    { run_id = "r3", workflow_id = "wf-p1-3", version = 1, dataflow_id = "df-3", status = "completed" },
                                }, nil
                            end,
                            release = function() end,
                        }, nil
                    end,
                },
                data_reader = {
                    with_dataflow = function(df_id: string)
                        output_reads = output_reads + 1
                        local chain: Map = {}
                        function chain:with_data_types() return self end
                        function chain:fetch_options() return self end
                        function chain:order_by() return self end
                        function chain:all()
                            return { { key = "result", content = { metrics = { { k = df_id, v = 1 } } } } }, nil
                        end
                        return chain, nil
                    end,
                },
            })

            local res = paged_readable.list({})
            test.is_true(res.success)
            test.eq(list_calls, 3)
            test.eq(sql_queries, 3)
            test.eq(output_reads, 3)

            -- A failed run lookup is the answer of the listing.
            local db_fail_readable = readable.new({
                security_actor = function() return { id = function() return "u-err" end } end,
                workflow_repo = {
                    ACCESS = { READ = 1 },
                    list = function()
                        return { { id = "wf-untyped", title = "Untyped", published_interface = {} } }, nil, nil
                    end,
                },
                store = {
                    open_db = function() return nil, "db connection pool exhausted" end,
                },
            })
            local db_err_res = db_fail_readable.list({})
            test.is_false(db_err_res.success)
            test.eq(db_err_res.error.code, "provider_unavailable")
            test.contains(db_err_res.error.message, "db connection pool exhausted")

            -- A failed output read is the answer of the listing.
            local df_fail_readable = readable.new({
                security_actor = function() return { id = function() return "u-err2" end } end,
                workflow_repo = {
                    ACCESS = { READ = 1 },
                    list = function()
                        return { { id = "wf-untyped", title = "Untyped", published_interface = {} } }, nil, nil
                    end,
                },
                store = {
                    open_db = function()
                        return {
                            query = function()
                                return { { run_id = "r1", workflow_id = "wf-untyped", version = 1, dataflow_id = "df-broken", status = "completed" } }, nil
                            end,
                            release = function() end,
                        }, nil
                    end,
                },
                data_reader = {
                    with_dataflow = function() return nil, "dataflow store unavailable" end,
                },
            })
            local df_err_res = df_fail_readable.list({})
            test.is_false(df_err_res.success)
            test.eq(df_err_res.error.code, "provider_unavailable")
            test.contains(df_err_res.error.message, "dataflow store unavailable")
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return {
    run = function(options: any): any return run_cases(options) end,
}
