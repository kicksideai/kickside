-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local contract = require("contract")
local security = require("security")
local funcs = require("funcs")
local json = require("json")
local uuid = require("uuid")
local sql = require("sql")
local fs = require("fs")
local component = require("component")
local bundle = require("bundle")
local orchestrator = require("orchestrator")
local http_errors = require("http_errors")

local COMPONENT_SERVICE = "kickside.component:component_service"
local EXPORTABLE_IMPL = "app:test_exportable_binding"

local function test_scope(): any
    local pol, perr = security.policy("app:user")
    if perr or not pol then error("test policy missing: " .. tostring(perr)) end
    return security.new_scope({ pol })
end

local function component_call(actor_id: string, method: string, args: any): any
    local actor = security.new_actor(actor_id, {})
    local svc, cerr = contract.get(COMPONENT_SERVICE)
    if cerr or not svc then error("component_service unavailable: " .. tostring(cerr)) end
    local inst, oerr = (svc :: any):with_actor(actor):with_scope(test_scope()):open()
    if oerr or not inst then error("open component_service failed: " .. tostring(oerr)) end
    local res, err = inst[method](inst, args)
    if err then error(method .. " failed: " .. tostring(err)) end
    return res
end

local function invoke_http(actor_id: string, req: { action: string, body: string?, query: { [string]: string }? }): any
    local actor = security.new_actor(actor_id, {})
    local res, err = funcs.new()
        :with_actor(actor)
        :with_scope(test_scope())
        :call("app:transfer_acl_live_runner", req)
    if err then error("runner failed: " .. tostring(err)) end
    return res
end

local function has_component(components: { any }?, target_id: string): boolean
    for _, item in ipairs((components or {}) :: { any }) do
        if (item :: any).component_id == target_id then
            return true
        end
    end
    return false
end

