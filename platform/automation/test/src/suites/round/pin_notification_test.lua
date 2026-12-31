-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A committed pin advance keeps its retry intent until the retention service
-- is told. The live dispatcher slot repeats it at the stored deadline.
local test = require("test")
local funcs = require("funcs")
local process = require("process")
local channel = require("channel")
local time = require("time")
local security = require("security")
local drive = require("drive")
local pin = require("retention_pin")
local notifier = require("notifier")
local h = require("round_harness")

type Map = { [string]: any }

local KEY = "pin_notification"

local function define_tests()
    test.describe("automation pin advance with a failed retention notification", function()
        local worker: string? = nil
        local mailbox: any = nil

        test.after_each(function()
            if worker then h.stop_worker(worker); worker = nil end
            if mailbox then
                process.registry.unregister(notifier.NAME, process.registry.CONSISTENT)
                process.unlisten(mailbox)
                mailbox = nil
            end
        end)

        test.it("wakes the retention service at the retry deadline and then clears the intent", function()
            h.await_migrations()
            local env = h.setup("round_pin_notification")
            local automation_id, thread_id = env.automation_id, env.thread_id
            local consumer = "drive:" .. automation_id .. ":" .. KEY
            env.append("consumed")
            h.new_drive({ automation_id = automation_id, drive_key = KEY, source_kind = "event",
                source_thread_id = thread_id, action = { source_ref = "fixture:pin_notification", event_type = h.EVENT_TYPE } })
            local core = h.db()
            local receipt, pin_err = pin.pin_lower(core, { thread_id = thread_id, consumer_key = consumer,
                command_id = "install:" .. automation_id, command_generation = 1, target_cursor = 0 })
            core:release()
            test.is_nil(pin_err, tostring(pin_err))
            local head = tonumber(h.query("SELECT MAX(seq) AS seq FROM kickside_event WHERE thread_id=$1", { thread_id })[1].seq)
            h.set_drive(automation_id, KEY, "event_seq=$1,pin_generation=$2,pin_advance_cursor=$3,pin_next_at=$4",
                { head, receipt.pin_generation, head, drive.utc_now() })

            mailbox = assert(process.listen(notifier.TOPIC))
            assert(process.registry.register(notifier.NAME, nil, process.registry.CONSISTENT))
            local refusing = env.scope:with(assert(security.policy("kickside.automation:pin_notification_deny")))
            local advanced, advance_err = funcs.new():with_actor(env.actor):with_scope(refusing)
                :call("kickside.automation:pin_advance_probe", { automation_id = automation_id, drive_key = KEY })
            test.is_nil(advance_err, tostring(advance_err))
            test.is_false(advanced)
            local raised = h.query("SELECT cursor_seq FROM kickside_retention_pin WHERE thread_id=$1 AND consumer_key=$2",
                { thread_id, consumer })[1]
            test.eq(tonumber(raised.cursor_seq), head, "the pin advance is committed")
            local waiting = h.read_drive(automation_id, KEY)
            test.eq(waiting.pin_advance_cursor, head, "the retry intent stays")
            test.not_nil(waiting.pin_error_json)
            test.is_true(drive.after(waiting.pin_next_at, drive.utc_now()))

            worker = h.start_worker()
            local deadline = time.after("60s")
            local wake: Map? = nil
            while wake == nil do
                local selected = channel.select({ mailbox:case_receive(), deadline:case_receive() })
                if selected.channel == deadline then error("the dispatcher never notifies the retention service") end
                local change = selected.value
                if change.kind == "pin_advanced" and change.thread_id == thread_id then wake = change end
            end
            test.is_false(drive.after(waiting.pin_next_at, drive.utc_now()), "the retry waits for its deadline")

            -- The dispatcher records the repeated advance after its notification.
            while h.read_drive(automation_id, KEY).pin_advance_cursor ~= nil do
                local selected = channel.select({ deadline:case_receive(), time.after("10ms"):case_receive() })
                if selected.channel == deadline then error("the dispatcher keeps the settled intent") end
            end
            local settled = h.read_drive(automation_id, KEY)
            test.is_nil(settled.pin_next_at)
            test.is_nil(settled.pin_error_json)
        end)
    end)
end

return { run = test.run_cases(define_tests) }
