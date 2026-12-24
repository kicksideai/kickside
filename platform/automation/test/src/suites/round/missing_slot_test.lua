-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- An event automation whose slot job is gone keeps its source position: run_now
-- provisions a new job, and the live worker delivers the next event once.
local test = require("test")
local json = require("json")
local uuid = require("uuid")
local time = require("time")
local channel = require("channel")
local h = require("round_harness")

type Map = { [string]: any }

local MANAGE_TOOL = "kickside.automation.agent:automations_manage"

-- The sink records an item before its round commits the cursor past it.
local function await_cursor_past(automation_id: string, before: number): Map
    local deadline = time.after("5s")
    while true do
        local current = h.read_drive(automation_id, "main")
        if current.event_seq > before and current.round_token == nil then return current end
        local got = channel.select({ deadline:case_receive(), time.after("10ms"):case_receive() })
        if got.channel == deadline then error("round did not commit its cursor: " .. json.encode(current)) end
    end
end

local function delivered_texts(automation_id: string): { string }
    local texts: { string } = {}
    for _, row in ipairs(h.log_rows(automation_id, "main")) do
        local detail, err = json.decode(row.detail_json)
        test.is_nil(err, tostring(err))
        texts[#texts + 1] = detail.directive
    end
    return texts
end

return { run = test.run_cases(function()
    test.describe("run_now on a drive whose slot job is gone", function()
        local worker: string? = nil
        local listener: Map? = nil
        test.before_all(function() h.await_migrations() end)
        test.after_each(function()
            if worker then h.stop_worker(worker); worker = nil end
            if listener then h.close_round(listener); listener = nil end
        end)

        test.it("provisions a new job and delivers the next event once, without the earlier one", function()
            local env = h.setup("round_missing_slot")
            local installed = env.caller:call(MANAGE_TOOL, { action = "install",
                type = "kickside.automation.round.fixture:event_kind", input = { thread_id = env.thread_id, start = "all" } })
            test.is_true(installed.success, tostring(installed.error))
            local id = installed.id

            listener = h.listen_round(id, "main")
            env.append("first event")
            worker = h.start_worker()
            h.receive_logged(listener)
            local original = await_cursor_past(id, 0)
            h.stop_worker(worker)
            worker = nil
            h.close_round(listener)

            h.exec("DELETE FROM kickside_job WHERE id=$1", { original.job_id })
            env.append("second event")
            local retained = h.read_drive(id, "main")
            test.eq(retained.job_id, original.job_id, "the drive names the job that is gone")
            test.eq(retained.event_seq, original.event_seq, "the drive keeps its source position")

            local accepted, control_err = env.caller:call(MANAGE_TOOL, { action = "control", id = id,
                control = "run_now", request_id = uuid.v7() })
            test.is_nil(control_err, tostring(control_err))
            test.is_true(accepted.success)

            listener = h.listen_round(id, "main")
            worker = h.start_worker()
            h.receive_logged(listener)
            local served = await_cursor_past(id, original.event_seq)
            test.not_nil(served.job_id)
            test.is_true(served.job_id ~= original.job_id, "the drive has a new job")
            local jobs = h.query("SELECT status FROM kickside_job WHERE id=$1", { served.job_id })
            test.eq(#jobs, 1, "the drive's new job exists")

            -- The probe has the lowest priority: its claim follows every due round.
            h.await_worker_pass("missing-slot-settled-" .. uuid.v7())
            test.eq(json.encode(delivered_texts(id)), json.encode({ "first event", "second event" }))
        end)
    end)
end) }
