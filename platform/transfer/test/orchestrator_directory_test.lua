local test = require("test")
local state = require("state")
local orchestrator = require("orchestrator")

local function define_tests()
    test.describe("Transfer staging directories", function()
        test.before_each(state.reset)

        test.it("preserves the original export error when staging never exists", function()
            local source = errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                message = "staging directory unavailable", details = { marker = "mkdir" } })
            state.absent_staging()
            state.reject("mkdir", source)
            local result, err = orchestrator.export({ "original-component" })
            test.is_nil(result)
            test.eq(err:kind(), source:kind())
            test.eq(err:details().marker, "mkdir")
            test.eq(state.counters().removed, 0)
        end)

        test.it("returns the native staging existence error", function()
            local source = errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                message = "staging lookup unavailable", details = { marker = "exists" } })
            state.reject("exists", source)
            local result, err = orchestrator.discard({ storage_id = "app:uploads", files = { "bundle" }, dirs = {} })
            test.is_nil(result)
            test.eq(err, source)
            test.eq(state.counters().removed, 0)
        end)

        for _, stage in ipairs({ "storage", "export", "import", "stat" }) do
            test.it("returns the native " .. stage .. " error", function()
                local source = errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                    message = "transfer dependency unavailable", details = { marker = stage } })
                state.reject(stage, source)
                state.allow_mkdir()
                local result, err
                if stage == "import" then result, err = orchestrator.import_file(state.storage(), "fixture.kxb", {})
                else result, err = orchestrator.export({ "original-component" }) end
                test.is_nil(result)
                test.eq(err, source)
            end)
        end

        test.it("imports a component without portable data without removing uncreated staging directories", function()
            state.nonportable()
            local result, err = orchestrator.import_file(state.storage(), "fixture.kxb", {})
            test.is_nil(err)
            test.is_true(result.success)
            test.eq(state.counters().removed, 0)
        end)

        test.it("removes the staging directory of an imported component whose parts sit in nested directories", function()
            state.tree({ "data/nodes.jsonl", "data/files/0f1e2d" })
            local result, err = orchestrator.import_file(state.storage(), "fixture.kxb", {})
            test.is_nil(err)
            test.is_true(result.success)
            test.eq(#state.leftovers(), 0)
        end)

        test.it("removes the staging directory of an exported component whose parts sit in nested directories", function()
            state.tree({ "data/nodes.jsonl", "data/files/0f1e2d" })
            local info, err = orchestrator.export({ "original-component" })
            test.is_nil(err)
            local _, discard_err = orchestrator.discard(info)
            test.is_nil(discard_err)
            test.eq(#state.leftovers(), 0)
        end)

        test.it("returns a native rollback deletion failure", function()
            local source = errors.new({ kind = errors.PERMISSION_DENIED, retryable = false,
                message = "component deletion refused", details = { marker = "rollback" } })
            state.reject_delete(source)
            local result, err = orchestrator.import_file(state.storage(), "fixture.kxb", {})
            test.is_nil(result)
            test.eq(err, source)
            test.eq(state.counters().deleted, 1)
        end)

        test.it("returns a native staging removal failure", function()
            local source = errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                message = "staging removal unavailable", details = { marker = "remove" } })
            state.reject_remove(source)
            local result, err = orchestrator.export({ "original-component" })
            test.is_nil(result)
            test.eq(err, source)
        end)

        test.it("returns a native discard failure", function()
            local source = errors.new({ kind = errors.UNAVAILABLE, retryable = true,
                message = "discard unavailable", details = { marker = "discard" } })
            state.reject_remove(source)
            local result, err = orchestrator.discard({ storage_id = "app:uploads", files = {}, dirs = { "stage" } })
            test.is_nil(result)
            test.eq(err, source)
        end)

        test.it("returns the component service open error before staging", function()
            state.reject_open()
            local result, err = orchestrator.export({ "original-component" })
            test.is_nil(result)
            test.contains(tostring(err), "component service unavailable")
            test.eq(state.counters().assembled, 0)
            test.eq(state.counters().created, 0)
        end)

        test.it("returns a bundle parent error before assembly and removes staging", function()
            local result, err = orchestrator.export({ "original-component" })
            test.is_nil(result)
            test.contains(tostring(err), "directory backend unavailable")
            test.eq(state.counters().assembled, 0)
            test.is_true(state.counters().removed > 0)
        end)

        test.it("returns a part parent error before extraction and rolls back created components", function()
            local result, err = orchestrator.import_file(state.storage(), "fixture.kxb", {})
            test.is_nil(result)
            test.contains(tostring(err), "directory backend unavailable")
            test.eq(state.counters().extracted, 0)
            test.eq(state.counters().created, 1)
            test.eq(state.counters().deleted, 1)
            test.is_true(state.counters().removed > 0)
        end)

        for _, bad_name in ipairs({
            "../escape.jsonl",
            "data/../../escape.jsonl",
            "/etc/passwd",
            "data\\escape.jsonl",
            "data/bad\0name.jsonl",
            "data/bad\nname.jsonl",
            "",
            ".",
            "..",
            "data//nodes.jsonl",
            "data/",
        }) do
            test.it("refuses unsafe manifest part name on import: " .. string.format("%q", bad_name), function()
                state.tree({ bad_name })
                local result, err = orchestrator.import_file(state.storage(), "fixture.kxb", {})
                test.is_nil(result)
                test.not_nil(err)
                test.is_true(errors.is(err, errors.INVALID), tostring(err))
                test.eq((err :: error):retryable(), false)
                test.eq(((err :: error):details() or {}).code, "transfer_invalid_part_name")
                test.eq(state.counters().created, 0)
                test.eq(state.counters().extracted, 0)
            end)
        end

        test.it("allows non-traversal part names containing double dots inside a segment", function()
            state.tree({ "data/v1..v2/nodes.jsonl" })
            local result, err = orchestrator.import_file(state.storage(), "fixture.kxb", {})
            test.is_nil(err, tostring(err))
            test.is_true(result.success)
            test.eq(#state.leftovers(), 0)
        end)

        test.it("refuses unsafe part names returned by a portable export", function()
            state.tree({ "../escape.jsonl" })
            local info, err = orchestrator.export({ "original-component" })
            test.is_nil(info)
            test.not_nil(err)
            test.is_true(errors.is(err, errors.INVALID), tostring(err))
            test.eq(state.counters().assembled, 0)
        end)

        test.it("preserves kind, retryable, and details from failed export and import service envelopes", function()
            state.allow_mkdir()
            state.reject_envelope("export", {
                success = false,
                kind = errors.PERMISSION_DENIED,
                retryable = false,
                error = "Component not found or insufficient access (ADMIN required)",
                details = { code = "component_export_denied" },
            })
            local info, exp_err = orchestrator.export({ "original-component" })
            test.is_nil(info)
            test.not_nil(exp_err)
            test.is_true(errors.is(exp_err, errors.PERMISSION_DENIED), tostring(exp_err))
            test.eq((exp_err :: error):retryable(), false)
            test.eq(((exp_err :: error):details() or {}).code, "component_export_denied")

            state.reset()
            state.allow_mkdir()
            state.reject_envelope("import", {
                success = false,
                kind = errors.NOT_FOUND,
                retryable = false,
                error = "impl not installed: missing:impl",
                details = { code = "impl_missing" },
            })
            local res, imp_err = orchestrator.import_file(state.storage(), "fixture.kxb", {})
            test.is_nil(res)
            test.not_nil(imp_err)
            test.is_true(errors.is(imp_err, errors.NOT_FOUND), tostring(imp_err))
            test.eq((imp_err :: error):retryable(), false)
            test.eq(((imp_err :: error):details() or {}).code, "impl_missing")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
