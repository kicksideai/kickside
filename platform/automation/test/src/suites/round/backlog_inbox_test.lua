-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A person's Inbox receives an event while long jobs hold every general worker.
-- Both steps between them, the round and the Inbox read model, run on the
-- capacity reserved for awaited work.
local test = require("test")
local time = require("time")
local channel = require("channel")
local process = require("process")
local uuid = require("uuid")
local jobs = require("jobs")
local config = require("jobs_config")
local h = require("round_harness")

type Map = { [string]: any }

local MANAGE_TOOL = "kickside.automation.agent:automations_manage"
local QUEUED = 10

return { run = test.run_cases(function()
    test.describe("automation delivery to the Inbox behind long jobs", function()
        local worker: string? = nil
        local started: any = nil
        local held: { Map } = {}
        local scope = ""

        local function release_held(): ()
            for _, job in ipairs(held) do process.send(job.pid, job.release_topic, {}) end
            held = {}
        end
        local function count(status: string): number
            local rows = h.query("SELECT COUNT(*) AS n FROM kickside_job WHERE owner_kind='test' AND owner_id=$1 AND status=$2", { scope, status })
            return tonumber(rows[1].n) :: number
        end
        local function hold(): ()
            local got = channel.select({ started:case_receive(), time.after("10s"):case_receive() })
            test.eq(got.channel, started, "a general worker takes a long job")
            held[#held + 1] = got.value:payload():data()
        end

        test.before_all(function() h.await_migrations() end)
        test.after_each(function()
            h.exec("UPDATE kickside_job SET status='cancelled', scheduled_at=NULL WHERE owner_kind='test' AND owner_id=$1 AND status='pending'", { scope })
            release_held()
            if worker then h.stop_worker(worker); worker = nil end
            if started then process.unlisten(started); started = nil end
        end)

        test.it("shows the event's item within seconds and lets the long jobs go on", function()
            local env = h.setup("round_inbox")
            local installed, install_err = env.caller:call(MANAGE_TOOL, { action = "install",
                type = "kickside.automation.round.fixture:event_kind",
                input = { thread_id = env.thread_id, start = "all", sink_port = "kickside.inbox.sink:inbox_item" } })
            test.is_nil(install_err, tostring(install_err))
            test.not_nil(installed)
            test.is_true(installed.success, tostring(installed.error))

            scope = uuid.v7()
            local topic = "round.inbox." .. scope
            started = process.listen(topic, { message = true })
            local db = h.db()
            local engine = tostring(db:type())
            db:release()
            local policy, policy_err = config.policy()
            test.is_nil(policy_err, tostring(policy_err))
            local general = engine == "sqlite" and policy.worker_count_sqlite or 1
            for index = 1, general + QUEUED do
                local queued, err = jobs.enqueue({ namespace = "round-inbox", scope = scope, key = tostring(index),
                    job_type = "kickside.automation:round_held_job", owner_locator = { kind = "test", id = scope },
                    immutable_payload = { reply_pid = tostring(process.pid()), reply_topic = topic } })
                test.is_nil(err, tostring(err))
                test.not_nil(queued)
            end
            worker = h.start_worker()
            for _ = 1, general do hold() end

            env.append("arrives during long jobs")
            local deadline = time.after("5s")
            local items: { Map } = {}
            while #items == 0 do
                local read, read_err = env.caller:call("kickside.automation:round_inbox_items_probe", {})
                test.is_nil(read_err, tostring(read_err))
                items = read
                local got = channel.select({ deadline:case_receive(), time.after("20ms"):case_receive() })
                test.is_true(#items > 0 or got.channel ~= deadline, "the event's item does not reach the Inbox within 5 s")
            end
            test.eq(#items, 1)
            test.contains(items[1].content, "record ")
            test.eq(count("running"), general, "long jobs still hold every general worker")
            test.eq(count("pending"), QUEUED, "the queued long jobs still wait")

            release_held()
            hold()
            test.is_true(count("done") >= 1, "a released worker finishes its long job and takes the next one")
        end)
    end)
end) }
