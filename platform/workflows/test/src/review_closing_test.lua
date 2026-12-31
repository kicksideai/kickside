-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local uuid = require("uuid")
local security = require("security")
local funcs = require("funcs")
local json = require("json")
local time = require("time")
local sql = require("sql")
local jobs_claim = require("jobs_claim")
local lifecycle = require("lifecycle")
local repo = require("repo")
local workflow = require("workflow")
local publish = require("publish")
local component = require("component")
local store = require("store")
local users = require("users")
local groups = require("groups")
local writable = require("writable")
local inbox_reader = require("inbox_reader")
local inbox_resolve = require("inbox_resolve")
local maintenance = require("maintenance")
local client = require("client")
local run_state = require("run_state")
local runs_debug = require("runs_debug")
local resume_decision = require("resume_decision")

type Map = { [string]: any }

local function project_inbox(thread_id)
    local db = assert(sql.get("app:db"))
    local rows = assert(db:query("SELECT c.id AS cursor_id,j.* FROM kickside_projection_cursor c"
        .. " JOIN kickside_projection p ON p.id=c.projection_id JOIN kickside_job j ON j.id=c.job_id"
        .. " WHERE p.thread_id=$1 AND p.kind='kickside.inbox:items' AND j.status='pending'", {thread_id}))
    if not rows[1] then db:release(); return end
    local job = rows[1]
    local dialect = assert(db:type())
    local tx = assert(db:begin())
    local token = uuid.v7()
    local leased, lease_err = jobs_claim.lease_row(tx, dialect, job.id, token,
        lifecycle.future_string(dialect, 60), lifecycle.now_string(dialect))
    if lease_err or not leased then tx:rollback(); db:release(); error(lease_err or "Inbox projection job not pending") end
    assert(tx:commit()); db:release()
    local result, err = funcs.call("kickside.core.projections:advance", {
        job={id=job.id,lease_token=token,execution_seq=leased.execution_seq,attempts=leased.attempts},
        payload={cursor_id=job.cursor_id}})
    test.is_nil(err, tostring(err)); test.not_nil(result)
end

local function query(statement, args)
    local db = assert(store.open_db())
    local rows, err = db:query(statement, args)
    db:release()
    test.is_nil(err, tostring(err))
    return rows
end

-- review_item(run_id, accept) -> the run's Inbox item once accept takes it.
local function review_item(run_id: string, accept: (Map) -> boolean): Map
    local inbox_id = component.singleton_component_id(security.actor():id(), "kickside.inbox")
    local last: Map? = nil
    for _ = 1, 100 do
        project_inbox(inbox_id)
        local items, read_err = inbox_reader.query():all()
        test.is_nil(read_err, tostring(read_err))
        for _, item in ipairs(items) do
            if item.metadata.run_id == run_id then
                last = item
                if accept(item) then return item end
            end
        end
        time.sleep("50ms")
    end
    error("the review does not reach its state: " .. tostring(json.encode(last or {})))
end

local function is_pending(item: Map): boolean return item.status == "pending" end
local function has_ended(item: Map): boolean return item.status ~= "pending" end

local function start_run(config: Map): Map
    local created, create_err = repo.create("Review closing")
    test.is_nil(create_err, tostring(create_err))
    local commands: { any } = {
        { type = "node.add", body = { id = "review", kind = "block", ref = "kickside.inbox:block.review", config = config } },
    }
    local _, edit_err = workflow.apply(created.id, commands, "review-closing")
    test.is_nil(edit_err, tostring(edit_err))
    local published, publish_err = publish.publish(created.id, "review-closing")
    test.is_nil(publish_err, tostring(publish_err))
    test.is_true(published.ok, json.encode(published))
    local trigger = uuid.v4()
    local result = writable.new({ load_identity = function()
        local principal = { kind = "user", id = security.actor():id() }
        return { version = 2, principal = principal, authorized_by = principal,
            captured_at = time.now():utc():format(time.RFC3339) }, nil
    end }).write({ config = { flow_ref = { kind = "flow", id = created.id, version = 1 } },
        automation_ref = { kind = "automation", id = trigger, revision = 1 }, origin = trigger,
        input = {}, identity_key = "review", idempotency_key = uuid.v4(),
        sink_op = "create" })
    test.is_true(result.success, json.encode(result))
    return query("SELECT run_id,dataflow_id FROM workflow_runs WHERE run_id=$1", { result.dest_ref.run_id })[1]
