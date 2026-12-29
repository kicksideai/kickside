-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local contract = require("contract")
local security = require("security")
local funcs = require("funcs")
local json = require("json")
local uuid = require("uuid")
local sql = require("sql")
local fs = require("fs")
local registry = require("registry")
local component = require("component")
local bundle = require("bundle")
local orchestrator = require("orchestrator")
local http_errors = require("http_errors")

local COMPONENT_SERVICE = "kickside.component:component_service"
local EXPORTABLE_IMPL = "app:test_exportable_binding"
local PORTABLE_IMPL = "app:test_portable_binding"

local RUNNERS: { [string]: string } = {
    list_exportable = "app:transfer_acl_list_runner",
    export = "app:transfer_acl_export_runner",
    import = "app:transfer_acl_import_runner",
}

local function test_scope(): any
    local pol, perr = security.policy("app:user")
    if perr or not pol then error("test policy missing: " .. tostring(perr)) end
    return security.new_scope({ pol })
end

local function collect_policies(root_ids: { string }): { any }
    local policies: { any } = {}
    local seen: { [string]: boolean } = {}
    local function add(id: string)
        if seen[id] then return end
        seen[id] = true
        local entry, eerr = registry.get(id)
        if eerr or not entry then error("policy entry missing: " .. id .. " (" .. tostring(eerr) .. ")") end
        local pol, perr = security.policy(id)
        if perr or not pol then error("policy load failed: " .. id .. " (" .. tostring(perr) .. ")") end
        policies[#policies + 1] = pol
        local meta = (entry :: any).meta or {}
        for _, child in ipairs(meta.includes or {}) do
            add(tostring(child))
        end
    end
    for _, root in ipairs(root_ids) do add(root) end
    return policies
end

local function member_scope_with_transfer(): any
    return security.new_scope(collect_policies({
        "kickside.transfer.security:module_access",
        "kickside.component.security:module_access",
        "kickside.core.security:module_access",
        "kickside.core.jobs.security:module_access",
        "app:member_test_runtime",
    }))
end

local function member_scope_without_transfer(): any
    return security.new_scope(collect_policies({
        "kickside.component.security:module_access",
        "kickside.core.security:module_access",
        "kickside.core.jobs.security:module_access",
        "app:member_test_runtime",
    }))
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

local function invoke_http(
    actor_id: string,
    req: { action: string, body: string?, query: { [string]: string }?, file_bytes: string? },
    scope: any?
): any
    local runner_id = RUNNERS[req.action]
    if not runner_id then error("unknown action: " .. tostring(req.action)) end
    local actor = security.new_actor(actor_id, {})
    local res, err = funcs.new()
        :with_actor(actor)
        :with_scope(scope or test_scope())
        :call(runner_id, { body = req.body, query = req.query, file_bytes = req.file_bytes })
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
            test.not_nil(db)
            if not db then return end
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
            test.not_nil(db)
            if not db then return end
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
            test.not_nil(db)
            if not db then return end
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

        test.it("keeps scratch fs.get strictly service_only while allowing non-admin members to export/import shell-only and real portable components", function()
            local member_id = "transfer-member-" .. suffix
            local other_owner_id = "transfer-other-owner-" .. suffix

            -- Verify the test runners carry the EXACT same security.policies as the real transfer API functions.
            local function security_policies_of(entry_id: string): { string }
                local entry, eerr = registry.get(entry_id)
                test.is_nil(eerr, entry_id)
                test.not_nil(entry, entry_id)
                local data = (entry :: any).data or entry
                local sec = data.security or {}
                local out: { string } = {}
                for _, p in ipairs(sec.policies or {}) do out[#out + 1] = tostring(p) end
                table.sort(out)
                return out
            end
            for action, prod_id in pairs({
                list_exportable = "kickside.transfer.api:list_exportable",
                export = "kickside.transfer.api:export",
                import = "kickside.transfer.api:import",
            }) do
                local runner_id = RUNNERS[action] :: string
                local runner_policies = security_policies_of(runner_id)
                local prod_policies = security_policies_of(prod_id)
                test.eq(json.encode(runner_policies), json.encode(prod_policies), action .. " policy parity")
            end

            local member_reg = component_call(member_id, "register", {
                impl_id = EXPORTABLE_IMPL,
                private_context = { note = "member-owned" },
                meta = { title = "Member Owned Component " .. suffix },
            })
            assert(member_reg and member_reg.success, "member register failed: " .. tostring(member_reg and member_reg.error))
            local member_comp_id = tostring(member_reg.component_id)

            local other_reg = component_call(other_owner_id, "register", {
                impl_id = EXPORTABLE_IMPL,
                private_context = { note = "other-owned" },
                meta = { title = "Other User Component " .. suffix },
            })
            assert(other_reg and other_reg.success, "other register failed: " .. tostring(other_reg and other_reg.error))
            local other_comp_id = tostring(other_reg.component_id)

            -- Prove members NEVER hold raw fs.get on app:tmp, bound scratch storage (app:uploads),
            -- or any unrelated filesystem — with or without kickside.transfer.security:module_access.
            local member_actor = security.new_actor(member_id, {})
            local base_scope = member_scope_without_transfer()
            local mscope = member_scope_with_transfer()
            for _, target_fs in ipairs({ "app:tmp", "app:uploads", "app:unrelated_fs" }) do
                test.eq(base_scope:evaluate(member_actor, "fs.get", target_fs), "undefined", "base " .. target_fs)
                test.eq(mscope:evaluate(member_actor, "fs.get", target_fs), "undefined", "member " .. target_fs)
            end

            -- Direct call to the portable adapter outside transfer's service_only handler MUST fail on fs.get.
            local direct_res, direct_err = funcs.new()
                :with_actor(member_actor)
                :with_scope(mscope)
                :with_context({ component_id = member_comp_id, payload = "direct-probe" })
                :call("app:test_portable_export", { storage_id = "app:uploads", path = "transfer/direct-probe" })
            test.is_nil(direct_err)
            test.not_nil(direct_res)
            test.is_false(direct_res.success, "direct portable export must NOT access scratch fs outside transfer handler")
            test.not_nil((string.find(tostring(direct_res.error), "storage:", 1, true)), tostring(direct_res.error))

            -- (1) Shell-only component: member CAN export (HTTP 200) and import back (HTTP 200)
            local export_res = invoke_http(member_id, {
                action = "export",
                body = json.encode({ component_ids = { member_comp_id } }),
            }, mscope)
            test.eq(export_res.status, 200, tostring(export_res.body and export_res.body.error))
            test.eq(export_res.content_type, "application/octet-stream")
            local parsed, perr = bundle.parse(export_res.body)
            test.is_nil(perr)
            test.not_nil(parsed)
            test.eq(#parsed.components, 1)
            test.eq(parsed.components[1].component_id, member_comp_id)

            local import_res = invoke_http(member_id, {
                action = "import",
                file_bytes = export_res.body,
            }, mscope)
            test.eq(import_res.status, 200, tostring(import_res.body and import_res.body.error))
            test.eq(import_res.content_type, "application/json")
            test.is_true(import_res.body.success)
            test.eq(import_res.body.count, 1)
            local imported_id = import_res.body.created and import_res.body.created[1]
            test.is_true(type(imported_id) == "string" and imported_id ~= "" and imported_id ~= member_comp_id)

            local list_res = invoke_http(member_id, { action = "list_exportable" }, mscope)
            test.eq(list_res.status, 200)
            test.is_true(has_component(list_res.body.components, member_comp_id))
            test.is_true(has_component(list_res.body.components, imported_id))
            test.is_false(has_component(list_res.body.components, other_comp_id))

            -- (2) REAL kickside.contract:portable adapter: writes files on export and reads files on import via fs.get(storage_id)
            local portable_payload = "portable-data-line1\nKXB1 1\nline2-" .. suffix
            local member_port_reg = component_call(member_id, "register", {
                impl_id = PORTABLE_IMPL,
                private_context = { payload = portable_payload },
                meta = { title = "Member Portable Component " .. suffix },
            })
            assert(member_port_reg and member_port_reg.success, "member portable register failed: " .. tostring(member_port_reg and member_port_reg.error))
            local member_port_id = tostring(member_port_reg.component_id)

            local other_port_reg = component_call(other_owner_id, "register", {
                impl_id = PORTABLE_IMPL,
                private_context = { payload = "other-user-secret-" .. suffix },
                meta = { title = "Other Portable Component " .. suffix },
            })
            assert(other_port_reg and other_port_reg.success, "other portable register failed: " .. tostring(other_port_reg and other_port_reg.error))
            local other_port_id = tostring(other_port_reg.component_id)

            local port_export_res = invoke_http(member_id, {
                action = "export",
                body = json.encode({ component_ids = { member_port_id } }),
            }, mscope)
            test.eq(port_export_res.status, 200, tostring(port_export_res.body and port_export_res.body.error))
            test.eq(port_export_res.content_type, "application/octet-stream")
            local port_parsed, port_perr = bundle.parse(port_export_res.body)
            test.is_nil(port_perr)
            test.not_nil(port_parsed)
            test.eq(#port_parsed.components, 1)
            test.eq(port_parsed.components[1].component_id, member_port_id)
            test.is_true(port_parsed.components[1].has_portable)
            test.eq(#port_parsed.components[1].parts, 1)
            test.eq(port_parsed.components[1].parts[1].name, "data/payload.bin")
            test.eq(port_parsed.components[1].parts[1].bytes, portable_payload)

            local port_import_res = invoke_http(member_id, {
                action = "import",
                file_bytes = port_export_res.body,
            }, mscope)
            test.eq(port_import_res.status, 200, tostring(port_import_res.body and port_import_res.body.error))
            test.eq(port_import_res.content_type, "application/json")
            test.is_true(port_import_res.body.success)
            test.eq(port_import_res.body.count, 1)
            local imported_port_id = port_import_res.body.created and port_import_res.body.created[1]
            test.is_true(type(imported_port_id) == "string" and imported_port_id ~= "" and imported_port_id ~= member_port_id)

            -- Verify the portable adapter actually read the staged file and persisted it under the member actor.
            local queried = component_call(member_id, "query", {
                component_ids = { imported_port_id },
                include = { meta = true },
            })
            test.is_true(queried and queried.success)
            test.eq(#queried.components, 1)
            test.eq(queried.components[1].meta.imported_payload, portable_payload)
            test.eq(queried.components[1].meta.imported_by, member_id)

            -- (3) Cross-user export ACL: attempting to export ANOTHER user's shell-only OR portable component
            -- returns HTTP 403 from component ownership ACL (NOT a filesystem access error on scratch storage).
            for _, denied_id in ipairs({ other_comp_id, other_port_id }) do
                local denied_res = invoke_http(member_id, {
                    action = "export",
                    body = json.encode({ component_ids = { denied_id } }),
                }, mscope)
                test.eq(denied_res.status, 403)
                test.eq(denied_res.content_type, "application/json")
                test.is_false(denied_res.body.success)
                test.eq(denied_res.body.kind, errors.PERMISSION_DENIED)
                test.is_true(type(denied_res.body.error) == "string" and #denied_res.body.error > 0)
                test.is_nil((string.find(denied_res.body.error, "not allowed to access filesystem", 1, true)))
                test.not_nil((string.find(denied_res.body.error, "ADMIN required", 1, true)))
            end

            -- (4) Confused-deputy defense on kickside.transfer:upload_import_stage:
            -- Even though module_runtime allows funcs.call on kickside.transfer:upload_import_stage,
            -- upload_import_stage MUST NOT attach service_only scratch_storage_access, so a member
            -- cannot abuse it to read another user's staged bundle from scratch storage.
            local victim_export_res = invoke_http(other_owner_id, {
                action = "export",
                body = json.encode({ component_ids = { other_comp_id } }),
            })
            test.eq(victim_export_res.status, 200)
            local scratch_fs, sferr = fs.get("app:uploads")
            test.is_nil(sferr)
            test.not_nil(scratch_fs)
            local stg: any = scratch_fs
            local victim_dir = "transfer/export-victim-" .. uuid.v7()
            local victim_bundle_path = victim_dir .. "/bundle.kxb"
            assert(stg:mkdir("transfer") or stg:isdir("transfer"))
            assert(stg:mkdir(victim_dir))
            assert(stg:writefile(victim_bundle_path, victim_export_res.body))

            local db, derr = sql.get("app:db")
            test.is_nil(derr)
            test.not_nil(db)
            if not db then return end
            local conn: any = db
            local before_rows = assert(conn:query("SELECT COUNT(*) AS cnt FROM kickside_components", {}))
            local before_count = tonumber(before_rows[1].cnt)

            local deputy_res, deputy_err = funcs.new()
                :with_actor(member_actor)
                :with_scope(mscope)
                :call("kickside.transfer:upload_import_stage", {
                    storage_id = "app:uploads",
                    storage_path = victim_bundle_path,
                    metadata = { transfer_bundle = true },
                })
            test.is_nil(deputy_res, "direct member call to upload_import_stage must not access scratch storage")
            test.not_nil(deputy_err)
            test.not_nil((string.find(tostring(deputy_err), "not allowed to access filesystem", 1, true)), tostring(deputy_err))

            local after_deputy_rows = assert(conn:query("SELECT COUNT(*) AS cnt FROM kickside_components", {}))
            test.eq(tonumber(after_deputy_rows[1].cnt), before_count)

            -- Legitimate upload-stage call under a scope authorized for the upload storage DOES succeed.
            local upload_res, upload_err = funcs.new()
                :with_actor(member_actor)
                :with_scope(test_scope())
                :call("kickside.transfer:upload_import_stage", {
                    upload_id = uuid.v7(),
                    storage_id = "app:uploads",
                    storage_path = victim_bundle_path,
                    metadata = { filename = "bundle.kxb" },
                })
            test.is_nil(upload_err, tostring(upload_err))
            test.not_nil(upload_res)
            test.is_true(upload_res.success)
            test.eq(upload_res.skipped, "transfer_imported")
            test.eq(#(upload_res.metadata and upload_res.metadata.transfer_created or {}), 1)

            assert(stg:remove(victim_bundle_path))
            assert(stg:remove(victim_dir))
            conn:release()

            -- (5) Partial portable export failure cleans up any orphaned files written under `run`.
            local failing_port_reg = component_call(member_id, "register", {
                impl_id = PORTABLE_IMPL,
                private_context = { payload = "partial-cleanup-bytes", fail_after_write = true },
                meta = { title = "Failing Portable Component " .. suffix },
            })
            assert(failing_port_reg and failing_port_reg.success)
            local failing_port_id = tostring(failing_port_reg.component_id)

            local fail_export_res = invoke_http(member_id, {
                action = "export",
                body = json.encode({ component_ids = { failing_port_id } }),
            }, mscope)
            test.eq(fail_export_res.status, 500)
            test.is_false(fail_export_res.body.success)

            local leftover_exports = {}
            if stg:exists("transfer") then
                local iter, iter_state = stg:readdir("transfer")
                if iter then
                    for entry in iter, iter_state do
                        if type(entry) == "table" and string.sub(tostring(entry.name), 1, 7) == "export-" then
                            leftover_exports[#leftover_exports + 1] = entry.name
                        end
                    end
                end
            end
            test.eq(#leftover_exports, 0, "failed portable export must leave zero orphaned export-* dirs in scratch storage")
        end)
    end)
end

return { run = test.run_cases(define_tests) }