local function define_tests()
    test.describe("transfer exportable ACL and HTTP error classification", function()
        local suffix = uuid.v7()
        local owner_id = "transfer-acl-owner-" .. suffix
        local reader_id = "transfer-acl-reader-" .. suffix
        local editor_id = "transfer-acl-editor-" .. suffix
        local admin_id = "transfer-acl-admin-" .. suffix

        local reg = component_call(owner_id, "register", {
            impl_id = EXPORTABLE_IMPL,
            private_context = { note = "acl-test" },
            meta = { title = "Shared Exportable Component " .. suffix },
        })
        assert(reg and reg.success, "register failed: " .. tostring(reg and reg.error))
        local comp_id = tostring(reg.component_id)

        local g_read = component_call(owner_id, "grant_subtree", {
            root_component_id = comp_id,
            subject = { subject_id = reader_id, subject_type = "user" },
            access_mask = component.ACCESS.READ,
        })
        assert(g_read and g_read.success, "grant READ failed: " .. tostring(g_read and g_read.error))

        local g_write = component_call(owner_id, "grant_subtree", {
            root_component_id = comp_id,
            subject = { subject_id = editor_id, subject_type = "user" },
            access_mask = component.ACCESS.READ_WRITE,
        })
        assert(g_write and g_write.success, "grant READ_WRITE failed: " .. tostring(g_write and g_write.error))

        local g_admin = component_call(owner_id, "grant_subtree", {
            root_component_id = comp_id,
            subject = { subject_id = admin_id, subject_type = "user" },
            access_mask = component.ACCESS.ADMIN,
        })
        assert(g_admin and g_admin.success, "grant ADMIN failed: " .. tostring(g_admin and g_admin.error))

        test.it("hides READ-only and READ_WRITE shared components from GET /transfer/exportable", function()
            local reader_res = invoke_http(reader_id, { action = "list_exportable" })
            test.eq(reader_res.status, 200)
            test.is_true(reader_res.body.success)
            test.is_false(has_component(reader_res.body.components, comp_id))

            local editor_res = invoke_http(editor_id, { action = "list_exportable" })
            test.eq(editor_res.status, 200)
            test.is_true(editor_res.body.success)
            test.is_false(has_component(editor_res.body.components, comp_id))
        end)

        test.it("returns HTTP 403 (not 500) with zero internal leak when READ-only member calls POST /transfer/export", function()
            local res = invoke_http(reader_id, {
                action = "export",
                body = json.encode({ component_ids = { comp_id } }),
            })
            test.eq(res.status, 403)
            test.eq(res.content_type, "application/json")
            test.is_false(res.body.success)
            test.eq(res.body.kind, errors.PERMISSION_DENIED)
            test.is_true(type(res.body.error) == "string" and #res.body.error > 0)
            test.is_nil((string.find(res.body.error, "stack", 1, true)))
            test.is_nil((string.find(res.body.error, "sqlite", 1, true)))
        end)

        test.it("returns HTTP 403/404 (not 500) when POST /transfer/export targets a nonexistent component", function()
            local missing_id = uuid.v7()
            local res = invoke_http(owner_id, {
                action = "export",
                body = json.encode({ component_ids = { missing_id } }),
            })
            test.is_true(res.status == 403 or res.status == 404, "expected 403 or 404, got " .. tostring(res.status))
            test.eq(res.content_type, "application/json")
            test.is_false(res.body.success)
        end)

        test.it("lists the component for owner and ADMIN member and exports a valid KXB1 bundle (200)", function()
            for _, actor_id in ipairs({ owner_id, admin_id }) do
                local list_res = invoke_http(actor_id, { action = "list_exportable" })
                test.eq(list_res.status, 200)
                test.is_true(list_res.body.success)
                test.is_true(has_component(list_res.body.components, comp_id))

                local export_res = invoke_http(actor_id, {
                    action = "export",
                    body = json.encode({ component_ids = { comp_id } }),
                })
                test.eq(export_res.status, 200)
                test.eq(export_res.content_type, "application/octet-stream")
                local parsed, perr = bundle.parse(export_res.body)
                test.is_nil(perr)
                test.not_nil(parsed)
                test.eq(#parsed.components, 1)
                test.eq(parsed.components[1].component_id, comp_id)
                test.eq(parsed.components[1].impl_id, EXPORTABLE_IMPL)
            end
        end)

        test.it("rejects a truncated KXB1 bundle with HTTP 400 and creates zero components", function()
            local export_res = invoke_http(owner_id, {
                action = "export",
                body = json.encode({ component_ids = { comp_id } }),
            })
            test.eq(export_res.status, 200)
            local parsed, perr = bundle.parse(export_res.body)
            test.is_nil(perr)
            test.not_nil(parsed)

            -- Build a valid KXB1 bundle with a 64-byte data part, then truncate it mid-part.
            local full_bytes = bundle.build({
                {
                    component_id = parsed.components[1].component_id,
                    impl_id = parsed.components[1].impl_id,
                    shell = parsed.components[1].shell,
                    has_portable = true,
                    parts = { { name = "data/nodes.jsonl", bytes = string.rep("x", 64) } },
                },
            })
            local truncated = string.sub(full_bytes, 1, #full_bytes - 32)

            local storage, ferr = fs.get("app:uploads")
            test.is_nil(ferr)
            test.not_nil(storage)
            local stg: any = storage
            local path = "truncated-" .. uuid.v7() .. ".kxb"
            local f, oerr = stg:open(path, "w")
            test.is_nil(oerr)
            test.not_nil(f)
            local fh: any = f
            fh:write(truncated)
            fh:close()

            local db, derr = sql.get("app:db")
            test.is_nil(derr)
            local conn: any = db
            local before_rows, berr = conn:query("SELECT COUNT(*) AS cnt FROM kickside_components", {})
            test.is_nil(berr)
            local before_count = tonumber(before_rows[1].cnt)

            local result, ierr = orchestrator.import_file(storage, path, { storage_id = "app:uploads" })
            local _, rerr = stg:remove(path)
            test.is_nil(rerr)

            test.is_nil(result)
            test.not_nil(ierr)
            test.is_true(errors.is(ierr, errors.INVALID), tostring(ierr))
            test.eq(http_errors.classify(ierr), 400)
            test.eq(((ierr :: error):details() or {}).code, "transfer_truncated_bundle")

            local after_rows, aerr = conn:query("SELECT COUNT(*) AS cnt FROM kickside_components", {})
            conn:release()
            test.is_nil(aerr)
            test.eq(tonumber(after_rows[1].cnt), before_count)
        end)

        test.it("rejects JSON primitive, array, and non-array-field manifests with HTTP 400 and creates zero components", function()
            local storage, ferr = fs.get("app:uploads")
            test.is_nil(ferr)
            local stg: any = storage
            local db, derr = sql.get("app:db")
            test.is_nil(derr)
            local conn: any = db
            local before_rows, berr = conn:query("SELECT COUNT(*) AS cnt FROM kickside_components", {})
            test.is_nil(berr)
            local before_count = tonumber(before_rows[1].cnt)

            for _, raw_manifest in ipairs({
                "null",
                "123",
                '"x"',
                "[]",
                "[1,2]",
                '{"version":1,"components":{"a":1}}',
                '{"version":1,"components":[{"component_id":"c1","shell":{},"has_portable":true,"parts":{"a":{"name":"x","len":5}}}]}',
            }) do
                local path = "malformed-" .. uuid.v7() .. ".kxb"
                local f, oerr = stg:open(path, "w")
                test.is_nil(oerr)
                local fh: any = f
                fh:write("KXB1 1\n" .. tostring(#raw_manifest) .. "\n" .. raw_manifest)
                fh:close()

                local result, ierr = orchestrator.import_file(storage, path, { storage_id = "app:uploads" })
                local _, rerr = stg:remove(path)
                test.is_nil(rerr)

                test.is_nil(result)
                test.not_nil(ierr)
                test.is_true(errors.is(ierr, errors.INVALID), tostring(ierr))
                test.eq(http_errors.classify(ierr), 400)
            end

            -- Crafted 9 PB manifest length on a tiny file must fail fast with HTTP 400.
            local big_path = "huge-mlen-" .. uuid.v7() .. ".kxb"
            local bf, boerr = stg:open(big_path, "w")
            test.is_nil(boerr)
            local bfh: any = bf
            bfh:write("KXB1 1\n9007199254740991\n{}")
            bfh:close()
            local bres, bierr = orchestrator.import_file(storage, big_path, { storage_id = "app:uploads" })
            local _, brerr = stg:remove(big_path)
            test.is_nil(brerr)
            test.is_nil(bres)
            test.not_nil(bierr)
            test.is_true(errors.is(bierr, errors.INVALID), tostring(bierr))
            test.eq(http_errors.classify(bierr), 400)

            local after_rows, aerr = conn:query("SELECT COUNT(*) AS cnt FROM kickside_components", {})
            conn:release()
            test.is_nil(aerr)
            test.eq(tonumber(after_rows[1].cnt), before_count)
        end)

        test.it("omits components with deleting_at set from GET /transfer/exportable", function()
            local deleting_reg = component_call(owner_id, "register", {
                impl_id = EXPORTABLE_IMPL,
                private_context = { note = "deleting-filter-test" },
                meta = { title = "Deleting Exportable Component " .. suffix },
            })
            assert(deleting_reg and deleting_reg.success, "register deleting component failed")
            local deleting_id = tostring(deleting_reg.component_id)

            local before = invoke_http(owner_id, { action = "list_exportable" })
            test.eq(before.status, 200)
            test.is_true(has_component(before.body.components, deleting_id))
            test.is_true(has_component(before.body.components, comp_id))

            local db, derr = sql.get("app:db")
            test.is_nil(derr)
            local conn: any = db
            local _, uerr = conn:execute(
                "UPDATE kickside_components SET deleting_at = $1 WHERE component_id = $2",
                { "2026-12-28T20:00:00Z", deleting_id }
            )
            conn:release()
            test.is_nil(uerr)

            local after = invoke_http(owner_id, { action = "list_exportable" })
            test.eq(after.status, 200)
            test.is_true(after.body.success)
            test.is_false(has_component(after.body.components, deleting_id))
            test.is_true(has_component(after.body.components, comp_id))
        end)
    end)
end

return { run = test.run_cases(define_tests) }
