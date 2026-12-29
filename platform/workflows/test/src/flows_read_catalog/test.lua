-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local security = require("security")
local fixture = require("fixture")
local subject = require("subject")
local e2e_subject = require("e2e_subject")

local M = {}

function M.seam(args)
    fixture.reset()
    local res, err = subject.handler(args)
    return {
        result = res,
        err_kind = err and err:kind() or nil,
        err_msg = err and tostring(err) or nil,
        stats = fixture.stats(),
    }, nil
end

function M.e2e_seam(payload)
    fixture.reset(payload.repo_rows or {})
    local res, err = e2e_subject.handler(payload.args)
    return {
        result = res,
        err_kind = err and err:kind() or nil,
        err_msg = err and tostring(err) or nil,
        stats = fixture.stats(),
    }, nil
end

function M.repo_desc_seam(_args)
    local workflow_repo = require("workflow_repo")
    local workflow = require("workflow")
    local created, cerr = workflow_repo.create("Draft Description Isolation")
    if cerr or not created then return nil, cerr or errors.new("create failed") end
    local id = tostring(created.id)
    local _, aerr = workflow.apply(id, {
        { type = "param.set", body = { key = "description", value = "Unpublished draft wording" } },
    }, "catalog-spy-actor")
    if aerr then return nil, aerr end
    local _, serr = workflow_repo.set_workflow_description(id, "")
    if serr then return nil, serr end
    local rows, lerr = workflow_repo.list({ id = id, limit = 1 })
    if lerr then return nil, lerr end
    local desc = type(rows) == "table" and rows[1] and rows[1].description or nil
    workflow_repo.delete(id)
    return { id = id, description = desc }, nil
end

local function invoke_seam(entry_id, payload)
    local funcs = require("funcs")
    local actor = security.new_actor("catalog-spy-actor", {})
    local policy = security.policy("app:workflows_suite_policy")
    local scope = security.new_scope({ policy })
    local out, err = funcs.new():with_actor(actor):with_scope(scope):call(entry_id, payload)
    test.is_nil(err)
    test.not_nil(out)
    return out
end

local function invoke(args)
    return invoke_seam("app:flows_read_catalog_seam", args)
end

local function invoke_e2e(repo_rows, args)
    return invoke_seam("app:flows_read_catalog_e2e_seam", { repo_rows = repo_rows, args = args })
end

