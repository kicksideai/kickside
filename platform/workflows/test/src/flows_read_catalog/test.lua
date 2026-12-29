-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local security = require("security")
local fixture = require("fixture")
local subject = require("subject")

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

local function invoke(args)
    local funcs = require("funcs")
    local actor = security.new_actor("catalog-spy-actor", {})
    local policy = security.policy("app:workflows_suite_policy")
    local scope = security.new_scope({ policy })
    local out, err = funcs.new():with_actor(actor):with_scope(scope):call("app:flows_read_catalog_seam", args)
    test.is_nil(err)
    test.not_nil(out)
    return out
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
            test.eq(fl.stats.flow_calls, 1)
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

        test.it("avoids unrelated catalog builders when filtering by section", function()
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
            test.eq(fls.result.count, 1)
            test.eq(fls.result.catalog[1].id, "wf-1")
            test.eq(fls.stats.block_calls, 0)
            test.eq(fls.stats.flow_calls, 1)

            local blks = invoke({ action = "catalog", section = "blocks", query = "analytics alpha" })
            test.is_nil(blks.err_kind)
            test.eq(blks.result.count, 1)
            test.eq(blks.result.catalog[1].id, "app:pub.alpha")
            test.eq(blks.stats.block_calls, 1)
            test.eq(blks.stats.flow_calls, 0)
        end)
    end)
end

M.run = test.run_cases(define_tests)

return M