end

-- One maintenance pass that finds the run's status check and publication due.
local function maintain(run_id: string): ()
    query("UPDATE workflow_runs SET completion_check_at='2000-01-01T00:00:00Z' WHERE run_id=$1"
        .. " AND status IN ('pending','running') RETURNING run_id", { run_id })
    local stats, tick_err = maintenance.tick(10, run_id)
    test.is_nil(tick_err, tostring(tick_err))
    test.eq(stats.failures, 0, tostring(stats.last_error))
end

local function cancel(run: Map): ()
    local cli, client_err = client.new()
    test.is_nil(client_err, tostring(client_err))
    local cancelled, cancel_err = cli:cancel(run.dataflow_id, "5s")
    test.is_nil(cancel_err, tostring(cancel_err))
    test.is_true(cancelled)
end

local function refuse_answer(item: Map, words: string): ()
    local answered, err = inbox_resolve.apply(item.id, "approve")
    test.is_nil(answered)
    test.eq(err.callback_refusal, true, tostring(err))
    test.eq(err.code, "inbox.closed")
    test.contains(err.message, words)
end

local CASES: { [string]: () -> () } = {}

function CASES.timeout(): ()
    local run = start_run({ prompt = "Approve soon?", timeout = "2s" })
    local item = review_item(run.run_id, has_ended)
    test.eq(item.status, "resolved")
    test.eq(item.metadata.status_label, "Timed out")
    refuse_answer(item, "timed out")
end

function CASES.cancel(): ()
    local run = start_run({ prompt = "Approve?" })
    review_item(run.run_id, is_pending)
    cancel(run)
    maintain(run.run_id)
    local item = review_item(run.run_id, has_ended)
    test.eq(item.status, "resolved")
    test.eq(item.metadata.status_label, "Cancelled")
    test.eq(item.metadata.dataflow_id, run.dataflow_id)
    refuse_answer(item, "cancelled")
    test.eq(tonumber(query("SELECT COUNT(*) AS n FROM workflow_runs WHERE run_id=$1 AND terminal_event_pending",
        { run.run_id })[1].n), 0)
end

function CASES.failure(): ()
    local run = start_run({ prompt = "Approve?" })
    review_item(run.run_id, is_pending)
    query("UPDATE dataflows SET status='failed' WHERE dataflow_id=$1 RETURNING dataflow_id", { run.dataflow_id })
    maintain(run.run_id)
    local item = review_item(run.run_id, has_ended)
    test.eq(item.metadata.status_label, "Run failed")
    refuse_answer(item, "failed")
end

-- The run ended and was published while nothing closed its review.
local function left_open(): (Map, Map)
    local run = start_run({ prompt = "Approve?" })
    local item = review_item(run.run_id, is_pending)
    cancel(run)
    query("UPDATE workflow_runs SET status='cancelled',finished_at=started_at,terminal_event_pending=FALSE,"
        .. "terminal_event_check_at=NULL WHERE run_id=$1 RETURNING run_id", { run.run_id })
    return run, item
end

function CASES.left_open(): ()
    local run, item = left_open()
    refuse_answer(item, "no longer waits")
    test.eq(review_item(run.run_id, has_ended).metadata.status_label, "Closed")
end

function CASES.pruned(): ()
    local run, item = left_open()
    query("DELETE FROM workflow_runs WHERE run_id=$1 RETURNING run_id", { run.run_id })
    query("DELETE FROM dataflows WHERE dataflow_id=$1 RETURNING dataflow_id", { run.dataflow_id })
    refuse_answer(item, "no longer waits")
    test.eq(review_item(run.run_id, has_ended).metadata.status_label, "Closed")
end

local function wait_dataflow_status(dataflow_id: string, expected: string): ()
    local last: any = nil
    for _ = 1, 200 do
        local rows = query("SELECT status FROM dataflows WHERE dataflow_id=$1", { dataflow_id })
        last = rows[1] and rows[1].status or nil
        if last == expected then return end
        time.sleep("50ms")
    end
    error("dataflow " .. dataflow_id .. " did not reach " .. expected .. " (last=" .. tostring(last) .. ")")
