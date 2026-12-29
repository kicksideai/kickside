-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local security = require("security")

local RUNNER = "kickside.automation.recurring.fixture:list_race_runner"
local OWNER = "race_owner"

local function invoke(args)
    return funcs.new()
        :with_actor(security.new_actor(OWNER, {}))
        :with_scope(security.named_scope("wippy.security:process"))
        :call(RUNNER, args)
end

local function task_ids(tasks)
    local ids = {}
    for _, task in ipairs(tasks or {}) do
        ids[#ids + 1] = task.id
    end
    return ids
end

local function vanished_not_found(stage, remove)
    return {
        stage = stage or "read_config",
        kind = errors.NOT_FOUND,
        preset = "automation_not_found",
        remove = remove ~= false,
    }
end

local function vanished_access_denied(stage, remove)
    return {
        stage = stage or "status",
        kind = errors.PERMISSION_DENIED,
        preset = "component_access_denied",
        remove = remove ~= false,
    }
end

return { run = test.run_cases(function()
    test.describe("RecurringTasks list concurrent deletion races", function()
        test.it("issues a single query on the normal non-race path", function()
            local res, err = invoke({
                scenario = { ids = { "a", "b", "c" } },
                call = { action = "list", limit = 2 },
                with_queries = true,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.queries, 1)
            test.eq(res.queries[1].offset, 0)
            test.eq(res.queries[1].limit, 3)
            test.eq(res.result.count, 2)
            test.eq(res.result.tasks[1].id, "a")
            test.eq(res.result.tasks[2].id, "b")
            test.eq(res.result.next_cursor, "2")
        end)

        test.it("returns an empty page when the only task vanishes during read_config with NOT_FOUND", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a" },
                    failures = { a = vanished_not_found("read_config", true) },
                },
                call = { action = "list" },
                with_queries = true,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.queries, 1)
            test.is_true(res.result.success)
            test.eq(res.result.count, 0)
            test.eq(#res.result.tasks, 0)
            test.is_nil(res.result.next_cursor)
        end)

        test.it("skips a task concealed as PERMISSION_DENIED during read_config or status", function()
            for _, stage in ipairs({ "read_config", "status" }) do
                local res, err = invoke({
                    scenario = {
                        ids = { "a" },
                        failures = { a = vanished_access_denied(stage, true) },
                    },
                    call = { action = "list" },
                })
                test.is_nil(err, stage .. ": " .. tostring(err))
                test.is_true(res.success)
                test.eq(res.count, 0)
                test.eq(#res.tasks, 0)
                test.is_nil(res.next_cursor)
            end
        end)

        test.it("skips vanished rows across read_config and status while returning remaining live tasks", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b", "c", "d" },
                    failures = {
                        a = vanished_not_found("read_config", true),
                        c = vanished_access_denied("status", true),
                    },
                },
                call = { action = "list" },
            })
            test.is_nil(err, tostring(err))
            test.is_true(res.success)
            test.eq(res.count, 2)
            local ids = task_ids(res.tasks)
            test.eq(#ids, 2)
            test.eq(ids[1], "b")
            test.eq(ids[2], "d")
            test.is_nil(res.next_cursor)
        end)

        test.it("does not drop the second task or emit a bogus next_cursor when the first of two vanishes with limit=1", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b" },
                    failures = {
                        a = vanished_not_found("read_config", true),
                    },
                },
                call = { action = "list", limit = 1 },
                with_queries = true,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.queries, 2)
            test.is_true(res.result.success)
            test.eq(res.result.count, 1)
            test.eq(res.result.tasks[1].id, "b")
            test.is_nil(res.result.next_cursor)
        end)

        test.it("pages across remaining live tasks without drops or duplicates when page 1 loses its first row", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b", "c" },
                    failures = {
                        a = vanished_not_found("read_config", true),
                    },
                },
                limit = 1,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.pages, 2)
            test.eq(#res.queries, 3)
            test.eq(res.pages[1].count, 1)
            test.eq(res.pages[1].tasks[1].id, "b")
            test.eq(res.pages[1].next_cursor, "1")
            test.eq(res.pages[2].count, 1)
            test.eq(res.pages[2].tasks[1].id, "c")
            test.is_nil(res.pages[2].next_cursor)
        end)

        test.it("refills across multiple vanished rows in one page request", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b", "c" },
                    failures = {
                        a = vanished_not_found("read_config", true),
                        b = vanished_access_denied("status", true),
                    },
                },
                call = { action = "list", limit = 1 },
                with_queries = true,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.queries, 2)
            test.eq(res.result.count, 1)
            test.eq(res.result.tasks[1].id, "c")
            test.is_nil(res.result.next_cursor)
        end)

        test.it("pages cleanly when a middle row vanishes mid-page with limit=2", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b", "c", "d" },
                    failures = {
                        b = vanished_access_denied("status", true),
                    },
                },
                limit = 2,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.pages, 2)
            test.eq(res.pages[1].count, 2)
            test.eq(res.pages[1].tasks[1].id, "a")
            test.eq(res.pages[1].tasks[2].id, "c")
            test.eq(res.pages[1].next_cursor, "2")
            test.eq(res.pages[2].count, 1)
            test.eq(res.pages[2].tasks[1].id, "d")
            test.is_nil(res.pages[2].next_cursor)
        end)

        test.it("terminates and pages cleanly even if a vanished row lingers in component.query", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b", "c" },
                    failures = {
                        a = vanished_access_denied("read_config", false),
                    },
                },
                limit = 1,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.pages, 2)
            test.eq(res.pages[1].count, 1)
            test.eq(res.pages[1].tasks[1].id, "b")
            test.eq(res.pages[1].next_cursor, "2")
            test.eq(res.pages[2].count, 1)
            test.eq(res.pages[2].tasks[1].id, "c")
            test.is_nil(res.pages[2].next_cursor)
        end)

        test.it("advances past a full MAX_LIMIT batch of lingering vanished rows without a wasted duplicate round", function()
            local ids = {}
            local failures = {}
            for i = 1, 101 do
                local id = string.format("v%03d", i)
                ids[#ids + 1] = id
                failures[id] = vanished_access_denied("read_config", false)
            end
            ids[#ids + 1] = "live"
            local res, err = invoke({
                scenario = { ids = ids, failures = failures },
                call = { action = "list", limit = 100 },
                with_queries = true,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.queries, 2)
            test.eq(res.result.count, 1)
            test.eq(res.result.tasks[1].id, "live")
            test.is_nil(res.result.next_cursor)
        end)

        test.it("returns retryable UNAVAILABLE instead of a stuck cursor when MAX_LIST_ROUNDS exhausts without live tasks", function()
            for _, remove in ipairs({ true, false }) do
                local ids = {}
                local failures = {}
                for i = 1, 80 do
                    local id = string.format("gone_%03d", i)
                    ids[#ids + 1] = id
                    failures[id] = vanished_not_found("read_config", remove)
                end
                local res, err = invoke({
                    scenario = { ids = ids, failures = failures },
                    call = { action = "list", limit = 1 },
                })
                test.is_nil(res, "remove=" .. tostring(remove) .. " must fail instead of returning empty next_cursor")
                test.is_true(errors.is(err, errors.UNAVAILABLE), tostring(err))
                test.is_true((err :: any):retryable(), tostring(err))
            end
        end)

        test.it("rejects non-finite and out-of-range cursor strings as INVALID", function()
            for _, bad in ipairs({ "inf", "-inf", "+inf", "nan", "1e309" }) do
                local res, err = invoke({
                    scenario = { ids = { "a" } },
                    call = { action = "list", cursor = bad },
                })
                test.is_nil(res, "cursor=" .. bad)
                test.is_true(errors.is(err, errors.INVALID), bad .. ": " .. tostring(err))
            end
        end)

        test.it("propagates missing-binding automation_type_not_found errors instead of skipping the row", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b" },
                    failures = {
                        a = {
                            stage = "read_config",
                            kind = errors.NOT_FOUND,
                            preset = "automation_type_not_found",
                        },
                    },
                },
                call = { action = "list" },
            })
            test.is_nil(res)
            test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))
            test.contains(err:message(), "automation type not found")
        end)

        test.it("propagates non-row PERMISSION_DENIED errors instead of skipping the row", function()
            local cases = {
                {
                    name = "missing error_kind (dispatch/read-port refusal)",
                    failure = {
                        stage = "status",
                        kind = errors.PERMISSION_DENIED,
                        message = "get_access_context: permission denied by policy",
                    },
                },
                {
                    name = "actor-auth refusal with access error_kind",
                    failure = {
                        stage = "read_config",
                        kind = errors.PERMISSION_DENIED,
                        message = "No authenticated actor found",
                        details = { error_kind = "access" },
                    },
                },
            }
            for _, case in ipairs(cases) do
                local res, err = invoke({
                    scenario = { ids = { "a" }, failures = { a = case.failure } },
                    call = { action = "list" },
                })
                test.is_nil(res, case.name)
                test.is_true(errors.is(err, errors.PERMISSION_DENIED), case.name .. ": " .. tostring(err))
                test.contains(err:message(), case.failure.message)
            end
        end)

        test.it("propagates unexpected INTERNAL and UNAVAILABLE errors without swallowing them", function()
            local internal_res, internal_err = invoke({
                scenario = {
                    ids = { "a", "b" },
                    failures = {
                        a = { stage = "read_config", kind = errors.INTERNAL, message = "database read failed" },
                    },
                },
                call = { action = "list" },
            })
            test.is_nil(internal_res)
            test.is_true(errors.is(internal_err, errors.INTERNAL), tostring(internal_err))
            test.contains(internal_err:message(), "database read failed")

            local unavail_res, unavail_err = invoke({
                scenario = {
                    ids = { "a", "b" },
                    failures = {
                        b = { stage = "status", kind = errors.UNAVAILABLE, message = "automation database unavailable" },
                    },
                },
                call = { action = "list" },
            })
            test.is_nil(unavail_res)
            test.is_true(errors.is(unavail_err, errors.UNAVAILABLE), tostring(unavail_err))
            test.contains(unavail_err:message(), "automation database unavailable")
        end)

        test.it("propagates registry missing-target NOT_FOUND errors instead of skipping the row", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a" },
                    failures = {
                        a = {
                            stage = "read_config",
                            kind = errors.NOT_FOUND,
                            message = "function target not found",
                            details = { target = "kickside.automation:automation" },
                        },
                    },
                },
                call = { action = "list" },
            })
            test.is_nil(res)
            test.is_true(errors.is(err, errors.NOT_FOUND), tostring(err))
            test.contains(err:message(), "function target not found")
        end)
    end)
end) }