local function define_tests()
    test.describe("flows_read catalog short-circuit", function()
        test.it("short-circuits catalog_id by prefix without building unrelated sections", function()
            local nk = invoke({ action = "catalog", catalog_id = "node_kinds:start" })
            test.is_nil(nk.err_kind)
            test.eq(nk.result.item.kind, "start")
            test.eq(nk.stats.block_calls, 0)
            test.eq(nk.stats.flow_calls, 0)

            local cmd = invoke({ action = "catalog", catalog_id = "commands:node.add" })
            test.is_nil(cmd.err_kind)
            test.eq(cmd.result.item.type, "node.add")
            test.eq(cmd.stats.block_calls, 0)
            test.eq(cmd.stats.flow_calls, 0)

            local fl = invoke({ action = "catalog", catalog_id = "flows:wf-1" })
            test.is_nil(fl.err_kind)
            test.eq(fl.result.item.flow_ref.id, "wf-1")
            test.eq(fl.stats.block_calls, 0)
            test.eq(fl.stats.flow_catalog_calls, 1)
            test.eq(fl.stats.last_flow_args.id, "wf-1")
            test.eq(fl.stats.last_flow_args.limit, 1)

            local blk = invoke({ action = "catalog", catalog_id = "blocks:app:pub.alpha" })
            test.is_nil(blk.err_kind)
            test.eq(blk.result.item.ref, "app:pub.alpha")
            test.is_nil(blk.result.item.declaration)
            test.eq(blk.stats.block_calls, 1)
            test.eq(blk.stats.flow_calls, 0)

            local priv = invoke({ action = "catalog", catalog_id = "blocks:app:priv.secret" })
            test.is_nil(priv.result)
            test.eq(priv.err_kind, errors.NOT_FOUND)
            test.eq(priv.stats.block_calls, 1)
            test.eq(priv.stats.flow_calls, 0)

            local ex = invoke({ action = "catalog", catalog_id = "examples:publishable" })
            test.is_nil(ex.err_kind)
            test.eq(ex.result.item.id, "publishable")
            test.eq(ex.stats.block_calls, 1)
            test.eq(ex.stats.flow_calls, 0)

            local bad_ex = invoke({ action = "catalog", catalog_id = "examples:other" })
            test.is_nil(bad_ex.result)
            test.eq(bad_ex.err_kind, errors.NOT_FOUND)
            test.eq(bad_ex.stats.block_calls, 0)
            test.eq(bad_ex.stats.flow_calls, 0)

            local unk = invoke({ action = "catalog", catalog_id = "unknown:foo" })
            test.is_nil(unk.result)
            test.eq(unk.err_kind, errors.NOT_FOUND)
            test.eq(unk.stats.block_calls, 0)
            test.eq(unk.stats.flow_calls, 0)
        end)

        test.it("avoids unrelated catalog builders when filtering by section and query", function()
            local nk = invoke({ action = "catalog", section = "node_kinds" })
            test.is_nil(nk.err_kind)
            test.is_true(nk.result.count > 0)
            test.eq(nk.stats.block_calls, 0)
            test.eq(nk.stats.flow_calls, 0)

            local cmds = invoke({ action = "catalog", section = "commands" })
            test.is_nil(cmds.err_kind)
            test.is_true(cmds.result.count > 0)
            test.eq(cmds.stats.block_calls, 0)
            test.eq(cmds.stats.flow_calls, 0)

            local fls = invoke({ action = "catalog", section = "flows" })
            test.is_nil(fls.err_kind)
            test.eq(fls.result.count, 2)
            test.eq(fls.result.catalog[1].id, "wf-1")
            test.eq(fls.stats.block_calls, 0)
            test.eq(fls.stats.flow_summary_calls, 1)
            test.eq(fls.stats.flow_catalog_calls, 0)

            -- section=flows with query matches flow description and never calls block_catalog.catalog()
            local fls_q = invoke({ action = "catalog", section = "flows", query = "invoices erp" })
            test.is_nil(fls_q.err_kind)
            test.eq(fls_q.result.count, 1)
            test.eq(fls_q.result.catalog[1].id, "wf-1")
            test.eq(fls_q.stats.block_calls, 0)
            test.eq(fls_q.stats.flow_search_calls, 1)
            test.eq(fls_q.stats.flow_catalog_calls, 0)

            -- section=blocks with query matches block blurb
            local blks = invoke({ action = "catalog", section = "blocks", query = "quarterly telemetry" })
            test.is_nil(blks.err_kind)
            test.eq(blks.result.count, 1)
            test.eq(blks.result.catalog[1].id, "app:pub.alpha")
            test.eq(blks.stats.block_calls, 1)
            test.eq(blks.stats.flow_calls, 0)

            -- section=nil with query calls block_catalog.catalog() at most once and matches block blurb
            local all_blurb = invoke({ action = "catalog", query = "slack alerts" })
            test.is_nil(all_blurb.err_kind)
            test.eq(all_blurb.result.count, 1)
            test.eq(all_blurb.result.catalog[1].section, "blocks")
            test.eq(all_blurb.result.catalog[1].id, "app:pub.beta")
            test.eq(all_blurb.stats.block_calls, 1)
            test.eq(all_blurb.stats.flow_catalog_calls, 0)

            -- section=nil with query calls block_catalog.catalog() at most once and matches flow description
            local all_desc = invoke({ action = "catalog", query = "inbound prospects" })
            test.is_nil(all_desc.err_kind)
            test.eq(all_desc.result.count, 1)
            test.eq(all_desc.result.catalog[1].section, "flows")
            test.eq(all_desc.result.catalog[1].id, "wf-2")
            test.eq(all_desc.stats.block_calls, 1)
            test.eq(all_desc.stats.flow_search_calls, 1)
            test.eq(all_desc.stats.flow_catalog_calls, 0)
        end)

        test.it("avoids N+1 version_read and bounds flow search through real published_catalog", function()
            local rows = {}
            for i = 1, 150 do
                rows[#rows + 1] = {
                    id = "wf-" .. tostring(i),
                    title = "Workflow " .. tostring(i),
                    description = (i == 42 or i == 127) and "Reconciles quarterly invoices" or "Routine background job",
                    published_version = (i % 3 == 0 and i ~= 42 and i ~= 127) and 0 or 1,
                }
            end

            -- section=flows with query: 0 version_read calls, 0 block_catalog calls, require_access only on matches
            local match = invoke_e2e(rows, { action = "catalog", section = "flows", query = "quarterly invoices" })
            test.is_nil(match.err_kind)
            test.eq(match.result.count, 2)
            test.eq(match.result.catalog[1].id, "wf-42")
            test.eq(match.result.catalog[2].id, "wf-127")
            test.is_nil(match.result.next_offset)
            test.is_nil(match.result.truncated)
            test.eq(match.stats.block_calls, 0)
            test.eq(match.stats.version_get_calls, 0)
            test.eq(match.stats.version_get_source_calls, 0)
            test.eq(match.stats.require_access_calls, 2)
            test.eq(match.stats.repo_list_calls, 2)
            test.eq(match.stats.last_repo_list_args.include_interface, false)
            test.eq(match.stats.last_repo_list_args.include_published_interface, false)
            test.eq(match.stats.last_repo_list_args.include_published_description, true)
            test.eq(match.stats.last_repo_list_args.include_preview, false)
            test.eq(match.stats.last_repo_list_args.include_runs, false)

            -- section=nil with query matching BOTH block blurb ("quarterly") AND flow description ("quarterly"):
            -- block_catalog called once, 0 version_read calls, paginates cleanly across static + flow matches
            local combined = invoke_e2e(rows, { action = "catalog", query = "quarterly", limit = 2, offset = 0 })
            test.is_nil(combined.err_kind)
            test.eq(combined.result.count, 2)
            test.eq(combined.result.catalog[1].section, "blocks")
            test.eq(combined.result.catalog[1].id, "app:pub.alpha")
            test.eq(combined.result.catalog[2].section, "flows")
            test.eq(combined.result.catalog[2].id, "wf-42")
            test.eq(combined.result.next_offset, 2)
            test.eq(combined.stats.block_calls, 1)
            test.eq(combined.stats.version_get_calls, 0)
            test.eq(combined.stats.version_get_source_calls, 0)
            test.eq(combined.stats.require_access_calls, 2)

            local combined_p2 = invoke_e2e(rows, { action = "catalog", query = "quarterly", limit = 2, offset = 2 })
            test.is_nil(combined_p2.err_kind)
            test.eq(combined_p2.result.count, 1)
            test.eq(combined_p2.result.catalog[1].section, "flows")
            test.eq(combined_p2.result.catalog[1].id, "wf-127")
            test.is_nil(combined_p2.result.next_offset)
            test.eq(combined_p2.stats.block_calls, 1)
            test.eq(combined_p2.stats.version_get_calls, 0)
            test.eq(combined_p2.stats.version_get_source_calls, 0)

            -- catalog_id=flows:<id> uses version_read.get_source (NOT version_read.get) and 0 block_catalog calls
            local full = invoke_e2e(rows, { action = "catalog", catalog_id = "flows:wf-42" })
            test.is_nil(full.err_kind)
            test.eq(full.result.item.flow_ref.id, "wf-42")
            test.eq(full.result.item.description, "Reconciles quarterly invoices")
            test.not_nil(full.result.item.input_schema)
            test.eq(full.stats.block_calls, 0)
            test.eq(full.stats.version_get_calls, 0)
            test.eq(full.stats.version_get_source_calls, 1)

            -- Bounded scan cap: 2,500 non-matching published workflows terminate cleanly after 10 pages (1,000 rows)
            -- and explicitly signal truncated = true so callers never mistake cap exhaustion for "no matches".
            local huge = {}
            for i = 1, 2500 do
                huge[#huge + 1] = {
                    id = "bulk-" .. tostring(i),
                    title = "Bulk Flow " .. tostring(i),
                    description = "Generic pipeline",
                    published_version = 1,
                }
            end
            local bounded = invoke_e2e(huge, { action = "catalog", section = "flows", query = "zzz_never_matches" })
            test.is_nil(bounded.err_kind)
            test.eq(bounded.result.count, 0)
            test.is_nil(bounded.result.next_offset)
            test.is_true(bounded.result.truncated)
            test.eq(bounded.stats.repo_list_calls, 10)
            test.eq(bounded.stats.require_access_calls, 0)
            test.eq(bounded.stats.version_get_calls, 0)
            test.eq(bounded.stats.version_get_source_calls, 0)
            test.eq(bounded.stats.block_calls, 0)

            -- Drafts do not consume the published scan budget: 500 unpublished drafts before 2 published matches
            -- still discover both published flows cleanly with truncated = nil.
            local drafts_then_pub = {}
            for i = 1, 500 do
                drafts_then_pub[#drafts_then_pub + 1] = {
                    id = "draft-" .. tostring(i),
                    title = "Unpublished Draft " .. tostring(i),
                    description = "Target keyword",
                    published_version = 0,
                }
            end
            drafts_then_pub[#drafts_then_pub + 1] = {
                id = "pub-after-drafts-1",
                title = "Published After Drafts",
                published_description = "Target keyword match one",
                description = "",
                published_version = 1,
            }
            drafts_then_pub[#drafts_then_pub + 1] = {
                id = "pub-after-drafts-2",
                title = "Published After Drafts Two",
                published_description = "Target keyword match two",
                description = "",
                published_version = 1,
            }
            local after_drafts = invoke_e2e(drafts_then_pub, { action = "catalog", section = "flows", query = "target keyword" })
            test.is_nil(after_drafts.err_kind)
            test.eq(after_drafts.result.count, 2)
            test.eq(after_drafts.result.catalog[1].id, "pub-after-drafts-1")
            test.eq(after_drafts.result.catalog[2].id, "pub-after-drafts-2")
            test.is_nil(after_drafts.result.next_offset)
            test.is_nil(after_drafts.result.truncated)

            -- Draft-only workspace with remaining == 0 on section=nil (no query) must NOT emit a ghost next_offset.
            local drafts_only = {}
            for i = 1, 20 do
                drafts_only[#drafts_only + 1] = {
                    id = "only-draft-" .. tostring(i),
                    title = "Draft Only " .. tostring(i),
                    description = "",
                    published_version = 0,
                }
            end
            local static_all = invoke_e2e({}, { action = "catalog", limit = 100 })
            test.is_nil(static_all.err_kind)
            local static_count = static_all.result.count
            test.is_true(static_count > 0 and static_count < 100)
            local exact_boundary = invoke_e2e(drafts_only, { action = "catalog", limit = static_count, offset = 0 })
            test.is_nil(exact_boundary.err_kind)
            test.eq(exact_boundary.result.count, static_count)
            test.is_nil(exact_boundary.result.next_offset)
            test.is_nil(exact_boundary.result.truncated)

            -- Early termination: 500 matching workflows with limit=2 stops on page 1 after 3 access checks
            local early = invoke_e2e(huge, { action = "catalog", section = "flows", query = "generic", limit = 2, offset = 0 })
            test.is_nil(early.err_kind)
            test.eq(early.result.count, 2)
            test.eq(early.result.next_offset, 2)
            test.is_nil(early.result.truncated)
            test.eq(early.stats.repo_list_calls, 1)
            test.eq(early.stats.require_access_calls, 3)
            test.eq(early.stats.version_get_calls, 0)
            test.eq(early.stats.version_get_source_calls, 0)
            test.eq(early.stats.block_calls, 0)
        end)

        test.it("keeps repo.list description bound to workflow_def_state without leaking draft params", function()
            local res = invoke_seam("app:flows_read_catalog_repo_desc_seam", {})
            test.eq(res.description, "")
        end)

        test.it("keeps compile_working document_bytes cap consistent with publish", function()
            local uuid = require("uuid")
            local workflow = require("workflow")
            local version_publish = require("version_publish")

            local wf_id = "doc-cap-" .. uuid.v4()
            local _, apply_err = workflow.apply(wf_id, {
                { type = "node.add", body = { id = "start", kind = "start", title = "Start", config = {
                    input_schema = { type = "object", properties = { a = { type = "string" } } },
                } } },
                { type = "node.add", body = { id = "finish", kind = "finish", title = "Finish", config = {
                    output_schema = { type = "object", properties = { a = { type = "string" } } },
                } } },
                { type = "edge.add", body = { id = "e1", source_id = "start", source_port = "out", target_id = "finish", target_port = "in" } },
            }, "tester")
            test.is_nil(apply_err)

            local strict_vp = version_publish.new({
                policy = function()
                    return { document_bytes = 32 }, nil
                end,
            })
            local draft, compile_err = strict_vp.compile_working(wf_id)
            test.is_nil(compile_err)
            test.not_nil(draft)
            test.is_false(draft.compiled.ok)
            test.eq(draft.compiled.errors[1].code, "document_too_large")

            local pub, pub_err = strict_vp.publish(wf_id, "tester")
            test.is_nil(pub_err)
            test.not_nil(pub)
            test.is_false(pub.ok)
            test.eq(pub.errors[1].code, "document_too_large")
            test.eq(draft.compiled.errors[1].message, pub.errors[1].message)
        end)
    end)
end

M.run = test.run_cases(define_tests)

return M
