-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- TDD tests for Workflow Groups/Folders, strict-allowlist write-time preview_json
-- (security & XSS guarantees), and 500-workflow zero-N+1 scale benchmark.

local json = require("json")
local time = require("time")
local test = require("test")
local store = require("store")
local preview = require("store_preview")
local workflow = require("workflow")
local repo = require("workflow_repo")

local ALLOWED_KINDS = {
    trigger = true,
    agent = true,
    condition = true,
    tool = true,
    review = true,
    action = true,
    subflow = true,
    ["end"] = true,
}

local function define_tests()
    test.describe("Workflow preview_json strict security allowlist", function()
        test.it("strips secrets, configs, prompts, URLs, headers, and HTML tags and enforces caps", function()
            local nodes = {}
            local edges = {}
            local layout = {}
            -- Build a 30-node workflow stuffed with sensitive config secrets and hostile HTML labels
            for i = 1, 30 do
                local id = "node_" .. tostring(i)
                local kind = i == 1 and "start" or (i == 30 and "finish" or (i % 4 == 0 and "branch" or "block"))
                local ref = kind == "block" and (i % 3 == 0 and "kickside.agents:run_agent" or "kickside.http:webhook_post") or nil
                nodes[id] = {
                    id = id,
                    kind = kind,
                    ref = ref,
                    title = "<script>alert(1)</script>\tStep " .. tostring(i) .. " " .. string.rep("X", 60),
                    config = {
                        api_key = "sk-live-secret-9999",
                        prompt = "INTERNAL_SYSTEM_PROMPT_SECRET",
                        webhook_url = "https://hooks.internal.example/secret-token-abc",
                        headers = { Authorization = "Bearer super-secret-bearer-token" },
                        predicate = "secret_expr == true",
                    },
                }
                layout[id] = { x = (i - 1) * 180, y = (i % 3) * 120 }
                if i > 1 then
                    edges["e" .. tostring(i)] = {
                        id = "e" .. tostring(i),
                        source_id = "node_" .. tostring(i - 1),
                        target_id = id,
                        source_port = (i % 4 == 1) and "true" or "out",
                        transform = { secret_mapping = "SECRET_TRANSFORM_VALUE" },
                    }
                end
            end

            local tbl, encoded = preview.build(nodes, edges, layout)
            test.is_true(type(encoded) == "string" and #encoded > 10)
            test.is_true(#encoded <= 1024, "preview_json must be <= 1024 bytes, got " .. tostring(#encoded))

            -- Zero secrets / prompts / URLs / HTML tags anywhere in serialized preview_json
            for _, forbidden in ipairs({
                "sk-live-secret",
                "INTERNAL_SYSTEM_PROMPT",
                "hooks.internal.example",
                "super-secret-bearer",
                "secret_expr",
                "SECRET_TRANSFORM",
                "webhook_post",
                "<script>",
                "</script>",
                "\t",
            }) do
                test.is_nil(encoded:find(forbidden, 1, true), "forbidden string leaked into preview_json: " .. forbidden)
            end

            test.eq(tbl.n, 30)
            test.eq(tbl.e, 29)
            test.is_true(#tbl.nodes <= 12)
            test.is_true(#tbl.edges <= 24)
            for _, n in ipairs(tbl.nodes) do
                test.is_true(ALLOWED_KINDS[n.k] == true, "unexpected preview kind: " .. tostring(n.k))
                test.is_true(#n.l <= 40, "label exceeds 40 chars")
                test.is_nil(n.l:find("<", 1, true))
                test.is_nil(n.l:find(">", 1, true))
                test.is_true(n.x >= 0 and n.x <= 100 and n.x == math.floor(n.x))
                test.is_true(n.y >= 0 and n.y <= 100 and n.y == math.floor(n.y))
                test.is_nil(n.config)
                test.is_nil(n.ref)
            end
        end)

        test.it("auto-orients vertical TB workflows horizontally so landscape previews never squash nodes", function()
            local nodes = {
                s = { id = "s", kind = "start", title = "Start" },
                a = { id = "a", kind = "block", ref = "kickside.agents:run", title = "Screen" },
                b = { id = "b", kind = "branch", title = "Flag?" },
                f = { id = "f", kind = "finish", title = "Done" },
            }
            local edges = {
                e1 = { id = "e1", source_id = "s", target_id = "a" },
                e2 = { id = "e2", source_id = "a", target_id = "b" },
                e3 = { id = "e3", source_id = "b", target_id = "f", source_port = "true" },
            }
            local layout = {
                s = { x = 240, y = 60 },
                a = { x = 240, y = 260 },
                b = { x = 240, y = 460 },
                f = { x = 240, y = 660 },
            }
            local tbl = preview.build(nodes, edges, layout, { "s", "a", "b", "f" }, { "e1", "e2", "e3" })
            test.eq(#tbl.nodes, 4)
            -- Vertical chain (span_y=600, span_x=0) transposes onto horizontal X axis 0..100
            test.eq(tbl.nodes[1].x, 0)
            test.eq(tbl.nodes[4].x, 100)
            test.eq(tbl.nodes[1].y, 50)
            test.eq(tbl.nodes[4].y, 50)
        end)

        test.it("writes preview_json on workflow.apply and preserves group_id and description across edits", function()
            local db, db_err = store.open_db()
            test.is_nil(db_err)
            local wf_id = "test-preview-save-001"
            local grp, gerr = store.create_group(db, "Compliance Monitors", "coral", "actor-1")
            test.is_nil(gerr)
            test.is_not_nil(grp)

            local assigned, aerr = store.set_workflow_group(db, wf_id, grp.id)
            test.is_nil(aerr)
            test.eq(assigned, grp.id)
            local desc, derr = store.set_workflow_description(db, wf_id, "Monitors documents for legal red flags")
            test.is_nil(derr)
            test.eq(desc, "Monitors documents for legal red flags")
            db:release()

            local res, apply_err = workflow.apply(wf_id, {
                { type = "node.add", body = { id = "start", kind = "start", title = "Start", config = { input_schema = { type = "object" } } } },
                { type = "node.add", body = { id = "fin", kind = "finish", title = "Finish", config = { output_schema = { type = "object" } } } },
                { type = "edge.add", body = { id = "e1", source_id = "start", target_id = "fin" } },
                { type = "layout.set-position", body = { node_id = "start", x = 100, y = 80 } },
                { type = "layout.set-position", body = { node_id = "fin", x = 100, y = 320 } },
            }, "actor-1")
            test.is_nil(apply_err)
            test.is_not_nil(res)

            local db2, db2_err = store.open_db()
            test.is_nil(db2_err)
            local batch, berr = store.list_enrich_batch(db2, { wf_id }, { include_interface = false, include_published_interface = false, include_preview = true })
            test.is_nil(berr)
            local info = batch[wf_id]
            test.is_not_nil(info)
            test.eq(info.group_id, grp.id)
            test.eq(info.group_name, "Compliance Monitors")
            test.eq(info.group_color, "coral")
            test.eq(info.description, "Monitors documents for legal red flags")
            test.eq(info.node_count, 2)
            test.is_not_nil(info.preview)
            test.eq(info.preview.n, 2)
            test.eq(info.preview.e, 1)
            test.eq(#info.preview.nodes, 2)

            -- Deleting folder clears group_id on workflow_def_state without deleting workflow
            local ok, del_err = store.delete_group(db2, grp.id)
            test.is_nil(del_err)
            test.is_true(ok)
            local batch_after, berr2 = store.list_enrich_batch(db2, { wf_id }, { include_interface = false, include_published_interface = false, include_preview = true })
            test.is_nil(berr2)
            test.is_nil(batch_after[wf_id].group_id)
            test.eq(batch_after[wf_id].node_count, 2)
            test.is_not_nil(batch_after[wf_id].preview)

            -- Cleanup
            db2:execute("DELETE FROM workflow_def_events WHERE workflow_id = $1", { wf_id })
            db2:execute("DELETE FROM workflow_def_nodes WHERE workflow_id = $1", { wf_id })
            db2:execute("DELETE FROM workflow_def_edges WHERE workflow_id = $1", { wf_id })
            db2:execute("DELETE FROM workflow_def_layout WHERE workflow_id = $1", { wf_id })
            db2:execute("DELETE FROM workflow_undo_history WHERE workflow_id = $1", { wf_id })
            db2:execute("DELETE FROM workflow_def_state WHERE workflow_id = $1", { wf_id })
            db2:release()
        end)
    end)

    test.describe("500-workflow scale & zero-N+1 DB benchmark", function()
        test.it("enriches a 50-workflow page in <= 4 SQL queries and counts 500 workflows across 15 folders in <= 2 GROUP BY queries", function()
            local db, db_err = store.open_db()
            test.is_nil(db_err)

            -- Seed 15 folders
            local group_ids = {}
            for g = 1, 15 do
                local grp, gerr = store.create_group(db, string.format("Scale Folder %02d", g), "blue", "bench-actor")
                test.is_nil(gerr)
                group_ids[g] = grp.id
            end

            -- Seed 500 workflows with precomputed preview_json, labels, versions, and runs
            local sample_preview = json.encode({
                n = 4, e = 3,
                nodes = {
                    { id = "n1", k = "trigger", l = "Start", x = 0, y = 50 },
                    { id = "n2", k = "agent", l = "Screen", x = 35, y = 50 },
                    { id = "n3", k = "condition", l = "Flag?", x = 70, y = 50 },
                    { id = "n4", k = "end", l = "Done", x = 100, y = 50 },
                },
                edges = { { 0, 1 }, { 1, 2 }, { 2, 3, "true" } },
            })
            local all_ids = {}
            local tx, tx_err = db:begin()
            test.is_nil(tx_err)
            for i = 1, 500 do
                local wid = string.format("bench-wf-%04d", i)
                all_ids[i] = wid
                local gid = (i <= 450) and group_ids[((i - 1) % 15) + 1] or nil
                local _, err1 = tx:execute(
                    "INSERT INTO workflow_def_state (workflow_id, head_seq, definition_edit_seq, node_order, labels, group_id, description, preview_json) "
                    .. "VALUES ($1, 5, 5, $2, $3, $4, $5, $6)",
                    { wid, '["n1","n2","n3","n4"]', '["ops","monitor","compliance","audit","q1"]', gid, "Benchmark workflow #" .. tostring(i), sample_preview })
                test.is_nil(err1)
                if i <= 100 then
                    local _, err2 = tx:execute(
                        "INSERT INTO workflow_versions (workflow_id, version, def_seq, document, compiled, created_by, created_at) "
                        .. "VALUES ($1, 2, 5, '{}', '{}', 'bench-actor', '2026-12-23T00:00:00Z')",
                        { wid })
                    test.is_nil(err2)
                    local _, err3 = tx:execute(
                        "INSERT INTO workflow_runs (run_id, workflow_id, trigger_id, version, status, started_at, finished_at) "
                        .. "VALUES ($1, $2, 'manual', 2, 'completed', '2026-12-23T00:00:00Z', '2026-12-23T00:00:02Z')",
                        { "bench-run-" .. tostring(i), wid })
                    test.is_nil(err3)
                end
            end
            local _, cerr = tx:commit()
            test.is_nil(cerr)

            -- Wrap db handle to count exact SQL queries executed during list_enrich_batch & group_counts
            local query_count = 0
            local counted_db = {
                query = function(_, sql_text, params)
                    query_count = query_count + 1
                    return db:query(sql_text, params)
                end,
                execute = function(_, sql_text, params)
                    return db:execute(sql_text, params)
                end,
            }

            local page_50 = {}
            for i = 1, 50 do page_50[i] = all_ids[i] end

            local t0 = time.now()
            local batch, berr = store.list_enrich_batch(counted_db, page_50, {
                include_interface = false,
                include_published_interface = false,
                include_preview = true,
                include_runs = true,
            })
            local enrich_ms = time.now():sub(t0):milliseconds()
            test.is_nil(berr)
            -- Strictly constant <= 4 batched queries for a 50-workflow page (ZERO N+1!)
            test.is_true(query_count <= 4, "expected <= 4 SQL queries for 50 workflows, got " .. tostring(query_count))
            test.eq(batch["bench-wf-0001"].node_count, 4)
            test.eq(batch["bench-wf-0001"].published_version, 2)
            test.eq(batch["bench-wf-0001"].run_count, 1)
            test.eq(batch["bench-wf-0001"].preview.n, 4)
            test.is_not_nil(batch["bench-wf-0001"].group_name)

            -- Folder counts across ALL 500 workflows via chunked GROUP BY
            query_count = 0
            local t1 = time.now()
            local counts, cnt_err = store.group_counts(counted_db, all_ids)
            local counts_ms = time.now():sub(t1):milliseconds()
            test.is_nil(cnt_err)
            test.is_true(query_count <= 2, "expected <= 2 GROUP BY queries for 500 workflows, got " .. tostring(query_count))
            test.eq(counts.ungrouped, 50)
            for g = 1, 15 do
                test.eq(counts.by_group[group_ids[g]], 30)
            end

            -- Folder-scoped filter across 500 workflows
            query_count = 0
            local folder_ids, ferr = store.filter_ids_by_group(counted_db, all_ids, group_ids[1])
            test.is_nil(ferr)
            test.eq(#folder_ids, 30)
            test.is_true(query_count <= 2)

            -- Verify fast execution (generous CI ceiling; typically <15ms)
            test.is_true(enrich_ms < 500, "enrich 50 rows too slow: " .. tostring(enrich_ms) .. "ms")
            test.is_true(counts_ms < 500, "group_counts 500 rows too slow: " .. tostring(counts_ms) .. "ms")

            -- Cleanup benchmark rows cleanly
            local tx2, tx2_err = db:begin()
            test.is_nil(tx2_err)
            tx2:execute("DELETE FROM workflow_runs WHERE workflow_id LIKE 'bench-wf-%'", {})
            tx2:execute("DELETE FROM workflow_versions WHERE workflow_id LIKE 'bench-wf-%'", {})
            tx2:execute("DELETE FROM workflow_def_state WHERE workflow_id LIKE 'bench-wf-%'", {})
            tx2:execute("DELETE FROM workflow_groups WHERE name LIKE 'Scale Folder %'", {})
            tx2:commit()
            db:release()
        end)
    end)
end

return { run = test.run_cases(define_tests) }
