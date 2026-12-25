-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local registry = require("registry")
local funcs = require("funcs")

local JOB = { id = "job-1", lease_token = "tok-1", execution_seq = 1 }
local LIB_ID = "app:refresh_worker_retryable_lib"
local HARNESS_ID = "app:refresh_worker_retryable_harness"

local HARNESS_SOURCE = [[
local stub = require("stub")
local worker = require("worker")
local M = {}
function M.run(args)
    stub.reset()
    local kind = args.kind
    local err = nil
    if kind then
        err = errors.new({ kind = kind, retryable = args.retryable, message = args.message })
    end
    if args.op == "run" then
        stub.set_run_as(nil, err)
        local res, out_err = worker.run({ job = args.job, payload = { component_id = "conn-1" } })
        return {
            res = res,
            err_msg = out_err and tostring(out_err) or nil,
            err_kind = (type(out_err) == "userdata") and out_err:kind() or nil,
            err_retryable = (type(out_err) == "userdata") and out_err:retryable() or nil,
            completed = stub.completed(),
        }, nil
    end
    stub.set_open(nil, err)
    local answer = worker.apply({ component_id = "conn-1", generation = 1, job = args.job })
    return {
        success = answer.success,
        retriable = answer.retriable,
        err_msg = answer.error and tostring(answer.error) or nil,
    }, nil
end
return M
]]

local function with_harness(fn: () -> ())
    local original = assert(registry.current_version())
    local entry = assert(registry.get("kickside.oauth:refresh_connection"))
    local changes = assert(registry.snapshot()):changes()
    local imports: { [string]: string } = {}
    for _, dep in ipairs({ "jobs", "refresh_schedule", "execution_identity", "component", "refresh_once" }) do
        local alias_id = "app:refresh_worker_retryable_dep_" .. dep
        changes:create({
            id = alias_id,
            kind = "library.lua",
            data = {
                source = "return require('stub')",
                imports = { stub = "app:refresh_worker_retryable_stub" },
            },
        })
        imports[dep] = alias_id
    end
    changes:create({
        id = LIB_ID,
        kind = "library.lua",
        data = { source = entry.data.source, modules = { "time" }, imports = imports },
    })
    changes:create({
        id = HARNESS_ID,
        kind = "function.lua",
        data = {
            source = HARNESS_SOURCE,
            method = "run",
            imports = {
                stub = "app:refresh_worker_retryable_stub",
                worker = LIB_ID,
            },
        },
    })
    test.is_nil(select(2, changes:apply()))
    local ok, failure = pcall(fn)
    test.is_nil(select(2, registry.apply_version(original)))
    if not ok then error(failure) end
end

local function define_tests()
    test.describe("OAuth refresh_worker retryable ternary handling", function()
        test.it("retries instead of parking when execution_identity.run_as fails with unset retryable (nil)", function()
            with_harness(function()
                local out, call_err = funcs.call(HARNESS_ID, {
                    op = "run", job = JOB, kind = errors.UNAVAILABLE, message = "db connection reset",
                })
                test.is_nil(call_err, tostring(call_err))
                test.is_nil(out.res)
                test.eq(out.err_kind, errors.UNAVAILABLE)
                test.is_nil(out.err_retryable)
                test.contains(tostring(out.err_msg), "db connection reset")
                test.eq(#out.completed, 0, "unset-retryable error must not park the refresh job")
            end)
        end)

        test.it("parks the refresh job when execution_identity.run_as explicitly sets retryable = false", function()
            with_harness(function()
                local out, call_err = funcs.call(HARNESS_ID, {
                    op = "run", job = JOB, kind = errors.PERMISSION_DENIED, retryable = false, message = "grant revoked",
                })
                test.is_nil(call_err, tostring(call_err))
                test.is_nil(out.err_msg)
                test.is_true(out.res and out.res.self_completed == true)
                test.eq(#out.completed, 1)
                test.eq(out.completed[1].opts.record.status, "parked")
                test.contains(tostring(out.completed[1].opts.record.error), "grant revoked")
            end)
        end)

        test.it("treats unset-retryable UNAVAILABLE from component.open as retriable in apply", function()
            with_harness(function()
                local out, call_err = funcs.call(HARNESS_ID, {
                    op = "apply", job = JOB, kind = errors.UNAVAILABLE, message = "component store busy",
                })
                test.is_nil(call_err, tostring(call_err))
                test.eq(out.success, false)
                test.eq(out.retriable, true)
                test.contains(tostring(out.err_msg), "component store busy")
            end)
        end)

        test.it("treats PERMISSION_DENIED and explicit retryable=false from component.open as non-retriable in apply", function()
            with_harness(function()
                local denied, err1 = funcs.call(HARNESS_ID, {
                    op = "apply", job = JOB, kind = errors.PERMISSION_DENIED, message = "no access",
                })
                test.is_nil(err1, tostring(err1))
                test.eq(denied.success, false)
                test.eq(denied.retriable, false)

                local perm, err2 = funcs.call(HARNESS_ID, {
                    op = "apply", job = JOB, kind = errors.INTERNAL, retryable = false, message = "permanent open refusal",
                })
                test.is_nil(err2, tostring(err2))
                test.eq(perm.success, false)
                test.eq(perm.retriable, false)
            end)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
