-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local test = require("test")
local funcs = require("funcs")
local security = require("security")
local sql = require("sql")
local time = require("time")
local uuid = require("uuid")
local automation = require("automation")

local task_tool = "kickside.automation.agent:recurring_tasks"

local function history(id)
    return automation.history(id, {})
end

local run = test.run_cases(function()
    test.describe("Agent runs without a chat", function()
        test.it("gives the agent the name of the running user", function()
            local name = "Iteration Person " .. uuid.v4():sub(1, 8)
            local actor = security.new_actor(uuid.v7(), { full_name = name, security_groups = { "agents_test" } })
            local caller = funcs.new():with_actor(actor):with_scope(security.named_scope("wippy.security:process"))
            local result, err = caller:call("kickside.agents.invoke:agent_invoke", {
                config = { agent_id = "app.agent_iteration:named" }, input = { content = "Report the user name." } })
            test.is_nil(err, tostring(err))
            test.is_true(result.success, result.error and result.error.message)
            test.contains(result.content, "Running for " .. name)
        end)
    end)

    test.describe("Agent turn budgets in recurring tasks", function()
        local function run_task(agent, target)
            local owner = uuid.v7()
            local db = assert(sql.get("app:db"))
            local _, user_err = db:execute("INSERT INTO app_users (user_id, email, password_hash) VALUES ($1,$2,$3)",
                { owner, owner .. "@example.test", "fixture" })
            local _, group_err = db:execute("INSERT INTO app_user_groups (user_id, group_id) VALUES ($1,$2)",
                { owner, "app.agent_iteration:scope" })
            db:release()
            test.is_nil(user_err, tostring(user_err))
            test.is_nil(group_err, tostring(group_err))
            local actor = security.new_actor(owner, { security_groups = { "agents_test" } })
            local caller = funcs.new():with_actor(actor):with_scope(security.named_scope("wippy.security:process"))
            local created, create_err = caller:call(task_tool, {
                action = "create", title = "Iteration check", schedule = { type = "interval", expression = "1h" },
                target = { kind = "agent", agent_id = "app.agent_iteration:" .. agent,
                    prompt = "Fixture turn target " .. target },
            })
            test.is_nil(create_err, tostring(create_err))
            test.not_nil(created)
            local id = created.id
            local _, start_err = caller:call(task_tool, { action = "run_now", id = id })
            test.is_nil(start_err, tostring(start_err))
            for _ = 1, 180 do
                local page, read_err = caller:call("app.agent_iteration:history", id)
                test.is_nil(read_err, tostring(read_err))
                local row = page.entries[1]
                if row then
                    local status, status_err = caller:call(task_tool, { action = "get", id = id })
                    test.is_nil(status_err, tostring(status_err))
                    return row, status.task
                end
                time.sleep(500 * time.MILLISECOND)
            end
            error("Recurring task did not record a run")
        end

        test.it("completes on turn 12 with a configured budget of 12", function()
            local row, task = run_task("twelve", 12)
            test.eq(row.state, "resolved", row.error and row.error.message)
            test.eq(task.failed_runs, 0)
        end)

        test.it("completes on turn 60 with a configured budget of 60", function()
            local row, task = run_task("sixty", 60)
            test.eq(row.state, "resolved", row.error and row.error.message)
            test.eq(task.failed_runs, 0)
        end)

        test.it("records an exhausted occurrence as failed with its reason", function()
            local row, task = run_task("twelve", 60)
            test.eq(row.state, "dead")
            test.contains(row.error.message, "Maximum iterations reached without completion")
            test.eq(task.failed_runs, 1)
            test.eq(task.last_error.code, "provider_error")
            test.eq(task.last_error.message, row.error.message)
            test.not_nil(task.next_run_at)
        end)
    end)
end)

return { history = history, run = run }
