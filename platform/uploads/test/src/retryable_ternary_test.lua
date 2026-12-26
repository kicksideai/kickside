-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local funcs = require("funcs")
local artifact_cleanup_repo = require("artifact_cleanup_repo")

local function with_temp_entries(setup: (any) -> string, arg: any): any
    local snap = assert(registry.snapshot())
    local changes = snap:changes()
    local created: { string } = {}
    local proxy = {
        create = function(_, entry: any)
            created[#created + 1] = entry.id.ns .. ":" .. entry.id.name
            return changes:create(entry)
        end,
    }
    local target = setup(proxy)
    local _, apply_err = changes:apply()
    assert(not apply_err, tostring(apply_err))
    local ok, result, call_err = pcall(funcs.call, target, arg)
    local cleanup = assert(registry.snapshot()):changes()
    for _, id in ipairs(created) do cleanup:delete(id) end
    local _, cleanup_err = cleanup:apply()
    assert(ok, tostring(result))
    assert(not cleanup_err, tostring(cleanup_err))
    assert(not call_err, tostring(call_err))
    return result
end

local function define_tests()
    test.describe("Uploads ternary :retryable() and structured error regression tests", function()
        test.it("pipeline callback_error prefers unset retryable=nil failure over explicit retryable=false in both orders", function()
            local prod = assert(registry.get("kickside.uploads:pipeline"))
            local ns = "app.uploads_pipeline_retryable_probe"
            local res = with_temp_entries(function(changes)
                changes:create({
                    id = { ns = ns, name = "state" },
                    kind = "library.lua",
                    data = { source = "return { seq = {}, idx = 0 }\n" },
                })
                changes:create({
                    id = { ns = ns, name = "upload_tokens" },
                    kind = "library.lua",
                    data = {
                        source = [[
local M = {}
function M.unpack(token)
    return {
        upload_id = "u-1",
        function_id = "app:cb",
        actor_id = "user-1",
        actor_context = { kind = "user", id = "user-1" },
        original_callback = token,
    }, nil
end
return M
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "jobs" },
                    kind = "library.lua",
                    data = {
                        imports = { state = ns .. ":state" },
                        source = [[
local state = require("state")
local M = {}
function M.enqueue()
    state.idx = state.idx + 1
    local spec = state.seq[state.idx]
    return nil, errors.new({ kind = spec.kind, message = spec.message, retryable = spec.retryable })
end
return M
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "subject" },
                    kind = "library.lua",
                    data = {
                        source = prod.data.source,
                        modules = { "logger", "hash", "security", "funcs" },
                        imports = {
                            upload_record_repo = "kickside.uploads.persist:upload_record_repo",
                            upload_type = "kickside.uploads:upload_type",
                            upload_tokens = ns .. ":upload_tokens",
                            types = "kickside.uploads:types",
                            execution_identity = "kickside.execution:execution_identity",
                            trace_context = "kickside.execution:trace",
                            jobs = ns .. ":jobs",
                            artifact_parts_repo = "kickside.uploads.persist:artifact_parts_repo",
                            artifact_content_repo = "kickside.uploads.persist:artifact_content_repo",
                            uploads_resources = "kickside.uploads.binding:uploads_resources",
                            relocation_cleanup_repo = "kickside.uploads.persist:relocation_cleanup_repo",
                            metadata_sanitizer = "kickside.uploads:metadata_sanitizer",
                            error_envelope = "kickside.contract:error_envelope",
                        },
                    },
                })
                changes:create({
                    id = { ns = ns, name = "driver" },
                    kind = "function.lua",
                    data = {
                        method = "run",
                        imports = { state = ns .. ":state", subject = ns .. ":subject" },
                        source = [[
local state = require("state")
local subject = require("subject")
local function invoke(seq)
    state.seq = seq
    state.idx = 0
    local upload = {
        uuid = "u-1",
        actor_id = "user-1",
        metadata = { __upload_tokens = { "tok-1", "tok-2" } },
    }
    local ok, err = subject.invoke_upload_token(upload, true, nil)
    return { ok = ok, msg = err and err:message() or nil, retryable = err and err:retryable() }
end
return {
    run = function()
        local perm_then_nil = invoke({
            { kind = errors.INVALID, message = "permanent", retryable = false },
            { kind = errors.UNKNOWN, message = "unset_retryable", retryable = nil },
        })
        local nil_then_perm = invoke({
            { kind = errors.UNKNOWN, message = "unset_retryable", retryable = nil },
            { kind = errors.INVALID, message = "permanent", retryable = false },
        })
        return { perm_then_nil = perm_then_nil, nil_then_perm = nil_then_perm }
    end,
}
]],
                    },
                })
                return ns .. ":driver"
            end, {})

            test.is_false(res.perm_then_nil.ok)
            test.eq(res.perm_then_nil.msg, "unset_retryable")
            test.is_nil(res.perm_then_nil.retryable)
            test.is_false(res.nil_then_perm.ok)
            test.eq(res.nil_then_perm.msg, "unset_retryable")
            test.is_nil(res.nil_then_perm.retryable)
        end)

        test.it("retention does not mark NOT_FOUND with retryable=nil as permanently blocked", function()
            local prod = assert(registry.get("kickside.uploads:retention"))
            local ns = "app.uploads_retention_retryable_probe"
            local res = with_temp_entries(function(changes)
                changes:create({
                    id = { ns = ns, name = "state" },
                    kind = "library.lua",
                    data = { source = "return { retryable = nil }\n" },
                })
                changes:create({
                    id = { ns = ns, name = "jobs" },
                    kind = "library.lua",
                    data = {
                        source = [[
return {
    get_job = function()
        return { job_type = "kickside.uploads.service:process_job_proc", payload = '{"upload_id":"u-ret-1"}' }, nil
    end,
}
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "policy" },
                    kind = "library.lua",
                    data = {
                        source = [[
return {
    policy = function()
        return { batch_deleted_read_model = 10, deleted_read_model_ms = 1000, orphan_blob_ms = 1000,
            batch_orphan_blob = 10, incomplete_upload_ms = 1000, batch_incomplete_upload = 10 }, nil
    end,
}
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "resources" },
                    kind = "library.lua",
                    data = {
                        source = "return { get_db = function() return { release = function() end }, nil end }\n",
                    },
                })
                changes:create({
                    id = { ns = ns, name = "query_repo" },
                    kind = "library.lua",
                    data = {
                        source = [[
return {
    list_checkpoints = function()
        return { { uuid = "u-ret-1", actor_id = "user-1" } }, nil, nil
    end,
}
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "process_job" },
                    kind = "library.lua",
                    data = {
                        imports = { state = ns .. ":state" },
                        source = [[
local state = require("state")
return {
    recover = function()
        return false, errors.new({ kind = errors.NOT_FOUND, message = "missing component", retryable = state.retryable })
    end,
}
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "subject" },
                    kind = "library.lua",
                    data = {
                        source = prod.data.source,
                        modules = { "time", "contract" },
                        imports = {
                            clock = "kickside.core.jobs:clock",
                            jobs = ns .. ":jobs",
                            persisted_json = "kickside.contract:persisted_json",
                            process_job = ns .. ":process_job",
                            upload_query_repo = ns .. ":query_repo",
                            uploads_resources = ns .. ":resources",
                            upload_types = "kickside.uploads:types",
                            uploads_retention_policy = ns .. ":policy",
                            upload_read_model_retention = "kickside.uploads.persist:read_model_retention",
                            artifact_cleanup_repo = "kickside.uploads.persist:artifact_cleanup_repo",
                            processing_hooks = "kickside.uploads.binding:processing_hooks_default",
                        },
                    },
                })
                changes:create({
                    id = { ns = ns, name = "driver" },
                    kind = "function.lua",
                    data = {
                        method = "run",
                        imports = { state = ns .. ":state", subject = ns .. ":subject" },
                        source = [[
local state = require("state")
local subject = require("subject")
local input = { change = { kind = "lease_released", job_id = "job-1", owner_locator = { kind = "user", id = "user-1" } } }
return {
    run = function()
        state.retryable = nil
        local r_nil = subject.run(input)
        state.retryable = false
        local r_false = subject.run(input)
        return {
            nil_success = r_nil.success,
            nil_blocked = r_nil.blocked and #r_nil.blocked or 0,
            false_success = r_false.success,
            false_blocked = r_false.blocked and #r_false.blocked or 0,
        }
    end,
}
]],
                    },
                })
                return ns .. ":driver"
            end, {})

            test.is_false(res.nil_success)
            test.eq(res.nil_blocked, 0)
            test.is_true(res.false_success)
            test.eq(res.false_blocked, 1)
        end)

        test.it("process_job handles UNAVAILABLE retryable=nil, structured missing/lookup errors, and non-permanent callback errors", function()
            local prod = assert(registry.get("kickside.uploads.service:process_dead"))
            local ns = "app.uploads_process_job_retryable_probe"
            local res = with_temp_entries(function(changes)
                changes:create({
                    id = { ns = ns, name = "state" },
                    kind = "library.lua",
                    data = { source = "return { get_err = nil, cb_err = nil, cb_calls = 0 }\n" },
                })
                changes:create({
                    id = { ns = ns, name = "query_repo" },
                    kind = "library.lua",
                    data = {
                        imports = { state = ns .. ":state" },
                        source = [[
local state = require("state")
return {
    get = function()
        if state.get_err then return nil, state.get_err end
        return { uuid = "u-pj-1", actor_id = "user-1", storage_state = "completed", metadata = {} }, nil
    end,
    checkpoint_published_tx = function() return false, nil end,
}
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "record_repo" },
                    kind = "library.lua",
                    data = {
                        source = [[
return {
    lock_settlement_tx = function() return { storage_state = "uploaded" }, nil end,
    settle_tx = function() return true, nil end,
}
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "pipeline_lib" },
                    kind = "library.lua",
                    data = {
                        imports = { state = ns .. ":state" },
                        source = [[
local state = require("state")
return {
    invoke_upload_token = function()
        state.cb_calls = state.cb_calls + 1
        return false, state.cb_err, false
    end,
}
]],
                    },
                })
                changes:create({
                    id = { ns = ns, name = "subject" },
                    kind = "library.lua",
                    data = {
                        source = prod.data.source,
                        modules = { "logger", "sql", "json" },
                        imports = {
                            jobs_config = "kickside.core.jobs:config",
                            threads_writer = "kickside.core.threads.persist:writer",
                            retention_notifier = "kickside.core.retention:notifier",
                            upload_record_repo = ns .. ":record_repo",
                            upload_query_repo = ns .. ":query_repo",
                            pipeline_lib = ns .. ":pipeline_lib",
                            types = "kickside.uploads:types",
                            jobs = "kickside.core.jobs:jobs",
                            job_types = "kickside.core.jobs:types",
                            processing_hooks = "kickside.uploads.binding:processing_hooks_default",
                            trace_context = "kickside.execution:trace",
                        },
                    },
                })
                changes:create({
                    id = { ns = ns, name = "driver" },
                    kind = "function.lua",
                    data = {
                        method = "run",
                        imports = { state = ns .. ":state", subject = ns .. ":subject" },
                        source = [[
local state = require("state")
local subject = require("subject")
return {
    run = function()
        -- 1) Missing upload_id returns structured INVALID non-retryable error
        local _, missing_err = subject.run({ payload = {} })

        -- 2) UNAVAILABLE with retryable=nil is wrapped to retryable=true
        state.get_err = errors.new({ kind = errors.UNAVAILABLE, message = "pool closing", retryable = nil })
        local _, unavail_err = subject.run({ payload = { upload_id = "u-pj-1" } })

        -- 3) Non-UNAVAILABLE lookup error returns structured INTERNAL retryable=true
        state.get_err = errors.new({ kind = errors.INTERNAL, message = "db glitch", retryable = nil })
        local _, internal_err = subject.run({ payload = { upload_id = "u-pj-1" } })

        -- 4) Callback error with retryable=nil during settle is NOT treated as permanent
        --    (aborts transaction for retry on first call instead of recursively re-settling as failed)
        state.get_err = nil
        state.cb_calls = 0
        state.cb_err = errors.new({ kind = errors.UNKNOWN, message = "transient unset", retryable = nil })
        local _, settle_err = subject.run({ payload = { upload_id = "u-pj-1" } })
        local calls_for_nil = state.cb_calls

        return {
            missing_type = type(missing_err),
            missing_kind = missing_err and missing_err:kind() or nil,
            missing_retryable = missing_err and missing_err:retryable(),
            unavail_kind = unavail_err and unavail_err:kind() or nil,
            unavail_retryable = unavail_err and unavail_err:retryable(),
            internal_type = type(internal_err),
            internal_kind = internal_err and internal_err:kind() or nil,
            internal_retryable = internal_err and internal_err:retryable(),
            settle_msg = settle_err and settle_err:message() or nil,
            calls_for_nil = calls_for_nil,
        }
    end,
}
]],
                    },
                })
                return ns .. ":driver"
            end, {})

            test.eq(res.missing_type, "userdata")
            test.eq(res.missing_kind, errors.INVALID)
            test.eq(res.missing_retryable, false)
            test.eq(res.unavail_kind, errors.UNAVAILABLE)
            test.eq(res.unavail_retryable, true)
            test.eq(res.internal_type, "userdata")
            test.eq(res.internal_kind, errors.INTERNAL)
            test.eq(res.internal_retryable, true)
            test.eq(res.settle_msg, "transient unset")
            test.eq(res.calls_for_nil, 1)
        end)

        test.it("uploads_mime and artifact_cleanup_repo return structured typed errors", function()
            local prod = assert(registry.get("kickside.uploads:uploads_mime"))
            local ns = "app.uploads_mime_error_probe"
            local mime_res = with_temp_entries(function(changes)
                changes:create({
                    id = { ns = ns, name = "upload_type" },
                    kind = "library.lua",
                    data = { source = "return { find_by_mime_or_ext = function() return nil, 'no match' end }\n" },
                })
                changes:create({
                    id = { ns = ns, name = "subject" },
                    kind = "library.lua",
                    data = {
                        source = prod.data.source,
                        modules = { "registry" },
                        imports = {
                            upload_type = ns .. ":upload_type",
                            artifact_schema = "kickside.uploads.persist:artifact_schema",
                        },
                    },
                })
                changes:create({
                    id = { ns = ns, name = "driver" },
                    kind = "function.lua",
                    data = {
                        method = "run",
                        imports = { subject = ns .. ":subject" },
                        source = [[
local subject = require("subject")
return {
    run = function()
        local _, err = subject.determine_upload_type("application/x-unknown", "sample.unknown")
        return { kind = err and err:kind() or nil, retryable = err and err:retryable(), t = type(err), msg = tostring(err) }
    end,
}
]],
                    },
                })
                return ns .. ":driver"
            end, {})
            test.eq(mime_res.t, "userdata")
            test.eq(mime_res.kind, errors.INVALID)
            test.eq(mime_res.retryable, false)
            test.contains(mime_res.msg, "Unsupported file type")

            local _, clean_err = artifact_cleanup_repo.delete_for_upload("")
            test.eq(type(clean_err), "userdata")
            test.is_true(errors.is(clean_err, errors.INVALID))
            test.eq(clean_err:retryable(), false)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