end

function CASES.parked_capacity(): ()
    local created, create_err = repo.create("Parked review capacity")
    test.is_nil(create_err, tostring(create_err))
    local commands: { any } = {
        { type = "node.add", body = { id = "start", kind = "start", title = "Start", config = {
            input_schema = { type = "object", properties = { review = { type = "boolean" } } },
        } } },
        { type = "node.add", body = { id = "gate", kind = "branch", title = "Needs review", config = {
            predicate = "output.review == true",
        } } },
        { type = "node.add", body = { id = "review", kind = "block", ref = "kickside.inbox:block.review",
            config = { prompt = "Approve?" } } },
        { type = "node.add", body = { id = "finish", kind = "finish", title = "Finish", config = {
            output_schema = { type = "object" },
        } } },
        { type = "edge.add", body = { id = "e_start", source_id = "start", target_id = "gate" } },
        { type = "edge.add", body = { id = "e_review", source_id = "gate", source_port = "true", target_id = "review" } },
        { type = "edge.add", body = { id = "e_direct", source_id = "gate", source_port = "false", target_id = "finish" } },
        { type = "edge.add", body = { id = "e_done", source_id = "review", source_port = "then", target_id = "finish" } },
    }
    local _, edit_err = workflow.apply(created.id, commands, "review-capacity")
    test.is_nil(edit_err, tostring(edit_err))
    local published, publish_err = publish.publish(created.id, "review-capacity")
    test.is_nil(publish_err, tostring(publish_err))
    test.is_true(published.ok, json.encode(published))

    local sink = writable.new({ load_identity = function()
        local principal = { kind = "user", id = security.actor():id() }
        return { version = 2, principal = principal, authorized_by = principal,
            captured_at = time.now():utc():format(time.RFC3339) }, nil
    end })
    local trigger = uuid.v4()
    local function deliver(needs_review: boolean, key: string): Map
        local result = sink.write({ config = { flow_ref = { kind = "flow", id = created.id, version = 1 } },
            automation_ref = { kind = "automation", id = trigger, revision = 1 }, origin = trigger,
            input = { review = needs_review }, identity_key = key, idempotency_key = uuid.v4(),
            sink_op = "create" })
        test.is_true(result.success, json.encode(result))
        return query("SELECT run_id,dataflow_id FROM workflow_runs WHERE run_id=$1", { result.dest_ref.run_id })[1]
    end

    -- Default policy limits.max_inflight_runs is 25: park 25 unanswered review cards on one trigger.
    local parked: { Map } = {}
    for index = 1, 25 do
        parked[index] = deliver(true, "review-" .. tostring(index))
    end
    for _, run in ipairs(parked) do
        wait_dataflow_status(run.dataflow_id, "waiting")
    end
    local inbox_id = component.singleton_component_id(security.actor():id(), "kickside.inbox")
    local pending_cards = 0
    for _ = 1, 100 do
        project_inbox(inbox_id)
        local items, read_err = inbox_reader.query():all()
        test.is_nil(read_err, tostring(read_err))
        pending_cards = 0
        for _, item in ipairs(items) do
            if item.status == "pending" then pending_cards = pending_cards + 1 end
        end
        if pending_cards >= 25 then break end
        time.sleep("50ms")
    end
    test.eq(pending_cards, 25)

    -- 26th delivery that does not need a review must proceed and complete without hitting capacity.
    local direct = deliver(false, "direct-26")
    wait_dataflow_status(direct.dataflow_id, "completed")

    -- 27th delivery that reaches review must also proceed while the 25 cards remain unanswered.
    local extra = deliver(true, "review-27")
    wait_dataflow_status(extra.dataflow_id, "waiting")
    parked[#parked + 1] = extra

    for _, run in ipairs(parked) do cancel(run) end
end

-- The links the caller reads for the run's review, in the run's state and in its detail, and
-- the refusal of an answer the caller gives with the ids of the review.
local function read_as_caller(args: Map): Map
    local state, state_err = run_state.read(args.dataflow_id)
    test.is_nil(state_err, tostring(state_err))
    local detail, detail_err = runs_debug.debug_detail(args.workflow_id, args.run_id)
    test.is_nil(detail_err, tostring(detail_err))
    local out: Map = {}
    for _, step in ipairs(state.steps) do
        if step.status == "waiting" then out.waiting, out.state = true, step.answer_route end
    end
    for _, node in ipairs(detail.nodes) do
        if node.status == "waiting" then out.detail = node.answer_route end
    end
    if args.answer then
        local _, refusal = resume_decision.resume({ action = "approve",
            item = { metadata = { dataflow_id = args.dataflow_id, signal_id = args.signal_id } } })
        out.refusal = tostring(refusal)
    end
    return out
end

function CASES.answer(): ()
    local run = start_run({ prompt = "Approve?" })
    local item = review_item(run.run_id, is_pending)
    wait_dataflow_status(run.dataflow_id, "waiting")
    local workflow_id = query("SELECT workflow_id FROM workflow_runs WHERE run_id=$1", { run.run_id })[1].workflow_id
    local ids: Map = { workflow_id = workflow_id, run_id = run.run_id, dataflow_id = run.dataflow_id,
        signal_id = item.metadata.signal_id }
    local link = "/inbox/workflow-decision:" .. run.dataflow_id .. ":" .. item.metadata.signal_id
    local own = read_as_caller(ids)
    test.eq(own.state, link)
    test.eq(own.detail, link)

    local reader = "review-reader-" .. uuid.v4()
    local service = assert(component.get_service())
    local granted, grant_err = service:grant_subtree({ root_component_id = workflow_id,
        subject = { subject_id = reader, subject_type = "user" }, access_mask = component.ACCESS.READ })
    test.is_nil(grant_err, tostring(grant_err))
    test.is_true(granted.success)
    ids.answer = true
    local other, other_err = funcs.new():with_actor(assert(security.new_actor(reader, {})))
        :with_scope(assert(security.scope())):call("app:review_closing_reader", ids)
    test.is_nil(other_err, tostring(other_err))
    test.is_true(other.waiting)
    test.is_nil(other.state)
    test.is_nil(other.detail)
    test.contains(other.refusal, "review signal access denied")

    local approved, approve_err = inbox_resolve.apply(item.id, "approve")
    test.is_nil(approve_err, tostring(approve_err))
    test.eq(approved.status, "approved")
    wait_dataflow_status(run.dataflow_id, "completed")
end

local function exercise(args: { case: string }): ()
    local case = assert(CASES[args.case], "unknown case " .. args.case)
    case()
end

local TITLES = {
    { case = "answer", title = "links and accepts the person who answers a review, and refuses another reader" },
    { case = "timeout", title = "closes a review that times out and says so" },
    { case = "cancel", title = "closes the review of a cancelled run and says so" },
    { case = "failure", title = "closes the review of a failed run and says so" },
    { case = "left_open", title = "closes a review left open by an ended run at the first answer and refuses it" },
    { case = "pruned", title = "closes a review whose run no longer exists at the first answer and refuses it" },
    { case = "parked_capacity", title = "keeps delivering past 25 unanswered review cards on one automation trigger" },
}

return { exercise = exercise, read_as_caller = read_as_caller, run = test.run_cases(function()
    test.describe("Inbox review of an ended run", function()
        for _, row in ipairs(TITLES) do
            test.it(row.title, function()
                local owner = "review-closing-" .. uuid.v4()
                local _, user_err = users.create_passwordless({ user_id = owner, email = owner .. "@test.local",
                    full_name = owner, status = "active" })
                test.is_nil(user_err, tostring(user_err))
                test.not_nil(groups.assign_user_to_group(owner, "app:automation_test"))
                local actor = assert(security.new_actor(owner, {}))
                local scope = assert(security.new_scope({ assert(security.policy("app:workflows_suite_policy")) }))
                local _, err = funcs.new():with_actor(actor):with_scope(scope)
                    :call("app:review_closing_exercise", { case = row.case })
                test.is_nil(err, tostring(err))
            end)
        end
    end)
end) }
