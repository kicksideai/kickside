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

return { run = test.run_cases(function()
    test.describe("RecurringTasks list concurrent deletion races", function()
        test.it("returns an empty page when the only task vanishes during read_config with NOT_FOUND", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a" },
                    failures = { a = { stage = "read_config", kind = errors.NOT_FOUND, remove = true } },
                },
                call = { action = "list" },
            })
            test.is_nil(err, tostring(err))
            test.is_true(res.success)
            test.eq(res.count, 0)
            test.eq(#res.tasks, 0)
            test.is_nil(res.next_cursor)
        end)

        test.it("skips a task concealed as PERMISSION_DENIED during read_config or status", function()
            for _, stage in ipairs({ "read_config", "status" }) do
                local res, err = invoke({
                    scenario = {
                        ids = { "a" },
                        failures = { a = { stage = stage, kind = errors.PERMISSION_DENIED, remove = true } },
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
                        a = { stage = "read_config", kind = errors.NOT_FOUND, remove = true },
                        c = { stage = "status", kind = errors.PERMISSION_DENIED, remove = true },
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
                        a = { stage = "read_config", kind = errors.NOT_FOUND, remove = true },
                    },
                },
                call = { action = "list", limit = 1 },
            })
            test.is_nil(err, tostring(err))
            test.is_true(res.success)
            test.eq(res.count, 1)
            test.eq(res.tasks[1].id, "b")
            test.is_nil(res.next_cursor)
        end)

        test.it("pages across remaining live tasks without drops or duplicates when page 1 loses its first row", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b", "c" },
                    failures = {
                        a = { stage = "read_config", kind = errors.NOT_FOUND, remove = true },
                    },
                },
                limit = 1,
            })
            test.is_nil(err, tostring(err))
            test.eq(#res.pages, 2)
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
                        a = { stage = "read_config", kind = errors.NOT_FOUND, remove = true },
                        b = { stage = "status", kind = errors.PERMISSION_DENIED, remove = true },
                    },
                },
                call = { action = "list", limit = 1 },
            })
            test.is_nil(err, tostring(err))
            test.eq(res.count, 1)
            test.eq(res.tasks[1].id, "c")
            test.is_nil(res.next_cursor)
        end)

        test.it("pages cleanly when a middle row vanishes mid-page with limit=2", function()
            local res, err = invoke({
                scenario = {
                    ids = { "a", "b", "c", "d" },
                    failures = {
                        b = { stage = "status", kind = errors.PERMISSION_DENIED, remove = true },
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
                        a = { stage = "read_config", kind = errors.PERMISSION_DENIED, remove = false },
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
