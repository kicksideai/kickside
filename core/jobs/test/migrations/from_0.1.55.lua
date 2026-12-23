-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A queue with waiting, running and finished work keeps every job, run and cleanup receipt.
-- from: 0.1.55
-- covers: kickside.core.jobs.migrations:25_retention_order kickside.core.jobs.migrations:27_disabled_slots kickside.core.jobs.migrations:30_retention_by_type
-- with: kickside/execution@0.2.3 kickside/contract@0.2.4 kickside/component@0.2.5 kickside/core@0.2.6
local test = require("test")

local PENDING = "00000000-0000-4000-8000-000000000001"
local RUNNING = "00000000-0000-4000-8000-000000000002"
local DONE = "00000000-0000-4000-8000-000000000003"
local THREAD = "00000000-0000-4000-8000-000000000010"

local function execute(db, statement)
    local _, err = db:execute(statement)
    test.is_nil(err, statement)
end

local function one(db, from)
    local rows, err = db:query("SELECT COUNT(*) AS n FROM " .. from)
    test.is_nil(err, from)
    test.eq(tonumber(rows[1].n), 1, from)
end

local function job(db, id, key, status, slot, extra_columns, extra_values)
    execute(db, "INSERT INTO kickside_job (id,job_type,job_identity,owner_kind,owner_id,payload,status,priority,attempts,max_attempts,"
        .. "concurrency_key,idempotency_key,slot,wake_key,wake_enabled,created_at,updated_at" .. extra_columns .. ") VALUES ('" .. id
        .. "','acme:job','acme:" .. key .. "','fixture','owner-1','{\"retained\":true}','" .. status .. "',7,1,5,'" .. key .. "','" .. key
        .. "'," .. slot .. ",'acme:wake',FALSE,'2026-10-01T00:00:00Z','2026-10-02T00:00:00Z'" .. extra_values .. ")")
end

return {
    seed = function(db)
        job(db, PENDING, "pending", "pending", "TRUE", "", "")
        job(db, RUNNING, "running", "running", "FALSE", ",lease_token,lease_until,heartbeat_at",
            ",'lease-1','2026-10-03T00:00:00Z','2026-10-02T00:00:00Z'")
        job(db, DONE, "done", "done", "FALSE", ",finished_at", ",'2026-10-03T00:00:00Z'")
        execute(db, "INSERT INTO kickside_job_run (id,job_id,job_type,owner_kind,owner_id,attempt_no,execution_seq,status,started_at,"
            .. "finished_at,result_json) VALUES ('00000000-0000-4000-8000-000000000004','" .. DONE
            .. "','acme:job','fixture','owner-1',1,1,'success','2026-10-02T00:00:00Z','2026-10-03T00:00:00Z','{\"ok\":true}')")
        execute(db, "INSERT INTO kickside_job_thread_cleanup (thread_id,started,next_page_seq,completed_at) VALUES ('" .. THREAD
            .. "',TRUE,1,'2026-10-03T00:00:00Z')")
        execute(db, "INSERT INTO kickside_job_thread_cleanup_receipt (thread_id,page_seq,processed,done,discarded_json,unresolved_json,"
            .. "created_at,acknowledged_at) VALUES ('" .. THREAD .. "',0,2,TRUE,'[1]','[]','2026-10-02T00:00:00Z','2026-10-03T00:00:00Z')")
    end,
    check = function(db)
        for id, status in pairs({ [PENDING] = "pending", [RUNNING] = "running", [DONE] = "done" }) do
            one(db, "kickside_job WHERE id='" .. id .. "' AND status='" .. status .. "' AND job_type='acme:job' AND owner_kind='fixture'"
                .. " AND owner_id='owner-1' AND priority=7 AND attempts=1 AND max_attempts=5 AND wake_key='acme:wake'"
                .. " AND created_at='2026-10-01T00:00:00Z' AND payload='{\"retained\":true}'")
        end
        one(db, "kickside_job WHERE id='" .. RUNNING .. "' AND lease_token='lease-1' AND lease_until='2026-10-03T00:00:00Z'")
        one(db, "kickside_job_run WHERE job_id='" .. DONE .. "' AND status='success' AND attempt_no=1 AND execution_seq=1")
        one(db, "kickside_job_thread_cleanup WHERE thread_id='" .. THREAD .. "' AND next_page_seq=1")
        one(db, "kickside_job_thread_cleanup_receipt WHERE thread_id='" .. THREAD
            .. "' AND page_seq=0 AND processed=2 AND discarded_json='[1]' AND acknowledged_at='2026-10-03T00:00:00Z'")
    end,
}
